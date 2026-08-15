import React, { useEffect, useState } from 'react';
import { useOrderStore } from '../../store/orderStore';
import PaymentForm from '../../components/PaymentForm';
import axios from 'axios';

export default function Payment({ orderId, onNavigate }) {
  const { selectedOrder, fetchOrderById, loading: orderLoading } = useOrderStore();
  const [payLoading, setPayLoading] = useState(false);
  const [payError, setPayError] = useState('');

  useEffect(() => {
    if (orderId) {
      fetchOrderById(orderId);
    }
  }, [orderId, fetchOrderById]);

  const handlePaymentSubmit = async ({ token, amount }) => {
    setPayLoading(true);
    setPayError('');
    try {
      await axios.post('/api/payments/charge', {
        orderId: selectedOrder.id,
        paymentToken: token,
        amount
      });
      // Redirect to success screen upon confirmation
      onNavigate(`/order-success?orderId=${selectedOrder.id}`);
    } catch (err) {
      setPayError(err.response?.data?.error || 'Payment gateway failed to charge card.');
    } finally {
      setPayLoading(false);
    }
  };

  if (orderLoading) {
    return <div className="container" style={{ paddingTop: '64px' }}>Loading payment intent...</div>;
  }

  if (!selectedOrder) {
    return <div className="container" style={{ paddingTop: '64px', color: 'red' }}>Error: Order details not found.</div>;
  }

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      {payError && <div style={{ color: 'red', textAlign: 'center', marginBottom: '24px' }}>{payError}</div>}
      <PaymentForm order={selectedOrder} onSubmit={handlePaymentSubmit} loading={payLoading} />
    </div>
  );
}
