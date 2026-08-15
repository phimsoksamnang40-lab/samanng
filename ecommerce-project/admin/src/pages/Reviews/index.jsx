import React from 'react';

export default function Reviews() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Reviews Moderation</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Moderate submitted ratings and customer review comments.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>No review moderations required.</p>
      </div>
    </div>
  );
}
