const { Event } = require('../database');
const { logger } = require('../utils/logger');

module.exports = (app) => {
    // Log an event (beacon check-in, keylogger data, etc.)
    app.post('/api/events', async (req, res) => {
        try {
            const { data } = req.body;
            await Event.create({ data });
            res.status(201).json({ success: true });
        } catch (err) {
            logger.error(`💀 Event logging failed: ${err}`);
            res.status(500).json({ error: 'Logging failed' });
        }
    });

    // Get all events (for dashboard)
    app.get('/api/events', async (req, res) => {
        try {
            const events = await Event.findAll();
            res.json(events);
        } catch (err) {
            res.status(500).json({ error: 'Failed to fetch events' });
        }
    });
};
