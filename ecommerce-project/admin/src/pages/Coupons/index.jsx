import React from 'react';

export default function Coupons() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Promo Coupons</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Add, disable, or configure promotional coupon details and discount scales.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Coupon listings is empty.</p>
        <button className="btn-primary">+ Create Promo Coupon</button>
      </div>
    </div>
  );
}
