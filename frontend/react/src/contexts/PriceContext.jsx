import React, { createContext, useContext } from 'react';

// Create context for pricing
const PriceContext = createContext();

// Formatting options for different currencies
const CURRENCY_FORMATS = {
  GBP: {
    symbol: '£',
    code: 'GBP',
    position: 'before', // Display symbol before the number
    locale: 'en-GB',    // UK format
  },
  USD: {
    symbol: '$',
    code: 'USD',
    position: 'before',
    locale: 'en-US',
  },
  EUR: {
    symbol: '€',
    code: 'EUR',
    position: 'before',
    locale: 'de-DE', // European format
  },
};

// Provider component
export const PriceProvider = ({ children, currency = 'GBP' }) => {
  // Ensure we have a valid currency format
  const currencyFormat = CURRENCY_FORMATS[currency] || CURRENCY_FORMATS.GBP;
  
  // Format a price with the current currency
  const formatPrice = (amount) => {
    if (currencyFormat.position === 'before') {
      return `${currencyFormat.symbol}${amount}`;
    } else {
      return `${amount}${currencyFormat.symbol}`;
    }
  };
  
  // Format a price with the browser's locale API
  const formatPriceLocale = (amount) => {
    return new Intl.NumberFormat(currencyFormat.locale, {
      style: 'currency',
      currency: currencyFormat.code,
      minimumFractionDigits: 2,
    }).format(amount);
  };
  
  // Context value to provide
  const contextValue = {
    currency,
    currencySymbol: currencyFormat.symbol,
    formatPrice,
    formatPriceLocale,
  };
  
  return (
    <PriceContext.Provider value={contextValue}>
      {children}
    </PriceContext.Provider>
  );
};

// Custom hook to use the price context
export const usePrice = () => {
  const context = useContext(PriceContext);
  
  if (context === undefined) {
    throw new Error('usePrice must be used within a PriceProvider');
  }
  
  return context;
};

export default PriceContext;