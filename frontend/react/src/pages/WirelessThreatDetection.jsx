import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import { 
  FaBroadcastTower, 
  FaWifi, 
  FaMapMarkerAlt, 
  FaSearch,
  FaExclamationTriangle,
  FaShieldAlt,
  FaPlay,
  FaStop,
  FaSync,
  FaEye
} from 'react-icons/fa';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 5px ${globalTheme.colors.primary}; }
  50% { box-shadow: 0 0 20px ${globalTheme.colors.primary}, 0 0 30px ${globalTheme.colors.secondary}; }
  100% { box-shadow: 0 0 5px ${globalTheme.colors.primary}; }
`;

const radarSweep = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const signalPulse = keyframes`
  0% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.3); opacity: 1; }
  100% { transform: scale(1); opacity: 0.8; }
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

const WirelessDisplay = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background: radial-gradient(circle at center, #0a0f1a 0%, #000 70%);
  border: 2px solid ${globalTheme.colors.primary};
  border-radius: 50%;
  margin: 1rem 0;
  overflow: hidden;
`;

const RadarOverlay = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 2px;
  height: 50%;
  background: linear-gradient(to bottom, ${globalTheme.colors.secondary}, transparent);
  transform-origin: bottom center;
  transform: translate(-50%, -100%);
  animation: ${radarSweep} 3s linear infinite;
`;

const SignalMarker = styled.div`
  position: absolute;
  width: 12px;
  height: 12px;
  background: ${props => 
    props.$threatLevel === 'HIGH' ? globalTheme.colors.danger :
    props.$threatLevel === 'MEDIUM' ? globalTheme.colors.warning :
    globalTheme.colors.success
  };
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  animation: ${signalPulse} 2s ease-in-out infinite;
  
  &:hover {
    transform: scale(1.5);
    animation: ${pulseGlow} 1s ease-in-out infinite;
  }
  
  svg {
    font-size: 8px;
    color: white;
  }
`;

const DetectionPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
`;

const DetectionList = styled.div`
  max-height: 300px;
  overflow-y: auto;
`;

const DetectionItem = styled.div`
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

const DetectionInfo = styled.div`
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
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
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
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => 
    props.$status === 'danger' ? globalTheme.colors.danger :
    props.$status === 'warning' ? globalTheme.colors.warning :
    globalTheme.colors.primary
  };
  margin-bottom: 0.5rem;
`;

const StatusLabel = styled.div`
  font-size: 0.8rem;
  color: ${globalTheme.colors.textSecondary};
`;

function WirelessThreatDetection() {
  const [isScanning, setIsScanning] = useState(false);
  const [detections, setDetections] = useState([]);
  const [scanStats, setScanStats] = useState({
    totalSignals: 0,
    threats: 0,
    range: '5km',
    scanTime: 0
  });

  useEffect(() => {
    fetchDetections();
    const interval = setInterval(fetchDetections, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchDetections = async () => {
    try {
      const response = await fetch('/api/wireless/scan', { method: 'POST' });
      if (response.ok) {
        const data = await response.json();
        if (data.signals) {
          setDetections(data.signals.slice(0, 10));
          setScanStats({
            totalSignals: data.signals.length,
            threats: data.signals.filter(s => s.threat_level === 'HIGH').length,
            range: '5km',
            scanTime: data.scan_time || 0
          });
        }
      }
    } catch (error) {
      console.error('Failed to fetch detections:', error);
    }
  };

  const startScan = async () => {
    setIsScanning(true);
    await fetchDetections();
    setTimeout(() => setIsScanning(false), 2000);
  };

  const generateSignalPositions = () => {
    return detections.slice(0, 8).map((detection, index) => {
      const angle = (index * 45) * (Math.PI / 180);
      const distance = 120 + (Math.random() * 80);
      const x = 50 + (Math.cos(angle) * distance / 200 * 50);
      const y = 50 + (Math.sin(angle) * distance / 200 * 50);
      return { ...detection, x: `${x}%`, y: `${y}%` };
    });
  };

  const signalPositions = generateSignalPositions();

  return (
    <Container>
      <Header>
        <Title>Wireless Threat Detection</Title>
        <Subtitle>
          Advanced 5G wave detection and wireless threat monitoring at 5km range
        </Subtitle>
      </Header>

      <MainGrid>
        <ControlPanel>
          <SectionTitle>
            <FaBroadcastTower />
            Wireless Detection Control
          </SectionTitle>
          
          <WirelessDisplay>
            <RadarOverlay />
            {signalPositions.map((signal, index) => (
              <SignalMarker 
                key={index}
                $threatLevel={signal.threat_level}
                style={{ left: signal.x, top: signal.y }}
                title={`${signal.frequency}MHz - ${signal.signal_strength}dBm`}
              >
                <FaWifi />
              </SignalMarker>
            ))}
          </WirelessDisplay>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <ControlButton 
              $active={isScanning}
              onClick={startScan}
              disabled={isScanning}
            >
              {isScanning ? <FaSync /> : <FaSearch />}
              {isScanning ? 'Scanning...' : 'Start 5G Scan'}
            </ControlButton>
          </div>

          <StatusGrid>
            <StatusCard>
              <StatusValue $status="primary">{scanStats.totalSignals}</StatusValue>
              <StatusLabel>5G Signals</StatusLabel>
            </StatusCard>
            
            <StatusCard>
              <StatusValue $status={scanStats.threats > 0 ? "danger" : "primary"}>
                {scanStats.threats}
              </StatusValue>
              <StatusLabel>Threats</StatusLabel>
            </StatusCard>
            
            <StatusCard>
              <StatusValue $status="primary">{scanStats.range}</StatusValue>
              <StatusLabel>Range</StatusLabel>
            </StatusCard>
            
            <StatusCard>
              <StatusValue $status="primary">{scanStats.scanTime.toFixed(1)}s</StatusValue>
              <StatusLabel>Scan Time</StatusLabel>
            </StatusCard>
          </StatusGrid>
        </ControlPanel>

        <DetectionPanel>
          <SectionTitle>
            <FaExclamationTriangle />
            Signal Detections
          </SectionTitle>
          
          <DetectionList>
            {detections.length > 0 ? detections.map((detection, index) => (
              <DetectionItem key={index} $threatLevel={detection.threat_level}>
                <DetectionInfo>
                  <FaWifi />
                  <div>
                    <div>{detection.frequency}MHz</div>
                    <small style={{ color: globalTheme.colors.textSecondary }}>
                      {detection.signal_strength}dBm - {detection.distance}m
                    </small>
                  </div>
                </DetectionInfo>
                <ThreatStatus $level={detection.threat_level}>
                  {detection.threat_level}
                </ThreatStatus>
              </DetectionItem>
            )) : (
              <DetectionItem $threatLevel="LOW">
                <DetectionInfo>
                  <FaShieldAlt />
                  <div>No signals detected in range</div>
                </DetectionInfo>
                <ThreatStatus $level="LOW">CLEAR</ThreatStatus>
              </DetectionItem>
            )}
          </DetectionList>
          
          <div style={{ marginTop: '1rem', padding: '1rem', background: globalTheme.colors.inputBackground, borderRadius: '8px' }}>
            <h4 style={{ color: globalTheme.colors.primary, margin: '0 0 0.5rem 0' }}>
              <FaEye /> Detection Summary
            </h4>
            <p style={{ color: globalTheme.colors.textSecondary, margin: 0, fontSize: '0.9rem' }}>
              Monitoring {scanStats.totalSignals} 5G signals within 5km radius. 
              {scanStats.threats > 0 ? ` ${scanStats.threats} potential threats identified.` : ' All signals operating within normal parameters.'}
            </p>
          </div>
        </DetectionPanel>
      </MainGrid>
    </Container>
  );
}

export default WirelessThreatDetection;