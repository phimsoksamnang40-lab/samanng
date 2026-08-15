import React, { useEffect } from 'react';
import { useOrderStore } from '../../store/orderStore';
import { useAuthStore } from '../../store/authStore';

export default function Orders({ onNavigate }) {
  const { orders, loading, fetchOrders } = useOrderStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) fetchOrders();
  }, [user, fetchOrders]);

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-display)', marginBottom: '32px' }}>Your Orders</h1>

      {loading ? (
        <p>Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>You haven't placed any orders yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map(order => (
            <div 
              key={order.id} 
              className="glass-card" 
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer'
              }}
              onClick={() => onNavigate(`/order/${order.id}`)}
            >
              <div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Order #{order.id}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                  Placed on: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: 600 }}>${Number(order.totalAmount).toFixed(2)}</span>
                <span style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-color)',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '13px',
                  textTransform: 'uppercase',
                  color: order.status === 'delivered' ? 'lightgreen' : 'var(--accent-gold)'
                }}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
