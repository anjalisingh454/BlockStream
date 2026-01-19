import { Request, Response } from 'express';
import { Transaction, Block } from '../models';
import logger from '../utils/logger';

export const getTxDetail = async (req: Request, res: Response) => {
    try {
        const { hash } = req.params;
        const tx = await Transaction.findOne({ where: { hash } });

        if (!tx) {
            res.status(404).json({ error: 'Transaction not found' });
            return;
        }
        res.json(tx);
    } catch (error) {
        logger.error(`Failed to fetch tx detail for ${req.params.hash}:`, error);
        res.status(500).json({ error: 'Failed to fetch transaction' });
    }
};

export const search = async (req: Request, res: Response) => {
    try {
        const { q } = req.query;
        const queryStr = q as string;

        logger.info(`Search query: ${queryStr}`);

        // Try binding to Block Hash
        let block = await Block.findOne({ where: { hash: queryStr } });
        if (block) {
            res.json({ type: 'block', data: block });
            return;
        }

        // Try Block Height
        if (!isNaN(Number(queryStr))) {
            block = await Block.findOne({ where: { height: Number(queryStr) } });
            if (block) {
                res.json({ type: 'block', data: block });
                return;
            }
        }

        // Try Tx Hash
        const tx = await Transaction.findOne({ where: { hash: queryStr } });
        if (tx) {
            res.json({ type: 'transaction', data: tx });
            return;
        }

        res.status(404).json({ error: 'No results found' });
    } catch (error) {
        logger.error('Search error:', error);
        res.status(500).json({ error: 'Search failed' });
    }
};
