import React, { useEffect, useState } from 'react';
import { useCartStore } from '../../store/cartStore';
import { useOrderStore } from '../../store/orderStore';
import CheckoutForm from '../../components/CheckoutForm';
import axios from 'axios';

export default function Checkout({ onNavigate }) {
  const { cart, getCartTotal } = useCartStore();
  const { createOrder, loading, error } = useOrderStore();
  const [addresses, setAddresses] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(false);

  useEffect(() => {
    const fetchAddresses = async () => {
      setFetchLoading(true);
      try {
        const response = await axios.get('/api/users/addresses');
        setAddresses(response.data);
      } catch (err) {
        console.error('Failed to fetch addresses', err);
      } finally {
        setFetchLoading(false);
      }
    };
    fetchAddresses();
  }, []);

  const handleCheckoutSubmit = async ({ addressType, addressId, addressData }) => {
    try {
      let finalAddressId = addressId;

      // If user filled a new address, create it first
      if (addressType === 'new') {
        const addrResponse = await axios.post('/api/users/addresses', addressData);
        finalAddressId = addrResponse.data.address.id;
      }

      // Create Order
      const order = await createOrder(finalAddressId, finalAddressId);
      
      // Navigate to Payment with Order payload
      onNavigate(`/payment?orderId=${order.id}`);
    } catch (err) {
      console.error('Checkout failed', err);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <h1 style={{ fontSize: '36px', fontFamily: 'var(--font-display)', marginBottom: '32px' }}>Checkout</h1>

      {fetchLoading ? (
        <p>Loading details...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '48px', alignItems: 'flex-start' }}>
          <div>
            {error && <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>}
            <CheckoutForm addresses={addresses} onSubmit={handleCheckoutSubmit} loading={loading} />
          </div>

          {/* Checkout Review column */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '24px' }}>Order Details</h3>
            {cart?.items?.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '12px', color: 'var(--text-secondary)' }}>
                <span>{item.Product?.name} (x{item.quantity})</span>
                <span>${(Number(item.ProductVariant?.price || 0) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: '16px',
              marginTop: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 700
            }}>
              <span>Total Price</span>
              <span style={{ color: 'var(--accent-gold)' }}>${getCartTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
