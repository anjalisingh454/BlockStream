import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface TransactionAttributes {
    id: number;
    hash: string;
    blockHeight: number;
    blockHash: string;
    from: string;
    to: string | null; // 'to' can be null for contract creation in ETH
    value: string; // Store as string to handle large numbers (Wei/Sats)
    chain: 'ETH' | 'BTC';
    fee: string;
    outputs?: any[] | null;
}

interface TransactionCreationAttributes extends Optional<TransactionAttributes, 'id'> { }

export class Transaction extends Model<TransactionAttributes, TransactionCreationAttributes> implements TransactionAttributes {
    public id!: number;
    public hash!: string;
    public blockHeight!: number;
    public blockHash!: string;
    public from!: string;
    public to!: string | null;
    public value!: string;
    public chain!: 'ETH' | 'BTC';
    public fee!: string;
    public outputs!: any[] | null;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Transaction.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        hash: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        blockHeight: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        blockHash: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        from: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        to: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        value: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        chain: {
            type: DataTypes.ENUM('ETH', 'BTC'),
            allowNull: false,
        },
        fee: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        outputs: {
            type: DataTypes.JSON,
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'transactions',
        indexes: [
            {
                unique: true,
                fields: ['hash'],
            },
            {
                fields: ['blockHeight'],
            },
            {
                fields: ['from'],
            },
            {
                fields: ['to'],
            },
            {
                fields: ['chain'],
            }
        ]
    }
);
