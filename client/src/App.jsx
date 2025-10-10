import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import WasteClassifier from './components/WasteClassifier';
import BinMonitor from './components/BinMonitor';
import Profile from './components/Profile';
import Leaderboard from './components/Leaderboard';
import MunicipalDashboard from './components/MunicipalDashboard';
import MunicipalLogin from './components/MunicipalLogin';
import AdminDashboard from './components/AdminDashboard';
import Navbar from './components/Navbar';
import './App.css';

// Protected Route Component for Municipal Dashboard
const MunicipalDashboardRoute = ({ user, children }) => {
  // Allow access if user is logged in and has municipal role
  if (!user || user.role !== 'municipal') {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2>🔒 Access Denied</h2>
          <p>You need to be logged in as a municipal administrator to access this dashboard.</p>
          <a href="/municipal-login" className="btn" style={{ 
            backgroundColor: '#3498db', 
            color: 'white', 
            padding: '0.5rem 1rem',
            textDecoration: 'none',
            borderRadius: '20px',
            fontWeight: '600'
          }}>
            Go to Municipal Login
          </a>
        </div>
      </div>
    );
  }
  
  return children;
};

// Protected Route Component for Admin Dashboard
const AdminDashboardRoute = ({ user, children }) => {
  // Allow access if user is logged in and has municipal role (for this demo, we'll treat municipal users as admins)
  if (!user || user.role !== 'municipal') {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2>🔒 Access Denied</h2>
          <p>You need to be logged in as an administrator to access this dashboard.</p>
          <a href="/municipal-login" className="btn" style={{ 
            backgroundColor: '#3498db', 
            color: 'white', 
            padding: '0.5rem 1rem',
            textDecoration: 'none',
            borderRadius: '20px',
            fontWeight: '600'
          }}>
            Go to Municipal Login
          </a>
        </div>
      </div>
    );
  }
  
  return children;
};

function App() {
  const [user, setUser] = useState(null);
  const [bins, setBins] = useState([]);

  useEffect(() => {
    // Check if user is logged in (from localStorage or session)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
    localStorage.removeItem('isLoggedIn');
  };

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onRegister={handleLogin} />} />
          <Route path="/classify" element={<WasteClassifier user={user} />} />
          <Route path="/bins" element={<BinMonitor bins={bins} setBins={setBins} />} />
          <Route path="/profile" element={<Profile user={user} />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/municipal-login" element={<MunicipalLogin onLogin={handleLogin} />} />
          <Route 
            path="/municipal-dashboard" 
            element={
              <MunicipalDashboardRoute user={user}>
                <MunicipalDashboard />
              </MunicipalDashboardRoute>
            } 
          />
          <Route 
            path="/admin-dashboard" 
            element={
              <AdminDashboardRoute user={user}>
                <AdminDashboard />
              </AdminDashboardRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;