import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Profile = ({ user }) => {
  const [stats, setStats] = useState(null);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Simulate fetching user stats and badges
    setTimeout(() => {
      const mockStats = {
        totalWasteClassified: 24,
        organicCount: 10,
        recyclableCount: 12,
        hazardousCount: 2,
        totalPoints: user.points || 150,
        level: user.level || 3,
        rank: 15
      };

      const mockBadges = [
        { id: 'first_sort', name: 'First Sort', description: 'Classify your first waste item', earned: true },
        { id: 'eco_warrior', name: 'Eco Warrior', description: 'Classify 50 waste items', earned: false },
        { id: 'recycling_champion', name: 'Recycling Champion', description: 'Recycle 20 items', earned: true },
        { id: 'organic_master', name: 'Organic Master', description: 'Dispose 30 organic waste items', earned: false },
        { id: 'community_hero', name: 'Community Hero', description: 'Earn 500 points', earned: false }
      ];

      setStats(mockStats);
      setBadges(mockBadges);
      setLoading(false);
    }, 500);
  }, [user]);

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <h2>Please login to view your profile</h2>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <h2>Loading profile...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>👤 User Profile</h1>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            borderRadius: '50%', 
            backgroundColor: '#4CAF50', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'white',
            fontSize: '2rem',
            fontWeight: 'bold',
            marginRight: '1rem'
          }}>
            {user.name.charAt(0)}
          </div>
          <div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>Level {stats.level} | {stats.totalPoints} points | Rank #{stats.rank}</p>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <Link to="/face-settings" className="btn" style={{ padding: '0.8rem 1.5rem' }}>
            👤 Face Recognition Settings
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>Your Statistics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
          <div className="card" style={{ padding: '1rem' }}>
            <h4>{stats.totalWasteClassified}</h4>
            <p>Items Classified</p>
          </div>
          <div className="card" style={{ padding: '1rem' }}>
            <h4>{stats.organicCount}</h4>
            <p>Organic Waste</p>
          </div>
          <div className="card" style={{ padding: '1rem' }}>
            <h4>{stats.recyclableCount}</h4>
            <p>Recyclable Waste</p>
          </div>
          <div className="card" style={{ padding: '1rem' }}>
            <h4>{stats.hazardousCount}</h4>
            <p>Hazardous Waste</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Your Badges</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', margin: '1rem 0' }}>
          {badges.map(badge => (
            <div 
              key={badge.id} 
              className="card" 
              style={{ 
                padding: '1rem', 
                textAlign: 'center', 
                opacity: badge.earned ? 1 : 0.5,
                minWidth: '150px'
              }}
            >
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                backgroundColor: badge.earned ? '#4CAF50' : '#9E9E9E', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                margin: '0 auto 0.5rem'
              }}>
                ✓
              </div>
              <h4>{badge.name}</h4>
              <p style={{ fontSize: '0.9rem' }}>{badge.description}</p>
              <p style={{ fontSize: '0.8rem', color: badge.earned ? '#4CAF50' : '#9E9E9E' }}>
                {badge.earned ? 'Earned' : 'Not earned'}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="card">
        <h2>Account Settings</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/face-settings" className="btn" style={{ padding: '0.8rem 1.5rem' }}>
            👤 Face Recognition
          </Link>
          <button className="btn btn-secondary" style={{ padding: '0.8rem 1.5rem' }}>
            🔒 Change Password
          </button>
          <button className="btn btn-secondary" style={{ padding: '0.8rem 1.5rem' }}>
            🗑️ Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;