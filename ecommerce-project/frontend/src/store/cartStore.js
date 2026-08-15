import { create } from 'zustand';
import axios from 'axios';

export const useCartStore = create((set, get) => ({
  cart: null,
  loading: false,
  error: null,

  fetchCart: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get('/api/carts');
      set({ cart: response.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to fetch cart', loading: false });
    }
  },

  addToCart: async (productId, variantId, quantity = 1) => {
    set({ loading: true });
    try {
      await axios.post('/api/carts/add', { productId, variantId, quantity });
      // Refresh cart state
      await get().fetchCart();
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to add item to cart', loading: false });
    }
  },

  updateQuantity: async (itemId, quantity) => {
    set({ loading: true });
    try {
      await axios.put(`/api/carts/items/${itemId}`, { quantity });
      await get().fetchCart();
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to update item quantity', loading: false });
    }
  },

  removeItem: async (itemId) => {
    set({ loading: true });
    try {
      await axios.delete(`/api/carts/items/${itemId}`);
      await get().fetchCart();
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to remove item from cart', loading: false });
    }
  },

  getCartTotal: () => {
    const cart = get().cart;
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((sum, item) => sum + Number(item.ProductVariant?.price || 0) * item.quantity, 0);
  },

  getCartCount: () => {
    const cart = get().cart;
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  }
}));
