import React, { useState, useEffect } from 'react';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const WasteAnalytics = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [loading, setLoading] = useState(true);

  // Mock data - in a real app, this would come from your API
  const [data, setData] = useState({
    collectionData: [],
    wasteTypeData: [],
    userActivityData: [],
    co2SavingsData: []
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      // Generate mock data based on time range
      let collectionData, wasteTypeData, userActivityData, co2SavingsData;
      
      if (timeRange === 'week') {
        collectionData = {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            {
              label: 'Organic (kg)',
              data: [120, 190, 150, 180, 220, 300, 250],
              backgroundColor: '#8BC34A',
            },
            {
              label: 'Recyclable (kg)',
              data: [80, 110, 90, 120, 140, 180, 160],
              backgroundColor: '#2196F3',
            },
            {
              label: 'Hazardous (kg)',
              data: [10, 15, 12, 18, 20, 25, 22],
              backgroundColor: '#FF9800',
            }
          ]
        };
      } else if (timeRange === 'month') {
        collectionData = {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [
            {
              label: 'Organic (kg)',
              data: [850, 920, 780, 950],
              backgroundColor: '#8BC34A',
            },
            {
              label: 'Recyclable (kg)',
              data: [620, 680, 590, 720],
              backgroundColor: '#2196F3',
            },
            {
              label: 'Hazardous (kg)',
              data: [80, 95, 75, 100],
              backgroundColor: '#FF9800',
            }
          ]
        };
      } else {
        collectionData = {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            {
              label: 'Organic (kg)',
              data: [3400, 3680, 3120, 3800, 4100, 3950],
              backgroundColor: '#8BC34A',
            },
            {
              label: 'Recyclable (kg)',
              data: [2480, 2720, 2360, 2880, 3200, 3100],
              backgroundColor: '#2196F3',
            },
            {
              label: 'Hazardous (kg)',
              data: [320, 380, 300, 400, 450, 420],
              backgroundColor: '#FF9800',
            }
          ]
        };
      }

      wasteTypeData = {
        labels: ['Organic', 'Recyclable', 'Hazardous'],
        datasets: [
          {
            data: [55, 35, 10],
            backgroundColor: ['#8BC34A', '#2196F3', '#FF9800'],
          },
        ],
      };

      userActivityData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Active Users',
            data: [120, 150, 140, 180, 220, 300, 250],
            borderColor: '#2196F3',
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            tension: 0.4
          }
        ]
      };

      co2SavingsData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [
          {
            label: 'CO2 Saved (kg)',
            data: [120, 150, 130, 180],
            borderColor: '#4CAF50',
            backgroundColor: 'rgba(76, 175, 80, 0.1)',
            tension: 0.4
          }
        ]
      };

      setData({
        collectionData,
        wasteTypeData,
        userActivityData,
        co2SavingsData
      });
      
      setLoading(false);
    }, 800);
  }, [timeRange]);

  const collectionOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Waste Collection by Type',
      },
    },
  };

  const wasteTypeOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
      title: {
        display: true,
        text: 'Waste Distribution',
      },
    },
  };

  const userActivityOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'User Activity',
      },
    },
  };

  const co2SavingsOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'CO2 Savings Over Time',
      },
    },
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <h1>Waste Analytics</h1>
          <p>Loading analytics data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>Waste Analytics</h1>
            <p>Detailed insights into waste management operations</p>
          </div>
          <div>
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="form-group"
              style={{ width: 'auto', padding: '0.5rem' }}
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="year">Last Year</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div>
            <Bar data={data.collectionData} options={collectionOptions} />
          </div>
          <div>
            <Pie data={data.wasteTypeData} options={wasteTypeOptions} />
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div>
            <Line data={data.userActivityData} options={userActivityOptions} />
          </div>
          <div>
            <Line data={data.co2SavingsData} options={co2SavingsOptions} />
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Key Metrics</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Waste Collected</h3>
            <div className="value">4,850 kg</div>
            <div style={{ color: '#4CAF50' }}>↑ 12% from last period</div>
          </div>
          <div className="stat-card">
            <h3>Recycling Rate</h3>
            <div className="value">45%</div>
            <div style={{ color: '#4CAF50' }}>↑ 5% from last period</div>
          </div>
          <div className="stat-card">
            <h3>CO2 Saved</h3>
            <div className="value">1,250 kg</div>
            <div style={{ color: '#4CAF50' }}>↑ 8% from last period</div>
          </div>
          <div className="stat-card">
            <h3>User Participation</h3>
            <div className="value">78%</div>
            <div style={{ color: '#4CAF50' }}>↑ 3% from last period</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteAnalytics;