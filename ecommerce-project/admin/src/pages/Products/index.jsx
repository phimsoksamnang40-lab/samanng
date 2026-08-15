import React from 'react';

export default function Products() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Products Manager</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Add, edit, or archive catalog items and variations.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Product curation details list is empty.</p>
        <button className="btn-primary">+ Add New Product</button>
      </div>
    </div>
  );
}
