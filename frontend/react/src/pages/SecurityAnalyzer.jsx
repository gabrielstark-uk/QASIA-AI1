import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import QuantumThreatVisualization from '../components/QuantumThreatVisualization';
import AuracastBlocker from '../components/AuracastBlocker';
import { 
  FaShieldAlt, 
  FaBolt, 
  FaMapMarkerAlt, 
  FaSearch,
  FaRadiation,
  FaEye,
  FaBroadcastTower,
  FaCog,
  FaExclamationTriangle,
  FaCheckCircle,
  FaWifi,
  FaLock,
  FaPlay,
  FaStop
} from 'react-icons/fa';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 5px ${globalTheme.colors.primary}; }
  50% { box-shadow: 0 0 20px ${globalTheme.colors.primary}, 0 0 30px ${globalTheme.colors.secondary}; }
  100% { box-shadow: 0 0 5px ${globalTheme.colors.primary}; }
`;

const scanPulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  background: ${globalTheme.colors.mainGradient};
  color: ${globalTheme.colors.textPrimary};
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, ${globalTheme.colors.primary}, ${globalTheme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: ${globalTheme.colors.textSecondary};
  max-width: 800px;
  margin: 0 auto;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const ControlPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
`;

const SectionTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: ${globalTheme.colors.primary};
`;

const SecurityDisplay = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background: radial-gradient(circle at center, #0a0f1a 0%, #000 70%);
  border: 2px solid ${globalTheme.colors.primary};
  border-radius: 12px;
  margin: 1rem 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const SecurityOverlay = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200px;
  height: 200px;
  border: 2px solid ${globalTheme.colors.secondary};
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: ${scanPulse} 2s ease-in-out infinite;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 150px;
    height: 150px;
    border: 1px solid ${globalTheme.colors.primary};
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.6;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100px;
    height: 100px;
    border: 1px solid ${globalTheme.colors.secondary};
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.4;
  }
`;

const SecurityIcon = styled.div`
  position: relative;
  z-index: 10;
  font-size: 3rem;
  color: ${globalTheme.colors.primary};
  animation: ${pulseGlow} 2s ease-in-out infinite;
`;

const ThreatPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
`;

const ThreatList = styled.div`
  max-height: 300px;
  overflow-y: auto;
`;

const ThreatItem = styled.div`
  background: ${globalTheme.colors.inputBackground};
  border: 1px solid ${props => 
    props.$threatLevel === 'HIGH' ? globalTheme.colors.danger :
    props.$threatLevel === 'MEDIUM' ? globalTheme.colors.warning :
    globalTheme.colors.success
  };
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ThreatInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ThreatStatus = styled.span`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => 
    props.$level === 'HIGH' ? globalTheme.colors.danger :
    props.$level === 'MEDIUM' ? globalTheme.colors.warning :
    globalTheme.colors.success
  };
  color: white;
`;

const ControlButton = styled.button`
  background: ${props => props.$active ? 
    `linear-gradient(135deg, ${globalTheme.colors.primary}, ${globalTheme.colors.secondary})` :
    globalTheme.colors.inputBackground
  };
  color: ${props => props.$active ? 'white' : globalTheme.colors.textSecondary};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  margin: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 255, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
`;

const StatusCard = styled.div`
  background: ${globalTheme.colors.inputBackground};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
`;

const StatusValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => 
    props.$status === 'danger' ? globalTheme.colors.danger :
    props.$status === 'warning' ? globalTheme.colors.warning :
    globalTheme.colors.success
  };
  margin-bottom: 0.5rem;
`;

const StatusLabel = styled.div`
  font-size: 0.9rem;
  color: ${globalTheme.colors.textSecondary};
