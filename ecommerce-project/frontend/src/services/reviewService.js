import api from './api';

export const reviewService = {
  createReview: async (productId, rating, comment) => {
    const response = await api.post('/api/reviews', { productId, rating, comment });
    return response.data;
  },

  getProductReviews: async (productId) => {
    const response = await api.get(`/api/reviews/product/${productId}`);
    return response.data;
  },
};
