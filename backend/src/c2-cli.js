#!/usr/bin/env node
const WebSocket = require('ws');
const axios = require('axios');
const fs = require('fs');

const API_URL = 'http://localhost:3001';
const WS_URL = 'ws://localhost:8080';

console.log('ZORG👽 C2 Interface Initializing...');

// 1. Setup WebSocket
const ws = new WebSocket(WS_URL);

ws.on('open', () => {
    console.log('[+] Connected to C2 Gateway.');
    showMenu();
    prompt();
});

ws.on('message', (data) => {
    // Handle incoming commands asynchronously so we don't block input
    process.stdout.clearLine();
    process.stdout.cursorTo(0);
    console.log('\n[WS IN]:', data.toString());
    prompt();
});

ws.on('error', (err) => {
    console.error('[!] WS Error (Is server running?):', err.message);
});

// 2. Raw Input Loop (Fixes the hanging issue)
process.stdin.resume();
process.stdin.setEncoding('utf8');

process.stdin.on('data', (input) => {
    handleInput(input.trim());
});

function prompt() {
    process.stdout.write('ZORG👽 > ');
}

function showMenu() {
    console.log(`
    1. Get Events
    2. Wipe Logs
    3. Exit
    `);
}

async function handleInput(cmd) {
    switch (cmd) {
        case '1':
            try {
                const res = await axios.get(`${API_URL}/api/events`);
                console.log(JSON.stringify(res.data, null, 2));
            } catch (e) {
                console.error('API Error:', e.message);
            }
            prompt();
            break;
        case '2':
            try {
                if (fs.existsSync('error.log')) fs.unlinkSync('error.log');
                console.log('[+] Logs wiped.');
            } catch (e) {
                console.error('Wipe failed:', e.message);
            }
            prompt();
            break;
        case '3':
            console.log('Exiting...');
            process.exit(0);
        default:
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(cmd);
            } else {
                console.log('WebSocket not connected.');
                prompt();
            }
    }
}
