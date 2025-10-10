import React, { useState, useEffect } from 'react';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserRank, setCurrentUserRank] = useState(null);

  useEffect(() => {
    // Simulate fetching leaderboard data
    setTimeout(() => {
      const mockLeaderboard = [
        { rank: 1, name: 'Green Warrior', points: 1250, level: 12 },
        { rank: 2, name: 'Eco Hero', points: 1120, level: 11 },
        { rank: 3, name: 'Recycle Master', points: 980, level: 10 },
        { rank: 4, name: 'Clean Citizen', points: 875, level: 9 },
        { rank: 5, name: 'Waste Wizard', points: 760, level: 8 },
        { rank: 6, name: 'Demo User', points: 150, level: 3 },
        { rank: 7, name: 'Environmentalist', points: 720, level: 7 },
        { rank: 8, name: 'Sustainable Sam', points: 650, level: 7 },
        { rank: 9, name: 'Green Giant', points: 540, level: 6 },
        { rank: 10, name: 'Eco Friendly', points: 420, level: 5 }
      ];

      setLeaderboard(mockLeaderboard);
      setCurrentUserRank(mockLeaderboard.find(user => user.name === 'Demo User'));
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <h2>Loading leaderboard...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Community Leaderboard</h2>
        <p>Top contributors to waste management in our community</p>
        
        {currentUserRank && (
          <div style={{ 
            padding: '1rem', 
            backgroundColor: '#e8f5e9', 
            borderRadius: '8px',
            margin: '1rem 0'
          }}>
            <p>Your rank: <strong>#{currentUserRank.rank}</strong> with <strong>{currentUserRank.points}</strong> points</p>
          </div>
        )}
        
        <div style={{ marginTop: '2rem' }}>
          {leaderboard.map((user, index) => (
            <div 
              key={user.rank} 
              style={{ 
                display: 'flex', 
                alignItems: 'center',
                padding: '1rem',
                backgroundColor: user.name === 'Demo User' ? '#e8f5e9' : 'white',
                borderRadius: '8px',
                marginBottom: '0.5rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: index < 3 ? '#4CAF50' : '#9E9E9E',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                marginRight: '1rem'
              }}>
                {user.rank}
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0 }}>{user.name}</h4>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div><strong>{user.points}</strong> points</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Level {user.level}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="card">
        <h3>How Scoring Works</h3>
        <ul style={{ textAlign: 'left' }}>
          <li><strong>Organic waste:</strong> 2 points per item</li>
          <li><strong>Recyclable waste:</strong> 5 points per item</li>
          <li><strong>Hazardous waste:</strong> 10 points per item</li>
          <li><strong>Bonuses:</strong> Additional points for consistent participation</li>
        </ul>
      </div>
    </div>
  );
};

export default Leaderboard;