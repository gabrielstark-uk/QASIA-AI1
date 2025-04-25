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

// API service
const adminApi = {
  // Authentication
  login: async (username, password) => {
    try {
      const response = await axios.post(`${API_URL}/login`, { username, password });
      if (response.data.token) {
        setToken(response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  logout: () => {
    removeToken();
  },
  
  // User management
  getUsers: async () => {
    try {
      const response = await axios.get(`${API_URL}/users`, {
        headers: authHeader()
      });
      return response.data.users;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  getUser: async (userId) => {
    try {
      const response = await axios.get(`${API_URL}/users/${userId}`, {
        headers: authHeader()
      });
      return response.data.user;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  createUser: async (userData) => {
    try {
      const response = await axios.post(`${API_URL}/users`, userData, {
        headers: authHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  updateUser: async (userId, userData) => {
    try {
      const response = await axios.put(`${API_URL}/users/${userId}`, userData, {
        headers: authHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  deleteUser: async (userId) => {
    try {
      const response = await axios.delete(`${API_URL}/users/${userId}`, {
        headers: authHeader()
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { error: 'Network error' };
    }
  },
  
  // System statistics
  getSystemStats: async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`, {
        headers: authHeader()
      });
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