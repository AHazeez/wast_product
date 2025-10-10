import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MunicipalLogin = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  console.log('MunicipalLogin component rendered');

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log('Login form submitted');
    setError('');

    try {
      // Simulate API call to authenticate municipal user
      // In a real app, this would be an actual API call
      if (email === 'admin@municipal.gov' && password === 'admin123') {
        console.log('Valid credentials provided');
        const municipalUser = {
          id: 'municipal-1',
          name: 'Municipal Administrator',
          email: 'admin@municipal.gov',
          role: 'municipal'
        };
        
        onLogin(municipalUser);
        navigate('/municipal-dashboard');
      } else {
        console.log('Invalid credentials provided');
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%', margin: '2rem auto', padding: '2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>🏢 Municipal Login</h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>Sign in to access the municipal dashboard</p>
        
        {error && (
          <div style={{ 
            backgroundColor: '#f8d7da', 
            color: '#721c24', 
            padding: '1rem', 
            borderRadius: '8px', 
            marginBottom: '1rem'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' }}
            />
          </div>
          
          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' }}
            />
          </div>
          
          <button type="submit" className="btn" style={{ width: '100%', padding: '1rem', marginTop: '1.5rem', fontSize: '1rem' }}>
            Sign In
          </button>
        </form>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <p style={{ color: '#666' }}>
            Demo Credentials:<br />
            Email: admin@municipal.gov<br />
            Password: admin123
          </p>
        </div>
      </div>
    </div>
  );
};

export default MunicipalLogin;