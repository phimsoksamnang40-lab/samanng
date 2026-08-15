import React, { useEffect } from 'react';
import { useProductStore } from '../../store/productStore';

export default function Categories({ onNavigate }) {
  const { categories, loading, fetchCategories } = useProductStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-display)', marginBottom: '16px' }}>Shop by Category</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '48px' }}>
        Browse our catalog structure to find design accessories, minimal tech gear, or luxury organic wearables.
      </p>

      {loading ? (
        <p>Loading catalog categories...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {categories.map(category => (
            <div 
              key={category.id} 
              className="glass-card"
              style={{ padding: '32px', cursor: 'pointer' }}
              onClick={() => onNavigate(`/products?categoryId=${category.id}`)}
            >
              <h3 style={{ fontSize: '24px', marginBottom: '12px', fontFamily: 'var(--font-display)' }}>{category.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                {category.description || 'Curated catalog line item.'}
              </p>

              {/* Render Subcategories */}
              {category.subcategories?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {category.subcategories.map(sub => (
                    <span 
                      key={sub.id} 
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border-color)',
                        padding: '4px 10px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      {sub.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
