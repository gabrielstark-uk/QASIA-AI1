import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Subscription Context
const SubscriptionContext = createContext();

// Load subscription from localStorage
const loadSubscription = () => {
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
    expiresAt: null
  };
};

// Save subscription to localStorage
const saveSubscription = (subscription) => {
  try {
    localStorage.setItem('audify_subscription', JSON.stringify(subscription));
  } catch (error) {
    console.error('Error saving subscription to localStorage:', error);
  }
};

// Subscription Context Provider Component
export const SubscriptionProvider = ({ children }) => {
  // Initial state from localStorage
  const [subscription, setSubscription] = useState(loadSubscription);
  
  // Update subscription
  const updateSubscription = (newSubscription) => {
    const updatedSubscription = {
      ...subscription,
      ...newSubscription,
      isSubscribed: true
    };
    
    setSubscription(updatedSubscription);
    saveSubscription(updatedSubscription);
  };
  
  // Cancel subscription
  const cancelSubscription = () => {
    const canceledSubscription = {
      isSubscribed: false,
      plan: null,
      status: 'none',
      token: null,
      expiresAt: null
    };
    
    setSubscription(canceledSubscription);
    saveSubscription(canceledSubscription);
  };
  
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