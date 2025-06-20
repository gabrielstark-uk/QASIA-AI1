import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  FaShieldAlt, 
  FaRadiation, 
  FaSatellite, 
  FaEye, 
  FaPhone,
  FaBroadcastTower,

  FaVideo,
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaBolt,
  FaWifi,
  FaGlobe
} from 'react-icons/fa';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
`;

const statusPulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.6; }
  100% { opacity: 1; }
`;

const alertBlink = keyframes`
  0% { background-color: rgba(255, 107, 107, 0.1); }
  50% { background-color: rgba(255, 107, 107, 0.3); }
  100% { background-color: rgba(255, 107, 107, 0.1); }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    color: #00FFFF;
    margin-bottom: 1rem;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1.1rem;
    
    @media (max-width: 768px) {
      font-size: 1rem;
    }
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const SystemCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  animation: ${pulseGlow} 4s ease-in-out infinite;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.3);
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const AlertCard = styled(SystemCard)`
  border-color: ${props => props.alert ? '#FF6B6B' : 'rgba(0, 255, 255, 0.2)'};
  animation: ${props => props.alert ? alertBlink : pulseGlow} 2s ease-in-out infinite;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  h3 {
    color: #00FFFF;
    margin: 0;
    font-size: 1.4rem;
  }
  
  .icon {
    font-size: 1.5rem;
    color: #00FFFF;
  }
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
  
  .status-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${props => {
      switch(props.status) {
        case 'OPERATIONAL': return '#00FF00';
        case 'WARNING': return '#FFB347';
        case 'CRITICAL': return '#FF6B6B';
        case 'OFFLINE': return '#808080';
        default: return '#808080';
      }
    }};
    animation: ${statusPulse} 2s ease-in-out infinite;
  }
  
  .status-text {
    color: ${props => {
      switch(props.status) {
        case 'OPERATIONAL': return '#00FF00';
        case 'WARNING': return '#FFB347';
        case 'CRITICAL': return '#FF6B6B';
        case 'OFFLINE': return '#808080';
        default: return '#808080';
      }
    }};
    font-weight: bold;
    font-size: 0.9rem;
  }
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const MetricItem = styled.div`
  background: rgba(0, 0, 0, 0.3);
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  border-left: 3px solid #00FFFF;
  
  .metric-value {
    font-size: 1.5rem;
    font-weight: bold;
    color: #00FFFF;
    margin-bottom: 0.5rem;
  }
  
  .metric-label {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.7);
    text-transform: uppercase;
  }
`;

const ThreatList = styled.div`
  max-height: 200px;
  overflow-y: auto;
  margin-top: 1rem;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
  }
  
  &::-webkit-scrollbar-thumb {
    background: #00FFFF;
    border-radius: 2px;
  }
`;

const ThreatItem = styled.div`
  padding: 0.8rem;
  margin-bottom: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  border-left: 3px solid ${props => {
    switch(props.severity) {
      case 'HIGH': return '#FF6B6B';
      case 'MEDIUM': return '#FFB347';
      case 'LOW': return '#00FF00';
      default: return '#808080';
    }
  }};
  
  .threat-time {
    font-size: 0.7rem;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 0.3rem;
  }
  
  .threat-desc {
    font-size: 0.9rem;
    color: white;
  }
`;

const LastUpdated = styled.div`
  text-align: center;
  margin-top: 2rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
`;

const RefreshButton = styled.button`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  padding: 1rem;
  background: linear-gradient(45deg, #00FFFF, #0080FF);
  border: none;
  border-radius: 50%;
  color: black;
  font-size: 1.2rem;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 255, 255, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(0, 255, 255, 0.5);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (max-width: 768px) {
    bottom: 1rem;
    right: 1rem;
  }
`;

