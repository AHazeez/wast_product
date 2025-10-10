const express = require('express');
const multer = require('multer');
const WasteClassificationModel = require('./model');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Multer configuration for file upload
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Initialize model
const model = new WasteClassificationModel();
let isModelLoaded = false;

// Load model on startup (in a real app, you would load a pre-trained model)
app.listen(PORT, async () => {
  try {
    console.log('Initializing waste classification model...');
    model.createModel();
    isModelLoaded = true;
    console.log('Waste classification model initialized');
    console.log(`AI Model server running on port ${PORT}`);
  } catch (error) {
    console.error('Failed to initialize model:', error);
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Waste Classification AI Model API', 
    modelLoaded: isModelLoaded,
    status: 'ready'
  });
});

// Waste classification endpoint
app.post('/classify', upload.single('image'), async (req, res) => {
  try {
    if (!isModelLoaded) {
      return res.status(503).json({ error: 'Model not loaded yet' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    // In a real implementation, you would pass the image buffer to the model
    // const result = await model.predict(req.file.buffer);
    
    // For demonstration, we'll return a mock result
    const mockResult = {
      class: ['organic', 'recyclable', 'hazardous'][Math.floor(Math.random() * 3)],
      confidence: Math.random(),
      probabilities: {
        organic: Math.random(),
        recyclable: Math.random(),
        hazardous: Math.random()
      }
    };

    res.json(mockResult);
  } catch (error) {
    console.error('Classification error:', error);
    res.status(500).json({ error: 'Classification failed' });
  }
});

module.exports = app;