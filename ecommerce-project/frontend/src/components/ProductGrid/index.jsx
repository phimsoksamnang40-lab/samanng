import React from 'react';
import ProductCard from '../ProductCard';

export default function ProductGrid({ products, loading, onNavigate }) {
  if (loading) {
    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '32px',
        padding: '32px 0'
      }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card" style={{ height: '380px', animation: 'pulse 1.5s infinite ease-in-out' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', width: '100%', height: '200px', borderRadius: '8px', marginBottom: '16px' }} />
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', height: '24px', width: '80%', borderRadius: '4px', marginBottom: '12px' }} />
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', height: '16px', width: '40%', borderRadius: '4px' }} />
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '64px 0',
        color: 'var(--text-secondary)'
      }}>
        <p style={{ fontSize: '18px' }}>No collections found matching your search parameters.</p>
      </div>
    );
  }

  return (
    <div className="grid-cols-4" style={{ padding: '32px 0' }}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
      ))}
    </div>
  );
}
