import React, { useState } from 'react';

const Reports = () => {
  const [reportType, setReportType] = useState('collection');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = () => {
    setLoading(true);
    // Simulate report generation
    setTimeout(() => {
      setLoading(false);
      alert('Report generated successfully! In a real application, this would download a PDF or CSV file.');
    }, 1500);
  };

  const reportTypes = [
    { id: 'collection', name: 'Waste Collection Report' },
    { id: 'user', name: 'User Activity Report' },
    { id: 'bin', name: 'Bin Performance Report' },
    { id: 'co2', name: 'CO2 Savings Report' },
    { id: 'financial', name: 'Financial Summary Report' }
  ];

  return (
    <div className="container">
      <div className="card">
        <h1>Reports</h1>
        <p>Generate detailed reports for municipal planning and analysis</p>
      </div>
      
      <div className="card">
        <h2>Generate Report</h2>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
          <div className="form-group">
            <label>Select Report Type:</label>
            <select 
              value={reportType} 
              onChange={(e) => setReportType(e.target.value)}
              style={{ padding: '0.75rem' }}
            >
              {reportTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Date Range:</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                style={{ flex: 1, padding: '0.75rem' }}
              />
              <span style={{ display: 'flex', alignItems: 'center' }}>to</span>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                style={{ flex: 1, padding: '0.75rem' }}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Format:</label>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <label>
                <input type="radio" name="format" value="pdf" defaultChecked /> PDF
              </label>
              <label>
                <input type="radio" name="format" value="csv" /> CSV
              </label>
              <label>
                <input type="radio" name="format" value="xlsx" /> Excel
              </label>
            </div>
          </div>
          
          <button 
            className="btn" 
            onClick={handleGenerateReport}
            disabled={loading}
            style={{ width: '100%', marginTop: '1rem' }}
          >
            {loading ? 'Generating Report...' : 'Generate Report'}
          </button>
        </div>
      </div>
      
      <div className="card">
        <h2>Recent Reports</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Date Generated</th>
                <th>Format</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Monthly Waste Collection Report</td>
                <td>2023-09-01</td>
                <td>PDF</td>
                <td>Completed</td>
                <td>
                  <button className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
                    Download
                  </button>
                </td>
              </tr>
              <tr>
                <td>User Activity Summary</td>
                <td>2023-08-25</td>
                <td>CSV</td>
                <td>Completed</td>
                <td>
                  <button className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
                    Download
                  </button>
                </td>
              </tr>
              <tr>
                <td>Bin Performance Analysis</td>
                <td>2023-08-15</td>
                <td>PDF</td>
                <td>Completed</td>
                <td>
                  <button className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
                    Download
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="card">
        <h2>Scheduled Reports</h2>
        <p>Automatically generate and send reports on a regular schedule</p>
        <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
          <div className="form-group">
            <label>Report:</label>
            <select style={{ padding: '0.75rem', width: '100%' }}>
              <option>Monthly Waste Collection Report</option>
              <option>Weekly User Activity Report</option>
              <option>Daily Bin Status Report</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Frequency:</label>
            <select style={{ padding: '0.75rem', width: '100%' }}>
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Recipients:</label>
            <input 
              type="email" 
              placeholder="Enter email addresses (comma separated)" 
              style={{ padding: '0.75rem', width: '100%' }}
            />
          </div>
          
          <button className="btn" style={{ width: '100%' }}>
            Schedule Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;