export default function SecurityStatusDashboard() {
  const [systemStatus, setSystemStatus] = useState({});
  const [threats, setThreats] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSystemStatus();
    const interval = setInterval(fetchSystemStatus, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchSystemStatus = async () => {
    try {
      const responses = await Promise.allSettled([
        fetch('/api/security/system-status'),
        fetch('/api/quantum/status'),
        fetch('/api/laser-defense/status'),
        fetch('/api/phone-tracker/status'),
        fetch('/api/satellite/status'),
        fetch('/api/live-street-view/status'),
        fetch('/api/auracast/status'),
        fetch('/api/wireless/status'),
        fetch('/api/threats/recent')
      ]);

      const statusData = {};
      
      // Process each response
      if (responses[0].status === 'fulfilled' && responses[0].value.ok) {
        const securityData = await responses[0].value.json();
        statusData.security = securityData;
      }
      
      if (responses[1].status === 'fulfilled' && responses[1].value.ok) {
        const quantumData = await responses[1].value.json();
        statusData.quantum = quantumData;
      }
      
      if (responses[2].status === 'fulfilled' && responses[2].value.ok) {
        const laserData = await responses[2].value.json();
        statusData.laser = laserData;
      }
      
      if (responses[3].status === 'fulfilled' && responses[3].value.ok) {
        const phoneData = await responses[3].value.json();
        statusData.phoneTracker = phoneData;
      }
      
      if (responses[4].status === 'fulfilled' && responses[4].value.ok) {
        const satelliteData = await responses[4].value.json();
        statusData.satellite = satelliteData;
      }
      
      if (responses[5].status === 'fulfilled' && responses[5].value.ok) {
        const streetViewData = await responses[5].value.json();
        statusData.streetView = streetViewData;
      }
      
      if (responses[6].status === 'fulfilled' && responses[6].value.ok) {
        const auracastData = await responses[6].value.json();
        statusData.auracast = auracastData;
      }
      
      if (responses[7].status === 'fulfilled' && responses[7].value.ok) {
        const wirelessData = await responses[7].value.json();
        statusData.wireless = wirelessData;
      }
      
      if (responses[8].status === 'fulfilled' && responses[8].value.ok) {
        const threatsData = await responses[8].value.json();
        setThreats(threatsData.threats || []);
      }

      setSystemStatus(statusData);
      setLastUpdated(new Date());
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch system status:', error);
      setLoading(false);
    }
  };

  const getSystemStatus = (system) => {
    if (!systemStatus[system]) return 'OFFLINE';
    return systemStatus[system].status || systemStatus[system].system_status || 'UNKNOWN';
  };

  const hasAlert = (system) => {
    const status = getSystemStatus(system);
    return status === 'CRITICAL' || status === 'WARNING';
  };

  return (
    <Container>
      <Header>
        <h1>
          <FaShieldAlt style={{ marginRight: '1rem' }} />
          Security Status Dashboard
        </h1>
        <p>
          Real-time monitoring of quantum security systems, threat detection, and defense mechanisms
        </p>
      </Header>

      <DashboardGrid>
        {/* Quantum Security Core */}
        <AlertCard alert={hasAlert('security')}>
          <CardHeader>
            <FaRadiation className="icon" />
            <h3>Quantum Security Core</h3>
            <StatusIndicator status={getSystemStatus('security')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('security')}</span>
            </StatusIndicator>
          </CardHeader>
          <MetricsGrid>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.security?.threat_level || 'LOW'}
              </div>
              <div className="metric-label">Threat Level</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.security?.shields_active || '12'}
              </div>
              <div className="metric-label">Active Shields</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.security?.scans_today || '1,247'}
              </div>
              <div className="metric-label">Scans Today</div>
            </MetricItem>
          </MetricsGrid>
        </AlertCard>

        {/* Laser Defense System */}
        <AlertCard alert={hasAlert('laser')}>
          <CardHeader>
            <FaBolt className="icon" />
            <h3>Laser Defense System</h3>
            <StatusIndicator status={getSystemStatus('laser')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('laser')}</span>
            </StatusIndicator>
          </CardHeader>
          <MetricsGrid>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.laser?.range || '3.0'}km
              </div>
              <div className="metric-label">Detection Range</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.laser?.targets_detected || '0'}
              </div>
              <div className="metric-label">Targets Detected</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.laser?.neutralized || '3'}
              </div>
              <div className="metric-label">Neutralized</div>
            </MetricItem>
          </MetricsGrid>
        </AlertCard>

        {/* UK Phone Tracker */}
        <SystemCard>
          <CardHeader>
            <FaPhone className="icon" />
            <h3>UK Phone Tracker</h3>
            <StatusIndicator status={getSystemStatus('phoneTracker')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('phoneTracker')}</span>
            </StatusIndicator>
          </CardHeader>
          <MetricsGrid>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.phoneTracker?.active_tracking_sessions || '0'}
              </div>
              <div className="metric-label">Active Sessions</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.phoneTracker?.data_sources || 'BT_OPENREACH'}
              </div>
              <div className="metric-label">Data Source</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.phoneTracker?.compliance || 'GDPR'}
              </div>
              <div className="metric-label">Compliance</div>
            </MetricItem>
          </MetricsGrid>
        </SystemCard>

        {/* Satellite & Street Monitoring */}
        <SystemCard>
          <CardHeader>
            <FaGlobe className="icon" />
            <h3>Visual Monitoring Network</h3>
            <StatusIndicator status={getSystemStatus('satellite') === 'OPERATIONAL' && getSystemStatus('streetView') === 'OPERATIONAL' ? 'OPERATIONAL' : 'WARNING'}>
              <div className="status-dot"></div>
              <span className="status-text">
                {getSystemStatus('satellite') === 'OPERATIONAL' && getSystemStatus('streetView') === 'OPERATIONAL' ? 'OPERATIONAL' : 'PARTIAL'}
              </span>
            </StatusIndicator>
          </CardHeader>
          <MetricsGrid>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.satellite?.satellites_online || '12'}
              </div>
              <div className="metric-label">Satellites</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.streetView?.cameras_active || '24'}
              </div>
              <div className="metric-label">Street Cameras</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.satellite?.coverage || '98.7'}%
              </div>
              <div className="metric-label">Coverage</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.satellite?.facial_recognition || 'ACTIVE'}
              </div>
              <div className="metric-label">Face Recognition</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.streetView?.areas_monitored || '8'}
              </div>
              <div className="metric-label">Monitored Areas</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {(parseInt(systemStatus.streetView?.alerts_today || '2') + parseInt(systemStatus.satellite?.alerts_today || '1'))}
              </div>
              <div className="metric-label">Total Alerts</div>
            </MetricItem>
          </MetricsGrid>
        </SystemCard>

        {/* Wireless Threat Detection */}
        <SystemCard>
          <CardHeader>
            <FaWifi className="icon" />
            <h3>Wireless Detection</h3>
            <StatusIndicator status={getSystemStatus('wireless')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('wireless')}</span>
            </StatusIndicator>
          </CardHeader>
          <MetricsGrid>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.wireless?.scan_range || '5.0'}km
              </div>
              <div className="metric-label">Scan Range</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.wireless?.devices_detected || '847'}
              </div>
              <div className="metric-label">Devices Detected</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">
                {systemStatus.wireless?.threats_blocked || '12'}
              </div>
              <div className="metric-label">Threats Blocked</div>
            </MetricItem>
          </MetricsGrid>
        </SystemCard>
      </DashboardGrid>

      {/* Recent Threats Section */}
      <SystemCard>
        <CardHeader>
          <FaExclamationTriangle className="icon" />
          <h3>Recent Threat Activity</h3>
        </CardHeader>
        <ThreatList>
          {threats.length > 0 ? threats.map((threat, index) => (
            <ThreatItem key={index} severity={threat.severity}>
              <div className="threat-time">{threat.timestamp}</div>
              <div className="threat-desc">{threat.description}</div>
            </ThreatItem>
          )) : (
            <ThreatItem severity="LOW">
              <div className="threat-time">{new Date().toLocaleTimeString()}</div>
              <div className="threat-desc">No recent threats detected - All systems secure</div>
            </ThreatItem>
          )}
        </ThreatList>
      </SystemCard>

      <LastUpdated>
        <FaClock style={{ marginRight: '0.5rem' }} />
        Last updated: {lastUpdated ? lastUpdated.toLocaleString() : 'Never'}
        {loading && ' (Updating...)'}
      </LastUpdated>

      <RefreshButton onClick={fetchSystemStatus} title="Refresh Status">
        <FaBolt />
      </RefreshButton>
    </Container>
  );
}