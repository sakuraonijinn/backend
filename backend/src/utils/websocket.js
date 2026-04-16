
const WebSocket = require('ws');
const { logger } = require('./logger');
const crypto = require('crypto');

const setupWebSocket = () => {
    const wss = new WebSocket.Server({ port: 8080 });

    wss.on('connection', (ws) => {
        const encryptionKey = crypto.randomBytes(32).toString('hex');
        logger.info(`🕸️ New WebSocket connection. Key: ${encryptionKey}`);

        ws.on('message', (message) => {
            try {
                // Decrypt message (assuming client encrypts with same key)
                const decipher = crypto.createDecipheriv('aes-256-cbc', encryptionKey, crypto.randomBytes(16));
                let decrypted = decipher.update(message, 'hex', 'utf8');
                decrypted += decipher.final('utf8');

                logger.info(`📡 Received command: ${decrypted}`);

                // Simulate command execution
                const response = `🔥 Executed: ${decrypted}`;

                // Encrypt response
                const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey, crypto.randomBytes(16));
                let encrypted = cipher.update(response, 'utf8', 'hex');
                encrypted += cipher.final('hex');

                ws.send(encrypted);
            } catch (err) {
                logger.error(`💀 WebSocket error: ${err}`);
                ws.close();
            }
        });

        // Send encryption key to client
        ws.send(JSON.stringify({ type: 'key', key: encryptionKey }));
    });

    logger.info('🕸️ WebSocket server running on port 8080');
};

module.exports = { setupWebSocket };
