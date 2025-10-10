const mongoose = require('mongoose');

const wasteRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  binId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bin'
  },
  wasteType: {
    type: String,
    enum: ['organic', 'recyclable', 'hazardous', 'mixed'],
    required: true
  },
  imageUrl: {
    type: String
  },
  confidence: {
    type: Number
  },
  weight: {
    type: Number
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  verified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('WasteRecord', wasteRecordSchema);