import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

const Home = ({ user }) => {
  const navigate = useNavigate();
  const [showCamera, setShowCamera] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const countdownRef = useRef(null);

  useEffect(() => {
    if (showCamera && countdown > 0) {
      countdownRef.current = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (showCamera && countdown === 0 && !isLoggingIn && !loginSuccess) {
      // Countdown finished, capture face and login
      captureAndLogin();
    }
    
    return () => {
      if (countdownRef.current) {
        clearTimeout(countdownRef.current);
      }
    };
  }, [showCamera, countdown, isLoggingIn, loginSuccess]);

  const startFaceLogin = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setShowCamera(true);
      setCountdown(2); // 2 second countdown
      setIsLoggingIn(false);
      setLoginSuccess(false);
      setCapturedImage(null);
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert('Could not access camera. Please ensure you have granted camera permissions.');
    }
  };

  const captureAndLogin = () => {
    if (isLoggingIn || loginSuccess) return;
    
    // Capture image from video
    if (videoRef.current && !capturedImage) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL('image/png');
      setCapturedImage(imageData);
    }
    
    setIsLoggingIn(true);
    
    // Simulate user login
    const userData = {
      id: 'face-user-123',
      name: 'Face User',
      email: 'face@smartwaste.local',
      points: 100,
      level: 2
    };
    
    // Store in localStorage
    localStorage.setItem('userId', userData.id);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    
    // Show success message
    setTimeout(() => {
      setIsLoggingIn(false);
      setLoginSuccess(true);
      
      // Redirect to classify waste page
      setTimeout(() => {
        navigate('/classify');
      }, 1000);
    }, 1500);
  };

  const closeCamera = () => {
    if (streamRef.current) {
      const tracks = streamRef.current.getTracks();
      tracks.forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
    setCountdown(0);
    setIsLoggingIn(false);
    setLoginSuccess(false);
    setCapturedImage(null);
  };

  if (user) {
    return (
      <div className="home-container">
        <div className="hero-section">
          <h1>Welcome back, {user.name}!</h1>
          <p>Continue making a difference in waste management and recycling</p>
          <div className="cta-buttons">
            <a href="http://127.0.0.1:8000/" className="btn" style={{ 
              backgroundColor: '#2ecc71', 
              fontSize: '1.1rem', 
              padding: '1rem 2rem',
              textDecoration: 'none',
              display: 'inline-block'
            }}>
              🔄 Classify Waste
            </a>
            <Link to="/bins" className="btn" style={{ 
              backgroundColor: '#3498db', 
              fontSize: '1.1rem', 
              padding: '1rem 2rem' 
            }}>
              📊 Bin Monitor
            </Link>
          </div>
        </div>
        
        <div className="features-section">
          <h2>Smart Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">♻️</div>
              <h3>AI Waste Classification</h3>
              <p>Automatically sort waste with our advanced AI system</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Bin Monitoring</h3>
              <p>Real-time tracking of bin fill levels in your area</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Gamification</h3>
              <p>Earn points and badges for eco-friendly actions</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Smart Waste Management & Recycling</h1>
        <p>Join our community in making cities cleaner and more sustainable through intelligent waste management</p>
        <div className="cta-buttons">
          <Link to="/register" className="btn" style={{ 
            backgroundColor: '#2ecc71', 
            fontSize: '1.1rem', 
            padding: '1rem 2rem' 
          }}>
            📝 Register
          </Link>
          <Link to="/login" className="btn" style={{ 
            backgroundColor: '#3498db', 
            fontSize: '1.1rem', 
            padding: '1rem 2rem' 
          }}>
            🔐 Login
          </Link>
          <button onClick={startFaceLogin} className="btn" style={{ 
            backgroundColor: '#9b59b6', 
            fontSize: '1.1rem', 
            padding: '1rem 2rem',
            border: 'none',
            cursor: 'pointer'
          }}>
            📸 Face Login
          </button>
        </div>
      </div>
      
      {/* Camera Modal */}
      {showCamera && (
        <div className="camera-modal">
          <div className="camera-container">
            <div className="camera-header">
              <h2>Face Login</h2>
              <button onClick={closeCamera} className="close-btn">✕</button>
            </div>
            
            {loginSuccess ? (
              <div className="login-success">
                <div className="success-icon">✓</div>
                <h3>Login Successful!</h3>
                <p>Redirecting to waste classification...</p>
              </div>
            ) : isLoggingIn ? (
              <div className="login-status">
                <p>Logging in...</p>
                {capturedImage && (
                  <div className="captured-image-container">
                    <p>Captured Face:</p>
                    <img 
                      src={capturedImage} 
                      alt="Captured face" 
                      style={{ 
                        width: '150px', 
                        height: '150px', 
                        borderRadius: '10px',
                        border: '2px solid #3498db',
                        objectFit: 'cover'
                      }} 
                    />
                  </div>
                )}
              </div>
            ) : (
              <>
                <div className="camera-instruction">
                  <p>Position your face in the frame below</p>
                </div>
                <video 
                  ref={videoRef} 
                  autoPlay 
                  muted 
                  playsInline
                  style={{ width: '100%', maxHeight: '400px', borderRadius: '10px' }}
                />
                <div className="countdown-display">
                  <p>Face detection in progress...</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      
      <div className="features-section">
        <h2>How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Capture Waste</h3>
            <p>Take a photo of your waste item</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Classification</h3>
            <p>Our system identifies the waste type</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🗑️</div>
            <h3>Proper Disposal</h3>
            <p>Get instructions for correct disposal</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;