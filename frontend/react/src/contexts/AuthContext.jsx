import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userSubscription, setUserSubscription] = useState('free');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status on startup
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        
        if (token) {
          // Check if token is valid
          const response = await axios.get('/api/auth/verify-token', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.data.valid) {
            setIsAuthenticated(true);
            setUserSubscription(response.data.subscription || 'free');
            setUser(response.data.user);
          } else {
            // Token invalid, clean up
            localStorage.removeItem('auth_token');
            setIsAuthenticated(false);
            setUserSubscription('free');
          }
        }
      } catch (error) {
        console.error('Auth verification error:', error);
        setIsAuthenticated(false);
        setUserSubscription('free');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);
  
  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
        setIsAuthenticated(true);
        setUserSubscription(response.data.subscription || 'free');
        setUser(response.data.user);
        return { success: true };
      }
      
      return { success: false, message: 'Login failed' };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Authentication failed' 
      };
    }
  };
  
  const register = async (userData) => {
    try {
      const response = await axios.post('/api/auth/register', userData);
      
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
        setIsAuthenticated(true);
        setUserSubscription('free');
        setUser(response.data.user);
        return { success: true };
      }
      
      return { success: false, message: 'Registration failed' };
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };
  
  const logout = () => {
    localStorage.removeItem('auth_token');
    setIsAuthenticated(false);
    setUserSubscription('free');
    setUser(null);
  };
  
  const updateSubscription = (newTier) => {
    setUserSubscription(newTier);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      userSubscription,
      user,
      loading,
      login, 
      register, 
      logout,
      updateSubscription
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};