import React from 'react';

export default function Settings() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Store Settings</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage general configurations, currencies, shipping rates, and email transports.</p>
      </div>

      <div className="glass-card" style={{ padding: '32px', maxWidth: '640px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '24px' }}>System Status</h3>
        <p style={{ color: 'var(--text-secondary)' }}>E-Commerce engine is running in development mode.</p>
      </div>
    </div>
  );
}
