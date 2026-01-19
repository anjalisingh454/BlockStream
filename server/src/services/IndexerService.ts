import { Block, Transaction } from '../models';
import { BlockchainProvider, BlockData } from './BlockchainProvider';
import logger from '../utils/logger';

export class IndexerService {
    private provider: BlockchainProvider;
    private chain: 'ETH' | 'BTC';
    private outputLog: boolean;

    constructor(provider: BlockchainProvider, chain: 'ETH' | 'BTC', verbose = true) {
        this.provider = provider;
        this.chain = chain;
        this.outputLog = verbose;
    }

    public async startQueryLoop(intervalMs: number = 5000) {
        logger.info(`[${this.chain}] Indexer started.`);

        // eslint-disable-next-line no-constant-condition
        while (true) {
            try {
                await this.syncStep();
            } catch (err) {
                logger.error(`[${this.chain}] Sync error:`, err);
            }
            await new Promise((r) => setTimeout(r, intervalMs));
        }
    }

    private async syncStep() {
        // 1. Get latest processed block from DB
        const lastBlock = await Block.findOne({
            where: { chain: this.chain },
            order: [['height', 'DESC']],
        });

        // 2. Get network height (with retry)
        let networkHeight = 0;
        let retries = 3;
        while (retries > 0) {
            try {
                networkHeight = await this.provider.getLatestBlockHeight();
                break;
            } catch (err) {
                retries--;
                if (retries === 0) throw err;
                await new Promise(r => setTimeout(r, 1000));
            }
        }

        let nextHeight = lastBlock ? lastBlock.height + 1 : networkHeight - 5;
        if (nextHeight < 0) nextHeight = 0;

        // "Catch-up" logic: If we are more than 1000 blocks behind, jump to tip
        if (networkHeight - nextHeight > 1000) {
            logger.info(`[${this.chain}] LAGGING by ${networkHeight - nextHeight} blocks. Jumping to tip and clearing old data...`);
            await Transaction.destroy({ where: { chain: this.chain } });
            await Block.destroy({ where: { chain: this.chain } });
            nextHeight = networkHeight - 5;
        }

        if (nextHeight > networkHeight) {
            if (this.outputLog) logger.debug(`[${this.chain}] Synced at height ${networkHeight}`);
            return;
        }

        if (this.outputLog) logger.info(`[${this.chain}] Syncing block ${nextHeight} / ${networkHeight}`);

        // 3. Fetch next block (with retry)
        let blockData: BlockData | null = null;
        retries = 3;
        while (retries > 0) {
            try {
                blockData = await this.provider.getBlock(nextHeight);
                break;
            } catch (err) {
                retries--;
                if (retries === 0) {
                    logger.warn(`[${this.chain}] Failed to fetch block ${nextHeight} after retries`);
                    return;
                }
                await new Promise(r => setTimeout(r, 2000));
            }
        }

        if (!blockData) return;

        // 4. Reorg Check
        if (lastBlock) {
            if (blockData.parentHash !== lastBlock.hash) {
                logger.warn(`[${this.chain}] REORG DETECTED at height ${lastBlock.height}. Deleting last block...`);
                await Transaction.destroy({ where: { blockHash: lastBlock.hash } });
                await lastBlock.destroy();
                return;
            }
        }

        // 5. Save Data (Transaction)
        try {
            const startTime = Date.now();
            await Block.create({
                hash: blockData.hash,
                height: blockData.height,
                parentHash: blockData.parentHash,
                timestamp: blockData.timestamp,
                chain: this.chain,
                miner: blockData.miner || 'Unknown',
                txCount: blockData.txs.length,
            });

            if (blockData.txs.length > 0) {
                await Transaction.bulkCreate(blockData.txs.map(tx => ({
                    hash: tx.hash,
                    blockHeight: tx.blockHeight,
                    blockHash: tx.blockHash,
                    from: tx.from,
                    to: tx.to,
                    value: tx.value,
                    chain: this.chain,
                    fee: tx.fee || '0',
                    outputs: tx.outputs || null,
                })));
            }
            const duration = Date.now() - startTime;
            logger.info(`[${this.chain}] Imported block ${blockData.height} with ${blockData.txs.length} txs in ${duration}ms.`);
        } catch (e) {
            logger.error(`[${this.chain}] Failed to save block ${blockData.height}`, e);
        }
    }
}
