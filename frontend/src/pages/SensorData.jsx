import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SensorData = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/sensors');
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="glass" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>📈 Sensor Data Logs</h2>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Moisture (%)</th>
              <th>Temp (°C)</th>
              <th>Humidity (%)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.sensor_id}>
                <td>{new Date(row.createdAt).toLocaleString()}</td>
                <td>{row.soil_moisture}</td>
                <td>{row.temperature}</td>
                <td>{row.humidity}</td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>No records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SensorData;
