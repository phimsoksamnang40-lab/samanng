import React from 'react';

export default function Filter({ categories, selectedCategory, minPrice, maxPrice, sortBy, onFilterChange }) {
  return (
    <div className="glass-card" style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '24px',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 24px',
      marginBottom: '32px'
    }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
        {/* Category Filter */}
        <select 
          value={selectedCategory || ''} 
          onChange={(e) => onFilterChange('categoryId', e.target.value || null)}
          className="form-input"
          style={{ width: '180px', height: '40px', padding: '0 12px' }}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        {/* Price Inputs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input 
            type="number" 
            placeholder="Min Price" 
            className="form-input" 
            value={minPrice || ''}
            onChange={(e) => onFilterChange('minPrice', e.target.value || null)}
            style={{ width: '100px', height: '40px' }}
          />
          <span style={{ color: 'var(--text-muted)' }}>-</span>
          <input 
            type="number" 
            placeholder="Max Price" 
            className="form-input" 
            value={maxPrice || ''}
            onChange={(e) => onFilterChange('maxPrice', e.target.value || null)}
            style={{ width: '100px', height: '40px' }}
          />
        </div>
      </div>

      {/* Sort selection */}
      <div>
        <select 
          value={sortBy || 'createdAt'} 
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          className="form-input"
          style={{ width: '180px', height: '40px', padding: '0 12px' }}
        >
          <option value="createdAt">New Arrivals</option>
          <option value="price">Price: Low to High</option>
          <option value="name">Alphabetical</option>
        </select>
      </div>
    </div>
  );
}
