const express = require('express');
const router = express.Router();
const GamificationService = require('../services/gamificationService');

// In-memory storage for demonstration
let users = [
  {
    _id: '1',
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'password123',
    points: 150,
    level: 3,
    badges: ['first_sort'],
    role: 'citizen'
  },
  {
    _id: '2',
    name: 'Green Warrior',
    email: 'green@example.com',
    password: 'password123',
    points: 1250,
    level: 12,
    badges: ['first_sort', 'eco_warrior', 'recycling_champion', 'organic_master'],
    role: 'citizen'
  },
  {
    _id: '3',
    name: 'Eco Hero',
    email: 'eco@example.com',
    password: 'password123',
    points: 1120,
    level: 11,
    badges: ['first_sort', 'eco_warrior', 'recycling_champion'],
    role: 'citizen'
  }
];

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    // Sort users by points (descending) and take top 10
    const leaderboard = users
      .filter(user => user.role === 'citizen')
      .sort((a, b) => b.points - a.points)
      .slice(0, 10)
      .map((user, index) => ({
        rank: index + 1,
        id: user._id,
        name: user.name,
        points: user.points,
        level: user.level,
        badges: user.badges.length
      }));
    
    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user rank
router.get('/rank/:userId', async (req, res) => {
  try {
    const user = users.find(u => u._id === req.params.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Count how many users have more points
    const rank = users.filter(u => u.role === 'citizen' && u.points > user.points).length + 1;
    
    res.json({ rank, points: user.points });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all badges
router.get('/badges', (req, res) => {
  const badges = GamificationService.getBadges();
  res.json(badges);
});

// Get user's badges
router.get('/badges/:userId', async (req, res) => {
  try {
    const user = users.find(u => u._id === req.params.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const allBadges = GamificationService.getBadges();
    const userBadges = allBadges.map(badge => ({
      ...badge,
      earned: user.badges.includes(badge.id)
    }));

    res.json(userBadges);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Check and award badges
router.post('/checkBadges/:userId', async (req, res) => {
  try {
    // In a real implementation, this would check the user's actual activity
    // For demo, we'll just return an empty array
    res.json({ newBadges: [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;