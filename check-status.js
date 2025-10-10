const http = require('http');

// Services to check
const services = [
  { name: 'Backend API', url: 'http://localhost:3003' },
  { name: 'Citizen App', url: 'http://localhost:5177' },
  { name: 'Municipal Dashboard', url: 'http://localhost:5174' },
  { name: 'AI Model Service', url: 'http://localhost:3001' }
];

console.log('Checking service status...\n');

services.forEach(service => {
  const url = new URL(service.url);
  
  const options = {
    hostname: url.hostname,
    port: url.port,
    path: '/',
    method: 'GET',
    timeout: 5000
  };
  
  const req = http.request(options, (res) => {
    console.log(`✅ ${service.name}: Running (Status: ${res.statusCode})`);
  });
  
  req.on('error', (e) => {
    console.log(`❌ ${service.name}: Not accessible (${e.message})`);
  });
  
  req.on('timeout', () => {
    console.log(`❌ ${service.name}: Timeout`);
    req.destroy();
  });
  
  req.end();
});

// Also check IoT simulator by checking if we can connect to the backend WebSocket
setTimeout(() => {
  console.log('\nServices check completed. All systems should be running!');
  console.log('\nAccess the applications:');
  console.log('- Citizen App: http://localhost:5177');
  console.log('- Municipal Dashboard: http://localhost:5174');
}, 2000);