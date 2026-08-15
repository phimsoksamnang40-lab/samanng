import React from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

export default function OrderSuccess({ orderId, onNavigate }) {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
      <CheckCircle2 size={64} color="var(--accent-gold)" style={{ margin: '0 auto 24px auto' }} />
      
      <h1 style={{ fontSize: '38px', fontFamily: 'var(--font-display)', marginBottom: '16px' }}>Order Confirmed</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '520px', margin: '0 auto 32px auto' }}>
        Thank you for purchasing with AURA! Your order <strong>#{orderId}</strong> is now being processed. An email receipt has been sent.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
        <button onClick={() => onNavigate('/orders')} className="btn-secondary">
          Track Order
        </button>
        <button onClick={() => onNavigate('/')} className="btn-primary">
          Continue Shopping <ShoppingBag size={18} />
        </button>
      </div>
    </div>
  );
}
