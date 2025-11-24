import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';
import { PriceProvider } from './contexts/PriceContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { PaymentProvider } from './contexts/PaymentContext';
import { DarkModeProvider } from './contexts/DarkModeContext';
import { AuthProvider } from './contexts/AuthContext';
import { ThreatDataProvider } from './contexts/ThreatDataContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Create a root to render our app
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component with providers for global state management
root.render(
  <React.StrictMode>
    <DarkModeProvider>
      <AuthProvider>
        <ThreatDataProvider>
          <PriceProvider currency="GBP">
            <PaymentProvider>
              <SubscriptionProvider>
                <App />
                <ToastContainer
                  position="top-right"
                  autoClose={5000}
                  hideProgressBar={false}
                  newestOnTop
                  closeOnClick
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="dark"
                />
              </SubscriptionProvider>
            </PaymentProvider>
          </PriceProvider>
        </ThreatDataProvider>
      </AuthProvider>
    </DarkModeProvider>
  </React.StrictMode>
);