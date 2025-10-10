import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = ({ bins, users }) => {
  const [stats, setStats] = useState({
    totalBins: 0,
    activeBins: 0,
    criticalBins: 0,
    totalUsers: 0,
    activeUsers: 0,
    wasteCollected: 0,
    co2Saved: 0
  });

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    // Calculate stats
    const totalBins = bins.length;
    const activeBins = bins.filter(bin => bin.status === 'active').length;
    const criticalBins = bins.filter(bin => {
      const fillPercentage = (bin.currentLevel / bin.capacity) * 100;
      return fillPercentage > 90;
    }).length;
    
    const totalUsers = users.length;
    const activeUsers = users.filter(user => user.points > 0).length;
    
    setStats({
      totalBins,
      activeBins,
      criticalBins,
      totalUsers,
      activeUsers,
      wasteCollected: Math.floor(Math.random() * 10000), // Simulated data
      co2Saved: Math.floor(Math.random() * 5000) // Simulated data
    });

    // Generate alerts
    const newAlerts = [];
    bins.forEach(bin => {
      const fillPercentage = (bin.currentLevel / bin.capacity) * 100;
      if (fillPercentage > 95) {
        newAlerts.push({
          id: bin._id,
          type: 'critical',
          message: `Bin ${bin.binId} is almost full (${Math.round(fillPercentage)}%)`,
          binId: bin.binId
        });
      } else if (fillPercentage > 80) {
        newAlerts.push({
          id: bin._id,
          type: 'warning',
          message: `Bin ${bin.binId} is getting full (${Math.round(fillPercentage)}%)`,
          binId: bin.binId
        });
      }
    });
    
    // Add some demo alerts if there are no bin alerts
    if (newAlerts.length === 0) {
      newAlerts.push({
        id: 'demo1',
        type: 'warning',
        message: 'Weekly collection schedule updated',
        binId: 'N/A'
      });
    }
    
    setAlerts(newAlerts);
  }, [bins, users]);

  // Chart data
  const barChartData = {
    labels: ['Organic', 'Recyclable', 'Hazardous'],
    datasets: [
      {
        label: 'Waste Collected (kg)',
        data: [3500, 2800, 700],
        backgroundColor: ['#4caf50', '#2196f3', '#ff9800'],
        borderColor: ['#388e3c', '#1976d2', '#f57c00'],
        borderWidth: 1
      },
    ],
  };

  const pieChartData = {
    labels: ['Zone A', 'Zone B', 'Zone C', 'Zone D'],
    datasets: [
      {
        data: [30, 25, 20, 25],
        backgroundColor: ['#4caf50', '#2196f3', '#ff9800', '#9c27b0'],
        borderColor: ['#388e3c', '#1976d2', '#f57c00', '#7b1fa2'],
        borderWidth: 1
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Waste Collection by Type (This Month)',
        font: {
          size: 16
        }
      },
    },
  };

  const pieChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Waste Distribution by Zone',
        font: {
          size: 16
        }
      },
    },
  };

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>📊 Municipal Dashboard</h1>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#555' }}>
          Overview of waste management operations in your city
        </p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🗑️</div>
          <h3>Total Bins</h3>
          <div className="value">{stats.totalBins}</div>
        </div>
        <div className="stat-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⚠️</div>
          <h3>Critical Bins</h3>
          <div className="value" style={{ color: stats.criticalBins > 0 ? '#f44336' : '#4caf50' }}>
            {stats.criticalBins}
          </div>
        </div>
        <div className="stat-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>👥</div>
          <h3>Active Users</h3>
          <div className="value">{stats.activeUsers}</div>
        </div>
        <div className="stat-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🌍</div>
          <h3>Waste Collected</h3>
          <div className="value">{stats.wasteCollected} kg</div>
        </div>
      </div>

      {/* Alerts */}
      <div className="card">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>🔔 System Alerts</span>
          {alerts.length > 0 && (
            <span style={{ 
              backgroundColor: '#f44336', 
              color: 'white', 
              borderRadius: '50%', 
              width: '24px', 
              height: '24px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: '0.8rem'
            }}>
              {alerts.length}
            </span>
          )}
        </h2>
        {alerts.length > 0 ? (
          <div>
            {alerts.map(alert => (
              <div 
                key={alert.id} 
                className={`alert alert-${alert.type}`}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  fontSize: '1.1rem'
                }}
              >
                <div className="alert-icon">
                  {alert.type === 'critical' ? '🔴' : '🟡'}
                </div>
                <div>
                  <strong>{alert.type.toUpperCase()}:</strong> {alert.message}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '2rem', 
            backgroundColor: '#e8f5e9', 
            borderRadius: '8px',
            color: '#4caf50'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
            <h3>No critical alerts at this time</h3>
            <p>All systems are operating normally</p>
          </div>
        )}
      </div>

      {/* Charts */}
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>📈 Analytics Overview</h2>
        <div className="charts-container">
          <div className="card" style={{ padding: '1.5rem' }}>
            <Bar data={barChartData} options={barChartOptions} />
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <Pie data={pieChartData} options={pieChartOptions} />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>⚡ Quick Actions</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/bins" className="btn" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            padding: '1rem 2rem',
            fontSize: '1.1rem'
          }}>
            🗑️ Manage Bins
          </Link>
          <Link to="/analytics" className="btn" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            padding: '1rem 2rem',
            fontSize: '1.1rem'
          }}>
            📊 View Analytics
          </Link>
          <Link to="/users" className="btn" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            padding: '1rem 2rem',
            fontSize: '1.1rem'
          }}>
            👥 Manage Users
          </Link>
          <Link to="/reports" className="btn" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            padding: '1rem 2rem',
            fontSize: '1.1rem'
          }}>
            📋 Generate Reports
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;