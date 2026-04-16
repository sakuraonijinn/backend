const { Sequelize, DataTypes } = require('sequelize');
const sqlite3 = require('sqlite3').verbose();
const { logger } = require('./utils/logger');

const sequelize = new Sequelize('sqlite://./ops.db', {
    logging: false // Silent mode (no SQL logs)
});

// Models
const Event = sequelize.define('Event', {
    timestamp: { type: DataTypes.DATE, defaultValue: Sequelize.NOW },
    data: { type: DataTypes.TEXT, allowNull: false }
});

const File = sequelize.define('File', {
    filename: { type: DataTypes.TEXT, allowNull: false },
    data: { type: DataTypes.BLOB, allowNull: false },
    timestamp: { type: DataTypes.DATE, defaultValue: Sequelize.NOW }
});

const Command = sequelize.define('Command', {
    name: { type: DataTypes.STRING, allowNull: false },
    payload: { type: DataTypes.TEXT, allowNull: false },
    executed: { type: DataTypes.BOOLEAN, defaultValue: false }
});

// Sync Database
const initializeDatabase = async () => {
    try {
        await sequelize.sync({ force: false });
        logger.info('🗃️ Database initialized.');
    } catch (err) {
        logger.error(`💀 Database error: ${err}`);
    }
};

module.exports = { Event, File, Command, initializeDatabase };
