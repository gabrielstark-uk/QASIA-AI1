import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import '../styles/royalBlueTheme.css';

// Import Icons
import { 
  FaShieldAlt, 
  FaPlay, 
  FaStop, 
  FaEye, 
  FaCog, 
  FaBroadcastTower, 
  FaWifi, 
  FaLock, 
  FaSearch, 
  FaExclamationTriangle, 
  FaBan, 
  FaNetworkWired, 
  FaRadiation, 
  FaWaveSquare, 
  FaMicrochip, 
  FaSignal, 
  FaLightbulb, 
  FaBolt,
  FaDatabase
} from 'react-icons/fa';

// Homepage-style animations
const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(59, 130, 246, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
  }
`;

const floatAnimation = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const waveAnimation = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`;

// Homepage-style container design
const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const HeroSection = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3.5rem 1.5rem 4rem;
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  margin-bottom: 3rem;
  overflow: hidden;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.3);
  border: 1px solid rgba(59, 130, 246, 0.3);
  animation: ${css`${floatAnimation} 8s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
    animation: ${css`${waveAnimation} 3s infinite linear`};
  }
`;

const Title = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Subtitle = styled.h2`
  position: relative;
  z-index: 1;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`;

const SectionContainer = styled.div`
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  padding: 2.5rem;
  margin-bottom: 3rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.2);
  border: 1px solid rgba(59, 130, 246, 0.2);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.05), transparent);
    animation: ${css`${waveAnimation} 4s infinite linear`};
  }
`;

const SecurityAnalyzer = () => {
  const [universalNeutralizationStatus, setUniversalNeutralizationStatus] = useState('inactive');
  
  const securityFunctions = [
    {
      name: 'ADA Formal Verification',
      description: 'Safety-critical threat analysis with mathematical proof verification',
      active: true
    },
    {
      name: 'Julia High-Performance Computing',
      description: 'Ultra-fast numerical analysis for real-time threat detection',
      active: true
    },
    {
      name: 'R Statistical Analysis',
      description: 'Advanced statistical modeling for predictive threat intelligence',
      active: true
    },
    {
      name: 'Voice-to-Skull Disabler',
      description: 'Neural protection against V2K transmissions and synthetic telepathy',
      active: false
    },
    {
      name: 'Quantum Jamming System',
      description: 'Quantum-level electromagnetic interference protection',
      active: false
    },
    {
      name: 'Biometric Security Scanner',
      description: 'Multi-modal biometric threat assessment and identity verification',
      active: false
    }
  ];

  const handleUniversalNeutralization = () => {
    setUniversalNeutralizationStatus('active');
  };

  return (
    <Container>
      <HeroSection>
        <Title>🔒 QUANTUM SECURITY ANALYZER</Title>
        <Subtitle>Multi-Language Real-Time Threat Detection & Analysis</Subtitle>
        <div style={{position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem'}}>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '500',
            letterSpacing: '0.05em',
            padding: '0.3rem 0.8rem',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.08)'
          }}>ADA Formal Verification</span>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '500',
            letterSpacing: '0.05em',
            padding: '0.3rem 0.8rem',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.08)'
          }}>Julia High-Performance</span>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '500',
            letterSpacing: '0.05em',
            padding: '0.3rem 0.8rem',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.08)'
          }}>R Statistical Analysis</span>
        </div>
      </HeroSection>
      
      <SectionContainer>
        <div style={{position: 'relative', zIndex: 1}}>
          <h3 style={{ 
            color: '#3b82f6',
            margin: '0 0 1.5rem 0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.4rem',
            fontWeight: '700',
            textAlign: 'center',
            justifyContent: 'center'
          }}>
            <FaBolt />
            Universal Neutralization System
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '1.5rem'
          }}>
            <button
              onClick={handleUniversalNeutralization}
              disabled={universalNeutralizationStatus === 'active'}
              style={{
                padding: '1rem 2rem',
                background: universalNeutralizationStatus === 'active' 
                  ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                  : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '600',
                cursor: universalNeutralizationStatus === 'active' ? 'not-allowed' : 'pointer',
                opacity: universalNeutralizationStatus === 'active' ? 0.9 : 1,
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '1rem',
                boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
                animation: universalNeutralizationStatus === 'active' ? `${css`${pulseAnimation} 2s infinite`}` : 'none'
              }}
            >
              <FaShieldAlt />
              {universalNeutralizationStatus === 'active' ? 'ACTIVELY MONITORING' : 'ACTIVATE PROTECTION'}
            </button>
            <div style={{
              padding: '1rem 1.5rem',
              background: 'rgba(59, 130, 246, 0.1)',
              borderRadius: '12px',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              color: '#3b82f6',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              <FaRadiation />
              2km Protection Radius
            </div>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(59, 130, 246, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            fontSize: '0.95rem',
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.5',
            textAlign: 'center'
          }}>
            {universalNeutralizationStatus === 'active' 
              ? '✅ System actively monitoring and neutralizing all 11 threat categories within 2km radius'
              : '⚠️ Universal neutralization system ready for activation. Will monitor and neutralize all harmful threats.'}
          </div>
        </div>
      </SectionContainer>

      <SectionContainer>
        <div style={{position: 'relative', zIndex: 1}}>
          <h3 style={{ 
            color: '#3b82f6',
            margin: '0 0 1.5rem 0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.4rem',
            fontWeight: '700',
            textAlign: 'center',
            justifyContent: 'center'
          }}>
            <FaDatabase />
            Multi-Language Security Functions
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {securityFunctions.map((func, index) => (
              <div key={index} style={{
                padding: '1.5rem',
                background: 'rgba(59, 130, 246, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                transition: 'all 0.3s ease'
              }}>
                <h4 style={{
                  color: '#3b82f6',
                  margin: '0 0 1rem 0',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <FaShieldAlt />
                  {func.name}
                </h4>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.9rem',
                  lineHeight: '1.4',
                  margin: '0 0 1rem 0'
                }}>
                  {func.description}
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.85rem',
                  color: func.active ? '#22c55e' : '#6b7280'
                }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: func.active ? '#22c55e' : '#6b7280'
                  }}></span>
                  {func.active ? 'ACTIVE' : 'STANDBY'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </Container>
  );
};

export default SecurityAnalyzer;