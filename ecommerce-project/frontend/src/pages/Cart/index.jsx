import React, { useEffect } from 'react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import CartItem from '../../components/CartItem';
import { ArrowRight, ShoppingBag } from 'lucide-react';

export default function Cart({ onNavigate }) {
  const { cart, loading, fetchCart, getCartTotal } = useCartStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) fetchCart();
  }, [user, fetchCart]);

  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Please login to review your shopping bag.</p>
        <button onClick={() => onNavigate('/login')} className="btn-primary">Go to Login</button>
      </div>
    );
  }

  const isCartEmpty = !cart || !cart.items || cart.items.length === 0;

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-display)', marginBottom: '32px' }}>Shopping Bag</h1>

      {loading && !cart ? (
        <p>Loading your bag...</p>
      ) : isCartEmpty ? (
        <div style={{ textAlign: 'center', padding: '64px 0' }}>
          <ShoppingBag size={48} color="var(--text-muted)" style={{ marginBottom: '16px' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', marginBottom: '24px' }}>Your shopping bag is empty.</p>
          <button onClick={() => onNavigate('/products')} className="btn-primary">Browse Catalog</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '48px', alignItems: 'flex-start' }}>
          {/* Cart Items List */}
          <div>
            {cart.items.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Checkout Summary Card */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '20px', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              <span>Subtotal</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              <span>Shipping</span>
              <span style={{ color: 'var(--accent-gold)' }}>Complimentary</span>
            </div>

            <div style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: '16px',
              marginTop: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 700,
              fontSize: '18px',
              marginBottom: '32px'
            }}>
              <span>Total</span>
              <span style={{ color: 'var(--accent-gold)' }}>${getCartTotal().toFixed(2)}</span>
            </div>

            <button 
              onClick={() => onNavigate('/checkout')} 
              className="btn-primary" 
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Checkout <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
