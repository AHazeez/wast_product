import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

const BinManagement = ({ bins, setBins }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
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
            },
            {
              _id: '4',
              binId: 'BIN-004',
              location: { address: 'Central Market' },
              capacity: 120,
              currentLevel: 115,
              wasteType: 'organic',
              status: 'maintenance',
              lastEmptied: new Date(Date.now() - 6 * 60 * 60 * 1000)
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
    // const socket = io('http://localhost:5000');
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
          if (Math.random() > 0.7 && bin.status === 'active') {
            const increase = Math.floor(Math.random() * 10);
            const newLevel = Math.min(bin.currentLevel + increase, bin.capacity);
            return { ...bin, currentLevel: newLevel };
          }
          return bin;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [setBins]);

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
    setShowAddForm(false);
  };

  const handleMarkEmptied = (binId) => {
    setBins(prevBins => 
      prevBins.map(bin => 
        bin._id === binId 
          ? { ...bin, currentLevel: 0, lastEmptied: new Date() } 
          : bin
      )
    );
  };

  const handleToggleStatus = (binId) => {
    setBins(prevBins => 
      prevBins.map(bin => {
        if (bin._id === binId) {
          const newStatus = bin.status === 'active' ? 'inactive' : 'active';
          return { ...bin, status: newStatus };
        }
        return bin;
      })
    );
  };

  const getFillPercentage = (bin) => {
    return Math.round((bin.currentLevel / bin.capacity) * 100);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'active': return 'status-active';
      case 'inactive': return 'status-inactive';
      case 'maintenance': return 'status-maintenance';
      default: return '';
    }
  };

  if (loading) return <div className="container"><div className="card">Loading bins...</div></div>;
  if (error) return <div className="container"><div className="card" style={{ color: 'red' }}>{error}</div></div>;

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>Bin Management</h1>
            <p>Monitor and manage waste bins across the city</p>
          </div>
          <button 
            className="btn" 
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : 'Add New Bin'}
          </button>
        </div>
        
        {showAddForm && (
          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <h3>Add New Bin</h3>
            <form onSubmit={handleAddBin} style={{ textAlign: 'left', maxWidth: '600px' }}>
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
        )}
      </div>
      
      <div className="card">
        <h2>Bin Status</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Bin ID</th>
                <th>Location</th>
                <th>Waste Type</th>
                <th>Capacity</th>
                <th>Fill Level</th>
                <th>Status</th>
                <th>Last Emptied</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bins.map(bin => {
                const fillPercentage = getFillPercentage(bin);
                const fillColor = fillPercentage > 90 ? '#f44336' : 
                                 fillPercentage > 75 ? '#ff9800' : '#4CAF50';
                
                return (
                  <tr key={bin._id}>
                    <td>{bin.binId}</td>
                    <td>{bin.location.address}</td>
                    <td>
                      <span className={`waste-type ${bin.wasteType}`} style={{ 
                        padding: '0.2rem 0.5rem', 
                        fontSize: '0.8rem'
                      }}>
                        {bin.wasteType}
                      </span>
                    </td>
                    <td>{bin.capacity}L</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{ width: '80px', marginRight: '10px' }}>
                          {bin.currentLevel}L ({fillPercentage}%)
                        </div>
                        <div style={{ 
                          width: '100px', 
                          height: '10px', 
                          backgroundColor: '#eee', 
                          borderRadius: '5px', 
                          overflow: 'hidden'
                        }}>
                          <div 
                            style={{ 
                              height: '100%', 
                              width: `${fillPercentage}%`,
                              backgroundColor: fillColor
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${getStatusClass(bin.status)}`}>
                        {bin.status}
                      </span>
                    </td>
                    <td>{new Date(bin.lastEmptied).toLocaleDateString()}</td>
                    <td>
                      <button 
                        className="btn btn-success" 
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                        onClick={() => handleMarkEmptied(bin._id)}
                      >
                        Mark Emptied
                      </button>
                      <button 
                        className="btn" 
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginLeft: '0.5rem' }}
                        onClick={() => handleToggleStatus(bin._id)}
                      >
                        {bin.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BinManagement;