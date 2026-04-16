const crypto = require('crypto');

class CryptoEngine {
    constructor() {
        this.algorithm = 'aes-256-gcm';
        this.key = crypto.scryptSync('your-secret-key', 'salt', 32);
    }

    encrypt(data) {
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipher(this.algorithm, this.key);
        
        let encrypted = cipher.update(data, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        
        const authTag = cipher.getAuthTag();
        
        return {
            iv: iv.toString('hex'),
            authTag: authTag.toString('hex'),
            encryptedData: encrypted
        };
    }

    decrypt(encryptedData) {
        const decipher = crypto.createDecipher(this.algorithm, this.key);
        decipher.setAuthTag(Buffer.from(encryptedData.authTag, 'hex'));
        
        let decrypted = decipher.update(encryptedData.encryptedData, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        
        return decrypted;
    }

    // For client-side payload encryption
    static clientEncrypt(data) {
        const payload = {
            data: data,
            timestamp: Date.now(),
            random: Math.random().toString(36).substring(7)
        };
        
        return btoa(JSON.stringify(payload));
    }
}

module.exports = CryptoEngine;
