import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface BlockAttributes {
    id: number;
    hash: string;
    height: number;
    parentHash: string;
    timestamp: number;
    chain: 'ETH' | 'BTC';
    miner: string;
    txCount: number;
}

interface BlockCreationAttributes extends Optional<BlockAttributes, 'id'> { }

export class Block extends Model<BlockAttributes, BlockCreationAttributes> implements BlockAttributes {
    public id!: number;
    public hash!: string;
    public height!: number;
    public parentHash!: string;
    public timestamp!: number;
    public chain!: 'ETH' | 'BTC';
    public miner!: string;
    public txCount!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Block.init(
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
        height: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        parentHash: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        timestamp: {
            type: DataTypes.BIGINT, // Unix timestamp can exceed int range? Usually fits in int (seconds). Millis might need BIGINT. Block timestamps are seconds.
            allowNull: false,
        },
        chain: {
            type: DataTypes.ENUM('ETH', 'BTC'),
            allowNull: false,
        },
        miner: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        txCount: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
    },
    {
        sequelize,
        tableName: 'blocks',
        indexes: [
            {
                unique: true,
                fields: ['hash'],
            },
            {
                fields: ['height'],
            },
            {
                fields: ['chain'],
            },
        ],
    }
);
