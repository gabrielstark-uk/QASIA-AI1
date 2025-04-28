import axios from 'axios';

const API_URL = '/api/admin';

// Token management
const getToken = () => localStorage.getItem('admin_token');
const setToken = (token) => localStorage.setItem('admin_token', token);
const removeToken = () => localStorage.removeItem('admin_token');

// Set auth header for all requests
const authHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Create axios instance with request interceptor
const axiosInstance = axios.create();
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// API service
const adminApi = {
  // Authentication
  login: async (username, password) => {
    try {
      const response = await axios.post(`${API_URL}/login`, { username, password });
      if (response.data.token) {
        setToken(response.data.token);
        
        // Store user data in localStorage as well
        if (response.data.user) {
          localStorage.setItem('admin_user', JSON.stringify(response.data.user));
        }
      }
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  logout: () => {
    removeToken();
    localStorage.removeItem('admin_user');
  },
  
  // User management
  getUsers: async () => {
    try {
      const response = await axiosInstance.get(`${API_URL}/users`);
      return response.data.users;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  getUser: async (userId) => {
    try {
      const response = await axiosInstance.get(`${API_URL}/users/${userId}`);
      return response.data.user;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  createUser: async (userData) => {
    try {
      const response = await axiosInstance.post(`${API_URL}/users`, userData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  updateUser: async (userId, userData) => {
    try {
      const response = await axiosInstance.put(`${API_URL}/users/${userId}`, userData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  deleteUser: async (userId) => {
    try {
      const response = await axiosInstance.delete(`${API_URL}/users/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  // System statistics
  getSystemStats: async () => {
    try {
      const response = await axiosInstance.get(`${API_URL}/stats`);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  // Check if user is authenticated
  isAuthenticated: () => {
    return !!getToken();
  }
};

export default adminApi;