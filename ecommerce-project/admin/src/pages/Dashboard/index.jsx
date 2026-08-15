import React, { useState, useEffect } from 'react';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';
import axios from 'axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrdersCount: 0,
    totalCustomersCount: 0,
    activeProductsCount: 0
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const response = await axios.get('/api/admin/stats');
        setStats(response.data);
      } catch (err) {
        console.error('Failed to load dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div style={{ color: 'var(--text-secondary)' }}>Loading dashboard statistics...</div>;

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Dashboard Overview</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome to the AURA Administration Console.</p>
      </div>

      {/* Statistical Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        <div className="stat-box" style={{ position: 'relative' }}>
          <DollarSign size={24} color="var(--accent-gold)" style={{ position: 'absolute', right: '24px', top: '24px' }} />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Sales</span>
          <span style={{ fontSize: '32px', fontWeight: 700, margin: '8px 0', fontFamily: 'var(--font-display)' }}>
            ${Number(stats.totalSales).toFixed(2)}
          </span>
          <span style={{ fontSize: '12px', color: '#10b981' }}>+12.4% from last week</span>
        </div>

        <div className="stat-box" style={{ position: 'relative' }}>
          <ShoppingCart size={24} color="var(--accent-gold)" style={{ position: 'absolute', right: '24px', top: '24px' }} />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Orders</span>
          <span style={{ fontSize: '32px', fontWeight: 700, margin: '8px 0', fontFamily: 'var(--font-display)' }}>
            {stats.totalOrdersCount}
          </span>
          <span style={{ fontSize: '12px', color: '#10b981' }}>+3.2% from last week</span>
        </div>

        <div className="stat-box" style={{ position: 'relative' }}>
          <Users size={24} color="var(--accent-gold)" style={{ position: 'absolute', right: '24px', top: '24px' }} />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Customers</span>
          <span style={{ fontSize: '32px', fontWeight: 700, margin: '8px 0', fontFamily: 'var(--font-display)' }}>
            {stats.totalCustomersCount}
          </span>
          <span style={{ fontSize: '12px', color: '#10b981' }}>+8.1% from last month</span>
        </div>

        <div className="stat-box" style={{ position: 'relative' }}>
          <Package size={24} color="var(--accent-gold)" style={{ position: 'absolute', right: '24px', top: '24px' }} />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Products</span>
          <span style={{ fontSize: '32px', fontWeight: 700, margin: '8px 0', fontFamily: 'var(--font-display)' }}>
            {stats.activeProductsCount}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>4 archived lines</span>
        </div>
      </div>

      {/* Quick Alerts Table */}
      <div className="glass-card">
        <h3 style={{ fontSize: '18px', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>Fulfillment & Catalog Alerts</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Alert Details</th>
              <th>Status</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Inventory level critical for model HP-WNC-BLACK</td>
              <td><span className="status-pill danger">Critical</span></td>
              <td>Just now</td>
            </tr>
            <tr>
              <td>Order #1024 requires carrier shipping tracker assignment</td>
              <td><span className="status-pill warning">Pending</span></td>
              <td>2 mins ago</td>
            </tr>
            <tr>
              <td>System Backup successfully processed</td>
              <td><span className="status-pill success">Success</span></td>
              <td>1 hour ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