`;

function SecurityAnalyzer() {
  const [isScanning, setIsScanning] = useState(false);
  const [systemStatus, setSystemStatus] = useState({
    threatsDetected: 0,
    systemHealth: 'OPTIMAL',
    lastScan: null,
    activeDefenses: 3
  });
  const [threats, setThreats] = useState([]);

  useEffect(() => {
    fetchSystemStatus();
    const interval = setInterval(fetchSystemStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchSystemStatus = async () => {
    try {
      const response = await fetch('/api/security/system-status');
      if (response.ok) {
        const data = await response.json();
        setSystemStatus(data);
      }
    } catch (error) {
      console.error('Failed to fetch system status:', error);
    }
  };

  const startScan = async () => {
    setIsScanning(true);
    try {
      const response = await fetch('/api/security/start-scan', { method: 'POST' });
      if (response.ok) {
        const data = await response.json();
        setThreats(data.threats || []);
        setSystemStatus(prev => ({ ...prev, lastScan: new Date() }));
      }
    } catch (error) {
      console.error('Failed to start scan:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const stopScan = async () => {
    setIsScanning(false);
    try {
      await fetch('/api/security/stop-scan', { method: 'POST' });
    } catch (error) {
      console.error('Failed to stop scan:', error);
    }
  };

  return (
    <Container>
      <Header>
        <Title>Security Analyzer</Title>
        <Subtitle>
          Advanced quantum security analysis and threat detection system
        </Subtitle>
      </Header>

      <MainGrid>
        <ControlPanel>
          <SectionTitle>
            <FaShieldAlt />
            Security Control Center
          </SectionTitle>
          
          <SecurityDisplay>
            <SecurityOverlay />
            <SecurityIcon>
              <FaShieldAlt />
            </SecurityIcon>
          </SecurityDisplay>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <ControlButton 
              $active={isScanning}
              onClick={isScanning ? stopScan : startScan}
              disabled={isScanning}
            >
              {isScanning ? <FaStop /> : <FaPlay />}
              {isScanning ? 'Scanning...' : 'Start Security Scan'}
            </ControlButton>
          </div>

          <StatusGrid>
            <StatusCard>
              <StatusValue $status={systemStatus.threatsDetected > 10 ? 'danger' : 'success'}>
                {systemStatus.threatsDetected || 0}
              </StatusValue>
              <StatusLabel>Threats Detected</StatusLabel>
            </StatusCard>
            
            <StatusCard>
              <StatusValue $status={systemStatus.systemHealth === 'OPTIMAL' ? 'success' : 'warning'}>
                {systemStatus.activeDefenses || 0}
              </StatusValue>
              <StatusLabel>Active Defenses</StatusLabel>
            </StatusCard>
          </StatusGrid>
        </ControlPanel>

        <ThreatPanel>
          <SectionTitle>
            <FaExclamationTriangle />
            Threat Detection
          </SectionTitle>
          
          <ThreatList>
            {threats.length > 0 ? threats.map((threat, index) => (
              <ThreatItem key={index} $threatLevel={threat.level}>
                <ThreatInfo>
                  <FaBolt />
                  <div>
                    <div>{threat.type}</div>
                    <small style={{ color: globalTheme.colors.textSecondary }}>
                      {threat.location}
                    </small>
                  </div>
                </ThreatInfo>
                <ThreatStatus $level={threat.level}>
                  {threat.level}
                </ThreatStatus>
              </ThreatItem>
            )) : (
              <ThreatItem $threatLevel="LOW">
                <ThreatInfo>
                  <FaCheckCircle />
                  <div>No active threats detected</div>
                </ThreatInfo>
                <ThreatStatus $level="LOW">SECURE</ThreatStatus>
              </ThreatItem>
            )}
          </ThreatList>
        </ThreatPanel>
      </MainGrid>

      <div style={{ marginTop: '2rem' }}>
        <QuantumThreatVisualization />
      </div>
      
      <div style={{ marginTop: '2rem' }}>
        <AuracastBlocker />
      </div>
    </Container>
  );
}

export default SecurityAnalyzer;