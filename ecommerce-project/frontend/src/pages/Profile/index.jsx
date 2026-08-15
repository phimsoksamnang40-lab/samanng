import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import axios from 'axios';

export default function Profile({ onNavigate }) {
  const { user, logout } = useAuthStore();
  const [profileData, setProfileData] = useState({ name: '', phone: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (user) {
      setProfileData({ name: user.name, phone: user.phone || '' });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('/api/users/profile', profileData);
      setMsg('Profile details updated successfully.');
    } catch (err) {
      setMsg('Failed to update profile info.');
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
        <p>Please login to view your profile settings.</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '64px', maxWidth: '600px' }}>
      <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-display)', marginBottom: '32px' }}>Your Profile</h1>
      
      {msg && <p style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>{msg}</p>}

      <div className="glass-card" style={{ padding: '32px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={profileData.name} 
              onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))} 
            />
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Email Address (Non-editable)</label>
            <input 
              type="email" 
              className="form-input" 
              disabled 
              value={user.email} 
              style={{ opacity: 0.6 }}
            />
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Contact Phone</label>
            <input 
              type="text" 
              className="form-input" 
              value={profileData.phone} 
              onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))} 
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', alignItems: 'center' }}>
            <button type="submit" className="btn-primary">Save Changes</button>
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={() => { logout(); onNavigate('/login'); }}
              style={{ color: 'red', borderColor: 'rgba(255,0,0,0.2)' }}
            >
              Logout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
