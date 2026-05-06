import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/notifications');
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await axios.post(`http://localhost:3000/api/notifications/read/${id}`);
      fetchNotifications(); // Refresh list to reflect read status correctly natively if we want, or just optimize state
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="glass" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>🔔 Notifications</h2>
      <div className="grid" style={{ gap: '0' }}>
        {notifications.map((notif) => (
          <div key={notif.notification_id} className="notification-item" style={{ opacity: notif.is_read ? 0.6 : 1 }}>
            <div>
              <span className={`badge ${notif.type === 'WARNING' ? 'badge-warning' : 'badge-info'}`} style={{ marginRight: '1rem' }}>
                {notif.type}
              </span>
              <span>{notif.message}</span>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                {new Date(notif.createdAt).toLocaleString()}
              </div>
            </div>
            {!notif.is_read && (
              <button 
                className="btn" 
                style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }} 
                onClick={() => markAsRead(notif.notification_id)}>
                Mark Read
              </button>
            )}
          </div>
        ))}
        {notifications.length === 0 && <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No notifications yet.</div>}
      </div>
    </div>
  );
};

export default Notifications;
