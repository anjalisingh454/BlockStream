import app from './app';
import { connectDB, sequelize } from './config/database';
import { syncModels } from './models';
import { EthService } from './services/EthService';
import { BtcService } from './services/BtcService';
import { IndexerService } from './services/IndexerService';
import logger from './utils/logger';
import dotenv from 'dotenv';

dotenv.config();

const PORT = parseInt(process.env.PORT || '5000');
const ETH_RPC = process.env.ETH_RPC_URL || 'https://eth.drpc.org';
const BTC_RPC = process.env.BTC_RPC_URL || 'https://bitcoin.drpc.org';

const startServer = async () => {
    try {
        await connectDB();
        await syncModels();

        const server = app.listen(PORT, '0.0.0.0', () => {
            logger.info(`Server running on port ${PORT} (0.0.0.0)`);
        });

        // Start Indexers
        const ethProvider = new EthService(ETH_RPC);
        const ethIndexer = new IndexerService(ethProvider, 'ETH', true);

        const btcProvider = new BtcService(BTC_RPC);
        const btcIndexer = new IndexerService(btcProvider, 'BTC', true);

        ethIndexer.startQueryLoop(10000);
        btcIndexer.startQueryLoop(30000);

        // Graceful Shutdown
        const shutdown = async () => {
            logger.info('Shutting down server...');
            server.close(async () => {
                logger.info('HTTP server closed.');
                await sequelize.close();
                logger.info('Database connection closed.');
                process.exit(0);
            });
        };

        process.on('SIGTERM', shutdown);
        process.on('SIGINT', shutdown);

    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
