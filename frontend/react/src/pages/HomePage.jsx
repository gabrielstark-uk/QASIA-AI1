import React, { useState, useEffect, Suspense } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import QuantumVisualization from './QuantumVisualization';
import HomepageSecurityDashboard from '../components/HomepageSecurityDashboard';
import EnvironmentAbuseMonitor from '../components/EnvironmentAbuseMonitor';
import PerformanceMetricsDashboard from '../components/PerformanceMetricsDashboard';
import SentinelAIWidget from '../components/SentinelAIWidget';
import { use24_7Monitoring } from '../hooks/useQuantumOptimization';
import zeroLatencyOptimizer from '../utils/ZeroLatencyOptimizer';
import { useThreatData } from '../contexts/ThreatDataContext';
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
  const { 
    quantumData, 
    hardwareData, 
    satelliteData,
    streetViewData,
    abuseDetectionData,
    transmissionData,
    systemHealth,
    getTotalThreats,
    getActiveBroadcasts
  } = useThreatData();

  const totalThreats = getTotalThreats();
  const activeBroadcasts = getActiveBroadcasts();
  
  const getSystemHealthColor = (health) => {
    switch(health) {
      case 'operational': return '#00ff00';
      case 'degraded': return '#ffaa00';
      case 'critical': return '#ff0000';
      default: return '#888888';
    }
  };

  const getSystemHealthLabel = (health) => {
    switch(health) {
      case 'operational': return 'Operational';
      case 'degraded': return 'Degraded';
      case 'critical': return 'Critical';
      default: return 'Unknown';
    }
  };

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
          <FaDownload style={{ marginRight: '0.5rem' }} />
          Download Desktop Application
        </DownloadTitle>
        <DownloadSubtitle>
          Full-featured quantum security platform with QAI Assistant, offline processing, and advanced threat detection.
        </DownloadSubtitle>
        
        <DownloadGrid>
          <DownloadCard onClick={() => window.open('http://localhost:5005/api/download/macos', '_blank')}>
            <PlatformIcon><FaApple /></PlatformIcon>
            <PlatformName>macOS</PlatformName>
            <PlatformDescription>
              Native Swift integration with Jarvis-style QAI Assistant and advanced voice recognition.
            </PlatformDescription>
            <DownloadButton>
              <FaDownload /> Download for Mac
            </DownloadButton>
          </DownloadCard>

          <DownloadCard onClick={() => window.open('http://localhost:5005/api/download/windows', '_blank')}>
            <PlatformIcon><FaWindows /></PlatformIcon>
            <PlatformName>Windows</PlatformName>
            <PlatformDescription>
              Complete quantum security suite with hardware-level wireless detection.
            </PlatformDescription>
            <DownloadButton>
              <FaDownload /> Download for Windows
            </DownloadButton>
          </DownloadCard>

          <DownloadCard onClick={() => window.open('http://localhost:5005/api/download/linux', '_blank')}>
            <PlatformIcon><FaLinux /></PlatformIcon>
            <PlatformName>Linux</PlatformName>
            <PlatformDescription>
              Professional-grade security with advanced CLI and multi-language processing.
            </PlatformDescription>
            <DownloadButton>
              <FaDownload /> Download for Linux
            </DownloadButton>
          </DownloadCard>
        </DownloadGrid>

        <div style={{ 
          marginTop: '2rem', 
          padding: '1.2rem', 
          background: 'rgba(0, 0, 0, 0.3)', 
          borderRadius: '12px',
          border: '1px solid rgba(0, 255, 255, 0.2)'
        }}>
          <h4 style={{ color: '#00FFFF', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
            ✨ Version 2.0.0 - Key Features
          </h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '0.8rem', 
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '0.95rem'
          }}>
            <div>• QAI Multi-language AI</div>
            <div>• Real-time threat detection</div>
            <div>• Voice recognition & TTS</div>
            <div>• Cross-platform support</div>
            <div>• Offline security</div>
            <div>• Native integration</div>
          </div>
        </div>
      </DownloadSection>

      {/* Real-time Security Dashboard with 24/7 Neutralization */}
      <HomepageSecurityDashboard />

      {/* Environment Abuse Detection Monitor */}
      <Suspense fallback={<div style={{ color: '#ff8c42', textAlign: 'center', padding: '2rem' }}>Loading abuse detection...</div>}>
        <EnvironmentAbuseMonitor />
      </Suspense>

      {/* Performance Metrics Dashboard */}
      <Suspense fallback={<div style={{ color: '#00ffff', textAlign: 'center', padding: '2rem' }}>Loading performance metrics...</div>}>
        <PerformanceMetricsDashboard />
      </Suspense>

      <StatsSection>
        <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>System Performance</h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '1rem' }}>
          Real-time quantum security metrics from all backend systems
        </p>
        
        <div style={{ 
          marginBottom: '2rem',
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.2)',
          borderRadius: '10px',
          border: `2px solid ${getSystemHealthColor(systemHealth.overall)}`
        }}>
          <div style={{ 
            color: getSystemHealthColor(systemHealth.overall),
            fontSize: '1.2rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem'
          }}>
            Overall System: {getSystemHealthLabel(systemHealth.overall)}
          </div>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.5rem',
            fontSize: '0.9rem',
            color: 'rgba(255, 255, 255, 0.8)'
          }}>
            <div>
              <span style={{ color: getSystemHealthColor(systemHealth.quantum) }}>●</span> Quantum
            </div>
            <div>
              <span style={{ color: getSystemHealthColor(systemHealth.hardware) }}>●</span> Hardware
            </div>
            <div>
              <span style={{ color: getSystemHealthColor(systemHealth.satellite) }}>●</span> Satellite
            </div>
            <div>
              <span style={{ color: getSystemHealthColor(systemHealth.streetView) }}>●</span> Street View
            </div>
            <div>
              <span style={{ color: getSystemHealthColor(systemHealth.abuseDetection) }}>●</span> Abuse Detection
            </div>
            <div>
              <span style={{ color: getSystemHealthColor(systemHealth.transmission) }}>●</span> Transmission
            </div>
          </div>
        </div>
        
        <StatsGrid>
          <StatItem>
            <StatNumber>{totalThreats}</StatNumber>
            <StatLabel>Total Threats</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{quantumData.threats?.length || 0}</StatNumber>
            <StatLabel>Quantum Threats</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{hardwareData.wirelessThreats?.length || 0}</StatNumber>
            <StatLabel>Wireless Threats</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{satelliteData.detections?.length || 0}</StatNumber>
            <StatLabel>Satellite Detections</StatLabel>
          </StatItem>

          <StatItem>
            <StatNumber>{abuseDetectionData.recentDetections?.length || 0}</StatNumber>
            <StatLabel>Abuse Detections</StatLabel>
          </StatItem>

          <StatItem>
            <StatNumber>{activeBroadcasts.length}</StatNumber>
            <StatLabel>Active Broadcasts</StatLabel>
          </StatItem>

          <StatItem>
            <StatNumber>{transmissionData.devices?.length || 0}</StatNumber>
            <StatLabel>Broadcast Devices</StatLabel>
          </StatItem>

          <StatItem>
            <StatNumber>10km</StatNumber>
            <StatLabel>Broadcast Radius</StatLabel>
          </StatItem>
        </StatsGrid>

        <div style={{ 
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'rgba(0, 255, 255, 0.05)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 255, 255, 0.3)'
        }}>
          <h3 style={{ color: '#00FFFF', marginBottom: '1rem', fontSize: '1.2rem' }}>
            Backend Systems Status
          </h3>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '0.95rem'
          }}>
            <div>
              <strong>Quantum Security:</strong> {quantumData.loading ? 'Loading...' : quantumData.status?.active ? '✓ Active' : '✗ Inactive'}
            </div>
            <div>
              <strong>Hardware Scanner:</strong> {hardwareData.loading ? 'Loading...' : hardwareData.status?.active ? '✓ Active' : '✗ Inactive'}
            </div>
            <div>
              <strong>Satellite Tracking:</strong> {satelliteData.loading ? 'Loading...' : satelliteData.status?.active ? '✓ Active' : '✗ Inactive'}
            </div>
            <div>
              <strong>Street View:</strong> {streetViewData.loading ? 'Loading...' : streetViewData.feeds?.length > 0 ? `✓ ${streetViewData.feeds.length} Feeds` : '✗ No Feeds'}
            </div>
            <div>
              <strong>Abuse Detection:</strong> {abuseDetectionData.loading ? 'Loading...' : abuseDetectionData.status?.active ? '✓ Active' : '✗ Inactive'}
            </div>
            <div>
              <strong>Transmission:</strong> {transmissionData.loading ? 'Loading...' : transmissionData.devices?.length > 0 ? `✓ ${transmissionData.devices.length} Devices` : '✗ No Devices'}
            </div>
          </div>
        </div>
      </StatsSection>

      {/* Sentinel AI Platform Widget */}
      <SentinelAIWidget />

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