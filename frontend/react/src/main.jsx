import React from 'react';
import ReactDOM from 'react-dom/client';

const TestApp = () => {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#000',
      color: '#fff',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#00ff00' }}>QASIA Test - Basic React Loading</h1>
      <p>If you can see this green text on black background, React is working.</p>
      <div style={{
        background: '#333',
        padding: '10px',
        marginTop: '20px',
        borderRadius: '5px'
      }}>
        <p>Testing basic rendering functionality...</p>
        <p>Current time: {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
};

// Create a root to render our app
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the minimal test component
root.render(<TestApp />);