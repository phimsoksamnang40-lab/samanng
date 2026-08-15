import React from 'react';

export default function Payments() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Payments Ledger</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Review merchant charge logs and process order refunds.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Transaction ledger has no records.</p>
      </div>
    </div>
  );
}
