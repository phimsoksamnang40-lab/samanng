import axios from 'axios';

// Configure basic Axios defaults
axios.defaults.baseURL = '';
axios.defaults.headers.post['Content-Type'] = 'application/json';

// Fetch token from localStorage on initial setup
const token = localStorage.getItem('token');
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Request interceptor to attach JWT token dynamically if available
axios.interceptors.request.use(
  (config) => {
    const activeToken = localStorage.getItem('token');
    if (activeToken) {
      config.headers['Authorization'] = `Bearer ${activeToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to catch unauthorized errors globally
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear local storage and redirect if token expired
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default axios;
