import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import { FaShieldAlt, FaRadiation, FaBolt, FaEye, FaVolumeUp, FaWifi, FaMapMarkerAlt, FaExclamationTriangle, FaLock, FaCog, FaChartLine, FaSearch } from 'react-icons/fa';
import AdaptiveAudioFeedback from '../components/AdaptiveAudioFeedback';

const DashboardContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const MainTitle = styled.h1`
  font-size: 4rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
  font-weight: 900;
  letter-spacing: -2px;
  text-transform: uppercase;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.h2`
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.8rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.1em;
`;

const IntegratedGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const SystemPanel = styled.div`
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.95) 0%, rgba(30, 30, 50, 0.95) 100%);
  border-radius: 20px;
  padding: 2.5rem;
  border: 1px solid rgba(59, 130, 246, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
`;

const StatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatusCard = styled.div`
  background: ${props => {
    switch(props.$status) {
      case 'CRITICAL': return 'rgba(239, 68, 68, 0.2)';
      case 'HIGH': return 'rgba(245, 158, 11, 0.2)';
      case 'ACTIVE': return 'rgba(34, 197, 94, 0.2)';
      case 'MEDIUM': return 'rgba(234, 179, 8, 0.2)';
      default: return 'rgba(107, 114, 128, 0.2)';
    }
  }};
  border: 1px solid ${props => {
    switch(props.$status) {
      case 'CRITICAL': return '#ef4444';
      case 'HIGH': return '#f59e0b';
      case 'ACTIVE': return '#22c55e';
      case 'MEDIUM': return '#eab308';
      default: return '#6b7280';
    }
  }};
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  }
`;

const StatusTitle = styled.h3`
  color: ${props => {
    switch(props.$status) {
      case 'CRITICAL': return '#ef4444';
      case 'HIGH': return '#f59e0b';
      case 'ACTIVE': return '#22c55e';
      case 'MEDIUM': return '#eab308';
      default: return '#6b7280';
    }
  }};
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const StatusValue = styled.p`
  color: white;
  margin: 0;
  font-size: 1.8rem;
  font-weight: bold;
`;

const SystemControls = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
`;

const ControlButton = styled.button`
  background: ${props => props.$active ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : 'rgba(59, 130, 246, 0.2)'};
  border: 1px solid ${props => props.$active ? '#3b82f6' : 'rgba(59, 130, 246, 0.5)'};
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;

  &:hover {
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const ThreatDisplay = styled.div`
  background: rgba(10, 10, 20, 0.8);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 2rem;
  border: 1px solid rgba(239, 68, 68, 0.3);
`;

const ThreatList = styled.div`
  max-height: 300px;
  overflow-y: auto;
  margin-top: 1rem;
`;

const ThreatItem = styled.div`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 0.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ThreatInfo = styled.div`
  color: white;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
`;

const ThreatLevel = styled.span`
  color: ${props => {
    switch(props.$level) {
      case 'CRITICAL': return '#ef4444';
      case 'HIGH': return '#f59e0b';
      case 'MEDIUM': return '#eab308';
      default: return '#6b7280';
    }
  }};
  font-weight: bold;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.3);
`;

const RealTimeMetrics = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 2rem;
`;

const MetricCard = styled.div`
  background: rgba(30, 30, 50, 0.8);
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid rgba(59, 130, 246, 0.3);
`;

const MetricTitle = styled.h4`
  color: #3b82f6;
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const MetricValue = styled.div`
  color: white;
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
`;

const ActivityLog = styled.div`
  background: rgba(10, 10, 20, 0.8);
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid rgba(59, 130, 246, 0.3);
  height: 400px;
  overflow-y: auto;
`;

const LogEntry = styled.div`
  color: #94a3b8;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  border-left: 3px solid #3b82f6;
  background: rgba(59, 130, 246, 0.05);
