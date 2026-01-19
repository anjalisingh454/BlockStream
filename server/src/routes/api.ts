import { Router } from 'express';
import { getBlocks, getBlockDetail } from '../controllers/BlockController';
import { getTxDetail, search } from '../controllers/TxController';
import { validate, blockQuerySchema, blockDetailSchema, txDetailSchema, searchQuerySchema } from '../utils/validation';

const router = Router();

router.get('/blocks', validate(blockQuerySchema, 'query'), getBlocks);
router.get('/blocks/:id', validate(blockDetailSchema, 'params'), getBlockDetail);
router.get('/txs/:hash', validate(txDetailSchema, 'params'), getTxDetail);
router.get('/search', validate(searchQuerySchema, 'query'), search);

export default router;
