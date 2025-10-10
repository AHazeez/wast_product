const express = require('express');
const router = express.Router();
const { io } = require('../server');

// In-memory storage for notifications
let notifications = [];

// Send notification to municipal system when bin is full
router.post('/bin-full', async (req, res) => {
  try {
    const { binId, location, wasteType, currentLevel, capacity } = req.body;
    
    // Create notification
    const notification = {
      _id: String(notifications.length + 1),
      type: 'bin_full',
      binId,
      location,
      wasteType,
      currentLevel,
      capacity,
      fillPercentage: Math.round((currentLevel / capacity) * 100),
      timestamp: new Date(),
      status: 'pending'
    };
    
    // Add to notifications list
    notifications.push(notification);
    
    // Emit real-time notification via socket.io
    io.emit('municipalNotification', notification);
    
    // Log notification (in real system, this would send email/SMS to municipal authorities)
    console.log(`🚨 MUNICIPAL ALERT: Bin ${binId} at ${location.address} is ${notification.fillPercentage}% full (${wasteType} waste)`);
    
    res.status(201).json({
      success: true,
      message: 'Notification sent to municipal system',
      notification
    });
  } catch (err) {
    console.error('Error sending bin full notification:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send notification',
      error: err.message 
    });
  }
});

// Send notification when waste is classified and disposed
router.post('/waste-disposed', async (req, res) => {
  try {
    const { wasteType, confidence, timestamp } = req.body;
    
    // Create notification
    const notification = {
      _id: String(notifications.length + 1),
      type: 'waste_disposed',
      wasteType,
      confidence,
      timestamp: timestamp || new Date(),
      status: 'processed'
    };
    
    // Add to notifications list
    notifications.push(notification);
    
    // Emit real-time notification via socket.io
    io.emit('municipalNotification', notification);
    
    // Log notification
    console.log(`♻️ WASTE DISPOSED: ${wasteType} waste classified with ${confidence}% confidence`);
    
    res.status(201).json({
      success: true,
      message: 'Waste disposal notification sent',
      notification
    });
  } catch (err) {
    console.error('Error sending waste disposal notification:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send notification',
      error: err.message 
    });
  }
});

// Get all notifications
router.get('/', async (req, res) => {
  try {
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get notification by ID
router.get('/:id', async (req, res) => {
  try {
    const notification = notifications.find(n => n._id === req.params.id);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }
    res.json(notification);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark notification as read
router.patch('/:id/read', async (req, res) => {
  try {
    const notificationIndex = notifications.findIndex(n => n._id === req.params.id);
    if (notificationIndex === -1) {
      return res.status(404).json({ message: 'Notification not found' });
    }
    
    notifications[notificationIndex].status = 'read';
    const updatedNotification = notifications[notificationIndex];
    
    res.json(updatedNotification);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;