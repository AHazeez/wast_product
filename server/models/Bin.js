const mongoose = require('mongoose');

const binSchema = new mongoose.Schema({
  binId: {
    type: String,
    required: true,
    unique: true
  },
  location: {
    type: {
      type: String,
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      index: '2dsphere'
    },
    address: String
  },
  capacity: {
    type: Number,
    required: true
  },
  currentLevel: {
    type: Number,
    default: 0
  },
  wasteType: {
    type: String,
    enum: ['organic', 'recyclable', 'hazardous', 'mixed'],
    required: true
  },
  lastEmptied: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance'],
    default: 'active'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Bin', binSchema);