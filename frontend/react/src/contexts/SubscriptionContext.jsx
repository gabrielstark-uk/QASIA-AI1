import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create Subscription Context
const SubscriptionContext = createContext();

// API endpoints
const API_ENDPOINTS = {
  CHECK_SUBSCRIPTION: '/api/subscription/check',
  ACTIVATE: '/api/subscription/activate',
  CANCEL: '/api/subscription/cancel',
};

// Load subscription from localStorage as a fallback
const loadSubscriptionFromStorage = () => {
  try {
    const savedSubscription = localStorage.getItem('audify_subscription');
    
    if (savedSubscription) {
      return JSON.parse(savedSubscription);
    }
  } catch (error) {
    console.error('Error loading subscription from localStorage:', error);
  }
  
  return {
    isSubscribed: false,
    plan: null,
    status: 'none',
    token: null,
    expiresAt: null,
    isLoading: true,
    error: null
  };
};

// Save subscription to localStorage as a backup
const saveSubscription = (subscription) => {
  try {
    // Remove loading and error states before saving
    const { isLoading, error, ...dataToSave } = subscription;
    localStorage.setItem('audify_subscription', JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Error saving subscription to localStorage:', error);
  }
};

// Subscription Context Provider Component
export const SubscriptionProvider = ({ children }) => {
  // Initial state from localStorage as a fallback
  const [subscription, setSubscription] = useState(() => loadSubscriptionFromStorage());
  
  // Fetch subscription status from the server
  const fetchSubscription = async () => {
    try {
      setSubscription(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Get auth token from localStorage
      const token = localStorage.getItem('audify_auth_token');
      
      // If no token, user is not logged in and thus has no subscription
      if (!token) {
        const noAuthState = {
          isSubscribed: false,
          plan: null,
          status: 'none',
          expiresAt: null,
          planDetails: null,
          isLoading: false,
          error: null
        };
        
        setSubscription(noAuthState);
        saveSubscription(noAuthState);
        return noAuthState;
      }
      
      // Call API with auth token
      const response = await axios.get(API_ENDPOINTS.CHECK_SUBSCRIPTION, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      const subscriptionData = response.data;
      
      const updatedSubscription = {
        isSubscribed: subscriptionData.active || false,
        plan: subscriptionData.plan || null,
        status: subscriptionData.status || 'none',
        expiresAt: subscriptionData.expiresAt || null,
        planDetails: subscriptionData.plan_details || null,
        isLoading: false,
        error: null
      };
      
      setSubscription(updatedSubscription);
      saveSubscription(updatedSubscription);
      
      return updatedSubscription;
    } catch (error) {
      console.error('Error fetching subscription status:', error);
      
      // Log detailed error for debugging
      if (error.response) {
        console.error('Error response:', error.response.data);
      }
      
      // Fall back to stored data but mark as potentially stale
      const storedData = loadSubscriptionFromStorage();
      const errorState = {
        ...storedData,
        isLoading: false,
        error: error.response?.data?.message || 'Failed to verify subscription status. Using cached data.'
      };
      
      setSubscription(errorState);
      return errorState;
    }
  };
  
  // Update subscription with server validation
  const updateSubscription = async (newSubscriptionData) => {
    try {
      setSubscription(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Get the auth token
      const token = localStorage.getItem('audify_auth_token');
      if (!token) {
        throw new Error('Authentication required');
      }
      
      // Call the server to update/activate the subscription
      const response = await axios.post(
        API_ENDPOINTS.ACTIVATE, 
        { plan: newSubscriptionData.plan || 'basic' },
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      
      const confirmedData = response.data;
      
      const updatedSubscription = {
        isSubscribed: confirmedData.active || false,
        plan: confirmedData.plan || null,
        status: confirmedData.status || 'none',
        expiresAt: confirmedData.expiresAt || null,
        planDetails: confirmedData.plan_details || null,
        isLoading: false,
        error: null
      };
      
      setSubscription(updatedSubscription);
      saveSubscription(updatedSubscription);
      
      return updatedSubscription;
    } catch (error) {
      console.error('Error updating subscription:', error);
      
      const errorState = {
        ...subscription,
        isLoading: false,
        error: error.response?.data?.message || 'Failed to update subscription. Please try again.'
      };
      
      setSubscription(errorState);
      return errorState;
    }
  };
  
  // Cancel subscription with server confirmation
  const cancelSubscription = async () => {
    try {
      setSubscription(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Get the auth token
      const token = localStorage.getItem('audify_auth_token');
      if (!token) {
        throw new Error('Authentication required');
      }
      
      // Call the server to cancel the subscription
      const response = await axios.post(
        API_ENDPOINTS.CANCEL,
        {},
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      
      const canceledSubscription = {
        isSubscribed: false,
        plan: null,
        status: 'canceled',
        expiresAt: null,
        planDetails: null,
        isLoading: false,
        error: null
      };
      
      setSubscription(canceledSubscription);
      saveSubscription(canceledSubscription);
      
      return canceledSubscription;
    } catch (error) {
      console.error('Error canceling subscription:', error);
      
      const errorState = {
        ...subscription,
        isLoading: false,
        error: error.response?.data?.message || 'Failed to cancel subscription. Please try again.'
      };
      
      setSubscription(errorState);
      return errorState;
    }
  };
  
  // Fetch subscription on initial load
  useEffect(() => {
    fetchSubscription();
    
    // Set up refresh interval (every 30 minutes)
    const intervalId = setInterval(fetchSubscription, 30 * 60 * 1000);
    
    return () => clearInterval(intervalId);
  }, []);
  
  // Check if the user has access to a specific feature
  const hasAccess = (featureLevel = 'basic') => {
    // Not subscribed, no access to any features
    if (!subscription.isSubscribed) {
      return false;
    }
    
    // If the subscription has expired, no access
    if (subscription.expiresAt && new Date(subscription.expiresAt) < new Date()) {
      return false;
    }
    
    // All plans have access to basic features
    if (featureLevel === 'basic') {
      return true;
    }
    
    // Professional and Enterprise plans have access to professional features
    if (featureLevel === 'professional') {
      return ['professional', 'enterprise'].includes(subscription.plan);
    }
    
    // Only Enterprise plan has access to enterprise features
    if (featureLevel === 'enterprise') {
      return subscription.plan === 'enterprise';
    }
    
    // Default case
    return false;
  };
  
  // Expose context value
  const value = {
    ...subscription,
    updateSubscription,
    cancelSubscription,
    hasAccess
  };
  
  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};

// Custom hook to use the subscription context
export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  
  return context;
};