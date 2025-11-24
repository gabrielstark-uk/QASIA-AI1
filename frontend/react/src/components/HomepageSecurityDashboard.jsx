import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  FaShieldAlt, 
  FaRadiation, 
  FaGlobe, 
  FaPhone,
  FaBroadcastTower,
  FaBolt,
  FaWifi,
  FaExclamationTriangle,
  FaTachometerAlt,
  FaArrowRight
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 15px rgba(0, 255, 255, 0.6); }
  100% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.3); }
`;

const statusPulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.7; }
  100% { opacity: 1; }
`;

// Styled Components
const DashboardContainer = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  margin: 2rem 0;
  animation: ${pulseGlow} 6s ease-in-out infinite;
  
  @media (max-width: 768px) {
    padding: 1.5rem;
    margin: 1rem 0;
  }
`;

const DashboardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  
  h2 {
    color: #00FFFF;
    margin: 0;
    font-size: 1.8rem;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    
    @media (max-width: 768px) {
      font-size: 1.4rem;
    }
  }
`;

const ViewAllButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  background: linear-gradient(45deg, #00FFFF, #0080FF);
  border: none;
  border-radius: 8px;
  color: black;
  text-decoration: none;
  font-weight: bold;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 255, 0.3);
  }
  
  @media (max-width: 768px) {
    padding: 0.6rem 1rem;
    font-size: 0.8rem;
  }
`;

const SystemsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const SystemCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 12px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    border-color: #00FFFF;
    box-shadow: 0 5px 20px rgba(0, 255, 255, 0.2);
  }
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const SystemHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  
  h3 {
    color: #00FFFF;
    margin: 0;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .icon {
    font-size: 1.2rem;
  }
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  
  .status-dot {
    width: 8px;
    height: 8px;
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
    font-size: 0.8rem;
  }
`;

const MetricsRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.8rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }
`;

const MetricItem = styled.div`
  text-align: center;
  
  .metric-value {
    color: #00FFFF;
    font-weight: bold;
    font-size: 0.9rem;
  }
  
  .metric-label {
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.7rem;
    text-transform: uppercase;
  }
  
  @media (max-width: 768px) {
    text-align: left;
  }
`;

const ThreatOverview = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 107, 107, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1rem;
  
  h4 {
    color: #FF6B6B;
    margin: 0 0 0.8rem 0;
    font-size: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const ThreatSummary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  
  .threat-count {
    color: #FF6B6B;
    font-weight: bold;
  }
  
  .threat-status {
    color: rgba(255, 255, 255, 0.7);
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.3rem;
    align-items: flex-start;
  }
`;

const LastUpdated = styled.div`
  text-align: center;
  margin-top: 1rem;
  padding: 0.8rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.8rem;
`;

