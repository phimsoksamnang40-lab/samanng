import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  ShoppingBag, 
  FolderTree, 
  ListOrdered, 
  Users, 
  Warehouse, 
  DollarSign, 
  Star, 
  Percent, 
  FileText, 
  Settings as SettingsIcon,
  Store
} from 'lucide-react';

// Pages
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Inventory from './pages/Inventory';
import Payments from './pages/Payments';
import Reviews from './pages/Reviews';
import Coupons from './pages/Coupons';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: ShoppingBag },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'orders', label: 'Orders', icon: ListOrdered },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'inventory', label: 'Inventory', icon: Warehouse },
    { id: 'payments', label: 'Payments', icon: DollarSign },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'coupons', label: 'Coupons', icon: Percent },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const renderActivePage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'products': return <Products />;
      case 'categories': return <Categories />;
      case 'orders': return <Orders />;
      case 'customers': return <Customers />;
      case 'inventory': return <Inventory />;
      case 'payments': return <Payments />;
      case 'reviews': return <Reviews />;
      case 'coupons': return <Coupons />;
      case 'reports': return <Reports />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Sidebar Panel */}
      <aside style={{
        width: 'var(--sidebar-width)',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        padding: '32px 24px',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0
      }}>
        {/* Panel Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          fontWeight: 800,
          color: 'var(--text-primary)',
          marginBottom: '40px',
          letterSpacing: '1px'
        }}>
          <Store size={22} color="var(--accent-gold)" />
          AURA ADMIN
        </div>

        {/* Sidebar Nav items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
          {navigationItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  background: isActive ? 'rgba(255,255,255,0.03)' : 'none',
                  border: 'none',
                  borderRadius: '8px',
                  color: isActive ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  padding: '12px 16px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'var(--transition-smooth)'
                }}
                onMouseOver={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseOut={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer info */}
        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
          <p>Console Version: 1.0.0</p>
          <p>&copy; {new Date().getFullYear()} AURA Inc.</p>
        </div>
      </aside>

      {/* Main View Area */}
      <main style={{
        marginLeft: 'var(--sidebar-width)',
        flexGrow: 1,
        padding: '48px 64px',
        maxWidth: 'calc(100% - var(--sidebar-width))'
      }}>
        {renderActivePage()}
      </main>
    </div>
  );
}
