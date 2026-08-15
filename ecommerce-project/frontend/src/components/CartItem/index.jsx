import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCartStore();

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const productImg = item.Product?.images?.[0]?.imageUrl || 'https://via.placeholder.com/150';

  return (
    <div className="glass-card" style={{
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      padding: '16px',
      marginBottom: '16px'
    }}>
      {/* Item Image */}
      <img 
        src={productImg} 
        alt={item.Product?.name} 
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '8px',
          objectFit: 'cover',
          background: '#181d28'
        }}
      />

      {/* Title Details */}
      <div style={{ flexGrow: 1 }}>
        <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>{item.Product?.name}</h4>
        <p style={{ color: 'var(--accent-gold)', fontSize: '13px', marginBottom: '4px' }}>
          Variant: {item.ProductVariant?.name || 'Standard'}
        </p>
        <span style={{ fontSize: '16px', fontWeight: 600 }}>
          ${Number(item.ProductVariant?.price || 0).toFixed(2)}
        </span>
      </div>

      {/* Quantity Controllers */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button 
          onClick={handleDecrease}
          style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '4px', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifySelf: 'center', cursor: 'pointer' }}
        >
          <Minus size={14} color="var(--text-primary)" style={{ margin: 'auto' }} />
        </button>
        <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
        <button 
          onClick={handleIncrease}
          style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '4px', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifySelf: 'center', cursor: 'pointer' }}
        >
          <Plus size={14} color="var(--text-primary)" style={{ margin: 'auto' }} />
        </button>
      </div>

      {/* Delete trigger */}
      <button 
        onClick={() => removeItem(item.id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
      >
        <Trash2 size={18} color="var(--text-muted)" />
      </button>
    </div>
  );
}
