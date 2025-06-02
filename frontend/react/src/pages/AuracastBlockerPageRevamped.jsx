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
  FaDatabase,
  FaVolumeOff,
  FaEyeSlash,
  FaMapMarkerAlt,
  FaAtom,
  FaLocationArrow,
  FaMicrophone,
  FaSkull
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

const glowAnimation = keyframes`
  0% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
  }
  50% {
    box-shadow: 0 0 30px rgba(59, 130, 246, 0.8);
  }
  100% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
  }
`;

const scanAnimation = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`;

// Main Container
const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #1e40af 100%);
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 50%);
    z-index: 0;
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #fbbf24, #f59e0b, #d97706);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  animation: ${glowAnimation} 3s ease-in-out infinite;
`;

const Subtitle = styled.p`
  font-size: 1.4rem;
  color: #e5e7eb;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

// Control Panel Section
const ControlSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ControlPanel = styled.div`
  background: rgba(30, 58, 138, 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
    border-color: rgba(59, 130, 246, 0.5);
  }
`;

const ControlTitle = styled.h3`
  font-size: 1.5rem;
  color: #fbbf24;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatusLight = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.active ? '#10b981' : '#ef4444'};
  animation: ${props => props.active ? pulseAnimation : 'none'} 2s infinite;
`;

const StatusText = styled.span`
  color: #e5e7eb;
  font-weight: 500;
`;

const ActionButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0.5rem 0;
  
  ${props => props.primary ? css`
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #2563eb, #1e40af);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
    }
  ` : css`
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
    border: 1px solid rgba(239, 68, 68, 0.3);
    
    &:hover {
      background: rgba(239, 68, 68, 0.2);
      border-color: rgba(239, 68, 68, 0.5);
    }
  `}
`;

// Defense Grid
const DefenseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
`;

const DefenseCard = styled.div`
  background: rgba(30, 58, 138, 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 51, 102, 0.5), 0 0 30px rgba(59, 130, 246, 0.3);
    border-color: rgba(59, 130, 246, 0.5);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 0;
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    transition: height 0.4s ease;
  }
  
  &:hover::before {
    height: 100%;
  }
`;

const DefenseIcon = styled.div`
  font-size: 2.5rem;
  color: #3b82f6;
  margin-bottom: 1.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  animation: ${pulseAnimation} 3s infinite;
  
  &:hover {
    color: #fbbf24;
    transform: scale(1.1);
  }
`;

const DefenseTitle = styled.h3`
  font-size: 1.3rem;
  color: #fbbf24;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const DefenseDescription = styled.p`
  color: #d1d5db;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const DefenseMetric = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0.5rem 0;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(59, 130, 246, 0.2);
  
  &:last-child {
    border-bottom: none;
  }
`;

const MetricLabel = styled.span`
  color: #9ca3af;
  font-size: 0.9rem;
`;

const MetricValue = styled.span`
  color: #10b981;
  font-weight: 600;
`;

// Stats Section
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 3rem 0;
`;

const StatCard = styled.div`
  background: rgba(30, 58, 138, 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 900;
  color: #fbbf24;
  margin-bottom: 0.5rem;
  animation: ${glowAnimation} 2s ease-in-out infinite;
`;

