import React, { useEffect, useState } from 'react';
import ProductGrid from '../../components/ProductGrid';
import { useAuthStore } from '../../store/authStore';
import axios from 'axios';

export default function Wishlist({ onNavigate }) {
  const { user } = useAuthStore();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const response = await axios.get('/api/users/profile'); // placeholder or custom wishlist call
        // In actual implementation, you call a dedicated wishlist endpoint:
        // const response = await axios.get('/api/users/wishlist');
        // setWishlistItems(response.data.map(item => item.Product));
        setWishlistItems([]); 
      } catch (err) {
        console.error('Failed to load wishlist items', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, [user]);

  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Please login to review your wishlist.</p>
        <button onClick={() => onNavigate('/login')} className="btn-primary">Go to Login</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-display)', marginBottom: '16px' }}>Your Wishlist</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Products saved for future checkouts.</p>

      {wishlistItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--text-muted)' }}>
          <p>Your wishlist is currently empty.</p>
        </div>
      ) : (
        <ProductGrid products={wishlistItems} loading={loading} onNavigate={onNavigate} />
      )}
    </div>
  );
}
