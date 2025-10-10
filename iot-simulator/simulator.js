// IoT Simulator for Bin Monitoring
const io = require('socket.io-client');
const axios = require('axios');

// Configuration
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';
const UPDATE_INTERVAL = process.env.UPDATE_INTERVAL || 30000; // 30 seconds
const BIN_COUNT = process.env.BIN_COUNT || 5;

// Connect to the backend server
const socket = io(BACKEND_URL);

socket.on('connect', () => {
  console.log('IoT Simulator connected to server');
});

socket.on('disconnect', () => {
  console.log('IoT Simulator disconnected from server');
});

// Simulate bin data
const bins = [];

// Initialize bins
for (let i = 1; i <= BIN_COUNT; i++) {
  bins.push({
    id: `BIN-${i.toString().padStart(3, '0')}`,
    capacity: 100 + Math.floor(Math.random() * 100), // 100-200 liters
    currentLevel: 0,
    wasteType: ['organic', 'recyclable', 'hazardous'][Math.floor(Math.random() * 3)],
    location: `Location ${i}`,
    lastEmptied: new Date()
  });
}

console.log('Initialized bins:', bins);

// Function to simulate sensor readings
function simulateSensorReading(bin) {
  // Simulate gradual filling of the bin
  const fillRate = Math.random() * 5; // 0-5% per interval
  bin.currentLevel = Math.min(bin.currentLevel + fillRate, bin.capacity);
  
  // Occasionally simulate bin emptying
  if (Math.random() < 0.1 && bin.currentLevel > 70) {
    bin.currentLevel = 0;
    bin.lastEmptied = new Date();
    console.log(`Bin ${bin.id} has been emptied`);
  }
  
  return {
    id: bin.id,
    level: Math.round(bin.currentLevel),
    timestamp: new Date()
  };
}

// Send data to backend
async function sendBinData(data) {
  try {
    // In a real implementation, you would send data to your backend API
    // For now, we'll just log it
    console.log('Sending bin data:', data);
    
    // Uncomment the following lines when you have a real backend
    /*
    await axios.patch(`${BACKEND_URL}/api/bins/${data.id}/level`, {
      level: data.level
    });
    */
  } catch (error) {
    console.error('Error sending bin data:', error.message);
  }
}

// Main simulation loop
function startSimulation() {
  console.log(`Starting bin monitoring simulation (interval: ${UPDATE_INTERVAL}ms)`);
  
  setInterval(() => {
    bins.forEach(bin => {
      const data = simulateSensorReading(bin);
      sendBinData(data);
      
      // Emit real-time update via socket.io
      socket.emit('binData', data);
    });
  }, UPDATE_INTERVAL);
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down IoT simulator...');
  socket.disconnect();
  process.exit(0);
});

// Start the simulation
startSimulation();