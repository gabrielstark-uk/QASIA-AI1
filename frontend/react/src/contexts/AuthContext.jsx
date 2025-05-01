import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create Auth Context
const AuthContext = createContext();

// Auth Context Provider Component
export const AuthProvider = ({ children }) => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userSubscription, setUserSubscription] = useState('free');
  
  // Initialize auth state from localStorage
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if we have a token in localStorage
        const token = localStorage.getItem('authToken');
        
        if (!token) {
          setLoading(false);
          return;
        }
        
        // Validate token with the backend
        const response = await axios.get('/api/auth/validate', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.data.valid) {
          setIsAuthenticated(true);
          setUser(response.data.user);
          setUserSubscription(response.data.user?.subscription || 'free');
        } else {
          // Token is invalid, clear localStorage
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          setIsAuthenticated(false);
          setUser(null);
          setUserSubscription('free');
        }
      } catch (error) {
        console.error('Auth validation error:', error);
        setError('Failed to validate authentication');
        setIsAuthenticated(false);
        setUser(null);
        setUserSubscription('free');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, []);
  
  // Login
  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      // For demo purposes, we'll just simulate a successful login for admin
      if (email === 'admin@example.com' && password === 'admin123') {
        const user = {
          id: 1,
          email: 'admin@example.com',
          name: 'Admin User',
          role: 'admin',
          subscription: 'ultimate'
        };
        
        // In a real app, we would get a token from the backend
        const token = 'demo_token_123';
        
        // Store token and user in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setIsAuthenticated(true);
        setUser(user);
        setUserSubscription(user.subscription);
        
        return { success: true };
      }
      
      // For regular users, make an API call
      const response = await axios.post('/api/auth/login', { email, password });
      
      // Store token and user in localStorage
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      setIsAuthenticated(true);
      setUser(response.data.user);
      setUserSubscription(response.data.user?.subscription || 'free');
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      setError(error.response?.data?.message || 'Login failed');
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };
  
  // Register
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.post('/api/auth/register', userData);
      
      // Auto-login after successful registration
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      setIsAuthenticated(true);
      setUser(response.data.user);
      setUserSubscription(response.data.user?.subscription || 'free');
      
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      setError(error.response?.data?.message || 'Registration failed');
      return { success: false, error: error.response?.data?.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };
  
  // Logout
  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    setIsAuthenticated(false);
    setUser(null);
    setUserSubscription('free');
  };
  
  // Update user profile
  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await axios.put('/api/auth/profile', profileData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      // Update user in localStorage and state
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      setUser(response.data.user);
      
      return { success: true };
    } catch (error) {
      console.error('Profile update error:', error);
      setError(error.response?.data?.message || 'Failed to update profile');
      return { success: false, error: error.response?.data?.message || 'Failed to update profile' };
    } finally {
      setLoading(false);
    }
  };
  
  // Update subscription
  const updateSubscription = (newSubscription) => {
    if (user) {
      const updatedUser = { ...user, subscription: newSubscription };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setUserSubscription(newSubscription);
    }
  };
  
  // Context value
  const value = {
    isAuthenticated,
    user,
    loading,
    error,
    userSubscription,
    login,
    register,
    logout,
    updateProfile,
    updateSubscription
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};