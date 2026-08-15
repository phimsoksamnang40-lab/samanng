import React, { useState } from 'react';
import axios from 'axios';

export default function ForgotPassword({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const response = await axios.post('/api/auth/forgot-password', { email });
      setMsg(response.data.message || 'Reset link dispatched.');
    } catch (err) {
      setMsg(err.response?.data?.error || 'Failed to dispatch reset request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '100px', maxWidth: '440px' }}>
      <div className="glass-card" style={{ padding: '40px' }}>
        <h2 style={{ fontSize: '28px', fontFamily: 'var(--font-display)', marginBottom: '8px', textAlign: 'center' }}>Reset Password</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '32px', textAlign: 'center' }}>
          Enter email to request reset credentials.
        </p>

        {msg && <div style={{ color: 'var(--accent-gold)', fontSize: '14px', marginBottom: '16px', textAlign: 'center' }}>{msg}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              required 
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: 'center', marginTop: '8px' }}>
            {loading ? 'Dispatching request...' : 'Send Request'}
          </button>
        </form>

        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '24px', textAlign: 'center' }}>
          Remembered password? <a href="#login" onClick={() => onNavigate('/login')} style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>Login</a>
        </p>
      </div>
    </div>
  );
}
