import React, { useState } from 'react';

export default function CheckoutForm({ onSubmit, addresses, loading }) {
  const [selectedAddressId, setSelectedAddressId] = useState(addresses?.[0]?.id || 'new');
  const [newAddress, setNewAddress] = useState({
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    addressType: 'shipping',
    isDefault: false
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedAddressId === 'new') {
      onSubmit({ addressType: 'new', addressData: newAddress });
    } else {
      onSubmit({ addressType: 'existing', addressId: selectedAddressId });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Existing Addresses Select */}
      {addresses && addresses.length > 0 && (
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Select Shipping Address</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {addresses.map(addr => (
              <label key={addr.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="addressId" 
                  value={addr.id} 
                  checked={Number(selectedAddressId) === addr.id}
                  onChange={() => setSelectedAddressId(addr.id)}
                  style={{ accentColor: 'var(--accent-gold)' }}
                />
                <span style={{ fontSize: '14px' }}>
                  {addr.addressLine1}, {addr.city}, {addr.state} {addr.postalCode}
                </span>
              </label>
            ))}
            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', marginTop: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
              <input 
                type="radio" 
                name="addressId" 
                value="new" 
                checked={selectedAddressId === 'new'}
                onChange={() => setSelectedAddressId('new')}
                style={{ accentColor: 'var(--accent-gold)' }}
              />
              <span style={{ fontSize: '14px', fontWeight: 600 }}>Deliver to a new address</span>
            </label>
          </div>
        </div>
      )}

      {/* New Address Fields */}
      {selectedAddressId === 'new' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '18px' }}>Shipping Details</h3>
          
          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Address Line 1</label>
            <input type="text" name="addressLine1" className="form-input" required value={newAddress.addressLine1} onChange={handleInputChange} />
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Address Line 2 (Optional)</label>
            <input type="text" name="addressLine2" className="form-input" value={newAddress.addressLine2} onChange={handleInputChange} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>City</label>
              <input type="text" name="city" className="form-input" required value={newAddress.city} onChange={handleInputChange} />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>State / Region</label>
              <input type="text" name="state" className="form-input" required value={newAddress.state} onChange={handleInputChange} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Postal / ZIP Code</label>
              <input type="text" name="postalCode" className="form-input" required value={newAddress.postalCode} onChange={handleInputChange} />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Country</label>
              <input type="text" name="country" className="form-input" required value={newAddress.country} onChange={handleInputChange} />
            </div>
          </div>
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: 'center' }}>
        {loading ? 'Processing...' : 'Continue to Payment'}
      </button>
    </form>
  );
}
