import React from 'react';
import styled, { keyframes } from 'styled-components';

// Clean animation for electrified sand particles
const particleFloat = keyframes`
  0% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-15px) translateX(8px);
    opacity: 0.8;
  }
  100% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
`;

// Clean wave flow animation
const waveFlow = keyframes`
  0% {
    transform: translateX(-100%);
    opacity: 0.1;
  }
  50% {
    transform: translateX(50%);
    opacity: 0.3;
  }
  100% {
    transform: translateX(200%);
    opacity: 0.1;
  }
`;

// Subtle glow effect for particles
const particleGlow = keyframes`
  0% {
    box-shadow: 0 0 3px rgba(212, 175, 55, 0.2);
  }
  50% {
    box-shadow: 0 0 8px rgba(247, 220, 111, 0.4);
  }
  100% {
    box-shadow: 0 0 3px rgba(212, 175, 55, 0.2);
  }
`;

const BackgroundContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at center, #001122 0%, #000000 100%);
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
`;

const WaveLayer = styled.div`
  position: absolute;
  width: 300%;
  height: 40%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(0, 255, 255, 0.1) 20%,
    rgba(0, 255, 255, 0.2) 40%,
    rgba(0, 128, 255, 0.15) 50%,
    rgba(0, 255, 255, 0.2) 60%,
    rgba(0, 255, 255, 0.1) 80%,
    transparent 100%
  );
  animation: ${waveFlow} ${props => props.$flowDuration}s infinite linear;
  animation-delay: ${props => props.$flowDelay}s;
  top: ${props => props.$topPosition}%;
  transform: skewY(${props => props.$skewAngle}deg);
  opacity: 0.6;
`;

const ParticleContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
`;

const Particle = styled.div`
  position: absolute;
  width: ${props => props.$particleSize}px;
  height: ${props => props.$particleSize}px;
  background: radial-gradient(circle, #D4AF37, #F7DC6F);
  border-radius: 50%;
  left: ${props => props.$xPosition}%;
  top: ${props => props.$yPosition}%;
  animation: 
    ${particleFloat} ${props => props.$floatDuration}s infinite ease-in-out ${props => props.$animationDelay}s,
    ${particleGlow} ${props => props.$glowDuration}s infinite ease-in-out ${props => props.$animationDelay}s;
`;

const ElectrifiedBackground = () => {
  // Generate fewer particles for cleaner effect
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    xPosition: Math.random() * 100,
    yPosition: Math.random() * 100,
    particleSize: Math.random() * 2 + 1,
    floatDuration: Math.random() * 8 + 6,
    glowDuration: Math.random() * 3 + 2,
    animationDelay: Math.random() * 6,
  }));

  // Generate cleaner wave layers
  const waves = Array.from({ length: 3 }, (_, i) => ({
    id: i,
    flowDuration: 20 + i * 8,
    flowDelay: i * 4,
    skewAngle: (i % 2 === 0 ? 1 : -1) * (Math.random() * 2 + 0.5),
    topPosition: 20 + i * 25,
  }));

  return (
    <BackgroundContainer>
      {/* White-gold wave layers */}
      {waves.map(wave => (
        <WaveLayer
          key={`wave-${wave.id}`}
          $flowDuration={wave.flowDuration}
          $flowDelay={wave.flowDelay}
          $skewAngle={wave.skewAngle}
          $topPosition={wave.topPosition}
        />
      ))}
      
      {/* Electrified sand particles */}
      <ParticleContainer>
        {particles.map(particle => (
          <Particle
            key={`particle-${particle.id}`}
            $xPosition={particle.xPosition}
            $yPosition={particle.yPosition}
            $particleSize={particle.particleSize}
            $floatDuration={particle.floatDuration}
            $glowDuration={particle.glowDuration}
            $animationDelay={particle.animationDelay}
          />
        ))}
      </ParticleContainer>
    </BackgroundContainer>
  );
};

export default ElectrifiedBackground;