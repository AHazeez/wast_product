import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [bins, setBins] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Simulate fetching data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate API calls
        setTimeout(() => {
          // Mock users data
          const mockUsers = [
            {
              _id: '1',
              name: 'Demo User',
              email: 'demo@example.com',
              points: 150,
              level: 3,
              badges: ['first_sort'],
              role: 'citizen'
            },
            {
              _id: '2',
              name: 'Municipal Admin',
              email: 'admin@municipal.gov',
              points: 0,
              level: 1,
              badges: [],
              role: 'municipal'
            },
            {
              _id: '3',
              name: 'John Citizen',
              email: 'john@example.com',
              points: 75,
              level: 2,
              badges: ['recycler'],
              role: 'citizen'
            }
          ];

          // Mock bins data
          const mockBins = [
            {
              _id: '1',
              binId: 'BIN-001',
              location: { address: 'Main Street & 1st Ave' },
              capacity: 100,
              currentLevel: 45,
              wasteType: 'organic',
              status: 'active',
              lastEmptied: new Date(Date.now() - 24 * 60 * 60 * 1000)
            },
            {
              _id: '2',
              binId: 'BIN-002',
              location: { address: 'Park Plaza' },
              capacity: 150,
              currentLevel: 145,
              wasteType: 'recyclable',
              status: 'active',
              lastEmptied: new Date(Date.now() - 12 * 60 * 60 * 1000)
            },
            {
              _id: '3',
              binId: 'BIN-003',
              location: { address: 'City Hall' },
              capacity: 80,
              currentLevel: 75,
              wasteType: 'hazardous',
              status: 'active',
              lastEmptied: new Date(Date.now() - 48 * 60 * 60 * 1000)
            }
          ];

          // Mock notifications data
          const mockNotifications = [
            {
              _id: '1',
              type: 'bin_full',
              binId: 'BIN-002',
              location: { address: 'Park Plaza' },
              wasteType: 'recyclable',
              currentLevel: 145,
              capacity: 150,
              fillPercentage: 97,
              timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
              status: 'pending'
            },
            {
              _id: '2',
              type: 'waste_disposed',
              wasteType: 'organic',
              confidence: 92,
              timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
              status: 'processed'
            }
          ];

          setUsers(mockUsers);
          setBins(mockBins);
          setNotifications(mockNotifications);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getFillPercentage = (bin) => {
    return Math.round((bin.currentLevel / bin.capacity) * 100);
  };

  const getFillStatus = (percentage) => {
    if (percentage >= 90) return 'critical';
    if (percentage >= 75) return 'warning';
    return 'normal';
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'bin_full': return '🚨';
      case 'waste_disposed': return '♻️';
      default: return 'ℹ️';
    }
  };

  const getNotificationTitle = (notification) => {
    switch(notification.type) {
      case 'bin_full': 
        return `Bin ${notification.binId} is ${notification.fillPercentage}% full`;
      case 'waste_disposed': 
        return `${notification.wasteType} waste disposed`;
      default: 
        return 'New notification';
    }
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification._id === id 
          ? { ...notification, status: 'read' } 
          : notification
      )
    );
  };

  if (loading) return <div className="container"><div className="card">Loading dashboard...</div></div>;
  if (error) return <div className="container"><div className="card" style={{ color: 'red' }}>{error}</div></div>;

  return (
    <div className="container">
      <div className="card">
        <h1>🔧 Admin Dashboard</h1>
        <p>Manage users, bins, and monitor system notifications</p>
      </div>

      {/* Tab Navigation */}
      <div className="card">
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <button 
            className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Users Management
          </button>
          <button 
            className={`btn ${activeTab === 'bins' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('bins')}
          >
            🗑️ Bin Management
          </button>
          <button 
            className={`btn ${activeTab === 'notifications' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('notifications')}
          >
            🔔 Notifications
          </button>
          <button 
            className={`btn ${activeTab === 'analytics' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('analytics')}
          >
            📊 Analytics
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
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
                    <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Badges</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id}>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.name}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.email}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                        <span className={`badge ${user.role === 'municipal' ? 'badge-warning' : 'badge-info'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.points}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>{user.level}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                        {user.badges.map((badge, index) => (
                          <span key={index} className="badge badge-success" style={{ marginRight: '0.5rem' }}>
                            {badge}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Bins Tab */}
        {activeTab === 'bins' && (
          <div>
            <h2>🗑️ Bin Management</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
              {bins.map(bin => {
                const fillPercentage = getFillPercentage(bin);
                const fillStatus = getFillStatus(fillPercentage);
                
                return (
                  <div 
                    key={bin._id} 
                    className="card"
                    style={{ 
                      borderLeft: `5px solid ${
                        fillStatus === 'critical' ? '#f44336' : 
                        fillStatus === 'warning' ? '#ff9800' : '#4CAF50'
                      }`
                    }}
                  >
                    <h4>{bin.binId}</h4>
                    <p><strong>Location:</strong> {bin.location.address}</p>
                    <p><strong>Waste Type:</strong> {bin.wasteType.charAt(0).toUpperCase() + bin.wasteType.slice(1)}</p>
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
                          backgroundColor: fillStatus === 'critical' ? '#f44336' : 
                                         fillStatus === 'warning' ? '#ff9800' : '#4CAF50',
                          transition: 'width 0.3s ease'
                        }}
                      />
                    </div>
                    
                    <div style={{ 
                      padding: '8px', 
                      borderRadius: '4px', 
                      backgroundColor: 
                        fillStatus === 'critical' ? '#ffebee' : 
                        fillStatus === 'warning' ? '#fff3e0' : '#e8f5e8',
                      color: 
                        fillStatus === 'critical' ? '#c62828' : 
                        fillStatus === 'warning' ? '#ef6c00' : '#2e7d32',
                      fontWeight: '500',
                      textAlign: 'center',
                      marginBottom: '1rem'
                    }}>
                      {fillStatus === 'critical' ? '🚨 CRITICAL - Empty immediately!' : 
                       fillStatus === 'warning' ? '⚠️ WARNING - Will be full soon' : 
                       '✅ Normal - Sufficient capacity'}
                    </div>
                    
                    <p><strong>Last Emptied:</strong> {new Date(bin.lastEmptied).toLocaleDateString()}</p>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                      <button className="btn btn-success" style={{ flex: 1 }}>
                        Mark as Emptied
                      </button>
                      <button className="btn btn-secondary" style={{ flex: 1 }}>
                        Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div>
            <h2>🔔 System Notifications</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {notifications.length === 0 ? (
                <p>No notifications at this time.</p>
              ) : (
                notifications.map(notification => (
                  <div 
                    key={notification._id} 
                    className="card"
                    style={{ 
                      borderLeft: `5px solid ${notification.type === 'bin_full' ? '#f44336' : '#2196f3'}`,
                      opacity: notification.status === 'read' ? 0.7 : 1
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ margin: '0 0 0.5rem 0' }}>
                          {getNotificationIcon(notification.type)} {getNotificationTitle(notification)}
                        </h3>
                        <p style={{ margin: '0.5rem 0', color: '#666' }}>
                          {notification.type === 'bin_full' 
                            ? `Bin at ${notification.location.address} needs immediate attention. Waste type: ${notification.wasteType}`
                            : `Citizen disposed ${notification.wasteType} waste with ${notification.confidence}% confidence`}
                        </p>
                        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#999' }}>
                          {new Date(notification.timestamp).toLocaleString()}
                        </p>
                      </div>
                      {notification.status !== 'read' && (
                        <button 
                          onClick={() => markNotificationAsRead(notification._id)}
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
                ))
              )}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div>
            <h2>📊 System Analytics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>👥</div>
                <h3>{users.length}</h3>
                <p>Registered Users</p>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>🗑️</div>
                <h3>{bins.length}</h3>
                <p>Total Bins</p>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>🚨</div>
                <h3>{bins.filter(bin => getFillPercentage(bin) >= 90).length}</h3>
                <p>Critical Bins</p>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>🔔</div>
                <h3>{notifications.filter(n => n.status !== 'read').length}</h3>
                <p>Unread Notifications</p>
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
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;