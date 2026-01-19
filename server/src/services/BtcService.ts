import axios from 'axios';
import { BlockchainProvider, BlockData, TransactionData } from './BlockchainProvider';

export class BtcService implements BlockchainProvider {
    private apiUrl: string;

    constructor(apiUrl: string) {
        // Remove trailing slash if present
        this.apiUrl = apiUrl.endsWith('/') ? apiUrl.slice(0, -1) : apiUrl;
    }

    async getLatestBlockHeight(): Promise<number> {
        try {
            const response = await axios.get(`${this.apiUrl}/blocks/tip/height`, {
                timeout: 30000,
            });
            return parseInt(response.data);
        } catch (e: any) {
            const errorMsg = e.response?.status
                ? `BTC API Error [getLatestBlockHeight]: HTTP ${e.response.status}`
                : `BTC API Error [getLatestBlockHeight]: ${e.message}`;
            console.error(errorMsg);
            throw new Error(errorMsg);
        }
    }

    async getBlock(height: number): Promise<BlockData | null> {
        try {
            // Get block hash from height
            const hashResponse = await axios.get(`${this.apiUrl}/block-height/${height}`, {
                timeout: 30000,
            });
            const blockHash = hashResponse.data;

            // Get block details
            const blockResponse = await axios.get(`${this.apiUrl}/block/${blockHash}`, {
                timeout: 30000,
            });
            const block = blockResponse.data;

            if (!block) return null;

            // Get transaction IDs for this block
            const txidsResponse = await axios.get(`${this.apiUrl}/block/${blockHash}/txids`, {
                timeout: 30000,
            });
            const txHashes = txidsResponse.data || [];
            console.log(`[BTC] Fetched ${txHashes.length} txids for block ${height}`);

            // Get transactions for this block (limit to first 25 for performance)
            const txs: TransactionData[] = [];
            const txLimit = Math.min(txHashes.length, 25);
            console.log(`[BTC] Fetching details for ${txLimit} txs`);

            for (let i = 0; i < txLimit; i++) {
                try {
                    const txResponse = await axios.get(`${this.apiUrl}/tx/${txHashes[i]}`, {
                        timeout: 10000,
                    });
                    const tx = txResponse.data;

                    // Calculate total output value
                    let totalValue = 0;
                    if (tx.vout) {
                        tx.vout.forEach((out: any) => {
                            totalValue += out.value || 0;
                        });
                    }



                    txs.push({
                        hash: tx.txid,
                        blockHeight: block.height,
                        blockHash: block.id,
                        from: tx.vin && tx.vin.length > 0 ? (tx.vin[0].prevout ? tx.vin[0].prevout.scriptpubkey_address : 'Coinbase') : 'Unknown',
                        to: tx.vout && tx.vout.length > 0 ? (tx.vout[0].scriptpubkey_address || 'Multiple Outputs') : 'Unknown',
                        value: totalValue.toString(),
                        chain: 'BTC',
                        fee: tx.fee ? tx.fee.toString() : '0',
                        outputs: tx.vout.map((out: any, index: number) => ({
                            address: out.scriptpubkey_address || 'OP_RETURN / Unknown',
                            value: out.value,
                            index: index,
                            scriptPubKey: out.scriptpubkey
                        }))
                    });
                } catch (txError) {
                    console.error(`Failed to fetch BTC tx ${txHashes[i]}:`, txError);
                    // Continue with other transactions
                }
            }

            return {
                hash: block.id,
                height: block.height,
                parentHash: block.previousblockhash || '0000000000000000000000000000000000000000000000000000000000000000',
                timestamp: block.timestamp,
                chain: 'BTC',
                miner: 'Unknown',
                txs,
            };
        } catch (error: any) {
            const errorMsg = error.response?.status
                ? `BTC API Error [getBlock]: HTTP ${error.response.status}`
                : `BTC API Error [getBlock]: ${error.message}`;
            console.error(errorMsg);
            return null;
        }
    }
}

