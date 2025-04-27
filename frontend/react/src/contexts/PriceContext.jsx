import React, { createContext, useContext, useState } from 'react';

// Create Price Context
const PriceContext = createContext();

// Price Context Provider Component
export const PriceProvider = ({ children }) => {
  // Default state
  const [currency, setCurrency] = useState('GBP');
  const [locale, setLocale] = useState('en-GB');
  
  // Format price with currency
  const formatPrice = (price) => {
    if (typeof price !== 'number') {
      return '£0.00';
    }
    
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency
    }).format(price);
  };
  
  // Change currency
  const changeCurrency = (newCurrency, newLocale) => {
    setCurrency(newCurrency);
    if (newLocale) {
      setLocale(newLocale);
    }
  };
  
  // Context value
  const value = {
    currency,
    locale,
    formatPrice,
    changeCurrency
  };
  
  return (
    <PriceContext.Provider value={value}>
      {children}
    </PriceContext.Provider>
  );
};

// Custom hook to use the price context
export const usePrice = () => {
  const context = useContext(PriceContext);
  
  if (!context) {
    throw new Error('usePrice must be used within a PriceProvider');
  }
  
  return context;
};