import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Categories from './pages/Categories';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import NotFound from './pages/NotFound';

import { useAuthStore } from './store/authStore';
import { useCartStore } from './store/cartStore';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash.replace('#', '') || '/');
  const { user } = useAuthStore();
  const { fetchCart } = useCartStore();

  useEffect(() => {
    const handleHashChange = () => {
      const path = window.location.hash.replace('#', '') || '/';
      setCurrentPath(path);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user, fetchCart]);

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  // Route resolver helper
  const renderPage = () => {
    if (currentPath === '/') return <Home onNavigate={navigate} />;
    if (currentPath.startsWith('/products')) return <Products onNavigate={navigate} />;
    if (currentPath === '/categories') return <Categories onNavigate={navigate} />;
    if (currentPath === '/cart') return <Cart onNavigate={navigate} />;
    if (currentPath === '/checkout') return <Checkout onNavigate={navigate} />;
    if (currentPath === '/orders') return <Orders onNavigate={navigate} />;
    if (currentPath === '/wishlist') return <Wishlist onNavigate={navigate} />;
    if (currentPath === '/profile') return <Profile onNavigate={navigate} />;
    if (currentPath === '/login') return <Login onNavigate={navigate} />;
    if (currentPath === '/register') return <Register onNavigate={navigate} />;
    if (currentPath === '/forgot-password') return <ForgotPassword onNavigate={navigate} />;

    // Dynamic Route Resolving
    if (currentPath.startsWith('/product/')) {
      const id = currentPath.split('/')[2];
      return <ProductDetails productId={id} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/payment')) {
      // parse ?orderId=X
      const query = currentPath.split('?')[1] || '';
      const orderId = new URLSearchParams(query).get('orderId');
      return <Payment orderId={orderId} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/order-success')) {
      const query = currentPath.split('?')[1] || '';
      const orderId = new URLSearchParams(query).get('orderId');
      return <OrderSuccess orderId={orderId} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/order/')) {
      const id = currentPath.split('/')[2];
      return <OrderDetails orderId={id} onNavigate={navigate} />;
    }

    return <NotFound onNavigate={navigate} />;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onNavigate={navigate} currentPath={currentPath} />
      
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
