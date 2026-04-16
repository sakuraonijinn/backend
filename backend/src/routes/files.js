const { File } = require('../database');
const fs = require('fs');
const path = require('path');
const { logger } = require('../utils/logger');

module.exports = (app) => {
    // Upload exfiltrated files
    app.post('/api/files', async (req, res) => {
        try {
            const { filename, data } = req.body;
            const buffer = Buffer.from(data, 'base64');
            await File.create({ filename, data: buffer });
            res.status(201).json({ success: true });
        } catch (err) {
            logger.error(`💀 File upload failed: ${err}`);
            res.status(500).json({ error: 'Upload failed' });
        }
    });

    // Download a file
    app.get('/api/files/:id', async (req, res) => {
        try {
            const file = await File.findByPk(req.params.id);
            if (!file) return res.status(404).json({ error: 'File not found' });

            res.setHeader('Content-Disposition', `attachment; filename=${file.filename}`);
            res.setHeader('Content-Type', 'application/octet-stream');
            res.send(file.data);
        } catch (err) {
            res.status(500).json({ error: 'Download failed' });
        }
    });
};
