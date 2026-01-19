const { Block } = require('./models');
const { sequelize } = require('./config/database');

async function check() {
    await sequelize.authenticate();
    const btcBlock = await Block.findOne({ where: { chain: 'BTC' }, order: [['height', 'DESC']] });
    const ethBlock = await Block.findOne({ where: { chain: 'ETH' }, order: [['height', 'DESC']] });

    console.log('--- DB STATUS ---');
    console.log('BTC Latest in DB:', btcBlock ? btcBlock.height : 'None');
    console.log('ETH Latest in DB:', ethBlock ? ethBlock.height : 'None');
    process.exit(0);
}

check();
