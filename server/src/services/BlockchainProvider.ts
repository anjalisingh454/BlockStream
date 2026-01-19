export interface BlockData {
    hash: string;
    height: number;
    parentHash: string;
    timestamp: number;
    chain: 'ETH' | 'BTC';
    miner?: string;
    txs: TransactionData[];
}

export interface TransactionData {
    hash: string;
    blockHeight: number;
    blockHash: string;
    from: string;
    to: string | null;
    value: string;
    chain: 'ETH' | 'BTC';
    fee?: string;
    outputs?: any[]; // For BTC UTXOs
}

export interface BlockchainProvider {
    getLatestBlockHeight(): Promise<number>;
    getBlock(heightOrHash: number | string): Promise<BlockData | null>;
}
