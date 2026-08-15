import api from './api';

export const userService = {
  getProfile: async () => {
    const response = await api.get('/api/users/profile');
    return response.data;
  },

  updateProfile: async (name, phone) => {
    const response = await api.put('/api/users/profile', { name, phone });
    return response.data;
  },

  getAddresses: async () => {
    const response = await api.get('/api/users/addresses');
    return response.data;
  },

  addAddress: async (addressData) => {
    const response = await api.post('/api/users/addresses', addressData);
    return response.data;
  },
};
