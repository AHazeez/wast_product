import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" className="nav-link" style={{ fontSize: '1.8rem', fontWeight: '700' }}>
          🏛️ Municipal Dashboard
        </Link>
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Dashboard</Link>
        <Link to="/bins" className={`nav-link ${isActive('/bins')}`}>Bin Management</Link>
        <Link to="/analytics" className={`nav-link ${isActive('/analytics')}`}>Analytics</Link>
        <Link to="/users" className={`nav-link ${isActive('/users')}`}>Users</Link>
        <Link to="/reports" className={`nav-link ${isActive('/reports')}`}>Reports</Link>
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ 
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
            </span>
            <button 
              onClick={onLogout} 
              className="btn" 
              style={{ 
                background: 'rgba(255, 255, 255, 0.2)', 
                border: '1px solid rgba(255, 255, 255, 0.3)', 
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;