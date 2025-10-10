const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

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
    name: 'Municipal Admin',
    email: 'admin@municipal.gov',
    password: 'admin123',
    points: 0,
    level: 1,
    badges: [],
    role: 'municipal'
  }
];

// User registration
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    
    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Create new user
    const newUser = {
      _id: String(users.length + 1),
      name,
      email,
      password,
      phone,
      address,
      points: 0,
      level: 1,
      badges: [],
      role: 'citizen'
    };
    
    users.push(newUser);
    
    // Generate JWT token
    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET || 'fallback_secret', {
      expiresIn: '7d'
    });
    
    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        points: newUser.points,
        level: newUser.level
      }
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// User login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user by email
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Check password (in production, you would hash passwords)
    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback_secret', {
      expiresIn: '7d'
    });
    
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        points: user.points,
        level: user.level
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    // In a real implementation, you would verify the JWT token
    // and extract the user ID from it
    // For demo, we'll return the first user
    const user = users[0];
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;