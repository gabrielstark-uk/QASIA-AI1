import React from 'react';

const TestPage = () => {
  return (
    <div style={{
      padding: '2rem',
      color: 'white',
      backgroundColor: '#000',
      minHeight: '100vh'
    }}>
      <h1>QASIA Test Page</h1>
      <p>If you can see this, the React app is working.</p>
      <div style={{
        background: 'linear-gradient(45deg, #3b82f6, #9333ea)',
        padding: '1rem',
        borderRadius: '8px',
        marginTop: '1rem'
      }}>
        <h2>Quantum Security Platform</h2>
        <p>Testing basic rendering functionality</p>
      </div>
    </div>
  );
};

export default TestPage;