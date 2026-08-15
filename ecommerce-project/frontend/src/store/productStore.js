import { create } from 'zustand';
import axios from 'axios';

export const useProductStore = create((set) => ({
  products: [],
  totalPages: 1,
  currentPage: 1,
  selectedProduct: null,
  categories: [],
  loading: false,
  error: null,

  fetchProducts: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get('/api/products', { params });
      set({
        products: response.data.products,
        totalPages: response.data.totalPages,
        currentPage: response.data.currentPage,
        loading: false
      });
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to fetch products', loading: false });
    }
  },

  fetchProductById: async (id) => {
    set({ loading: true, error: null, selectedProduct: null });
    try {
      const response = await axios.get(`/api/products/${id}`);
      set({ selectedProduct: response.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to fetch product details', loading: false });
    }
  },

  fetchCategories: async () => {
    set({ loading: true });
    try {
      const response = await axios.get('/api/categories');
      set({ categories: response.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || 'Failed to fetch categories', loading: false });
    }
  }
}));
