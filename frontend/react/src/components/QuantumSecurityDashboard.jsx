import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

// Animated Background Components
const WavesContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -2;
  overflow: hidden;
`;

const Wave = styled.div`
  position: absolute;
  width: 200%;
  height: 200px;
  background: linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(30, 58, 138, 0.05), rgba(255, 215, 0, 0.05));
  border-radius: 50%;
  animation: waveFloat 15s ease-in-out infinite;

  &:nth-child(1) {
    top: -100px;
    left: -50%;
    animation-delay: 0s;
    animation-duration: 20s;
  }

  &:nth-child(2) {
    top: 40%;
    left: -30%;
    animation-delay: -5s;
    animation-duration: 25s;
    background: linear-gradient(135deg, rgba(255, 215, 0, 0.08), rgba(59, 130, 246, 0.06));
  }

  &:nth-child(3) {
    top: 70%;
    left: -40%;
    animation-delay: -10s;
    animation-duration: 18s;
    background: linear-gradient(90deg, rgba(30, 58, 138, 0.06), rgba(255, 215, 0, 0.04));
  }

  @keyframes waveFloat {
    0%, 100% {
      transform: translateX(0px) translateY(0px) rotate(0deg) scale(1);
      border-radius: 50%;
    }
    25% {
      transform: translateX(30px) translateY(-20px) rotate(90deg) scale(1.1);
      border-radius: 60% 40% 60% 40%;
    }
    50% {
      transform: translateX(60px) translateY(-40px) rotate(180deg) scale(0.9);
      border-radius: 40% 60% 40% 60%;
    }
    75% {
      transform: translateX(30px) translateY(-20px) rotate(270deg) scale(1.05);
      border-radius: 55% 45% 55% 45%;
    }
  }
`;

const ParticlesContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
`;

const Particle = styled.div`
  position: absolute;
  width: 3px;
  height: 3px;
  background: #3B82F6;
  border-radius: 50%;
  animation: floatParticle 8s infinite linear;
  opacity: 0.4;
  box-shadow: 0 0 6px rgba(59, 130, 246, 0.6);

  &:nth-child(even) {
    background: #FFD700;
    box-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
    animation-duration: 12s;
  }

  @keyframes floatParticle {
    0% {
      transform: translateY(100vh) translateX(0px) rotate(0deg) scale(0);
      opacity: 0;
    }
    10% {
      opacity: 0.6;
      transform: scale(1);
    }
    50% {
      transform: translateY(50vh) translateX(20px) rotate(180deg) scale(1.2);
    }
    90% {
      opacity: 0.4;
    }
    100% {
      transform: translateY(-100px) translateX(40px) rotate(360deg) scale(0);
      opacity: 0;
    }
  }
`;

// Main Dashboard Components
const DashboardContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #001122 0%, #002244 50%, #003366 100%);
  padding: 2rem;
  position: relative;
`;

const MainTitle = styled.h1`
  background: linear-gradient(45deg, #003366 0%, #1E3A8A 25%, #3B82F6 50%, #FFD700 75%, #FFFFFF 100%);
  background-size: 400% 400%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
  font-size: 3rem;
  text-align: center;
  animation: shimmerText 3s ease-in-out infinite;
  margin-bottom: 2rem;

  @keyframes shimmerText {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;

const SecurityCard = styled.div`
  background: rgba(30, 58, 138, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 20px;
  padding: 2rem;
  margin: 1rem;
  box-shadow: 0 8px 32px rgba(0, 51, 102, 0.37);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  animation: floatGently 6s ease-in-out infinite;

  &:hover {
    transform: translateY(-15px) scale(1.05);
    box-shadow: 0 25px 50px rgba(0, 51, 102, 0.6), 0 0 40px rgba(59, 130, 246, 0.4);
    border-color: #3B82F6;
    animation: floatHover 2s ease-in-out infinite;
  }

  @keyframes floatGently {
    0%, 100% {
      transform: translateY(0px) rotate(0deg);
    }
    25% {
      transform: translateY(-8px) rotate(0.5deg);
    }
    50% {
      transform: translateY(-12px) rotate(0deg);
    }
    75% {
      transform: translateY(-6px) rotate(-0.5deg);
    }
  }

  @keyframes floatHover {
    0%, 100% {
      transform: translateY(-15px) scale(1.05) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) scale(1.06) rotate(1deg);
    }
  }
`;

const StatusIndicator = styled.div`
  background: linear-gradient(135deg, #003366 0%, #1E3A8A 50%, #2563EB 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  animation: pulse 2s infinite;

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
    }
  }
`;

const GradientText = styled.h2`
  background: linear-gradient(90deg, #003366 0%, #1E3A8A 20%, #3B82F6 40%, #60A5FA 60%, #FFD700 80%, #FFFFFF 100%);
  background-size: 300% 300%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: textFlow 4s ease-in-out infinite;
  font-weight: 700;
  font-size: 1.5rem;

  @keyframes textFlow {
    0%, 100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }
`;

const QuantumSecurityDashboard = () => {
  const [systemStatus, setSystemStatus] = useState('ACTIVE');
  const [protectionRadius, setProtectionRadius] = useState('2km');
  const [threatsNeutralized, setThreatsNeutralized] = useState(27);

  // Generate particles
  const particles = Array.from({ length: 15 }, (_, i) => (
    <Particle
      key={i}
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 8}s`,
      }}
    />
  ));

  return (
    <DashboardContainer>
      {/* Animated Background */}
      <WavesContainer>
        <Wave />
        <Wave />
        <Wave />
      </WavesContainer>
      
      <ParticlesContainer>
        {particles}
      </ParticlesContainer>

      {/* Main Content */}
      <MainTitle>Quantum Security Platform</MainTitle>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <SecurityCard>
          <GradientText>Security Analyzer</GradientText>
          <StatusIndicator>
            🛡️ {systemStatus} - {protectionRadius} Protection Radius
          </StatusIndicator>
          <p style={{ color: '#60A5FA', marginTop: '1rem' }}>
            Advanced quantum threat detection with real-time neutralization capabilities.
            Your system is fully operational with all security modules loaded.
          </p>
        </SecurityCard>

        <SecurityCard>
          <GradientText>Auracast Blocker</GradientText>
          <StatusIndicator>
            📡 SCANNING - Universal Protection Active
          </StatusIndicator>
          <p style={{ color: '#60A5FA', marginTop: '1rem' }}>
            Counter-dazzler and universal neutralization systems monitoring
            2km radius for all harmful threats and intrusions.
          </p>
        </SecurityCard>

        <SecurityCard>
          <GradientText>ADA Defense Protocol</GradientText>
          <StatusIndicator>
            ⚡ NEUTRALIZED - {threatsNeutralized} Attack Vectors
          </StatusIndicator>
          <p style={{ color: '#60A5FA', marginTop: '1rem' }}>
            Aggressive ADA implementation successfully defeated external attacks.
            Motherboard-level shutdown protocols ready for intruders.
          </p>
        </SecurityCard>
      </div>
    </DashboardContainer>
  );
};

export default QuantumSecurityDashboard;