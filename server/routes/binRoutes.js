const express = require('express');
const router = express.Router();
const { io } = require('../server');

// In-memory storage for demonstration
let bins = [
  {
    _id: '1',
    binId: 'BIN-001',
    location: {
      coordinates: [77.5946, 12.9716],
      address: 'Main Street & 1st Ave'
    },
    capacity: 100,
    currentLevel: 45,
    wasteType: 'organic',
    lastEmptied: new Date(Date.now() - 24 * 60 * 60 * 1000),
    status: 'active'
  },
  {
    _id: '2',
    binId: 'BIN-002',
    location: {
      coordinates: [77.5946, 12.9716],
      address: 'Park Plaza'
    },
    capacity: 150,
    currentLevel: 120,
    wasteType: 'recyclable',
    lastEmptied: new Date(Date.now() - 12 * 60 * 60 * 1000),
    status: 'active'
  },
  {
    _id: '3',
    binId: 'BIN-003',
    location: {
      coordinates: [77.5946, 12.9716],
      address: 'City Hall'
    },
    capacity: 80,
    currentLevel: 75,
    wasteType: 'hazardous',
    lastEmptied: new Date(Date.now() - 48 * 60 * 60 * 1000),
    status: 'active'
  }
];

// Get all bins
router.get('/', async (req, res) => {
  try {
    res.json(bins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get bin by ID
router.get('/:id', async (req, res) => {
  try {
    const bin = bins.find(b => b._id === req.params.id);
    if (!bin) {
      return res.status(404).json({ message: 'Bin not found' });
    }
    res.json(bin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create new bin
router.post('/', async (req, res) => {
  try {
    const newBin = {
      _id: String(bins.length + 1),
      ...req.body,
      currentLevel: 0,
      lastEmptied: new Date(),
      status: 'active'
    };
    bins.push(newBin);
    res.status(201).json(newBin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update bin level (simulating IoT sensor data)
router.patch('/:id/level', async (req, res) => {
  try {
    const binIndex = bins.findIndex(b => b._id === req.params.id);
    if (binIndex === -1) {
      return res.status(404).json({ message: 'Bin not found' });
    }
    
    bins[binIndex].currentLevel = req.body.level;
    const updatedBin = bins[binIndex];
    
    // Emit real-time update via socket.io
    io.emit('binUpdate', updatedBin);
    
    res.json(updatedBin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Mark bin as emptied
router.patch('/:id/empty', async (req, res) => {
  try {
    const binIndex = bins.findIndex(b => b._id === req.params.id);
    if (binIndex === -1) {
      return res.status(404).json({ message: 'Bin not found' });
    }
    
    bins[binIndex].currentLevel = 0;
    bins[binIndex].lastEmptied = new Date();
    const updatedBin = bins[binIndex];
    
    // Emit real-time update via socket.io
    io.emit('binUpdate', updatedBin);
    
    res.json(updatedBin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;