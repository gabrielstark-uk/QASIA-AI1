import React from 'react';
import ReactDOM from 'react-dom/client';
import SimpleApp from './SimpleApp';
import './styles/index.css';

// Create a root to render our app
const root = ReactDOM.createRoot(document.getElementById('root'));

// Use the simplified app that shows your beautiful animation with content
root.render(
  <React.StrictMode>
    <SimpleApp />
  </React.StrictMode>
);