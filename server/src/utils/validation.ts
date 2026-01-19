import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';

export const blockQuerySchema = Joi.object({
    chain: Joi.string().valid('ETH', 'BTC').optional(),
    limit: Joi.number().integer().min(1).max(100).default(10),
    offset: Joi.number().integer().min(0).default(0),
});

export const blockDetailSchema = Joi.object({
    id: Joi.string().required(),
});

export const txDetailSchema = Joi.object({
    hash: Joi.string().required(),
});

export const searchQuerySchema = Joi.object({
    q: Joi.string().required(),
});

export const validate = (schema: Joi.ObjectSchema, property: 'query' | 'params' | 'body' = 'query') => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error, value } = schema.validate(req[property]);
        if (error) {
            return res.status(400).json({ error: error.details[0].message });
        }
        // Update req[property] values individually to avoid read-only error
        Object.assign(req[property], value);
        next();
    };
};
