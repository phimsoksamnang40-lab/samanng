const getInitialUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

const getInitialToken = () => {
  return localStorage.getItem('token') || null;
};

// Create a simple Zustand-like store behavior since Zustand is used
import { create } from 'zustand';
import axios from 'axios';

export const useAuthStore = create((set) => ({
  user: getInitialUser(),
  token: getInitialToken(),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Configure default auth header
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      set({ token, user, loading: false });
      return user;
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Authentication login failed';
      set({ error: errMsg, loading: false });
      throw new Error(errMsg);
    }
  },

  register: async (name, email, password, phone) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post('/api/auth/register', { name, email, password, phone });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      set({ token, user, loading: false });
      return user;
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Registration failed';
      set({ error: errMsg, loading: false });
      throw new Error(errMsg);
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    set({ token: null, user: null, error: null });
  }
}));
