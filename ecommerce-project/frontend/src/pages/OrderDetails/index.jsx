import React, { useEffect } from 'react';
import { useOrderStore } from '../../store/orderStore';
import { ArrowLeft } from 'lucide-react';

export default function OrderDetails({ orderId, onNavigate }) {
  const { selectedOrder, fetchOrderById, loading } = useOrderStore();

  useEffect(() => {
    if (orderId) fetchOrderById(orderId);
  }, [orderId, fetchOrderById]);

  if (loading) return <div className="container" style={{ paddingTop: '64px' }}>Loading order details...</div>;
  if (!selectedOrder) return <div className="container" style={{ paddingTop: '64px', color: 'red' }}>Error: Order details not found.</div>;

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <button onClick={() => onNavigate('/orders')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <ArrowLeft size={16} /> Back to Orders
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '48px', alignItems: 'flex-start' }}>
        {/* Main Details column */}
        <div>
          <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Order Items</h2>
            {selectedOrder.items?.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '20px', padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '16px' }}>{item.Product?.name}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Variant: {item.ProductVariant?.name || 'Standard'}</p>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Quantity: {item.quantity}</p>
                </div>
                <span style={{ fontSize: '16px', fontWeight: 600 }}>${(Number(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Status Tracker column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Fulfillment Status</h3>
            <p style={{ textTransform: 'uppercase', color: 'var(--accent-gold)', fontWeight: 600, fontSize: '14px', marginBottom: '8px' }}>
              {selectedOrder.status}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
              Payment status: <strong>{selectedOrder.paymentStatus}</strong>
            </p>
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Order pricing</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              <span>Total Price</span>
              <span style={{ fontWeight: 600, color: 'var(--accent-gold)' }}>${Number(selectedOrder.totalAmount).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
