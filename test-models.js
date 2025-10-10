const fs = require('fs');
const path = require('path');

// Check if models directory exists
const modelsDir = path.join(__dirname, 'client/public/models');

console.log('Checking models directory...');
console.log('Models directory path:', modelsDir);

fs.access(modelsDir, fs.constants.F_OK, (err) => {
  if (err) {
    console.error('Models directory does not exist:', err);
    return;
  }
  
  console.log('Models directory exists');
  
  // List files in models directory
  fs.readdir(modelsDir, (err, files) => {
    if (err) {
      console.error('Error reading models directory:', err);
      return;
    }
    
    console.log('Files in models directory:');
    files.forEach(file => {
      console.log('  -', file);
      
      // Check file size
      const filePath = path.join(modelsDir, file);
      fs.stat(filePath, (err, stats) => {
        if (err) {
          console.error('  Error getting file stats:', err);
        } else {
          console.log('    Size:', stats.size, 'bytes');
        }
      });
    });
  });
});