import { ethers } from 'ethers';
import { BlockchainProvider, BlockData, TransactionData } from './BlockchainProvider';

export class EthService implements BlockchainProvider {
    private provider: ethers.JsonRpcProvider;

    constructor(rpcUrl: string) {
        this.provider = new ethers.JsonRpcProvider(rpcUrl, undefined, {
            staticNetwork: true,
            batchMaxCount: 1,
        });
        // Set timeout for requests
        this.provider._getConnection().timeout = 30000; // 30 seconds
    }

    async getLatestBlockHeight(): Promise<number> {
        return await this.provider.getBlockNumber();
    }

    async getBlock(heightOrHash: number | string): Promise<BlockData | null> {
        try {
            const hexHeight = typeof heightOrHash === 'number' ? `0x${heightOrHash.toString(16)}` : heightOrHash;
            const block = await this.provider.send('eth_getBlockByNumber', [hexHeight, true]);

            if (!block) return null;

            const txs: TransactionData[] = [];

            for (const tx of block.transactions || []) {
                txs.push({
                    hash: tx.hash,
                    blockHeight: parseInt(block.number, 16),
                    blockHash: block.hash,
                    from: tx.from,
                    to: tx.to,
                    value: tx.value,
                    chain: 'ETH',
                    fee: '0',
                });
            }

            return {
                hash: block.hash,
                height: parseInt(block.number, 16),
                parentHash: block.parentHash,
                timestamp: parseInt(block.timestamp, 16),
                chain: 'ETH',
                miner: block.miner,
                txs,
            };
        } catch (error) {
            console.error('Error fetching ETH block:', error);
            return null;
        }
    }
}
