// Script to initialize database with sample data
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const User = require('../models/User');
const Bin = require('../models/Bin');

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smartwaste';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', async () => {
  console.log('Connected to MongoDB');
  
  try {
    // Clear existing data
    await User.deleteMany({});
    await Bin.deleteMany({});
    
    // Create sample users
    const users = [
      {
        name: 'Green Warrior',
        email: 'green@example.com',
        password: 'password123',
        points: 1250,
        level: 12,
        badges: ['first_sort', 'eco_warrior', 'recycling_champion', 'organic_master']
      },
      {
        name: 'Eco Hero',
        email: 'eco@example.com',
        password: 'password123',
        points: 1120,
        level: 11,
        badges: ['first_sort', 'eco_warrior', 'recycling_champion']
      },
      {
        name: 'Recycle Master',
        email: 'recycle@example.com',
        password: 'password123',
        points: 980,
        level: 10,
        badges: ['first_sort', 'eco_warrior']
      },
      {
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'password123',
        points: 150,
        level: 3,
        badges: ['first_sort']
      },
      {
        name: 'Municipal Admin',
        email: 'admin@municipal.gov',
        password: 'admin123',
        role: 'municipal'
      }
    ];
    
    const createdUsers = await User.insertMany(users);
    console.log(`Created ${createdUsers.length} users`);
    
    // Create sample bins
    const bins = [
      {
        binId: 'BIN-001',
        location: {
          coordinates: [77.5946, 12.9716], // Bangalore coordinates
          address: 'Main Street & 1st Ave'
        },
        capacity: 100,
        currentLevel: 45,
        wasteType: 'organic',
        status: 'active'
      },
      {
        binId: 'BIN-002',
        location: {
          coordinates: [77.5946, 12.9716],
          address: 'Park Plaza'
        },
        capacity: 150,
        currentLevel: 120,
        wasteType: 'recyclable',
        status: 'active'
      },
      {
        binId: 'BIN-003',
        location: {
          coordinates: [77.5946, 12.9716],
          address: 'City Hall'
        },
        capacity: 80,
        currentLevel: 75,
        wasteType: 'hazardous',
        status: 'active'
      },
      {
        binId: 'BIN-004',
        location: {
          coordinates: [77.5946, 12.9716],
          address: 'Central Market'
        },
        capacity: 120,
        currentLevel: 30,
        wasteType: 'organic',
        status: 'maintenance'
      },
      {
        binId: 'BIN-005',
        location: {
          coordinates: [77.5946, 12.9716],
          address: 'Railway Station'
        },
        capacity: 200,
        currentLevel: 180,
        wasteType: 'mixed',
        status: 'active'
      }
    ];
    
    const createdBins = await Bin.insertMany(bins);
    console.log(`Created ${createdBins.length} bins`);
    
    console.log('Database initialization complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
});