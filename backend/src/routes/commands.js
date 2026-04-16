const { Command } = require('../database');
const { logger } = require('../utils/logger');

module.exports = (app) => {
    // Fetch available commands (from Pastebin or DB)
    app.get('/api/commands', async (req, res) => {
        try {
            const commands = await Command.findAll({ where: { executed: false } });
            res.json(commands);
        } catch (err) {
            res.status(500).json({ error: 'Failed to fetch commands' });
        }
    });

    // Mark a command as executed
    app.post('/api/commands/:id/execute', async (req, res) => {
        try {
            await Command.update({ executed: true }, { where: { id: req.params.id } });
            res.json({ success: true });
        } catch (err) {
            res.status(500).json({ error: 'Failed to mark command' });
        }
    });
};
