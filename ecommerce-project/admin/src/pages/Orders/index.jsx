import React from 'react';

export default function Orders() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Orders & Fulfillment</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Fulfill orders, check payment status, and assign shipping tracking references.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Orders list is currently empty.</p>
      </div>
    </div>
  );
}
