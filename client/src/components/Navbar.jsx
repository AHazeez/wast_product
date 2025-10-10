import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  // For municipal users, show a simplified navbar
  if (user && user.role === 'municipal') {
    return (
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/" className="nav-link" style={{ fontSize: '1.8rem', fontWeight: '700' }}>
            ♻️ SmartWaste
          </Link>
        </div>
        <div className="nav-links">
          <Link to="/municipal-dashboard" className={`nav-link ${isActive('/municipal-dashboard')}`}>Dashboard</Link>
          <Link to="/admin-dashboard" className={`nav-link ${isActive('/admin-dashboard')}`}>Admin Panel</Link>
          <button 
            onClick={onLogout} 
            className="nav-link" 
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Logout
          </button>
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" className="nav-link" style={{ fontSize: '1.8rem', fontWeight: '700' }}>
          ♻️ SmartWaste
        </Link>
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/classify" className={`nav-link ${isActive('/classify')}`}>Classify Waste</Link>
        <Link to="/bins" className={`nav-link ${isActive('/bins')}`}>Bin Monitor</Link>
        <Link to="/leaderboard" className={`nav-link ${isActive('/leaderboard')}`}>Leaderboard</Link>
        {user ? (
          <>
            <Link to="/profile" className={`nav-link ${isActive('/profile')}`}>Profile</Link>
            <button 
              onClick={onLogout} 
              className="nav-link" 
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              Logout
            </button>
            <div style={{ 
              backgroundColor: '#3498db', 
              borderRadius: '50%', 
              width: '36px', 
              height: '36px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '14px'
            }}>
              {user.name.charAt(0)}
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className={`nav-link ${isActive('/login')}`}>Login</Link>
            <Link to="/register" className="btn" style={{ 
              backgroundColor: '#2ecc71', 
              color: 'white', 
              padding: '0.5rem 1rem',
              textDecoration: 'none',
              borderRadius: '20px',
              fontWeight: '600'
            }}>
              Register
            </Link>
          </>
        )}
        {/* Municipal login link - visible to all users */}
        <Link to="/municipal-login" className="btn" style={{ 
          backgroundColor: '#e74c3c', 
          color: 'white', 
          padding: '0.5rem 1rem',
          textDecoration: 'none',
          borderRadius: '20px',
          fontWeight: '600'
        }}>
          🏢 Municipal Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;