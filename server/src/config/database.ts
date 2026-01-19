import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import logger from '../utils/logger';

dotenv.config();

const dbUri = process.env.DB_URI || 'postgres://user:password@localhost:5432/indexer_db';

export const sequelize = new Sequelize(dbUri, {
    dialect: 'postgres',
    logging: (msg) => logger.debug(msg),
    pool: {
        max: 20,
        min: 5,
        acquire: 30000,
        idle: 10000
    }
});

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        logger.info('Database connected successfully.');
    } catch (error) {
        logger.error('Unable to connect to the database:', error);
    }
};
