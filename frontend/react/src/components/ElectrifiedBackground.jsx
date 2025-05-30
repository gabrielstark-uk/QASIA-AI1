import React from 'react';
import styled, { keyframes } from 'styled-components';

// Animation for electrified sand particles
const particleFloat = keyframes`
  0% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-20px) translateX(10px);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-10px) translateX(-5px);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-30px) translateX(15px);
    opacity: 0.8;
  }
  100% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
`;

const waveFlow = keyframes`
  0% {
    transform: translateX(-100%) scaleY(1);
    opacity: 0.2;
  }
  50% {
    transform: translateX(50%) scaleY(1.2);
    opacity: 0.4;
  }
  100% {
    transform: translateX(200%) scaleY(1);
    opacity: 0.2;
  }
`;

const electricPulse = keyframes`
  0% {
    box-shadow: 0 0 5px rgba(212, 175, 55, 0.2);
  }
  50% {
    box-shadow: 0 0 20px rgba(212, 175, 55, 0.4), 0 0 30px rgba(247, 220, 111, 0.2);
  }
  100% {
    box-shadow: 0 0 5px rgba(212, 175, 55, 0.2);
  }
`;

const BackgroundContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: #000000;
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
`;

const WaveLayer = styled.div`
  position: absolute;
  width: 200%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(212, 175, 55, 0.1) 25%,
    rgba(247, 220, 111, 0.15) 50%,
    rgba(212, 175, 55, 0.1) 75%,
    transparent 100%
  );
  animation: ${waveFlow} ${props => props.$duration || 15}s infinite linear;
  animation-delay: ${props => props.$delay || 0}s;
  transform: skewY(${props => props.$skew || 2}deg);
  top: ${props => props.$top || 0}%;
  height: ${props => props.$height || 100}%;
`;

const ParticleContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
`;

const Particle = styled.div`
  position: absolute;
  width: ${props => props.$size || 2}px;
  height: ${props => props.$size || 2}px;
  background: radial-gradient(circle, #D4AF37, #F7DC6F);
  border-radius: 50%;
  left: ${props => props.$x || 0}%;
  top: ${props => props.$y || 0}%;
  animation: 
    ${particleFloat} ${props => props.$duration || 8}s infinite ease-in-out,
    ${electricPulse} ${props => props.$pulseDuration || 3}s infinite ease-in-out;
  animation-delay: ${props => props.$delay || 0}s;
`;

const ElectrifiedBackground = () => {
  // Generate particles for electrified sand effect
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 6,
    pulseDuration: Math.random() * 4 + 2,
    delay: Math.random() * 8,
  }));

  // Generate wave layers
  const waves = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    duration: 15 + i * 5,
    delay: i * 3,
    skew: (i % 2 === 0 ? 1 : -1) * (Math.random() * 3 + 1),
    top: Math.random() * 80,
    height: Math.random() * 40 + 20,
  }));

  return (
    <BackgroundContainer>
      {/* Wave layers */}
      {waves.map(wave => (
        <WaveLayer
          key={`wave-${wave.id}`}
          $duration={wave.duration}
          $delay={wave.delay}
          $skew={wave.skew}
          $top={wave.top}
          $height={wave.height}
        />
      ))}
      
      {/* Electrified sand particles */}
      <ParticleContainer>
        {particles.map(particle => (
          <Particle
            key={`particle-${particle.id}`}
            $x={particle.x}
            $y={particle.y}
            $size={particle.size}
            $duration={particle.duration}
            $pulseDuration={particle.pulseDuration}
            $delay={particle.delay}
          />
        ))}
      </ParticleContainer>
    </BackgroundContainer>
  );
};

export default ElectrifiedBackground;