import React from 'react';

export default function Customers() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Customers Directory</h1>
        <p style={{ color: 'var(--text-secondary)' }}>View client details, log actions, or manage suspension states.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Customer database is empty.</p>
      </div>
    </div>
  );
}
