import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const SimpleHomePage = () => (
  <div style={{
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    color: '#ffffff',
    padding: '2rem',
    fontFamily: 'Arial, sans-serif'
  }}>
    <div style={{
      textAlign: 'center',
      marginBottom: '3rem'
    }}>
      <h1 style={{
        fontSize: '3rem',
        color: '#3b82f6',
        marginBottom: '1rem'
      }}>
        Q A S I A
      </h1>
      <p style={{
        fontSize: '1.2rem',
        color: 'rgba(255, 255, 255, 0.8)'
      }}>
        QUANTUM AUDIO & SECURITY INTELLIGENCE AI
      </p>
    </div>
    
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <div style={{
        background: 'rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        borderRadius: '16px',
        padding: '2rem',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ color: '#3b82f6', marginBottom: '1rem' }}>Security Analyzer</h2>
        <p>Advanced threat detection and security monitoring</p>
      </div>
      
      <div style={{
        background: 'rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        borderRadius: '16px',
        padding: '2rem',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ color: '#3b82f6', marginBottom: '1rem' }}>Auracast Defense</h2>
        <p>Protection against unauthorized audio transmissions</p>
      </div>
      
      <div style={{
        background: 'rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        borderRadius: '16px',
        padding: '2rem',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ color: '#3b82f6', marginBottom: '1rem' }}>Wireless Detection</h2>
        <p>5G threat detection up to 5km range</p>
      </div>
    </div>
  </div>
);

const SimpleApp = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SimpleHomePage />} />
        <Route path="*" element={<SimpleHomePage />} />
      </Routes>
    </Router>
  );
};

export default SimpleApp;