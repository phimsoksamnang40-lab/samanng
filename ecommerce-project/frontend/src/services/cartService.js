import api from './api';

export const cartService = {
  getCart: async () => {
    const response = await api.get('/api/carts');
    return response.data;
  },

  addToCart: async (productId, variantId, quantity) => {
    const response = await api.post('/api/carts/add', { productId, variantId, quantity });
    return response.data;
  },

  updateQuantity: async (itemId, quantity) => {
    const response = await api.put(`/api/carts/items/${itemId}`, { quantity });
    return response.data;
  },

  removeItem: async (itemId) => {
    const response = await api.delete(`/api/carts/items/${itemId}`);
    return response.data;
  },
};