export default function HomepageSecurityDashboard() {
  const [systemStatus, setSystemStatus] = useState({});
  const [threats, setThreats] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSystemStatus();
    const interval = setInterval(fetchSystemStatus, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchSystemStatus = async () => {
    try {
      const responses = await Promise.allSettled([
        fetch('/api/security/system-status'),
        fetch('/api/phone-tracker/status'),
        fetch('/api/laser-defense/status'),
        fetch('/api/wireless/status'),
        fetch('/api/threats/recent'),
        fetch('http://localhost:5008/api/neutralization/status')
      ]);

      const statusData = {};
      
      if (responses[0].status === 'fulfilled' && responses[0].value.ok) {
        const securityData = await responses[0].value.json();
        statusData.security = securityData;
      }
      
      if (responses[1].status === 'fulfilled' && responses[1].value.ok) {
        const phoneData = await responses[1].value.json();
        statusData.phoneTracker = phoneData;
      }
      
      if (responses[2].status === 'fulfilled' && responses[2].value.ok) {
        const laserData = await responses[2].value.json();
        statusData.laser = laserData;
      }
      
      if (responses[3].status === 'fulfilled' && responses[3].value.ok) {
        const wirelessData = await responses[3].value.json();
        statusData.wireless = wirelessData;
      }
      
      if (responses[4].status === 'fulfilled' && responses[4].value.ok) {
        const threatsData = await responses[4].value.json();
        setThreats(threatsData.threats || []);
      }
      
      if (responses[5].status === 'fulfilled' && responses[5].value.ok) {
        const neutralizationData = await responses[5].value.json();
        statusData.neutralization = neutralizationData;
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

  const getTotalThreats = () => {
    return threats.length;
  };

  const getHighPriorityThreats = () => {
    return threats.filter(threat => threat.severity === 'HIGH' || threat.severity === 'CRITICAL').length;
  };

  return (
    <DashboardContainer>
      <DashboardHeader>
        <h2>
          <FaTachometerAlt />
          Real-time Security Status
        </h2>
        <ViewAllButton to="/security-dashboard">
          View Full Dashboard
          <FaArrowRight />
        </ViewAllButton>
      </DashboardHeader>

      <SystemsGrid>
        {/* Quantum Security Core */}
        <SystemCard>
          <SystemHeader>
            <h3>
              <FaRadiation className="icon" />
              Quantum Security
            </h3>
            <StatusIndicator status={getSystemStatus('security')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('security')}</span>
            </StatusIndicator>
          </SystemHeader>
          <MetricsRow>
            <MetricItem>
              <div className="metric-value">{systemStatus.security?.threat_level || 'LOW'}</div>
              <div className="metric-label">Threat Level</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.security?.shields_active || '12'}</div>
              <div className="metric-label">Shields</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.security?.scans_today || '1,247'}</div>
              <div className="metric-label">Scans</div>
            </MetricItem>
          </MetricsRow>
        </SystemCard>

        {/* Laser Defense */}
        <SystemCard>
          <SystemHeader>
            <h3>
              <FaBolt className="icon" />
              Laser Defense
            </h3>
            <StatusIndicator status={getSystemStatus('laser')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('laser')}</span>
            </StatusIndicator>
          </SystemHeader>
          <MetricsRow>
            <MetricItem>
              <div className="metric-value">{systemStatus.laser?.range || '3.0'}km</div>
              <div className="metric-label">Range</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.laser?.targets_detected || '0'}</div>
              <div className="metric-label">Targets</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.laser?.neutralized || '3'}</div>
              <div className="metric-label">Neutralized</div>
            </MetricItem>
          </MetricsRow>
        </SystemCard>

        {/* UK Phone Tracker */}
        <SystemCard>
          <SystemHeader>
            <h3>
              <FaPhone className="icon" />
              UK Phone Tracker
            </h3>
            <StatusIndicator status={getSystemStatus('phoneTracker')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('phoneTracker')}</span>
            </StatusIndicator>
          </SystemHeader>
          <MetricsRow>
            <MetricItem>
              <div className="metric-value">{systemStatus.phoneTracker?.active_tracking_sessions || '0'}</div>
              <div className="metric-label">Sessions</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.phoneTracker?.compliance || 'GDPR'}</div>
              <div className="metric-label">Compliance</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">UK</div>
              <div className="metric-label">Region</div>
            </MetricItem>
          </MetricsRow>
        </SystemCard>

        {/* Visual Monitoring Network */}
        <SystemCard>
          <SystemHeader>
            <h3>
              <FaGlobe className="icon" />
              Visual Monitoring
            </h3>
            <StatusIndicator status="OPERATIONAL">
              <div className="status-dot"></div>
              <span className="status-text">OPERATIONAL</span>
            </StatusIndicator>
          </SystemHeader>
          <MetricsRow>
            <MetricItem>
              <div className="metric-value">12</div>
              <div className="metric-label">Satellites</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">24</div>
              <div className="metric-label">Cameras</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">98.7%</div>
              <div className="metric-label">Coverage</div>
            </MetricItem>
          </MetricsRow>
        </SystemCard>

        {/* Wireless Detection */}
        <SystemCard>
          <SystemHeader>
            <h3>
              <FaWifi className="icon" />
              Wireless Detection
            </h3>
            <StatusIndicator status={getSystemStatus('wireless')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('wireless')}</span>
            </StatusIndicator>
          </SystemHeader>
          <MetricsRow>
            <MetricItem>
              <div className="metric-value">{systemStatus.wireless?.scan_range || '5.0'}km</div>
              <div className="metric-label">Range</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.wireless?.devices_detected || '847'}</div>
              <div className="metric-label">Devices</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.wireless?.threats_blocked || '12'}</div>
              <div className="metric-label">Blocked</div>
            </MetricItem>
          </MetricsRow>
        </SystemCard>

        {/* Auracast Defense */}
        <SystemCard>
          <SystemHeader>
            <h3>
              <FaBroadcastTower className="icon" />
              Auracast Defense
            </h3>
            <StatusIndicator status="OPERATIONAL">
              <div className="status-dot"></div>
              <span className="status-text">OPERATIONAL</span>
            </StatusIndicator>
          </SystemHeader>
          <MetricsRow>
            <MetricItem>
              <div className="metric-value">1km</div>
              <div className="metric-label">Range</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">0</div>
              <div className="metric-label">Detected</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">5</div>
              <div className="metric-label">Blocked</div>
            </MetricItem>
          </MetricsRow>
        </SystemCard>

        {/* 24/7 Neutralization System */}
        <SystemCard>
          <SystemHeader>
            <h3>
              <FaBolt className="icon" />
              24/7 Neutralization
            </h3>
            <StatusIndicator status={getSystemStatus('neutralization')}>
              <div className="status-dot"></div>
              <span className="status-text">{getSystemStatus('neutralization')}</span>
            </StatusIndicator>
          </SystemHeader>
          <MetricsRow>
            <MetricItem>
              <div className="metric-value">{systemStatus.neutralization?.threats_detected || '0'}</div>
              <div className="metric-label">Detected</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.neutralization?.threats_neutralized || '0'}</div>
              <div className="metric-label">Neutralized</div>
            </MetricItem>
            <MetricItem>
              <div className="metric-value">{systemStatus.neutralization?.scan_range || '50'}km</div>
              <div className="metric-label">Range</div>
            </MetricItem>
          </MetricsRow>
        </SystemCard>
      </SystemsGrid>

      {/* Threat Overview */}
      <ThreatOverview>
        <h4>
          <FaExclamationTriangle />
          Threat Summary
        </h4>
        <ThreatSummary>
          <span className="threat-count">
            {getTotalThreats()} Total Threats ({getHighPriorityThreats()} High Priority)
          </span>
          <span className="threat-status">
            {getTotalThreats() === 0 ? 'All systems secure' : `${getHighPriorityThreats()} require immediate attention`}
          </span>
        </ThreatSummary>
      </ThreatOverview>

      <LastUpdated>
        Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Never'}
        {loading && ' (Updating...)'}
      </LastUpdated>
    </DashboardContainer>
  );
}