import styled, { keyframes } from 'styled-components';
import { useEffect, useRef } from 'react';
import quantumAnimationEngine from '../utils/AnimationEngine';

// Shared animations
export const pulseGlow = keyframes`
  0% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(0, 255, 255, 0.6); }
  100% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
`;

export const titlePulse = keyframes`
  0% { 
    text-shadow: 0 0 20px rgba(0, 255, 255, 0.5), 0 0 40px rgba(255, 215, 0, 0.3); 
  }
  50% { 
    text-shadow: 0 0 40px rgba(0, 255, 255, 0.8), 0 0 80px rgba(255, 215, 0, 0.6); 
  }
  100% { 
    text-shadow: 0 0 20px rgba(0, 255, 255, 0.5), 0 0 40px rgba(255, 215, 0, 0.3); 
  }
`;

export const wavePattern = keyframes`
  0% { transform: translateX(0) translateY(0); }
  25% { transform: translateX(-10px) translateY(-5px); }
  50% { transform: translateX(0) translateY(-10px); }
  75% { transform: translateX(10px) translateY(-5px); }
  100% { transform: translateX(0) translateY(0); }
`;

// Shared container for consistent page layout
export const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 2rem;
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 20%, rgba(0, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 215, 0, 0.1) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
  }
`;

// Shared content wrapper
export const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
`;

// Shared page title with consistent styling
export const PageTitle = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
  background: linear-gradient(45deg, #00ffff, #ffd700);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${titlePulse} 3s ease-in-out infinite;
`;

// Shared subtitle
export const PageSubtitle = styled.p`
  font-size: 1.2rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 3rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

// Enhanced pulsating card with multi-language animation support
export const PulsatingCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
  animation: ${pulseGlow} 4s ease-in-out infinite;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: rgba(0, 255, 255, 0.5);
    transform: translateY(-5px);
    animation-duration: 2s;
  }

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      45deg,
      transparent 30%,
      rgba(0, 255, 255, 0.1) 50%,
      transparent 70%
    );
    animation: ${wavePattern} 6s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
  }

  & > * {
    position: relative;
    z-index: 1;
  }
`;

// Shared grid layout
export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

// Shared button styles
export const QuantumButton = styled.button`
  background: linear-gradient(45deg, rgba(0, 255, 255, 0.2), rgba(255, 215, 0, 0.2));
  border: 1px solid rgba(0, 255, 255, 0.5);
  border-radius: 8px;
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${pulseGlow} 4s ease-in-out infinite;

  &:hover {
    background: linear-gradient(45deg, rgba(0, 255, 255, 0.4), rgba(255, 215, 0, 0.4));
    transform: translateY(-2px);
    animation-duration: 2s;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// Shared status indicator
export const StatusIndicator = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  animation: ${pulseGlow} 3s ease-in-out infinite;
  
  &.online {
    background: rgba(0, 255, 0, 0.2);
    border: 1px solid rgba(0, 255, 0, 0.5);
    color: #00ff00;
  }
  
  &.offline {
    background: rgba(255, 0, 0, 0.2);
    border: 1px solid rgba(255, 0, 0, 0.5);
    color: #ff0000;
  }
  
  &.warning {
    background: rgba(255, 215, 0, 0.2);
    border: 1px solid rgba(255, 215, 0, 0.5);
    color: #ffd700;
  }
`;

// Shared loading spinner
export const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid rgba(0, 255, 255, 0.3);
  border-top: 3px solid #00ffff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 2rem auto;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

// Shared metric display
export const MetricCard = styled(PulsatingCard)`
  text-align: center;
  
  .metric-value {
    font-size: 2.5rem;
    font-weight: bold;
    background: linear-gradient(45deg, #00ffff, #ffd700);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: block;
    margin-bottom: 0.5rem;
  }
  
  .metric-label {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1rem;
  }
`;

// Enhanced Quantum Animation Hook with Multi-Language Support
export const useQuantumAnimation = (options = {}) => {
  const elementRef = useRef(null);
  const animationIdRef = useRef(null);

  useEffect(() => {
    if (elementRef.current && quantumAnimationEngine) {
      // Initialize enhanced animation with Julia mathematical precision
      animationIdRef.current = quantumAnimationEngine.createPulsatingAnimation(
        elementRef.current,
        {
          intensity: 1.2,
          frequency: 0.6,
          colorWave: true,
          quantumEffect: true,
          precision: 'julia', // Use Julia for mathematical precision
          ...options
        }
      );

      console.log('🔮 Enhanced quantum animation initialized with Julia precision');
    }

    return () => {
      if (animationIdRef.current && quantumAnimationEngine) {
        quantumAnimationEngine.stopAnimation(animationIdRef.current);
      }
    };
  }, [options]);

  return elementRef;
};

// Enhanced Pulsating Card Component with integrated animation engine
export const EnhancedPulsatingCard = ({ children, animationOptions = {}, ...props }) => {
  const animationRef = useQuantumAnimation(animationOptions);

  return (
    <PulsatingCard ref={animationRef} {...props}>
      {children}
    </PulsatingCard>
  );
};