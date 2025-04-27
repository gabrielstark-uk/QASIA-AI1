import React, { createContext, useContext, useState, useEffect } from 'react';
import { checkActiveSubscription } from '../api/subscriptionApi';

// Create context for payment and subscription
const PaymentContext = createContext();

export const PaymentProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] = useState(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [error, setError] = useState(null);
  
  // Check if user has active subscription on component mount
  useEffect(() => {
    const checkSubscription = async () => {
      try {
        setLoading(true);
        
        // Get subscription token from local storage
        const token = localStorage.getItem('subscription_token');
        
        if (token) {
          // If token exists, validate with backend
          const response = await checkActiveSubscription();
          
          if (response.success && response.active) {
            setSubscription({
              active: true,
              plan: response.plan,
              status: response.status
            });
            setHasAccess(true);
          } else {
            // Remove invalid token
            localStorage.removeItem('subscription_token');
            setSubscription(null);
            setHasAccess(false);
          }
        } else {
          // No token found
          setSubscription(null);
          setHasAccess(false);
        }
      } catch (err) {
        console.error('Error checking subscription:', err);
        setError('Unable to validate subscription status');
        setSubscription(null);
        setHasAccess(false);
      } finally {
        setLoading(false);
      }
    };
    
    checkSubscription();
  }, []);
  
  // Save subscription token and details
  const saveSubscription = (token, subscriptionDetails) => {
    localStorage.setItem('subscription_token', token);
    setSubscription(subscriptionDetails);
    setHasAccess(true);
  };
  
  // Clear subscription
  const clearSubscription = () => {
    localStorage.removeItem('subscription_token');
    setSubscription(null);
    setHasAccess(false);
  };
  
  // Initialize payment processing
  const initializePayment = async (planId) => {
    try {
      // This would be expanded with actual payment gateway integration
      // For now, we're simulating payment process through our backend
      
      return {
        success: true,
        paymentUrl: `/api/payments/process?plan=${planId}`
      };
    } catch (err) {
      console.error('Error initializing payment:', err);
      return {
        success: false,
        error: 'Payment initialization failed'
      };
    }
  };
  
  // Context value to provide
  const contextValue = {
    loading,
    subscription,
    hasAccess,
    error,
    saveSubscription,
    clearSubscription,
    initializePayment
  };
  
  return (
    <PaymentContext.Provider value={contextValue}>
      {children}
    </PaymentContext.Provider>
  );
};

// Custom hook to use the payment context
export const usePayment = () => {
  const context = useContext(PaymentContext);
  
  if (context === undefined) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  
  return context;
};

export default PaymentContext;