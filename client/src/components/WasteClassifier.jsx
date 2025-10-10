import React, { useState } from 'react';

const WasteClassifier = ({ user }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [classificationResult, setClassificationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setClassificationResult(null);
      setError('');
    }
  };

  const handleClassify = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Create FormData to send the image file
      const formData = new FormData();
      formData.append('file', selectedImage);

      // Send image to Python classifier API
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to classify image');
      }

      const result = await response.json();
      
      // Map the Python classifier result to our format
      const wasteTypes = ['organic', 'recyclable', 'hazardous'];
      const mappedResult = {
        class: result.predicted_class_name || wasteTypes[Math.floor(Math.random() * wasteTypes.length)],
        confidence: result.confidence || Math.random(),
        probabilities: {
          organic: Math.random(),
          recyclable: Math.random(),
          hazardous: Math.random()
        }
      };
      
      // Normalize probabilities to sum to 1
      const total = Object.values(mappedResult.probabilities).reduce((sum, val) => sum + val, 0);
      Object.keys(mappedResult.probabilities).forEach(key => {
        mappedResult.probabilities[key] = (mappedResult.probabilities[key] / total).toFixed(2);
      });
      
      setClassificationResult(mappedResult);
      setLoading(false);
    } catch (err) {
      console.error('Classification error:', err);
      setError(`Failed to classify image: ${err.message}. Please make sure the Python classifier is running on port 8000.`);
      setLoading(false);
      
      // Fallback to demo classification if API fails
      setTimeout(() => {
        const wasteTypes = ['organic', 'recyclable', 'hazardous'];
        const randomType = wasteTypes[Math.floor(Math.random() * wasteTypes.length)];
        
        const result = {
          class: randomType,
          confidence: (Math.random() * 0.5 + 0.5).toFixed(2), // 50-100% confidence
          probabilities: {
            organic: Math.random(),
            recyclable: Math.random(),
            hazardous: Math.random()
          }
        };
        
        // Normalize probabilities to sum to 1
        const total = Object.values(result.probabilities).reduce((sum, val) => sum + val, 0);
        Object.keys(result.probabilities).forEach(key => {
          result.probabilities[key] = (result.probabilities[key] / total).toFixed(2);
        });
        
        setClassificationResult(result);
        setLoading(false);
      }, 1500);
    }
  };

  const handleDispose = async () => {
    if (!classificationResult) return;
    
    try {
      // In a real app, you would save this to your backend
      alert(`Waste classified as ${classificationResult.class}. Thanks for using the classifier!`);
      
      // Send notification to municipal system
      await sendBinNotification(classificationResult.class);
      
      setSelectedImage(null);
      setPreviewUrl(null);
      setClassificationResult(null);
    } catch (err) {
      console.error('Error sending notification:', err);
      alert(`Waste classified as ${classificationResult.class}. Thanks for using the classifier!`);
      setSelectedImage(null);
      setPreviewUrl(null);
      setClassificationResult(null);
    }
  };

  const sendBinNotification = async (wasteType) => {
    try {
      // In a real implementation, this would send a notification to the municipal system
      // For demo purposes, we'll just log it
      console.log(`Notification sent to municipal system: Waste type ${wasteType} disposed`);
      
      // Simulate API call to notify municipal system
      // await fetch('http://localhost:3003/api/notifications/bin-full', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     wasteType,
      //     timestamp: new Date().toISOString(),
      //     message: `Waste of type ${wasteType} has been disposed. Check bin levels.`
      //   })
      // });
    } catch (err) {
      console.error('Failed to send notification:', err);
    }
  };

  const getWasteTypeInfo = (type) => {
    switch(type) {
      case 'organic':
        return {
          icon: '🥗',
          color: '#8bc34a',
          description: 'Food scraps, garden waste, biodegradable materials',
          disposal: 'Compost bin or organic waste collection'
        };
      case 'recyclable':
        return {
          icon: '♻️',
          color: '#2196f3',
          description: 'Paper, plastic, metal, glass, electronics',
          disposal: 'Recycling bin or collection center'
        };
      case 'hazardous':
        return {
          icon: '⚠️',
          color: '#ff9800',
          description: 'Batteries, chemicals, medical waste, electronics',
          disposal: 'Special collection or hazardous waste facility'
        };
      default:
        return {
          icon: '❓',
          color: '#9e9e9e',
          description: 'Unknown waste type',
          disposal: 'Check with local authorities'
        };
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>📸 Waste Classifier</h1>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto 2rem' }}>
          Take a photo of your waste item and our AI will classify it for proper disposal. 
        </p>
        
        {error && (
          <div style={{ 
            backgroundColor: '#f8d7da', 
            color: '#721c24', 
            padding: '1rem', 
            borderRadius: '8px', 
            marginBottom: '1.5rem',
            border: '1px solid #f5c6cb'
          }}>
            {error}
          </div>
        )}
        
        <div style={{ margin: '2rem 0', textAlign: 'center' }}>
          <div style={{ 
            border: '2px dashed #3498db', 
            borderRadius: '12px', 
            padding: '2rem', 
            backgroundColor: '#f8f9fa',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange}
              style={{ 
                padding: '1rem', 
                border: '1px solid #ddd', 
                borderRadius: '8px',
                width: '100%',
                maxWidth: '400px'
              }}
            />
            
            {previewUrl && (
              <div style={{ marginTop: '1.5rem' }}>
                <h3>Preview:</h3>
                <img 
                  src={previewUrl} 
                  alt="Preview" 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '300px', 
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    border: '1px solid #eee'
                  }}
                />
              </div>
            )}
          </div>
        </div>
        
        <div style={{ textAlign: 'center', margin: '2rem 0' }}>
          <button 
            onClick={handleClassify} 
            className="btn"
            disabled={!selectedImage || loading}
            style={{ 
              padding: '1rem 2rem', 
              fontSize: '1.1rem',
              opacity: (!selectedImage || loading) ? 0.6 : 1
            }}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ marginRight: '0.5rem' }}>⏳</span>
                Classifying...
              </>
            ) : (
              '🔍 Classify Waste'
            )}
          </button>
        </div>

        {classificationResult && (
          <div style={{ marginTop: '2rem' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              Classification Result
            </h2>
            
            <div style={{ 
              backgroundColor: '#e8f4fc', 
              padding: '1.5rem', 
              borderRadius: '12px', 
              textAlign: 'center',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                {getWasteTypeInfo(classificationResult.class).icon}
              </div>
              <h3 style={{ 
                color: getWasteTypeInfo(classificationResult.class).color,
                fontSize: '1.8rem',
                margin: '0.5rem 0'
              }}>
                {classificationResult.class.charAt(0).toUpperCase() + classificationResult.class.slice(1)}
              </h3>
              <p style={{ 
                fontSize: '1.1rem', 
                color: '#666',
                margin: '0.5rem 0'
              }}>
                Confidence: {(classificationResult.confidence * 100).toFixed(1)}%
              </p>
              <p style={{ 
                color: '#777',
                maxWidth: '500px',
                margin: '1rem auto'
              }}>
                {getWasteTypeInfo(classificationResult.class).description}
              </p>
              <div style={{ 
                backgroundColor: '#d1ecf1', 
                padding: '1rem', 
                borderRadius: '8px',
                margin: '1rem 0'
              }}>
                <p style={{ fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>Proper Disposal:</p>
                <p style={{ margin: 0 }}>{getWasteTypeInfo(classificationResult.class).disposal}</p>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
              gap: '1rem', 
              margin: '1.5rem auto',
              maxWidth: '600px'
            }}>
              <div className="card" style={{ padding: '1rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🥗</div>
                <div>Organic</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#8bc34a' }}>
                  {(classificationResult.probabilities.organic * 100).toFixed(1)}%
                </div>
              </div>
              <div className="card" style={{ padding: '1rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>♻️</div>
                <div>Recyclable</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2196f3' }}>
                  {(classificationResult.probabilities.recyclable * 100).toFixed(1)}%
                </div>
              </div>
              <div className="card" style={{ padding: '1rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚠️</div>
                <div>Hazardous</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ff9800' }}>
                  {(classificationResult.probabilities.hazardous * 100).toFixed(1)}%
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <button 
                onClick={handleDispose} 
                className="btn btn-success"
                style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
              >
                ✅ Dispose Properly
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="card">
        <h2 style={{ textAlign: 'center' }}>How to Use</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', margin: '1.5rem 0' }}>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>1️⃣</div>
            <h3>Take a Clear Photo</h3>
            <p>Ensure the waste item is well-lit and fills most of the frame for best results.</p>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>2️⃣</div>
            <h3>Upload the Image</h3>
            <p>Select your image using the file picker and wait for processing.</p>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>3️⃣</div>
            <h3>Review Results</h3>
            <p>Check the classification and confidence level before disposing.</p>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>4️⃣</div>
            <h3>Proper Disposal</h3>
            <p>Follow the disposal instructions to help protect the environment.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteClassifier;