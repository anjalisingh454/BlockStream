'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Transactions', {
            hash: {
                type: Sequelize.STRING,
                primaryKey: true,
            },
            blockHeight: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            blockHash: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            from: {
                type: Sequelize.STRING,
            },
            to: {
                type: Sequelize.STRING,
            },
            value: {
                type: Sequelize.STRING,
            },
            chain: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            fee: {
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

        await queryInterface.addIndex('Transactions', ['blockHash']);
        await queryInterface.addIndex('Transactions', ['chain']);
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('Transactions');
    }
};
