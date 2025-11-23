import React, { useState, useEffect, Suspense } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import QuantumVisualization from './QuantumVisualization';
import HomepageSecurityDashboard from '../components/HomepageSecurityDashboard';
import RealTimeNeutralizationMonitor from '../components/RealTimeNeutralizationMonitor';
import EnvironmentAbuseMonitor from '../components/EnvironmentAbuseMonitor';
import PerformanceMetricsDashboard from '../components/PerformanceMetricsDashboard';
import SentinelAIWidget from '../components/SentinelAIWidget';
import { use24_7Monitoring } from '../hooks/useQuantumOptimization';
import zeroLatencyOptimizer from '../utils/ZeroLatencyOptimizer';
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
  FaCog,
  FaDownload,
  FaDesktop,
  FaApple,
  FaWindows,
  FaLinux,
  FaPhone,
  FaSatellite,
  FaVideo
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
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
  
  @media (max-width: 480px) {
    padding: 0.5rem;
  }
`;

const HeroSection = styled.section`
  text-align: center;
  padding: 4rem 0;
  background: radial-gradient(circle at center, rgba(0, 255, 255, 0.1) 0%, transparent 50%);
  border-radius: 20px;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    padding: 3rem 1rem;
    margin-bottom: 3rem;
    border-radius: 16px;
  }
  
  @media (max-width: 480px) {
    padding: 2rem 0.5rem;
    margin-bottom: 2rem;
    border-radius: 12px;
  }
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  background: linear-gradient(90deg, #00FFFF, #0080FF, #00FFFF);
  -webkit-background-clip: text;
  background-clip: text;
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
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-bottom: 3rem;
  }
  
  @media (max-width: 480px) {
    gap: 1rem;
    margin-bottom: 2rem;
  }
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
  
  @media (max-width: 768px) {
    padding: 1.5rem;
    border-radius: 12px;
  }
  
  @media (max-width: 480px) {
    padding: 1rem;
    border-radius: 8px;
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

const DownloadSection = styled.section`
  background: linear-gradient(135deg, rgba(0, 255, 255, 0.1) 0%, rgba(0, 100, 255, 0.1) 100%);
  border-radius: 20px;
  padding: 3rem;
  text-align: center;
  margin-bottom: 4rem;
  border: 1px solid rgba(0, 255, 255, 0.3);
`;

const DownloadTitle = styled.h2`
  color: white;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const DownloadSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const DownloadGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 900px;
  margin: 0 auto;
`;

const DownloadCard = styled.div`
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: rgba(0, 255, 255, 0.6);
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 255, 255, 0.25);
  }
`;

const PlatformIcon = styled.div`
  font-size: 3rem;
  color: #00FFFF;
  margin-bottom: 1rem;
`;

const PlatformName = styled.h3`
  color: white;
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
`;

const PlatformDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
`;

const DownloadButton = styled.button`
  background: linear-gradient(135deg, #00FFFF 0%, #0099FF 100%);
  color: #000;
  border: none;
  border-radius: 8px;
  padding: 0.8rem 1.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 auto;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 20px rgba(0, 255, 255, 0.4);
  }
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

      {/* Sentinel AI Platform Widget */}
      <SentinelAIWidget />

      <FeaturesGrid>
        <FeatureCard as={Link} to="/phone-tracker">
          <FeatureIcon>
            <FaPhone />
          </FeatureIcon>
          <FeatureTitle>UK Phone Tracker</FeatureTitle>
          <FeatureDescription>
            ADA safety-critical UK phone tracking with authentic carrier networks,
            Julia mathematical analysis, and Rust satellite integration for precise location data.
          </FeatureDescription>
        </FeatureCard>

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

      <DownloadSection>
        <DownloadTitle>
          <FaDownload style={{ marginRight: '1rem' }} />
          Download Quantum Security Platform
        </DownloadTitle>
        <DownloadSubtitle>
          Get the complete desktop application with QAI Assistant, multi-language AI processing, 
          and advanced threat detection capabilities for offline use.
        </DownloadSubtitle>
        
        <DownloadGrid>
          <DownloadCard onClick={() => {
            window.open('http://localhost:5005/api/download/macos', '_blank');
          }}>
            <PlatformIcon>
              <FaApple />
            </PlatformIcon>
            <PlatformName>macOS</PlatformName>
            <PlatformDescription>
              Native Swift integration with advanced voice recognition and system-level security features.
              Includes QAI Assistant with full Jarvis-style interaction.
            </PlatformDescription>
            <DownloadButton>
              <FaDownload />
              Download for Mac
            </DownloadButton>
          </DownloadCard>

          <DownloadCard onClick={() => {
            window.open('http://localhost:5005/api/download/windows', '_blank');
          }}>
            <PlatformIcon>
              <FaWindows />
            </PlatformIcon>
            <PlatformName>Windows</PlatformName>
            <PlatformDescription>
              Full Electron application with complete quantum security suite and real-time threat monitoring.
              Hardware-level wireless detection included.
            </PlatformDescription>
            <DownloadButton>
              <FaDownload />
              Download for Windows
            </DownloadButton>
          </DownloadCard>

          <DownloadCard onClick={() => {
            window.open('http://localhost:5005/api/download/linux', '_blank');
          }}>
            <PlatformIcon>
              <FaLinux />
            </PlatformIcon>
            <PlatformName>Linux</PlatformName>
            <PlatformDescription>
              Optimized for professional security environments with advanced CLI integration and 
              multi-language processing capabilities.
            </PlatformDescription>
            <DownloadButton>
              <FaDownload />
              Download for Linux
            </DownloadButton>
          </DownloadCard>
        </DownloadGrid>

        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(0, 0, 0, 0.2)', borderRadius: '12px' }}>
          <h4 style={{ color: '#00FFFF', marginBottom: '1rem' }}>🚀 Version 2.0.0 Features</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', color: 'rgba(255, 255, 255, 0.8)' }}>
            <div>• QAI Multi-language AI Assistant</div>
            <div>• Real-time threat detection</div>
            <div>• Voice recognition & synthesis</div>
            <div>• Cross-platform compatibility</div>
            <div>• Offline security processing</div>
            <div>• Native system integration</div>
          </div>
        </div>
      </DownloadSection>

      {/* Real-time Security Dashboard */}
      <HomepageSecurityDashboard />

      {/* 24/7 Neutralization Monitor */}
      <Suspense fallback={<div style={{ color: '#00ff41', textAlign: 'center', padding: '2rem' }}>Loading real-time monitoring...</div>}>
        <RealTimeNeutralizationMonitor />
      </Suspense>

      {/* Environment Abuse Detection Monitor */}
      <Suspense fallback={<div style={{ color: '#ff8c42', textAlign: 'center', padding: '2rem' }}>Loading abuse detection...</div>}>
        <EnvironmentAbuseMonitor />
      </Suspense>

      {/* Performance Metrics Dashboard */}
      <Suspense fallback={<div style={{ color: '#00ffff', textAlign: 'center', padding: '2rem' }}>Loading performance metrics...</div>}>
        <PerformanceMetricsDashboard />
      </Suspense>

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