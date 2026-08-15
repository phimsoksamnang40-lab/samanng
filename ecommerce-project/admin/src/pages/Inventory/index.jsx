import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Inventory() {
  const [inventoryList, setInventoryList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editQty, setEditQty] = useState(0);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/admin/inventory');
      setInventoryList(response.data);
    } catch (err) {
      console.error('Failed to load inventory', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleEditClick = (inv) => {
    setEditingId(inv.id);
    setEditQty(inv.quantity);
  };

  const handleSaveClick = async (invId) => {
    try {
      await axios.put(`/api/admin/inventory/${invId}`, { quantity: Number(editQty) });
      setEditingId(null);
      fetchInventory();
    } catch (err) {
      console.error('Failed to update inventory quantity', err);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Inventory Management</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Track catalog variants stock levels and set reorder alerts.</p>
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-secondary)' }}>Loading inventory records...</p>
      ) : (
        <div className="glass-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Variant Name</th>
                <th>SKU</th>
                <th>Standard Price</th>
                <th>Stock Quantity</th>
                <th>Reorder Limit</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventoryList.map(inv => (
                <tr key={inv.id}>
                  <td>
                    <strong>{inv.ProductVariant?.Product?.name}</strong>
                    <div style={{ fontSize: '12px', color: 'var(--accent-gold)', marginTop: '4px' }}>
                      {inv.ProductVariant?.name}
                    </div>
                  </td>
                  <td>{inv.ProductVariant?.sku}</td>
                  <td>${Number(inv.ProductVariant?.price || 0).toFixed(2)}</td>
                  <td>
                    {editingId === inv.id ? (
                      <input 
                        type="number" 
                        className="form-input" 
                        value={editQty} 
                        onChange={(e) => setEditQty(e.target.value)} 
                        style={{ width: '80px', height: '36px' }}
                      />
                    ) : (
                      <span style={{
                        color: inv.quantity <= inv.reorderLevel ? 'red' : 'inherit',
                        fontWeight: inv.quantity <= inv.reorderLevel ? 700 : 'normal'
                      }}>
                        {inv.quantity}
                      </span>
                    )}
                  </td>
                  <td>{inv.reorderLevel}</td>
                  <td>
                    {editingId === inv.id ? (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn-primary" onClick={() => handleSaveClick(inv.id)} style={{ padding: '4px 10px', fontSize: '12px' }}>Save</button>
                        <button className="btn-secondary" onClick={() => setEditingId(null)} style={{ padding: '4px 10px', fontSize: '12px' }}>Cancel</button>
                      </div>
                    ) : (
                      <button className="btn-secondary" onClick={() => handleEditClick(inv)} style={{ padding: '4px 12px', fontSize: '12px' }}>Edit Stock</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
