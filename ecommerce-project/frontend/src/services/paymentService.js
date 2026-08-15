import api from './api';

export const paymentService = {
  checkoutPayment: async (orderId, paymentToken, amount) => {
    const response = await api.post('/api/payments/charge', { orderId, paymentToken, amount });
    return response.data;
  },
};
