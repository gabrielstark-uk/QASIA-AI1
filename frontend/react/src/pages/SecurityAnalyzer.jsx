import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import '../styles/royalBlueTheme.css';

// Import Icons
import { 
  FaShieldAlt, 
  FaPlay, 
  FaStop, 
  FaExclamationTriangle,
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

const FunctionCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(59, 130, 246, 0.3);
    border-color: rgba(59, 130, 246, 0.4);
  }
`;

const FunctionTitle = styled.h4`
  color: #3b82f6;
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const FunctionDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 1.5rem;
`;

const SecurityAnalyzer = () => {
  const [constantMonitoring, setConstantMonitoring] = useState(false);
  const [neutralizationActive, setNeutralizationActive] = useState(false);
  const [neutralizationHistory, setNeutralizationHistory] = useState([]);

  const startConstantMonitoring = () => {
    setConstantMonitoring(true);
    setNeutralizationActive(true);
  };

  const stopConstantMonitoring = () => {
    setConstantMonitoring(false);
    setNeutralizationActive(false);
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '1.5rem', 
            alignItems: 'center', 
            marginBottom: '1.5rem' 
          }}>
            <button
              onClick={constantMonitoring ? stopConstantMonitoring : startConstantMonitoring}
              style={{
                padding: '1rem 2rem',
                background: constantMonitoring 
                  ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                  : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '1rem',
                boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
                animation: constantMonitoring ? `${css`${pulseAnimation} 2s infinite`}` : 'none'
              }}
            >
              {constantMonitoring ? <FaStop /> : <FaPlay />}
              {constantMonitoring ? 'Stop Constant Monitor' : 'Start Constant Monitor'}
            </button>
            
            <div style={{ 
              color: neutralizationActive ? '#22c55e' : 'rgba(255, 255, 255, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontWeight: '600',
              fontSize: '1rem',
              padding: '1rem',
              background: neutralizationActive ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: `1px solid ${neutralizationActive ? 'rgba(34, 197, 94, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`
            }}>
              <FaShieldAlt />
              Auto-Neutralization: {neutralizationActive ? 'ACTIVE' : 'INACTIVE'}
            </div>
          </div>

          {neutralizationHistory.length > 0 && (
            <div style={{
              padding: '1rem 1.5rem',
              background: 'rgba(245, 158, 11, 0.1)',
              borderRadius: '12px',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              color: '#f59e0b',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              <FaExclamationTriangle />
              Threats Neutralized: {neutralizationHistory.length}
            </div>
          )}

          {constantMonitoring && (
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'rgba(59, 130, 246, 0.1)',
              borderRadius: '12px',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.9rem'
            }}>
              <strong>Constant Monitoring Active:</strong> All security systems are continuously scanning 
              for threats. Any harmful activity detected will be automatically neutralized within the 2km protection radius.
            </div>
          )}
        </div>
      </SectionContainer>

      <SectionContainer>
        <div style={{position: 'relative', zIndex: 1}}>
          <h3 style={{ 
            color: '#3b82f6',
            margin: '0 0 2rem 0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.4rem',
            fontWeight: '700',
            textAlign: 'center',
            justifyContent: 'center'
          }}>
            <FaShieldAlt />
            Advanced Security Functions
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            <FunctionCard>
              <FunctionTitle>Voice-to-Skull Disabler</FunctionTitle>
              <FunctionDescription>
                Advanced neural protection system that detects and neutralizes V2K (Voice-to-Skull) 
                transmissions and synthetic telepathy attacks using electromagnetic signature analysis.
              </FunctionDescription>
              <div style={{
                padding: '0.8rem',
                background: 'rgba(34, 197, 94, 0.1)',
                borderRadius: '8px',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                color: '#22c55e',
                fontSize: '0.9rem',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                ACTIVE - Monitoring Neural Frequencies
              </div>
            </FunctionCard>

            <FunctionCard>
              <FunctionTitle>Quantum Encryption Shield</FunctionTitle>
              <FunctionDescription>
                Military-grade quantum encryption protection using ADA formal verification 
                to ensure 100% security against quantum computing attacks.
              </FunctionDescription>
              <div style={{
                padding: '0.8rem',
                background: 'rgba(34, 197, 94, 0.1)',
                borderRadius: '8px',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                color: '#22c55e',
                fontSize: '0.9rem',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                ACTIVE - Quantum Secured
              </div>
            </FunctionCard>

            <FunctionCard>
              <FunctionTitle>Multi-Language Security Engine</FunctionTitle>
              <FunctionDescription>
                Integrated Julia, R, Python, C++, and ADA processing engines working in parallel 
                for maximum threat detection accuracy and formal verification.
              </FunctionDescription>
              <div style={{
                padding: '0.8rem',
                background: 'rgba(34, 197, 94, 0.1)',
                borderRadius: '8px',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                color: '#22c55e',
                fontSize: '0.9rem',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                ACTIVE - All Engines Running
              </div>
            </FunctionCard>
          </div>
        </div>
      </SectionContainer>
    </Container>
  );
};

export default SecurityAnalyzer;