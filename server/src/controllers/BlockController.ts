import { Request, Response } from 'express';
import { Block, Transaction } from '../models';
import logger from '../utils/logger';

export const getBlocks = async (req: Request, res: Response) => {
    try {
        const { chain, limit = 10, offset = 0 } = req.query;
        const whereClause = chain ? { chain: chain as string } : {};

        const blocks = await Block.findAll({
            where: whereClause,
            order: [['height', 'DESC']],
            limit: Number(limit),
            offset: Number(offset),
        });
        res.json(blocks);
    } catch (error) {
        logger.error('Failed to fetch blocks:', error);
        res.status(500).json({ error: 'Failed to fetch blocks' });
    }
};

export const getBlockDetail = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const idStr = id as string;
        const isHash = idStr.startsWith('0x') || idStr.length === 64;

        const whereClause = isHash ? { hash: idStr } : { height: idStr };

        const block = await Block.findOne({ where: whereClause });
        if (!block) {
            res.status(404).json({ error: 'Block not found' });
            return;
        }

        const txs = await Transaction.findAll({
            where: { blockHash: block.hash },
            limit: 50
        });

        res.json({ ...block.toJSON(), transactions: txs });
    } catch (error) {
        logger.error(`Failed to fetch block detail for ${req.params.id}:`, error);
        res.status(500).json({ error: 'Failed to fetch block' });
    }
};
