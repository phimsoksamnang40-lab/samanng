import React from 'react';
import { ShoppingBag, Heart, User, LogOut, Menu } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';

export default function Navbar({ onNavigate, currentPath }) {
  const { user, logout } = useAuthStore();
  const { getCartCount } = useCartStore();

  const handleLogout = () => {
    logout();
    onNavigate('/login');
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(10, 12, 16, 0.8)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '16px 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Brand Logo */}
        <a href="#home" onClick={() => onNavigate('/')} style={{
          fontFamily: 'var(--font-display)',
          fontSize: '28px',
          fontWeight: 800,
          color: 'var(--text-primary)',
          letterSpacing: '2px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          AURA <span style={{ color: 'var(--accent-gold)', fontSize: '8px', verticalAlign: 'super' }}>●</span>
        </a>

        {/* Navigation links */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <a href="#products" onClick={() => onNavigate('/products')} style={{
            color: currentPath === '/products' ? 'var(--accent-gold)' : 'var(--text-secondary)',
            fontWeight: 500
          }}>Collections</a>
          <a href="#categories" onClick={() => onNavigate('/categories')} style={{
            color: currentPath === '/categories' ? 'var(--accent-gold)' : 'var(--text-secondary)',
            fontWeight: 500
          }}>Categories</a>
        </div>

        {/* Icons Action Grid */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <a href="#wishlist" onClick={() => onNavigate('/wishlist')} style={{ position: 'relative' }}>
            <Heart size={20} color="var(--text-secondary)" />
          </a>
          <a href="#cart" onClick={() => onNavigate('/cart')} style={{ position: 'relative', display: 'flex' }}>
            <ShoppingBag size={20} color="var(--text-secondary)" />
            {getCartCount() > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: 'var(--accent-gold)',
                color: '#000',
                borderRadius: '50%',
                width: '16px',
                height: '16px',
                fontSize: '10px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>{getCartCount()}</span>
            )}
          </a>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <a href="#profile" onClick={() => onNavigate('/profile')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={20} color="var(--accent-gold)" />
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{user.name.split(' ')[0]}</span>
              </a>
              <button onClick={handleLogout} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}>
                <LogOut size={20} color="var(--text-muted)" />
              </button>
            </div>
          ) : (
            <a href="#login" onClick={() => onNavigate('/login')} className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
              Login
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
