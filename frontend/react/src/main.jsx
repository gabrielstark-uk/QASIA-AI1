import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';
import { PriceProvider } from './contexts/PriceContext';

// Create a root to render our app
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component with PriceProvider for currency formatting
root.render(
  <React.StrictMode>
    <PriceProvider currency="GBP">
      <App />
    </PriceProvider>
  </React.StrictMode>
);