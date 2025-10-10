const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(express.json());

console.log('Using in-memory database for demonstration');

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Smart Waste Management API' });
});

// Bin routes
app.use('/api/bins', require('./routes/binRoutes'));

// User routes
app.use('/api/users', require('./routes/userRoutes'));

// Waste classification routes
app.use('/api/waste', require('./routes/wasteRoutes'));

// Gamification routes
app.use('/api/gamification', require('./routes/gamificationRoutes'));

// Notification routes
app.use('/api/notifications', require('./routes/notificationRoutes'));

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Socket.io for real-time communication
const io = require('socket.io')(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log('New client connected');
  
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

module.exports = { app, io };