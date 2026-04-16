const winston = require('winston');
const schedule = require('node-schedule');

const memoryLogs = [];

const logger = winston.createLogger({
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'error.log' })
    ],
    level: 'info'
});

// Custom memory logger (volatile)
const logToMemory = (level, message) => {
    memoryLogs.push({ level, message, timestamp: new Date() });
    logger.log(level, message);
};

// Wipe logs from memory and disk
const wipeLogs = () => {
    memoryLogs.length = 0;
    try {
        require('fs').unlinkSync('error.log');
    } catch (err) {
        logger.warn('🚨 Log wipe failed (already gone?)');
    }
};

// Schedule log wiping every 6 hours
schedule.scheduleJob('0 */6 * * *', () => {
    wipeLogs();
    logToMemory('info', '🧹 Logs purged. No traces left.');
});

module.exports = { logger, logToMemory, wipeLogs };