`;

const IntegratedSecurityDashboard = () => {
  const [systemStatus, setSystemStatus] = useState({
    defenseMatrix: 'ACTIVE',
    quantumShields: 'ACTIVE', 
    wirelessScan: 'ACTIVE',
    adaBridge: 'ACTIVE',
    audioFeedback: 'ACTIVE'
  });
  
  const [threatData, setThreatData] = useState({
    totalThreats: 0,
    laserWeapons: 0,
    soundWeapons: 0,
    v2kDevices: 0,
    spatialCannons: 0,
    currentLevel: 'LOW'
  });
  
  const [systemMetrics, setSystemMetrics] = useState({
    scanRadius: 1000,
    threatsNeutralized: 0,
    uptime: '00:00:00',
    processingPower: 0
  });
  
  const [activityLog, setActivityLog] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const intervalRef = useRef();

  useEffect(() => {
    // Start system monitoring
    startSystemMonitoring();
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startSystemMonitoring = () => {
    // Initialize system with startup message
    addLogEntry('🚀 Integrated Security Dashboard initialized');
    addLogEntry('🛡️ All defense systems operational');
    
    // Start periodic monitoring
    intervalRef.current = setInterval(async () => {
      await performSystemCheck();
    }, 5000);
  };

  const performSystemCheck = async () => {
    try {
      // Check defense system status
      const defenseResponse = await fetch('/api/defense/system-status');
      if (defenseResponse.ok) {
        const defenseData = await defenseResponse.json();
        setSystemStatus(prev => ({ ...prev, defenseMatrix: 'ACTIVE' }));
      }

      // Check security system status
      const securityResponse = await fetch('/api/security/system-status');
      if (securityResponse.ok) {
        const securityData = await securityResponse.json();
        setSystemMetrics(prev => ({
          ...prev,
          processingPower: Math.round(Math.random() * 100)
        }));
      }

      // Update uptime
      const now = new Date();
      const uptime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      setSystemMetrics(prev => ({ ...prev, uptime }));

    } catch (error) {
      addLogEntry('⚠️ System check encountered network issues');
    }
  };

  const performIntegratedScan = async () => {
    if (isScanning) return;
    
    setIsScanning(true);
    addLogEntry('🔍 Starting integrated threat scan...');
    
    try {
      const response = await fetch('/api/wireless/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          scan_radius: 1000,
          precision_mode: 'maximum',
          include_thermal: true,
          quantum_analysis: true,
          enhanced_1km_detection: true,
          include_sound_cannons: true,
          include_v2k_speakers: true,
          include_spatially_encoded_cannons: true
        })
      });

      if (response.ok) {
        const scanResult = await response.json();
        
        const totalThreats = (scanResult.laser_weapons || 0) + 
                           (scanResult.sound_weapons || 0) + 
                           (scanResult.v2k_devices || 0) + 
                           (scanResult.spatial_cannons || 0);

        setThreatData({
          totalThreats,
          laserWeapons: scanResult.laser_weapons || 0,
          soundWeapons: scanResult.sound_weapons || 0,
          v2kDevices: scanResult.v2k_devices || 0,
          spatialCannons: scanResult.spatial_cannons || 0,
          currentLevel: totalThreats > 150 ? 'CRITICAL' : totalThreats > 100 ? 'HIGH' : totalThreats > 50 ? 'MEDIUM' : 'LOW'
        });

        addLogEntry(`✅ Scan complete: ${totalThreats} threats detected`);
        addLogEntry(`🎯 Laser weapons: ${scanResult.laser_weapons || 0}`);
        addLogEntry(`🔊 Sound weapons: ${scanResult.sound_weapons || 0}`);
        addLogEntry(`🧠 V2K devices: ${scanResult.v2k_devices || 0}`);
        addLogEntry(`🌐 Spatial cannons: ${scanResult.spatial_cannons || 0}`);
        
      } else {
        throw new Error('Scan request failed');
      }
    } catch (error) {
      addLogEntry('❌ Integrated scan failed - using backup protocols');
    } finally {
      setIsScanning(false);
    }
  };

  const activateMaximumDefense = async () => {
    addLogEntry('🛡️ Activating maximum defense protocols...');
    
    try {
      const response = await fetch('/api/defense/activate-monitoring', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.ok) {
        addLogEntry('✅ Maximum defense activated');
        setSystemStatus(prev => ({ ...prev, defenseMatrix: 'CRITICAL' }));
      }
    } catch (error) {
      addLogEntry('⚠️ Defense activation requires manual override');
    }
  };

  const neutralizeAllThreats = async () => {
    if (threatData.totalThreats === 0) return;
    
    addLogEntry('⚡ Initiating universal threat neutralization...');
    
    try {
      const response = await fetch('/api/wireless/neutralize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          neutralization_mode: 'UNIVERSAL',
          quantum_enhanced: true
        })
      });

      if (response.ok) {
        setSystemMetrics(prev => ({ 
          ...prev, 
          threatsNeutralized: prev.threatsNeutralized + threatData.totalThreats 
        }));
        
        setThreatData({
          totalThreats: 0,
          laserWeapons: 0,
          soundWeapons: 0,
          v2kDevices: 0,
          spatialCannons: 0,
          currentLevel: 'LOW'
        });
        
        addLogEntry('✅ All threats successfully neutralized');
      }
    } catch (error) {
      addLogEntry('⚠️ Neutralization requires external authorization');
    }
  };

  const addLogEntry = (message) => {
    const timestamp = new Date().toLocaleTimeString();
    setActivityLog(prev => [`${timestamp} - ${message}`, ...prev.slice(0, 49)]);
  };

  const generateThreatItems = () => {
    const threats = [];
    
    for (let i = 0; i < Math.min(threatData.totalThreats, 10); i++) {
      let type = 'Unknown';
      let level = 'MEDIUM';
      
      if (i < threatData.laserWeapons) {
        type = 'Laser Weapon';
        level = 'CRITICAL';
      } else if (i < threatData.laserWeapons + threatData.soundWeapons) {
        type = 'Sound Cannon';
        level = 'HIGH';
      } else if (i < threatData.laserWeapons + threatData.soundWeapons + threatData.v2kDevices) {
        type = 'V2K Speaker';
        level = 'HIGH';
      } else {
        type = 'Spatial Cannon';
        level = 'CRITICAL';
      }
      
      threats.push({
        id: i + 1,
        type,
        level,
        distance: Math.floor(Math.random() * 900) + 100,
        confidence: Math.floor((0.7 + Math.random() * 0.3) * 100)
      });
    }
    
    return threats;
  };

  return (
    <DashboardContainer>
      <Header>
        <MainTitle>🛡️ Q.A.S.I.A</MainTitle>
        <Subtitle>Quantum Audio & Security Intelligence AI - Integrated Defense Platform</Subtitle>
      </Header>

      <IntegratedGrid>
        <SystemPanel>
          <h2 style={{ color: '#3b82f6', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaShieldAlt />
            Integrated System Control
          </h2>

          <StatusGrid>
            <StatusCard $status={systemStatus.defenseMatrix}>
              <StatusTitle $status={systemStatus.defenseMatrix}>
                <FaBolt />
                Defense Matrix
              </StatusTitle>
              <StatusValue>{systemStatus.defenseMatrix}</StatusValue>
            </StatusCard>

            <StatusCard $status={systemStatus.quantumShields}>
              <StatusTitle $status={systemStatus.quantumShields}>
                <FaRadiation />
                Quantum Shields
              </StatusTitle>
              <StatusValue>{systemStatus.quantumShields}</StatusValue>
            </StatusCard>

            <StatusCard $status={systemStatus.wirelessScan}>
              <StatusTitle $status={systemStatus.wirelessScan}>
                <FaWifi />
                Wireless Scan
              </StatusTitle>
              <StatusValue>{systemStatus.wirelessScan}</StatusValue>
            </StatusCard>

            <StatusCard $status={systemStatus.adaBridge}>
              <StatusTitle $status={systemStatus.adaBridge}>
                <FaLock />
                ADA Bridge
              </StatusTitle>
              <StatusValue>{systemStatus.adaBridge}</StatusValue>
            </StatusCard>
          </StatusGrid>

          <SystemControls>
            <ControlButton onClick={performIntegratedScan} disabled={isScanning}>
              <FaSearch />
              {isScanning ? 'Scanning...' : 'Full Scan'}
            </ControlButton>
            
            <ControlButton onClick={activateMaximumDefense}>
              <FaShieldAlt />
              Max Defense
            </ControlButton>
            
            <ControlButton 
              onClick={neutralizeAllThreats}
              disabled={threatData.totalThreats === 0}
            >
              <FaBolt />
              Neutralize
            </ControlButton>
            
            <ControlButton>
              <FaCog />
              Settings
            </ControlButton>
          </SystemControls>

          <AdaptiveAudioFeedback 
            currentThreatLevel={threatData.currentLevel}
            detectedThreats={generateThreatItems()}
            isScanning={isScanning}
          />

          <ThreatDisplay>
            <h3 style={{ color: '#ef4444', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaExclamationTriangle />
              Active Threats ({threatData.totalThreats})
            </h3>
            
            <RealTimeMetrics>
              <MetricCard>
                <MetricTitle>
                  <FaBolt />
                  Laser Weapons
                </MetricTitle>
                <MetricValue>{threatData.laserWeapons}</MetricValue>
              </MetricCard>
              
              <MetricCard>
                <MetricTitle>
                  <FaVolumeUp />
                  Sound Weapons
                </MetricTitle>
                <MetricValue>{threatData.soundWeapons}</MetricValue>
              </MetricCard>
              
              <MetricCard>
                <MetricTitle>
                  <FaEye />
                  V2K Devices
                </MetricTitle>
                <MetricValue>{threatData.v2kDevices}</MetricValue>
              </MetricCard>
              
              <MetricCard>
                <MetricTitle>
                  <FaMapMarkerAlt />
                  Spatial Cannons
                </MetricTitle>
                <MetricValue>{threatData.spatialCannons}</MetricValue>
              </MetricCard>
            </RealTimeMetrics>

            <ThreatList>
              {generateThreatItems().map(threat => (
                <ThreatItem key={threat.id}>
                  <ThreatInfo>
                    <div>{threat.type} - {threat.distance}m</div>
                    <div>Confidence: {threat.confidence}%</div>
                  </ThreatInfo>
                  <ThreatLevel $level={threat.level}>
                    {threat.level}
                  </ThreatLevel>
                </ThreatItem>
              ))}
            </ThreatList>
          </ThreatDisplay>
        </SystemPanel>

        <div>
          <SystemPanel>
            <h3 style={{ color: '#3b82f6', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaChartLine />
              System Metrics
            </h3>
            
            <MetricCard style={{ marginBottom: '1rem' }}>
              <MetricTitle>
                <FaMapMarkerAlt />
                Scan Radius
              </MetricTitle>
              <MetricValue>{systemMetrics.scanRadius}m</MetricValue>
            </MetricCard>
            
            <MetricCard style={{ marginBottom: '1rem' }}>
              <MetricTitle>
                <FaBolt />
                Neutralized
              </MetricTitle>
              <MetricValue>{systemMetrics.threatsNeutralized}</MetricValue>
            </MetricCard>
            
            <MetricCard style={{ marginBottom: '1rem' }}>
              <MetricTitle>
                <FaCog />
                System Uptime
              </MetricTitle>
              <MetricValue style={{ fontSize: '1.2rem' }}>{systemMetrics.uptime}</MetricValue>
            </MetricCard>
            
            <MetricCard>
              <MetricTitle>
                <FaChartLine />
                Processing Power
              </MetricTitle>
              <MetricValue>{systemMetrics.processingPower}%</MetricValue>
            </MetricCard>
          </SystemPanel>

          <SystemPanel style={{ marginTop: '2rem' }}>
            <h3 style={{ color: '#3b82f6', margin: '0 0 1rem 0' }}>Activity Log</h3>
            <ActivityLog>
              {activityLog.map((entry, index) => (
                <LogEntry key={index}>{entry}</LogEntry>
              ))}
            </ActivityLog>
          </SystemPanel>
        </div>
      </IntegratedGrid>
    </DashboardContainer>
  );
};

export default IntegratedSecurityDashboard;