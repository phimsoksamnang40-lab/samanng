import React from 'react';

export default function Reports() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Sales Reports</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Review revenue charts, product performance metrics, and inventory turnover sheets.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Report data generation is pending...</p>
      </div>
    </div>
  );
}