const StatLabel = styled.div`
  color: #d1d5db;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const AuracastBlockerPage = () => {
  const [systemStatus, setSystemStatus] = useState({
    blocker_running: false,
    detector_running: false,
    active_blocks: 0,
    transmitters_detected: 0,
    protection_radius: 5000,
    neutralization_systems: 16
  });

  const [threatHistory, setThreatHistory] = useState([]);
  const [monitoring, setMonitoring] = useState(false);

  useEffect(() => {
    fetchSystemStatus();
    fetchThreatHistory();
    const interval = setInterval(() => {
      if (monitoring) {
        fetchSystemStatus();
        fetchThreatHistory();
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [monitoring]);

  const fetchSystemStatus = async () => {
    try {
      const response = await fetch('/api/auracast/status');
      if (response.ok) {
        const data = await response.json();
        setSystemStatus(data);
      }
    } catch (error) {
      console.error('Error fetching system status:', error);
    }
  };

  const fetchThreatHistory = async () => {
    try {
      const response = await fetch('/api/defense/threat-history');
      if (response.ok) {
        const data = await response.json();
        setThreatHistory(data.threat_history || []);
      }
    } catch (error) {
      console.error('Error fetching threat history:', error);
    }
  };

  const toggleBlocker = async () => {
    try {
      const endpoint = systemStatus.blocker_running ? '/api/auracast/stop' : '/api/auracast/start';
      const response = await fetch(endpoint, { method: 'POST' });
      if (response.ok) {
        fetchSystemStatus();
      }
    } catch (error) {
      console.error('Error toggling blocker:', error);
    }
  };

  const activateMonitoring = async () => {
    try {
      const response = await fetch('/api/defense/activate-monitoring', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scan_interval_seconds: 1,
          auto_neutralization: true,
          threat_sensitivity: "HIGH"
        })
      });
      if (response.ok) {
        setMonitoring(true);
        fetchSystemStatus();
      }
    } catch (error) {
      console.error('Error activating monitoring:', error);
    }
  };

  return (
    <Container>
      <ContentWrapper>
        <Header>
          <Title>🛡️ Explosive Quantum Auracast Blocker</Title>
          <Subtitle>
            Advanced 5KM Explosive Protection • Nuclear-Level Threat Neutralization • Molecular Disintegration Technology
          </Subtitle>
        </Header>

        <ControlSection>
          <ControlPanel>
            <ControlTitle>
              <FaShieldAlt />
              Explosive Protection Control
            </ControlTitle>
            <StatusIndicator>
              <StatusLight active={systemStatus.blocker_running} />
              <StatusText>
                Status: {systemStatus.blocker_running ? 'EXPLOSIVE PROTECTION ACTIVE' : 'STANDBY MODE'}
              </StatusText>
            </StatusIndicator>
            <ActionButton 
              $primary={!systemStatus.blocker_running}
              onClick={toggleBlocker}
            >
              {systemStatus.blocker_running ? (
                <>
                  <FaStop /> Deactivate Explosive Protection
                </>
              ) : (
                <>
                  <FaPlay /> Activate Explosive Protection
                </>
              )}
            </ActionButton>
          </ControlPanel>

          <ControlPanel>
            <ControlTitle>
              <FaSearch />
              Quantum Threat Monitoring
            </ControlTitle>
            <StatusIndicator>
              <StatusLight active={monitoring} />
              <StatusText>
                Monitoring: {monitoring ? 'ACTIVE SCANNING' : 'INACTIVE'}
              </StatusText>
            </StatusIndicator>
            <ActionButton 
              $primary={!monitoring}
              onClick={activateMonitoring}
            >
              <FaEye /> Activate Continuous Monitoring
            </ActionButton>
          </ControlPanel>
        </ControlSection>

        <StatsGrid>
          <StatCard>
            <StatNumber>{systemStatus.protection_radius / 1000}KM</StatNumber>
            <StatLabel>Protection Radius</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{systemStatus.neutralization_systems}</StatNumber>
            <StatLabel>Neutralization Systems</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{systemStatus.active_blocks}</StatNumber>
            <StatLabel>Active Blocks</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{threatHistory.length}</StatNumber>
            <StatLabel>Threats Neutralized</StatLabel>
          </StatCard>
        </StatsGrid>

        <DefenseGrid>
          <DefenseCard>
            <DefenseIcon>
              <FaRadiation />
            </DefenseIcon>
            <DefenseTitle>6-Phase Nuclear Laser Destruction</DefenseTitle>
            <DefenseDescription>
              Advanced nuclear-level destruction system for laser weapons with complete component vaporization
            </DefenseDescription>
            <DefenseMetric>
              <MetricLabel>Destruction Level:</MetricLabel>
              <MetricValue>NUCLEAR</MetricValue>
            </DefenseMetric>
            <DefenseMetric>
              <MetricLabel>Success Rate:</MetricLabel>
              <MetricValue>99.8%</MetricValue>
            </DefenseMetric>
          </DefenseCard>

          <DefenseCard>
            <DefenseIcon>
              <FaAtom />
            </DefenseIcon>
            <DefenseTitle>7-Phase Thermonuclear Voice Obliteration</DefenseTitle>
            <DefenseDescription>
              Thermonuclear-level obliteration of voice cloning devices with molecular disintegration
            </DefenseDescription>
            <DefenseMetric>
              <MetricLabel>Destruction Level:</MetricLabel>
              <MetricValue>THERMONUCLEAR</MetricValue>
            </DefenseMetric>
            <DefenseMetric>
              <MetricLabel>Disintegration:</MetricLabel>
              <MetricValue>MOLECULAR</MetricValue>
            </DefenseMetric>
          </DefenseCard>

          <DefenseCard>
            <DefenseIcon>
              <FaBolt />
            </DefenseIcon>
            <DefenseTitle>Proactive Dazzler Elimination</DefenseTitle>
            <DefenseDescription>
              Proactively neutralizes dazzlers even when inactive or in storage within 4.2km range
            </DefenseDescription>
            <DefenseMetric>
              <MetricLabel>Proactive Range:</MetricLabel>
              <MetricValue>4.2KM</MetricValue>
            </DefenseMetric>
            <DefenseMetric>
              <MetricLabel>Target State:</MetricLabel>
              <MetricValue>INACTIVE/STORAGE</MetricValue>
            </DefenseMetric>
          </DefenseCard>

          <DefenseCard>
            <DefenseIcon>
              <FaWaveSquare />
            </DefenseIcon>
            <DefenseTitle>Auracast Signal Disruption</DefenseTitle>
            <DefenseDescription>
              Real-time detection and explosive neutralization of Auracast transmissions
            </DefenseDescription>
            <DefenseMetric>
              <MetricLabel>Detection Range:</MetricLabel>
              <MetricValue>5KM</MetricValue>
            </DefenseMetric>
            <DefenseMetric>
              <MetricLabel>Response Time:</MetricLabel>
              <MetricValue>&lt;1ms</MetricValue>
            </DefenseMetric>
          </DefenseCard>

          <DefenseCard>
            <DefenseIcon>
              <FaMicrochip />
            </DefenseIcon>
            <DefenseTitle>Multi-Language Architecture</DefenseTitle>
            <DefenseDescription>
              ADA, Julia, R, and C++ powered formal verification with 99.9% accuracy guarantees
            </DefenseDescription>
            <DefenseMetric>
              <MetricLabel>Languages Active:</MetricLabel>
              <MetricValue>4</MetricValue>
            </DefenseMetric>
            <DefenseMetric>
              <MetricLabel>Formal Verification:</MetricLabel>
              <MetricValue>99.9%</MetricValue>
            </DefenseMetric>
          </DefenseCard>

          <DefenseCard>
            <DefenseIcon>
              <FaSkull />
            </DefenseIcon>
            <DefenseTitle>Complete Component Annihilation</DefenseTitle>
            <DefenseDescription>
              Ensures permanent destruction with quantum-level molecular disintegration of threat hardware
            </DefenseDescription>
            <DefenseMetric>
              <MetricLabel>Annihilation Level:</MetricLabel>
              <MetricValue>QUANTUM</MetricValue>
            </DefenseMetric>
            <DefenseMetric>
              <MetricLabel>Recovery Rate:</MetricLabel>
              <MetricValue>0%</MetricValue>
            </DefenseMetric>
          </DefenseCard>
        </DefenseGrid>
      </ContentWrapper>
    </Container>
  );
};

export default AuracastBlockerPage;