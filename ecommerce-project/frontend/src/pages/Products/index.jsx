import React, { useEffect, useState, useCallback } from 'react';
import ProductGrid from '../../components/ProductGrid';
import SearchBar from '../../components/SearchBar';
import Filter from '../../components/Filter';
import { useProductStore } from '../../store/productStore';

export default function Products({ onNavigate }) {
  const { products, totalPages, currentPage, categories, loading, fetchProducts, fetchCategories } = useProductStore();
  const [filters, setFilters] = useState({
    search: '',
    categoryId: null,
    minPrice: null,
    maxPrice: null,
    sortBy: 'createdAt',
    page: 1
  });

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts(filters);
  }, [filters, fetchProducts]);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  }, []);

  const handleSearch = useCallback((query) => {
    setFilters(prev => ({ ...prev, search: query, page: 1 }));
  }, []);

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Store Catalog</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Discover minimalistic and functional designs.</p>
        </div>
        <SearchBar onSearch={handleSearch} />
      </div>

      <Filter 
        categories={categories}
        selectedCategory={filters.categoryId}
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        sortBy={filters.sortBy}
        onFilterChange={handleFilterChange}
      />

      <ProductGrid products={products} loading={loading} onNavigate={onNavigate} />

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '48px' }}>
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button 
              key={idx + 1}
              onClick={() => setFilters(prev => ({ ...prev, page: idx + 1 }))}
              style={{
                background: currentPage === idx + 1 ? 'var(--accent-gold)' : 'var(--bg-tertiary)',
                color: currentPage === idx + 1 ? '#000' : 'var(--text-primary)',
                border: 'none',
                borderRadius: '4px',
                width: '40px',
                height: '40px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
