import React, { useState, useEffect } from 'react';

const UserManagement = ({ users, setUsers }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('points');

  // Simulate fetching users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockUsers = [
            {
              _id: '1',
              name: 'Green Warrior',
              email: 'green@example.com',
              phone: '+91 9876543210',
              address: 'Main Street, City',
              points: 1250,
              level: 12,
              badges: 8,
              role: 'citizen',
              createdAt: new Date('2023-01-15')
            },
            {
              _id: '2',
              name: 'Eco Hero',
              email: 'eco@example.com',
              phone: '+91 9876543211',
              address: 'Park Road, City',
              points: 1120,
              level: 11,
              badges: 7,
              role: 'citizen',
              createdAt: new Date('2023-02-20')
            },
            {
              _id: '3',
              name: 'Recycle Master',
              email: 'recycle@example.com',
              phone: '+91 9876543212',
              address: 'Market Street, City',
              points: 980,
              level: 10,
              badges: 6,
              role: 'citizen',
              createdAt: new Date('2023-03-10')
            },
            {
              _id: '4',
              name: 'Clean Citizen',
              email: 'clean@example.com',
              phone: '+91 9876543213',
              address: 'Central Avenue, City',
              points: 875,
              level: 9,
              badges: 5,
              role: 'citizen',
              createdAt: new Date('2023-04-05')
            },
            {
              _id: '5',
              name: 'Demo User',
              email: 'demo@example.com',
              phone: '+91 9876543214',
              address: 'User Lane, City',
              points: 150,
              level: 3,
              badges: 2,
              role: 'citizen',
              createdAt: new Date('2023-08-15')
            }
          ];
          setUsers(mockUsers);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load users');
        setLoading(false);
      }
    };

    fetchUsers();
  }, [setUsers]);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortBy === 'points') {
      return b.points - a.points;
    } else if (sortBy === 'level') {
      return b.level - a.level;
    } else if (sortBy === 'badges') {
      return b.badges - a.badges;
    } else {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  const handleResetPassword = (userId) => {
    alert(`Password reset link sent to user ${userId}`);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user._id !== userId));
    }
  };

  if (loading) return <div className="container"><div className="card">Loading users...</div></div>;
  if (error) return <div className="container"><div className="card" style={{ color: 'red' }}>{error}</div></div>;

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>User Management</h1>
            <p>Manage citizens participating in the waste management program</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-group"
              style={{ padding: '0.5rem', width: '200px' }}
            />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="form-group"
              style={{ padding: '0.5rem', width: '150px' }}
            >
              <option value="points">Sort by Points</option>
              <option value="level">Sort by Level</option>
              <option value="badges">Sort by Badges</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h2>User List</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Points</th>
                <th>Level</th>
                <th>Badges</th>
                <th>Member Since</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map(user => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.address}</td>
                  <td>{user.points}</td>
                  <td>{user.level}</td>
                  <td>{user.badges}</td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button 
                      className="btn" 
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                      onClick={() => handleResetPassword(user._id)}
                    >
                      Reset Password
                    </button>
                    <button 
                      className="btn btn-secondary" 
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginLeft: '0.5rem' }}
                      onClick={() => handleDeleteUser(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {sortedUsers.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>No users found matching your search criteria.</p>
          </div>
        )}
      </div>
      
      <div className="card">
        <h2>Statistics</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <div className="value">{users.length}</div>
          </div>
          <div className="stat-card">
            <h3>Active Users</h3>
            <div className="value">{users.filter(u => u.points > 0).length}</div>
          </div>
          <div className="stat-card">
            <h3>Average Points</h3>
            <div className="value">
              {users.length > 0 ? Math.round(users.reduce((sum, user) => sum + user.points, 0) / users.length) : 0}
            </div>
          </div>
          <div className="stat-card">
            <h3>Top Contributor</h3>
            <div className="value">
              {users.length > 0 ? users.reduce((prev, current) => (prev.points > current.points) ? prev : current).name : 'N/A'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;