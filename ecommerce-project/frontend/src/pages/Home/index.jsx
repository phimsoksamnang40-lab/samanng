import React, { useEffect } from 'react';
import ProductGrid from '../../components/ProductGrid';
import { useProductStore } from '../../store/productStore';

export default function Home({ onNavigate }) {
  const { products, loading, fetchProducts } = useProductStore();

  useEffect(() => {
    // Fetch top 4 featured products for landing view
    fetchProducts({ limit: 4 });
  }, [fetchProducts]);

  return (
    <div>
      {/* Premium Hero Banner */}
      <section style={{
        padding: '120px 0',
        background: 'radial-gradient(circle at 50% 50%, var(--bg-tertiary) 0%, var(--bg-primary) 100%)',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '64px'
      }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <span style={{
            color: 'var(--accent-gold)',
            textTransform: 'uppercase',
            letterSpacing: '3px',
            fontSize: '12px',
            fontWeight: 700,
            display: 'block',
            marginBottom: '16px'
          }}>Aura Design House</span>
          
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '56px',
            fontWeight: 800,
            lineHeight: '1.15',
            marginBottom: '24px',
            background: 'linear-gradient(to right, #f3f4f6, #9ca3af)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Simplicity & Refined Aesthetics</h1>
          
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '18px',
            marginBottom: '40px',
            lineHeight: '1.6'
          }}>
            Explore our curated catalog of modern home tech accessories and custom organic wear designed for premium comfort.
          </p>

          <button onClick={() => onNavigate('/products')} className="btn-primary" style={{ padding: '16px 36px', borderRadius: '30px' }}>
            Shop Collections
          </button>
        </div>
      </section>

      {/* Featured Collections Section */}
      <section className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <h2 style={{ fontSize: '32px', fontFamily: 'var(--font-display)' }}>Featured Curations</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Selected items for the modern aesthetic</p>
          </div>
          <a href="#collections" onClick={() => onNavigate('/products')} style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
            View All &rarr;
          </a>
        </div>

        <ProductGrid products={products} loading={loading} onNavigate={onNavigate} />
      </section>
    </div>
  );
}
