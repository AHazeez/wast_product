import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

const MunicipalDashboard = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching notifications
    const fetchNotifications = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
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
          setNotifications(mockNotifications);
          setLoading(false);
        }, 1000);
      } catch (err) {
        console.error('Failed to load notifications:', err);
        setLoading(false);
      }
    };

    fetchNotifications();

    // Simulate real-time notifications with Socket.IO
    // const socket = io('http://localhost:3003');
    // 
    // socket.on('municipalNotification', (notification) => {
    //   setNotifications(prev => [notification, ...prev]);
    // });
    // 
    // return () => socket.disconnect();
  }, []);

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification._id === id 
          ? { ...notification, status: 'read' } 
          : notification
      )
    );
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

  const getNotificationMessage = (notification) => {
    switch(notification.type) {
      case 'bin_full': 
        return `Bin at ${notification.location.address} needs immediate attention. Waste type: ${notification.wasteType}`;
      case 'waste_disposed': 
        return `Citizen disposed ${notification.wasteType} waste with ${notification.confidence}% confidence`;
      default: 
        return 'New notification received';
    }
  };

  if (loading) return <div className="container"><div className="card">Loading notifications...</div></div>;

  return (
    <div className="container">
      <div className="card">
        <h1>🏢 Municipal Dashboard</h1>
        <p>Real-time notifications and alerts for waste management operations</p>
      </div>

      <div className="card">
        <h2>🔔 Recent Notifications</h2>
        {notifications.length === 0 ? (
          <p>No notifications at this time.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {notifications.map(notification => (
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
                      {getNotificationMessage(notification)}
                    </p>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#999' }}>
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                  </div>
                  {notification.status !== 'read' && (
                    <button 
                      onClick={() => markAsRead(notification._id)}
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
        )}
      </div>

      <div className="card">
        <h2>📊 System Overview</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>🗑️</div>
            <h3>24</h3>
            <p>Total Bins</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>🚨</div>
            <h3>3</h3>
            <p>Critical Bins</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>♻️</div>
            <h3>142</h3>
            <p>Waste Items Processed</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', margin: '0.5rem 0' }}>✅</div>
            <h3>98%</h3>
            <p>System Uptime</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MunicipalDashboard;