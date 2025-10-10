import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

const BinMonitor = ({ bins, setBins }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newBin, setNewBin] = useState({
    binId: '',
    location: { address: '' },
    capacity: '',
    wasteType: 'organic'
  });

  // Simulate fetching bins from API
  useEffect(() => {
    const fetchBins = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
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
              currentLevel: 120,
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
          setBins(mockBins);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load bins');
        setLoading(false);
      }
    };

    fetchBins();
  }, [setBins]);

  // Simulate real-time updates with Socket.IO
  useEffect(() => {
    // In a real app, you would connect to your backend server
    // const socket = io('http://localhost:3003');
    // 
    // socket.on('binUpdate', (updatedBin) => {
    //   setBins(prevBins => 
    //     prevBins.map(bin => bin._id === updatedBin._id ? updatedBin : bin)
    //   );
    // });
    // 
    // return () => socket.disconnect();

    // For demo, we'll simulate updates
    const interval = setInterval(() => {
      setBins(prevBins => 
        prevBins.map(bin => {
          // Randomly update some bins to simulate real-time data
          if (Math.random() > 0.7) {
            const increase = Math.floor(Math.random() * 10);
            const newLevel = Math.min(bin.currentLevel + increase, bin.capacity);
            
            // Check if bin is getting full and send notification
            const fillPercentage = Math.round((newLevel / bin.capacity) * 100);
            if (fillPercentage >= 90 && bin.currentLevel < 90) {
              sendBinFullNotification(bin);
            }
            
            return { ...bin, currentLevel: newLevel };
          }
          return bin;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [setBins]);

  const sendBinFullNotification = async (bin) => {
    try {
      const fillPercentage = Math.round((bin.currentLevel / bin.capacity) * 100);
      
      // In a real implementation, this would send a notification to the municipal system
      console.log(`🚨 MUNICIPAL ALERT: Bin ${bin.binId} at ${bin.location.address} is ${fillPercentage}% full (${bin.wasteType} waste)`);
      
      // Simulate API call to notify municipal system
      // await fetch('http://localhost:3003/api/notifications/bin-full', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     binId: bin.binId,
      //     location: bin.location,
      //     wasteType: bin.wasteType,
      //     currentLevel: bin.currentLevel,
      //     capacity: bin.capacity
      //   })
      // });
    } catch (err) {
      console.error('Failed to send bin full notification:', err);
    }
  };

  const handleAddBin = (e) => {
    e.preventDefault();
    const bin = {
      ...newBin,
      _id: `${bins.length + 1}`,
      currentLevel: 0,
      status: 'active',
      lastEmptied: new Date()
    };
    setBins([...bins, bin]);
    setNewBin({
      binId: '',
      location: { address: '' },
      capacity: '',
      wasteType: 'organic'
    });
  };

  const getFillPercentage = (bin) => {
    return Math.round((bin.currentLevel / bin.capacity) * 100);
  };

  const getFillStatus = (percentage) => {
    if (percentage >= 90) return 'critical';
    if (percentage >= 75) return 'warning';
    return 'normal';
  };

  if (loading) return <div className="container"><div className="card">Loading bins...</div></div>;
  if (error) return <div className="container"><div className="card" style={{ color: 'red' }}>{error}</div></div>;

  return (
    <div className="container">
      <div className="card">
        <h2>Bin Monitoring System</h2>
        <p>Real-time monitoring of waste bin fill levels in your area.</p>
        
        <div style={{ margin: '2rem 0' }}>
          <h3>Add New Bin</h3>
          <form onSubmit={handleAddBin} style={{ textAlign: 'left', maxWidth: '500px' }}>
            <div className="form-group">
              <label>Bin ID:</label>
              <input
                type="text"
                value={newBin.binId}
                onChange={(e) => setNewBin({...newBin, binId: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Location:</label>
              <input
                type="text"
                value={newBin.location.address}
                onChange={(e) => setNewBin({...newBin, location: { address: e.target.value }})}
                required
              />
            </div>
            <div className="form-group">
              <label>Capacity (liters):</label>
              <input
                type="number"
                value={newBin.capacity}
                onChange={(e) => setNewBin({...newBin, capacity: parseInt(e.target.value)})}
                required
              />
            </div>
            <div className="form-group">
              <label>Waste Type:</label>
              <select
                value={newBin.wasteType}
                onChange={(e) => setNewBin({...newBin, wasteType: e.target.value})}
              >
                <option value="organic">Organic</option>
                <option value="recyclable">Recyclable</option>
                <option value="hazardous">Hazardous</option>
              </select>
            </div>
            <button type="submit" className="btn">Add Bin</button>
          </form>
        </div>
      </div>
      
      <div className="card">
        <h3>Bin Status</h3>
        {bins.length === 0 ? (
          <p>No bins found. Add a bin to get started.</p>
        ) : (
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
                    textAlign: 'center'
                  }}>
                    {fillStatus === 'critical' ? '🚨 CRITICAL - Empty immediately!' : 
                     fillStatus === 'warning' ? '⚠️ WARNING - Will be full soon' : 
                     '✅ Normal - Sufficient capacity'}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BinMonitor;