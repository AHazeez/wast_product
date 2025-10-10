import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './AdminPanel.css';

// Login Component for Admin Panel
const AdminLogin = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Simulate API call to authenticate admin
      // In a real app, this would be an actual API call
      if (email === 'admin@municipal.gov' && password === 'admin123') {
        const adminUser = {
          id: 'admin-1',
          name: 'Municipal Administrator',
          email: 'admin@municipal.gov',
          role: 'administrator'
        };
        
        onLogin(adminUser);
        navigate('/admin/dashboard');
      } else {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '400px', margin: '2rem auto' }}>
        <h2>🔐 Admin Login</h2>
        <p>Sign in to access the administration panel</p>
        
        {error && (
          <div style={{ 
            backgroundColor: '#f8d7da', 
            color: '#721c24', 
            padding: '1rem', 
            borderRadius: '8px', 
            marginBottom: '1rem'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%' }}
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%' }}
            />
          </div>
          
          <button type="submit" className="btn" style={{ width: '100%', padding: '1rem' }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

// Admin Dashboard Component
const AdminDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/admin/login');
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>🔧 Administration Panel</h1>
          <button onClick={handleLogout} className="btn" style={{ backgroundColor: '#e74c3c' }}>
            Logout
          </button>
        </div>
        <p>Welcome, {user?.name}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
        <Link to="/admin/users" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', margin: '1rem 0' }}>👥</div>
            <h3>Users Management</h3>
            <p>Manage citizen accounts and permissions</p>
          </div>
        </Link>
        
        <Link to="/admin/bins" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', margin: '1rem 0' }}>🗑️</div>
            <h3>Bin Management</h3>
            <p>Monitor and manage waste bins</p>
          </div>
        </Link>
        
        <Link to="/admin/notifications" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', margin: '1rem 0' }}>🔔</div>
            <h3>Notifications</h3>
            <p>View system alerts and messages</p>
          </div>
        </Link>
        
        <Link to="/admin/analytics" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', margin: '1rem 0' }}>📊</div>
            <h3>Analytics</h3>
            <p>System performance and usage metrics</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

// Users Management Component
const UsersManagement = () => {
  const [users, setUsers] = useState([
    {
      id: '1',
      name: 'Demo User',
      email: 'demo@example.com',
      role: 'citizen',
      points: 150,
      level: 3,
      status: 'active'
    },
    {
      id: '2',
      name: 'John Citizen',
      email: 'john@example.com',
      role: 'citizen',
      points: 75,
      level: 2,
      status: 'active'
    }
  ]);

  return (
    <div className="container">
      <div className="card">
        <h2>👥 Users Management</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Email</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Role</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Points</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Level</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.name}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.email}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                    <span className="badge" style={{ 
                      backgroundColor: user.role === 'citizen' ? '#3498db' : '#e74c3c',
                      color: 'white'
                    }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.points}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.level}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                    <span className="badge" style={{ 
                      backgroundColor: user.status === 'active' ? '#27ae60' : '#95a5a6',
                      color: 'white'
                    }}>
                      {user.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                    <button className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.9rem' }}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Bin Management Component
const BinManagement = () => {
  const [bins, setBins] = useState([
    {
      id: '1',
      binId: 'BIN-001',
      location: 'Main Street & 1st Ave',
      wasteType: 'organic',
      capacity: 100,
      currentLevel: 45,
      status: 'active'
    },
    {
      id: '2',
      binId: 'BIN-002',
      location: 'Park Plaza',
      wasteType: 'recyclable',
      capacity: 150,
      currentLevel: 145,
      status: 'critical'
    }
  ]);

  const getFillPercentage = (bin) => {
    return Math.round((bin.currentLevel / bin.capacity) * 100);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🗑️ Bin Management</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {bins.map(bin => {
            const fillPercentage = getFillPercentage(bin);
            const isCritical = fillPercentage >= 90;
            
            return (
              <div 
                key={bin.id} 
                className="card"
                style={{ 
                  borderLeft: `5px solid ${isCritical ? '#f44336' : '#4CAF50'}`
                }}
              >
                <h3>{bin.binId}</h3>
                <p><strong>Location:</strong> {bin.location}</p>
                <p><strong>Waste Type:</strong> {bin.wasteType}</p>
                <p><strong>Fill Level:</strong> {bin.currentLevel}/{bin.capacity}L ({fillPercentage}%)</p>
                
                <div style={{ 
                  height: '20px', 
                  backgroundColor: '#eee', 
                  borderRadius: '10px', 
                  overflow: 'hidden',
                  margin: '10px 0'
                }}>
                  <div 
                    style={{ 
                      height: '100%', 
                      width: `${fillPercentage}%`,
                      backgroundColor: isCritical ? '#f44336' : '#4CAF50',
                      transition: 'width 0.3s ease'
                    }}
                  />
                </div>
                
                <div style={{ 
                  padding: '8px', 
                  borderRadius: '4px', 
                  backgroundColor: isCritical ? '#ffebee' : '#e8f5e8',
                  color: isCritical ? '#c62828' : '#2e7d32',
                  fontWeight: '500',
                  textAlign: 'center',
                  marginBottom: '1rem'
                }}>
                  {isCritical ? '🚨 CRITICAL - Empty immediately!' : '✅ Normal'}
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn" style={{ flex: 1, backgroundColor: '#27ae60' }}>
                    Mark Emptied
                  </button>
                  <button className="btn" style={{ flex: 1, backgroundColor: '#3498db' }}>
                    Edit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Notifications Component
const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'bin_full',
      message: 'Bin BIN-002 at Park Plaza is 97% full',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'unread'
    },
    {
      id: '2',
      type: 'waste_disposed',
      message: 'Citizen disposed organic waste with 92% confidence',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      status: 'read'
    }
  ]);

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, status: 'read' } 
          : notification
      )
    );
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🔔 System Notifications</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {notifications.map(notification => (
            <div 
              key={notification.id} 
              className="card"
              style={{ 
                borderLeft: `5px solid ${notification.type === 'bin_full' ? '#f44336' : '#2196f3'}`,
                opacity: notification.status === 'read' ? 0.7 : 1
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0' }}>
                    {notification.type === 'bin_full' ? '🚨 Bin Full Alert' : '♻️ Waste Disposed'}
                  </h3>
                  <p style={{ margin: '0.5rem 0', color: '#666' }}>
                    {notification.message}
                  </p>
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#999' }}>
                    {notification.timestamp.toLocaleString()}
                  </p>
                </div>
                {notification.status !== 'read' && (
                  <button 
                    onClick={() => markAsRead(notification.id)}
                    className="btn"
                    style={{ 
                      padding: '0.5rem 1rem', 
                      fontSize: '0.9rem',
                      backgroundColor: '#4CAF50'
                    }}
                  >
                    Mark as Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Analytics Component
const Analytics = () => {
  return (
    <div className="container">
      <div className="card">
        <h2>📊 System Analytics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>👥</div>
            <h3>1,248</h3>
            <p>Registered Users</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>🗑️</div>
            <h3>142</h3>
            <p>Active Bins</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>🚨</div>
            <h3>8</h3>
            <p>Critical Bins</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>♻️</div>
            <h3>3,421</h3>
            <p>Waste Items Processed</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h3>Recent Activity</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
            🗑️ Bin BIN-002 reached 97% capacity (2 hours ago)
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
            ♻️ 5 waste items classified as recyclable (5 hours ago)
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
            👥 New user registered: John Citizen (1 day ago)
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
            🗑️ Bin BIN-001 emptied (2 days ago)
          </li>
        </ul>
      </div>
    </div>
  );
};

// Main Admin Panel Component
const AdminPanel = () => {
  const [adminUser, setAdminUser] = useState(null);

  useEffect(() => {
    // Check if admin is already logged in
    const storedAdmin = localStorage.getItem('adminUser');
    if (storedAdmin) {
      setAdminUser(JSON.parse(storedAdmin));
    }
  }, []);

  const handleAdminLogin = (user) => {
    setAdminUser(user);
    localStorage.setItem('adminUser', JSON.stringify(user));
  };

  const handleAdminLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('adminUser');
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/admin/login" 
            element={<AdminLogin onLogin={handleAdminLogin} />} 
          />
          <Route 
            path="/admin/dashboard" 
            element={adminUser ? <AdminDashboard user={adminUser} onLogout={handleAdminLogout} /> : <AdminLogin onLogin={handleAdminLogin} />} 
          />
          <Route 
            path="/admin/users" 
            element={adminUser ? <UsersManagement /> : <AdminLogin onLogin={handleAdminLogin} />} 
          />
          <Route 
            path="/admin/bins" 
            element={adminUser ? <BinManagement /> : <AdminLogin onLogin={handleAdminLogin} />} 
          />
          <Route 
            path="/admin/notifications" 
            element={adminUser ? <Notifications /> : <AdminLogin onLogin={handleAdminLogin} />} 
          />
          <Route 
            path="/admin/analytics" 
            element={adminUser ? <Analytics /> : <AdminLogin onLogin={handleAdminLogin} />} 
          />
          <Route 
            path="/admin/*" 
            element={<AdminLogin onLogin={handleAdminLogin} />} 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default AdminPanel;