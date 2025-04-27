import React, { createContext, useContext, useState } from 'react';

// Create Payment Context
const PaymentContext = createContext();

// Payment Context Provider Component
export const PaymentProvider = ({ children }) => {
  // Payment state
  const [paymentStatus, setPaymentStatus] = useState('idle');
  const [paymentError, setPaymentError] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [transactionHistory, setTransactionHistory] = useState([]);
  
  // Process a payment
  const processPayment = async (paymentDetails) => {
    try {
      setPaymentStatus('processing');
      setPaymentError(null);
      
      // In a real app, this is where we would make an API call to process the payment
      // For now, just simulate a successful payment after a short delay
      
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Set the payment method
      setPaymentMethod({
        type: 'card',
        lastFour: paymentDetails.cardNumber.slice(-4),
        expiryDate: paymentDetails.expiryDate
      });
      
      // Add to transaction history
      setTransactionHistory([
        {
          id: `txn_${Date.now()}`,
          amount: paymentDetails.amount,
          currency: paymentDetails.currency,
          status: 'succeeded',
          timestamp: new Date().toISOString(),
          paymentMethod: 'card'
        },
        ...transactionHistory
      ]);
      
      setPaymentStatus('succeeded');
      return { success: true };
    } catch (error) {
      console.error('Payment processing error:', error);
      setPaymentError(error.message || 'An error occurred during payment processing');
      setPaymentStatus('failed');
      return { success: false, error: error.message };
    }
  };
  
  // Clear payment method
  const clearPaymentMethod = () => {
    setPaymentMethod(null);
  };
  
  // Get the current payment method
  const getCurrentPaymentMethod = () => paymentMethod;
  
  // Get transaction history
  const getTransactionHistory = () => transactionHistory;
  
  // Context value
  const value = {
    paymentStatus,
    paymentError,
    paymentMethod,
    transactionHistory,
    processPayment,
    clearPaymentMethod,
    getCurrentPaymentMethod,
    getTransactionHistory
  };
  
  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  );
};

// Custom hook to use the payment context
export const usePayment = () => {
  const context = useContext(PaymentContext);
  
  if (!context) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  
  return context;
};