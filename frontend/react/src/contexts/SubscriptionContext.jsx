import React, { createContext, useContext, useState, useEffect } from 'react';
import { checkActiveSubscription } from '../api/subscriptionApi';

// Create context for subscription management
const SubscriptionContext = createContext();

// Subscription provider component
export const SubscriptionProvider = ({ children }) => {
  const [subscription, setSubscription] = useState({
    isLoading: true,
    isActive: false,
    plan: null,
    status: null,
    error: null
  });
  
  // Check for active subscription on initial load
  useEffect(() => {
    const checkSubscription = async () => {
      try {
        // Check for subscription token in localStorage
        const token = localStorage.getItem('subscriptionToken');
        
        if (!token) {
          setSubscription({
            isLoading: false,
            isActive: false,
            plan: null,
            status: null,
            error: null
          });
          return;
        }
        
        // Add the token to request headers
        const headers = new Headers();
        headers.append('Authorization', `Bearer ${token}`);
        
        // Check subscription status with the API
        const response = await checkActiveSubscription();
        
        if (response.success && response.active) {
          setSubscription({
            isLoading: false,
            isActive: true,
            plan: response.plan,
            status: response.status,
            error: null
          });
        } else {
          // Clear invalid token
          if (response.message && 
            (response.message.includes('expired') || 
             response.message.includes('invalid'))) {
            localStorage.removeItem('subscriptionToken');
          }
          
          setSubscription({
            isLoading: false,
            isActive: false,
            plan: null,
            status: null,
            error: response.message
          });
        }
      } catch (err) {
        console.error('Error checking subscription:', err);
        setSubscription({
          isLoading: false,
          isActive: false,
          plan: null,
          status: null,
          error: 'Unable to verify subscription status'
        });
      }
    };
    
    checkSubscription();
  }, []);
  
  // Update subscription after purchasing
  const updateSubscription = (subscriptionData) => {
    const { token, plan, status } = subscriptionData;
    
    // Save token to localStorage
    if (token) {
      localStorage.setItem('subscriptionToken', token);
    }
    
    setSubscription({
      isLoading: false,
      isActive: true,
      plan,
      status,
      error: null
    });
  };
  
  // Clear subscription data on logout/cancel
  const clearSubscription = () => {
    localStorage.removeItem('subscriptionToken');
    
    setSubscription({
      isLoading: false,
      isActive: false,
      plan: null,
      status: null,
      error: null
    });
  };
  
  const contextValue = {
    subscription,
    updateSubscription,
    clearSubscription,
    isSubscriptionActive: subscription.isActive,
    isLoading: subscription.isLoading
  };
  
  return (
    <SubscriptionContext.Provider value={contextValue}>
      {children}
    </SubscriptionContext.Provider>
  );
};

// Custom hook to use the subscription context
export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  
  return context;
};

export default SubscriptionContext;