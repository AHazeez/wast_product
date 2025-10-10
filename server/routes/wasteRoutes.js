const express = require('express');
const router = express.Router();

// In-memory storage for demonstration
let wasteRecords = [];

// Submit waste classification
router.post('/classify', async (req, res) => {
  try {
    const { userId, binId, wasteType, imageUrl, confidence, weight } = req.body;
    
    // Calculate points based on waste type and weight
    let points = 0;
    switch(wasteType) {
      case 'organic':
        points = weight ? Math.round(weight * 2) : 10;
        break;
      case 'recyclable':
        points = weight ? Math.round(weight * 5) : 20;
        break;
      case 'hazardous':
        points = weight ? Math.round(weight * 10) : 30;
        break;
      default:
        points = weight ? Math.round(weight) : 5;
    }
    
    // Create waste record
    const newWasteRecord = {
      _id: String(wasteRecords.length + 1),
      userId,
      binId,
      wasteType,
      imageUrl,
      confidence,
      weight,
      pointsEarned: points,
      verified: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    wasteRecords.push(newWasteRecord);
    
    res.status(201).json(newWasteRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get waste history for user
router.get('/history/:userId', async (req, res) => {
  try {
    const userRecords = wasteRecords.filter(record => record.userId === req.params.userId);
    // Sort by creation date, newest first
    userRecords.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(userRecords.slice(0, 50)); // Limit to 50 records
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;