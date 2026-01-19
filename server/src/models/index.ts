import { Block } from './Block';
import { Transaction } from './Transaction';

const syncModels = async () => {
    await Block.sync({ alter: true });
    await Transaction.sync({ alter: true });
};

export { Block, Transaction, syncModels };
