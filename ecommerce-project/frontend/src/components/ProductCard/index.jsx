import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

export default function ProductCard({ product, onNavigate }) {
  const { addToCart } = useCartStore();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    // Default to the first variant if available
    const variantId = product.variants?.[0]?.id || 1;
    addToCart(product.id, variantId, 1);
  };

  const primaryImage = product.images?.find(img => img.isPrimary)?.imageUrl 
    || (product.images?.[0]?.imageUrl)
    || 'https://via.placeholder.com/400';

  return (
    <div 
      className="glass-card" 
      onClick={() => onNavigate(`/product/${product.id}`)}
      style={{
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        padding: 0
      }}
    >
      {/* Product Image */}
      <div style={{
        width: '100%',
        paddingTop: '100%', // 1:1 Aspect Ratio
        position: 'relative',
        background: '#181d28',
      }}>
        <img 
          src={primaryImage} 
          alt={product.name} 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />

        {/* Quick action wishlist overlay */}
        <button 
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(10, 12, 16, 0.7)',
            backdropFilter: 'blur(8px)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)'
          }}
          onClick={(e) => {
            e.stopPropagation();
            // Trigger wishlist addition
          }}
        >
          <Heart size={16} color="var(--text-primary)" />
        </button>
      </div>

      {/* Info Detail Grid */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h4 style={{
          fontSize: '18px',
          color: 'var(--text-primary)',
          marginBottom: '8px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>{product.name}</h4>
        
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '12px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px'
        }}>{product.sku}</p>

        <div style={{
          marginTop: 'auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{
            fontSize: '20px',
            fontWeight: 700,
            fontFamily: 'var(--font-display)',
            color: 'var(--accent-gold)'
          }}>${Number(product.price).toFixed(2)}</span>

          <button 
            onClick={handleAddToCart}
            style={{
              background: 'var(--accent-gold)',
              border: 'none',
              borderRadius: '8px',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-gold-hover)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-gold)'}
          >
            <ShoppingCart size={18} color="#000" />
          </button>
        </div>
      </div>
    </div>
  );
}
