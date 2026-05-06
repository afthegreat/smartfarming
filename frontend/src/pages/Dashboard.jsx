import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [user, setUser] = useState(null);

  const fetchData = async () => {
    try {
      // Get user context to display explicitly, optional but good for Welcome
      const userRes = await axios.get('http://localhost:3000/api/auth/me');
      setUser(userRes.data.user);

      const res = await axios.get('http://localhost:3000/api/dashboard');
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
    // Poll every 5 seconds for simulated realtime feel
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleIrrigation = async (status) => {
    try {
      await axios.post('http://localhost:3000/api/irrigation/toggle', { status });
      fetchData(); // Refresh UI instantly
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Welcome back, {user?.name || 'Farmer'}! 👋</h1>
      
      <div className="grid dashboard-cards" style={{ marginBottom: '2rem' }}>
        <div className="card glass">
          <div className="card-title">🌱 Soil Moisture</div>
          <div className="card-value">{data.sensor.soil_moisture ? `${data.sensor.soil_moisture}%` : 'N/A'}</div>
          {data.sensor.soil_moisture < 30 && data.sensor.soil_moisture > 0 && 
            <p style={{ color: 'var(--danger)', marginTop: '0.5rem', fontWeight: 500 }}>⚠ Low Moisture</p>
          }
        </div>
        
        <div className="card glass">
          <div className="card-title">🌡 Temperature</div>
          <div className="card-value">{data.sensor.temperature ? `${data.sensor.temperature}°C` : 'N/A'}</div>
        </div>

        <div className="card glass">
          <div className="card-title">💧 Humidity</div>
          <div className="card-value">{data.sensor.humidity ? `${data.sensor.humidity}%` : 'N/A'}</div>
        </div>
      </div>

      <div className="glass" style={{ padding: '2rem' }}>
        <h2>🚿 Irrigation Control</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem' }}>
          <div>
            <div style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Current Status: 
              <span style={{ fontWeight: 'bold', color: data.irrigation.status === 'ON' ? 'var(--primary)' : 'var(--danger)', marginLeft: '0.5rem' }}>
                {data.irrigation.status}
              </span>
            </div>
            {data.irrigation.triggered_by && <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Triggered by: {data.irrigation.triggered_by}</div>}
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn" onClick={() => toggleIrrigation('ON')} disabled={data.irrigation.status === 'ON'}>Turn ON</button>
            <button className="btn btn-danger" onClick={() => toggleIrrigation('OFF')} disabled={data.irrigation.status === 'OFF'}>Turn OFF</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
