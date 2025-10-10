// Test the face recognition service
const faceRecognitionService = require('./server/services/faceRecognitionService');

async function testFaceService() {
  console.log('Testing Face Recognition Service...');
  
  try {
    // Test if models directory exists
    const fs = require('fs').promises;
    const path = require('path');
    
    const modelsDir = path.join(__dirname, 'server/face-models');
    console.log('Models directory:', modelsDir);
    
    try {
      await fs.access(modelsDir);
      console.log('✅ Models directory exists');
    } catch (error) {
      console.log('❌ Models directory does not exist');
      // Create directory
      await fs.mkdir(modelsDir, { recursive: true });
      console.log('📁 Created models directory');
    }
    
    // Test saving a face descriptor
    const testDescriptor = Array.from({length: 128}, () => Math.random());
    const userId = 'test-user-123';
    
    console.log('Saving test face descriptor...');
    const saveResult = await faceRecognitionService.saveUserFaceDescriptor(userId, testDescriptor);
    console.log('Save result:', saveResult ? '✅ Success' : '❌ Failed');
    
    // Test loading the face descriptor
    console.log('Loading test face descriptor...');
    const loadedModel = await faceRecognitionService.loadUserFaceDescriptor(userId);
    console.log('Load result:', loadedModel ? '✅ Success' : '❌ Failed');
    
    // Test finding matching user
    console.log('Finding matching user...');
    const match = await faceRecognitionService.findMatchingUser(testDescriptor);
    console.log('Match result:', match ? `✅ Found (userId: ${match.userId}, distance: ${match.distance})` : '❌ No match');
    
    // Test with a different descriptor (should not match)
    const differentDescriptor = Array.from({length: 128}, () => Math.random());
    console.log('Finding matching user with different descriptor...');
    const noMatch = await faceRecognitionService.findMatchingUser(differentDescriptor);
    console.log('No match result:', noMatch ? `✅ Unexpected match (userId: ${noMatch.userId})` : '✅ Correctly rejected');
    
    // Test getting all models
    console.log('Getting all face models...');
    const allModels = await faceRecognitionService.getAllFaceModels();
    console.log('Total models:', allModels.length);
    
    console.log('\n🎉 Face Recognition Service Test Complete!');
  } catch (error) {
    console.error('❌ Error during test:', error);
  }
}

testFaceService();