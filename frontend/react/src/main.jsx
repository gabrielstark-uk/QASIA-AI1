import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';
import { PriceProvider } from './contexts/PriceContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { PaymentProvider } from './contexts/PaymentContext';

// Create a root to render our app
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component with providers for global state management
root.render(
  <React.StrictMode>
    <PriceProvider currency="GBP">
      <PaymentProvider>
        <SubscriptionProvider>
          <App />
        </SubscriptionProvider>
      </PaymentProvider>
    </PriceProvider>
  </React.StrictMode>
);