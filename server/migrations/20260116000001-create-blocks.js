'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Blocks', {
            hash: {
                type: Sequelize.STRING,
                primaryKey: true,
            },
            height: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            parentHash: {
                type: Sequelize.STRING,
            },
            timestamp: {
                type: Sequelize.INTEGER,
            },
            chain: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            txCount: {
                type: Sequelize.INTEGER,
                defaultValue: 0,
            },
            miner: {
                type: Sequelize.STRING,
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE
            }
        });

        await queryInterface.addIndex('Blocks', ['height', 'chain']);
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('Blocks');
    }
};
