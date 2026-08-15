import { create } from 'zustand';
import axios from 'axios';

export const useOrderStore = create((set) => ({
  orders: [],
  selectedOrder: null,
  loading: false,
  error: null,

  fetchOrders: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get('/api/orders');
      set({ orders: response.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to fetch orders', loading: false });
    }
  },

  fetchOrderById: async (id) => {
    set({ loading: true, error: null, selectedOrder: null });
    try {
      const response = await axios.get(`/api/orders/${id}`);
      set({ selectedOrder: response.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to fetch order details', loading: false });
    }
  },

  createOrder: async (shippingAddressId, billingAddressId) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post('/api/orders', {
        shippingAddressId,
        billingAddressId
      });
      set({ loading: false });
      return response.data.order;
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Failed to place order';
      set({ error: errMsg, loading: false });
      throw new Error(errMsg);
    }
  }
}));
