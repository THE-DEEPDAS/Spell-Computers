import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const isAuthAttempt =
      url.includes('/users/login') ||
      url.includes('/users/admin/login') ||
      url.includes('/users/send-signup-otp') ||
      url.includes('/users/verify-signup-otp') ||
      url.includes('/users/forgot-password') ||
      url.includes('/users/reset-password');

    if (status === 401 && !isAuthAttempt) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export const productAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (category, params) => api.get(`/products/category/${category}`, { params }),
  getFeatured: () => api.get('/products/featured'),
  search: (query) => api.get('/products', { params: { search: query } }),
  create: (productData) => api.post('/products', productData),
  update: (id, productData) => api.put(`/products/${id}`, productData),
  remove: (id) => api.delete(`/products/${id}`),
  toggleListing: (id, isListed) => api.patch(`/products/${id}/listing`, { isListed }),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/products/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const orderAPI = {
  getAll: () => api.get('/orders'),
  getMyOrders: () => api.get('/orders/my-orders'),
  create: (orderData) => api.post('/orders', orderData),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, payload) =>
    api.put(`/orders/${id}`, typeof payload === 'string' ? { status: payload } : payload),
};

export const userAPI = {
  adminStatus: () => api.get('/users/admin-status'),
  sendSignupOtp: (data) => api.post('/users/send-signup-otp', data),
  verifySignupOtp: (data) => api.post('/users/verify-signup-otp', data),
  login: (credentials) => api.post('/users/login', credentials),
  adminLogin: (credentials) => api.post('/users/admin/login', credentials),
  forgotPassword: (email) => api.post('/users/forgot-password', { email }),
  resetPassword: (data) => api.post('/users/reset-password', data),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
  changePassword: (data) => api.put('/users/change-password', data),
};

export const contactAPI = {
  submit: (contactData) => api.post('/contact', contactData),
  getAll: () => api.get('/contact'),
  updateStatus: (id, status) => api.patch(`/contact/${id}`, { status }),
  subscribeNewsletter: (email) => api.post('/contact/newsletter', { email }),
  getSubscribers: () => api.get('/contact/newsletter'),
};

export const paymentAPI = {
  getMethods: () => api.get('/payments/methods'),
  createOrder: (data) => api.post('/payments/create-order', data),
  verifyPayment: (data) => api.post('/payments/verify-payment', data),
};

export default api;
