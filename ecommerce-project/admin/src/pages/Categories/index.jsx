import React from 'react';

export default function Categories() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Category Relations</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage nesting categories slugs and catalogs hierarchies.</p>
      </div>

      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Categories directory is empty.</p>
        <button className="btn-primary">+ Add New Category</button>
      </div>
    </div>
  );
}
