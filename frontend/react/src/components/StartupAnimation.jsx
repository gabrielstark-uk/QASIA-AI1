import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

// Mac-style startup animations
const fadeIn = keyframes`
  0% { 
    opacity: 0; 
    transform: scale(0.8);
  }
  100% { 
    opacity: 1; 
    transform: scale(1);
  }
`;

const glow = keyframes`
  0%, 100% { 
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
  }
  50% { 
    box-shadow: 0 0 40px rgba(0, 255, 255, 0.8);
  }
`;

const progressBar = keyframes`
  0% { width: 0%; }
  100% { width: 100%; }
`;

const StartupContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at center, #001122 0%, #000000 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${fadeIn} 0.8s ease-out;
`;

const Logo = styled.div`
  font-size: 4rem;
  font-weight: 700;
  color: #00ffff;
  text-align: center;
  margin-bottom: 2rem;
  animation: ${glow} 2s ease-in-out infinite;
  text-shadow: 0 0 20px rgba(0, 255, 255, 0.8);
`;

const SubTitle = styled.div`
  font-size: 1.2rem;
  color: #88cccc;
  text-align: center;
  margin-bottom: 3rem;
  opacity: 0.8;
`;

const ProgressContainer = styled.div`
  width: 300px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 1rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #00ffff, #0088ff);
  border-radius: 2px;
  animation: ${progressBar} 3s ease-out forwards;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.6);
`;

const LoadingText = styled.div`
  color: #88cccc;
  font-size: 0.9rem;
  text-align: center;
  opacity: 0.7;
`;

const StartupAnimation = ({ onComplete }) => {
  const [loadingText, setLoadingText] = useState('Initializing Quantum Security Platform...');

  useEffect(() => {
    const loadingSteps = [
      'Initializing Quantum Security Platform...',
      'Loading Multi-Language Processing Engines...',
      'Activating 5G Wave Detection Systems...',
      'Establishing Secure Communication Channels...',
      'Quantum Matrix Ready for Deployment'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < loadingSteps.length) {
        setLoadingText(loadingSteps[currentStep]);
      }
    }, 600);

    const timer = setTimeout(() => {
      clearInterval(interval);
      onComplete();
    }, 3200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <StartupContainer>
      <Logo>Q A S I A</Logo>
      <SubTitle>QUANTUM AUDIO & SECURITY INTELLIGENCE AI</SubTitle>
      <ProgressContainer>
        <ProgressFill />
      </ProgressContainer>
      <LoadingText>{loadingText}</LoadingText>
    </StartupContainer>
  );
};

export default StartupAnimation;