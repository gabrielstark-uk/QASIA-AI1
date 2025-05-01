import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalCallback, setAuthModalCallback] = useState(null);
  const [redirectPath, setRedirectPath] = useState(null);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [twoFactorVerified, setTwoFactorVerified] = useState(false);

  // Check if user is already logged in on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await fetch('/api/auth/status');
        const data = await response.json();
        
        if (data.isAuthenticated) {
          setUser(data.user);
          setIsAuthenticated(true);
          setTwoFactorEnabled(data.user.twoFactorEnabled || false);
          setTwoFactorVerified(data.user.twoFactorVerified || false);
        }
      } catch (error) {
        console.error('Failed to check authentication status:', error);
      } finally {
        setLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }
      
      setUser(data.user);
      setIsAuthenticated(true);
      setTwoFactorEnabled(data.user.twoFactorEnabled || false);
      
      if (data.user.twoFactorEnabled) {
        setTwoFactorVerified(false);
        return { requireTwoFactor: true };
      } else {
        setTwoFactorVerified(true);
        toast.success('Successfully logged in!');
        
        if (authModalCallback) {
          authModalCallback();
          setAuthModalCallback(null);
        }
        
        setShowAuthModal(false);
        
        if (redirectPath) {
          window.location.href = redirectPath;
          setRedirectPath(null);
        }
        
        return { success: true };
      }
    } catch (error) {
      toast.error(error.message || 'Login failed');
      return { error: error.message };
    }
  };
  
  const verifyTwoFactor = async (code) => {
    try {
      const response = await fetch('/api/auth/verify-2fa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, userId: user.id }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Two-factor verification failed');
      }
      
      setTwoFactorVerified(true);
      toast.success('Two-factor authentication verified!');
      
      if (authModalCallback) {
        authModalCallback();
        setAuthModalCallback(null);
      }
      
      setShowAuthModal(false);
      
      if (redirectPath) {
        window.location.href = redirectPath;
        setRedirectPath(null);
      }
      
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Two-factor verification failed');
      return { error: error.message };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }
      
      setUser(data.user);
      setIsAuthenticated(true);
      toast.success('Account created successfully!');
      
      if (authModalCallback) {
        authModalCallback();
        setAuthModalCallback(null);
      }
      
      setShowAuthModal(false);
      
      if (redirectPath) {
        window.location.href = redirectPath;
        setRedirectPath(null);
      }
      
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Registration failed');
      return { error: error.message };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setIsAuthenticated(false);
      setTwoFactorEnabled(false);
      setTwoFactorVerified(false);
      toast.info('You have been logged out');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Logout failed');
    }
  };

  const googleLogin = async () => {
    try {
      window.location.href = '/api/auth/google';
      return { success: true };
    } catch (error) {
      toast.error('Google login failed');
      return { error: error.message };
    }
  };

  const appleLogin = async () => {
    try {
      window.location.href = '/api/auth/apple';
      return { success: true };
    } catch (error) {
      toast.error('Apple login failed');
      return { error: error.message };
    }
  };

  const enableTwoFactor = async () => {
    try {
      const response = await fetch('/api/auth/enable-2fa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to enable two-factor authentication');
      }
      
      setTwoFactorEnabled(true);
      toast.success('Two-factor authentication enabled!');
      return { 
        success: true,
        qrCode: data.qrCode,
        secret: data.secret
      };
    } catch (error) {
      toast.error(error.message || 'Failed to enable two-factor authentication');
      return { error: error.message };
    }
  };

  const disableTwoFactor = async (code) => {
    try {
      const response = await fetch('/api/auth/disable-2fa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to disable two-factor authentication');
      }
      
      setTwoFactorEnabled(false);
      toast.success('Two-factor authentication disabled!');
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Failed to disable two-factor authentication');
      return { error: error.message };
    }
  };

  // This function will be called by any feature that requires authentication
  const requireAuth = (callback = null, redirect = null) => {
    if (isAuthenticated) {
      if (twoFactorEnabled && !twoFactorVerified) {
        setShowAuthModal(true);
        setAuthModalCallback(callback);
        setRedirectPath(redirect);
        return false;
      }
      return true;
    }
    
    setShowAuthModal(true);
    setAuthModalCallback(callback);
    setRedirectPath(redirect);
    return false;
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    showAuthModal,
    setShowAuthModal,
    twoFactorEnabled,
    twoFactorVerified,
    login,
    signup,
    logout,
    googleLogin,
    appleLogin,
    verifyTwoFactor,
    enableTwoFactor,
    disableTwoFactor,
    requireAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;