import React from 'react';
import { FaBroadcastTower, FaShieldAlt } from 'react-icons/fa';
import AuracastBlocker from '../components/AuracastBlocker';

const Container = {
  minHeight: '100vh',
  padding: '2rem',
  background: 'transparent'
};

const Header = {
  textAlign: 'center',
  marginBottom: '3rem'
};

const Title = {
  fontSize: '2.5rem',
  color: '#3b82f6',
  marginBottom: '1rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
  fontWeight: '700'
};

const Subtitle = {
  fontSize: '1.1rem',
  color: 'rgba(255, 255, 255, 0.8)',
  maxWidth: '700px',
  margin: '0 auto',
  lineHeight: '1.6'
};

const MainGrid = {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '2rem',
  maxWidth: '1200px',
  margin: '0 auto'
};

const Section = {
  background: 'rgba(0, 0, 0, 0.3)',
  border: '1px solid rgba(59, 130, 246, 0.3)',
  borderRadius: '16px',
  padding: '2rem',
  backdropFilter: 'blur(10px)',
  position: 'relative'
};

const SectionTitle = {
  color: '#3b82f6',
  marginBottom: '1.5rem',
  fontSize: '1.4rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontWeight: '600',
  position: 'relative',
  zIndex: 1
};

const AuracastDefense = () => {
  return (
    <div style={Container}>
      <div style={Header}>
        <h1 style={Title}>
          <FaBroadcastTower />
          Auracast Defense System
        </h1>
        <p style={Subtitle}>
          Advanced Auracast transmitter detection and blocking system. Protects against unwanted audio transmissions, 
          sound cannons, and unauthorized Auracast broadcasts with military-grade precision and quantum interference capabilities.
        </p>
      </div>

      <div style={MainGrid}>
        <div style={Section}>
          <h2 style={SectionTitle}>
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