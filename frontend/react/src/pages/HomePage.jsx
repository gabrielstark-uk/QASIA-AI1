import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import QuantumVisualization from './QuantumVisualization';
import { 
  FaShieldAlt, 
  FaBolt, 
  FaMapMarkerAlt, 
  FaSearch,
  FaRadiation,
  FaChevronRight,
  FaMicrophone,
  FaWaveSquare,
  FaRocket,
  FaEye,
  FaBroadcastTower,
  FaCog
} from 'react-icons/fa';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.mainGradient};
  color: ${props => props.theme.colors.textPrimary};
  padding: 2rem;
`;

const HeroSection = styled.section`
  text-align: center;
  padding: 4rem 0;
  max-width: 1200px;
  margin: 0 auto 4rem auto;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary}, ${props => props.theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  animation: ${pulseGlow} 3s ease-in-out infinite;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #00FFFF, #0080FF);
  color: #000;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  animation: ${float} 3s ease-in-out infinite;

  &:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.4);
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  animation: ${pulseGlow} 4s ease-in-out infinite;

  &:hover {
    border-color: rgba(0, 255, 255, 0.5);
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.2);
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  color: #00FFFF;
  margin-bottom: 1rem;
  animation: ${float} 2s ease-in-out infinite;
`;

const FeatureTitle = styled.h3`
  font-size: 1.3rem;
  color: white;
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
`;

const StatsSection = styled.section`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
  padding: 3rem;
  text-align: center;
  margin-bottom: 4rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #00FFFF;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
`;

const HomePage = () => {
  const [systemStats, setSystemStats] = useState({
    threatsDetected: 0,
    threatsNeutralized: 0,
    protectionRadius: '2km',
    precision: '1mm GPS'
  });

  useEffect(() => {
    // Fetch system status
    const fetchSystemStatus = async () => {
      try {
        const response = await fetch('/api/security/system-status');
        const data = await response.json();
        setSystemStats({
          threatsDetected: data.threats_detected || 0,
          threatsNeutralized: data.threats_neutralized || 0,
          protectionRadius: `${data.protection_radius || 2000}m`,
          precision: data.precision_level || '1mm GPS'
        });
      } catch (error) {
        console.log('System status will be available when connected');
      }
    };

    fetchSystemStatus();
    const interval = setInterval(fetchSystemStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Container>
      <HeroSection>
        <Title>QUANTUM AUDIO & SECURITY INTELLIGENCE AI</Title>
        <Subtitle>
          Advanced quantum audio processing and security intelligence platform with 
          millimeter-precision threat detection, voice enhancement, and real-time neutralization.
        </Subtitle>
        <CTAButton to="/security-analyzer">
          <FaShieldAlt />
          Launch Security Analyzer
          <FaChevronRight />
        </CTAButton>
      </HeroSection>

      <FeaturesGrid>
        <FeatureCard as={Link} to="/audio-master">
          <FeatureIcon>
            <FaMicrophone />
          </FeatureIcon>
          <FeatureTitle>Audio Master</FeatureTitle>
          <FeatureDescription>
            Advanced quantum audio processing with voice enhancement, noise reduction,
            and spatial audio capabilities for professional-grade sound analysis.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard as={Link} to="/security-analyzer">
          <FeatureIcon>
            <FaShieldAlt />
          </FeatureIcon>
          <FeatureTitle>Security Analyzer</FeatureTitle>
          <FeatureDescription>
            Real-time threat detection and analysis with 1mm GPS precision,
            covering electromagnetic, optical, and acoustic threat vectors.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard as={Link} to="/auracast-defense">
          <FeatureIcon>
            <FaBroadcastTower />
          </FeatureIcon>
          <FeatureTitle>Auracast Defense</FeatureTitle>
          <FeatureDescription>
            Complete protection against Auracast interference with tsunami siren
            override capabilities and 10-meter radius device neutralization.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard as={Link} to="/wireless-threat-detection">
          <FeatureIcon>
            <FaSearch />
          </FeatureIcon>
          <FeatureTitle>Wireless Detection</FeatureTitle>
          <FeatureDescription>
            Hardware-based wireless threat scanning using real network interfaces
            for authentic detection of dazzlers, voice cloning, and EM weapons.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard as={Link} to="/3d-visualization">
          <FeatureIcon>
            <FaRocket />
          </FeatureIcon>
          <FeatureTitle>3D Visualization</FeatureTitle>
          <FeatureDescription>
            Enhanced 3D threat visualization with ADA safety verification, 
            Julia mathematical processing, and real-time street view integration.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>
            <FaRadiation />
          </FeatureIcon>
          <FeatureTitle>Multi-Language Engine</FeatureTitle>
          <FeatureDescription>
            Powered by ADA, Julia, R, C++, Java, and Rust for safety-critical
            formal verification and high-performance quantum security processing.
          </FeatureDescription>
        </FeatureCard>
      </FeaturesGrid>

      <StatsSection>
        <h2 style={{ color: 'white', marginBottom: '1rem' }}>System Performance</h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
          Real-time quantum security metrics and protection statistics
        </p>
        
        <StatsGrid>
          <StatItem>
            <StatNumber>{systemStats.threatsDetected}</StatNumber>
            <StatLabel>Threats Detected</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{systemStats.threatsNeutralized}</StatNumber>
            <StatLabel>Threats Neutralized</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{systemStats.protectionRadius}</StatNumber>
            <StatLabel>Protection Radius</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{systemStats.precision}</StatNumber>
            <StatLabel>GPS Precision</StatLabel>
          </StatItem>
        </StatsGrid>
      </StatsSection>

      <section style={{ marginTop: '4rem' }}>
        <h2 style={{ color: 'white', marginBottom: '2rem', textAlign: 'center' }}>
          Quantum Matrix Visualization
        </h2>
        <div style={{ 
          background: 'rgba(0, 0, 0, 0.3)', 
          borderRadius: '15px', 
          padding: '1rem',
          border: '1px solid rgba(0, 255, 255, 0.2)'
        }}>
          <QuantumVisualization />
        </div>
      </section>
    </Container>
  );
};

export default HomePage;