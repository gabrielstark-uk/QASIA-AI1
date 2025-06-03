import React from 'react';
import { FaBroadcastTower, FaShieldAlt } from 'react-icons/fa';
import AuracastBlocker from '../components/AuracastBlocker';

const AuracastDefense = () => {
  return (
    <div style={{
      minHeight: '100vh',
      padding: '2rem',
      background: 'transparent'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          color: '#3b82f6',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          fontWeight: '700'
        }}>
          <FaBroadcastTower />
          Auracast Defense System
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: 'rgba(255, 255, 255, 0.8)',
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          Advanced Auracast transmitter detection and blocking system. Protects against unwanted audio transmissions, 
          sound cannons, and unauthorized Auracast broadcasts with military-grade precision and quantum interference capabilities.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          background: 'rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          borderRadius: '16px',
          padding: '2rem',
          backdropFilter: 'blur(10px)',
          position: 'relative'
        }}>
          <h2 style={{
            color: '#3b82f6',
            marginBottom: '1.5rem',
            fontSize: '1.4rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: '600',
            position: 'relative',
            zIndex: 1
          }}>
            <FaShieldAlt />
            Comprehensive Auracast Protection
          </h2>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <AuracastBlocker />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuracastDefense;