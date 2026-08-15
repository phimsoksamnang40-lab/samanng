import React, { useState } from 'react';

export default function PaymentForm({ order, onSubmit, loading }) {
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      token: `tok_stripe_mock_${Math.random().toString(36).substring(2, 10)}`,
      amount: order.totalAmount
    });
  };

  return (
    <div className="glass-card" style={{ maxWidth: '480px', margin: '0 auto' }}>
      <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Payment Integration</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
        Secure payment for Order <strong>#{order.id}</strong> amounting to <strong>${Number(order.totalAmount).toFixed(2)}</strong>.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Cardholder Name</label>
          <input type="text" name="name" className="form-input" required placeholder="John Doe" value={cardDetails.name} onChange={handleInputChange} />
        </div>

        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Card Number</label>
          <input type="text" name="number" className="form-input" required placeholder="4242 •••• •••• 4242" value={cardDetails.number} onChange={handleInputChange} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Expiration Date</label>
            <input type="text" name="expiry" className="form-input" required placeholder="MM/YY" value={cardDetails.expiry} onChange={handleInputChange} />
          </div>
          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>CVC / CVV</label>
            <input type="text" name="cvc" className="form-input" required placeholder="•••" value={cardDetails.cvc} onChange={handleInputChange} />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: 'center', marginTop: '16px' }}>
          {loading ? 'Processing Transaction...' : `Pay $${Number(order.totalAmount).toFixed(2)}`}
        </button>
      </form>
    </div>
  );
}
