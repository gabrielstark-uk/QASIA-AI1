import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import '../styles/royalBlueTheme.css';
import AuracastBlocker from '../components/AuracastBlocker';
import { 
  FaShieldAlt, 
  FaPlay, 
  FaStop, 
  FaEye, 
  FaWifi, 
  FaLock, 
  FaRadiation,
  FaDatabase
} from 'react-icons/fa';

const pulseAnimation = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
  70% { box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); }
  100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
`;

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    font-weight: bold;
    background: var(--gradient-royal-blue);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 1rem;
  }
  
  p {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    max-width: 600px;
    margin: 0 auto;
  }
`;

const SystemGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SystemCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const MonitoringCard = styled(SystemCard)`
  .status-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-top: 1.5rem;
  }
  
  .status-item {
    background: rgba(0, 0, 0, 0.2);
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
    
    .icon {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      color: ${props => props.active ? '#4CD964' : '#FF3B30'};
    }
    
    .label {
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 0.25rem;
    }
    
    .value {
      font-size: 1.2rem;
      font-weight: bold;
      color: #fff;
    }
  }
`;

const ControlButton = styled.button`
  background: ${props => props.active ? '#FF3B30' : 'var(--gradient-royal-blue)'};
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    ${props => props.active ? '' : 'animation: ' + pulseAnimation + ' 2s infinite;'}
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const SecurityAnalyzerClean = () => {
  const [systemStatus, setSystemStatus] = useState({
    monitoring_active: false,
    threats_detected: 0,
    system_protected: true,
    last_scan: null
  });
  
  const [auracastStatus, setAuracastStatus] = useState({
    detectorRunning: false,
    blockerRunning: false,
    transmittersDetected: 0,
    activeBlocks: 0
  });
  
  const [isLoading, setIsLoading] = useState(false);

  // Fetch system status
  const fetchSystemStatus = async () => {
    try {
      const response = await fetch('/api/security/system-status');
      const data = await response.json();
      setSystemStatus(data);
    } catch (error) {
      console.error('Error fetching system status:', error);
    }
  };

  // Fetch Auracast status
  const fetchAuracastStatus = async () => {
    try {
      const response = await fetch('/api/auracast/status');
      const data = await response.json();
      setAuracastStatus({
        detectorRunning: data.active,
        blockerRunning: data.blocks_active > 0,
        transmittersDetected: data.transmitters_detected,
        activeBlocks: data.blocks_active
      });
    } catch (error) {
      console.error('Error fetching Auracast status:', error);
    }
  };

  // Toggle monitoring system
  const toggleMonitoring = async () => {
    setIsLoading(true);
    try {
      const endpoint = systemStatus.monitoring_active ? '/api/security/deactivate' : '/api/security/activate';
      await fetch(endpoint, { method: 'POST' });
      await fetchSystemStatus();
    } catch (error) {
      console.error('Error toggling monitoring:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSystemStatus();
    fetchAuracastStatus();
    
    const interval = setInterval(() => {
      fetchSystemStatus();
      fetchAuracastStatus();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <Container>
      <Header>
        <h1>QUANTUM SECURITY PLATFORM</h1>
        <p>Advanced threat detection and Auracast defense systems</p>
      </Header>

      <SystemGrid>
        {/* Monitoring System */}
        <MonitoringCard active={systemStatus.monitoring_active}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FaDatabase />
            MONITORING SYSTEM
          </h2>
          
          <div className="status-grid">
            <div className="status-item">
              <div className="icon">
                <FaEye />
              </div>
              <div className="label">System Status</div>
              <div className="value">
                {systemStatus.monitoring_active ? 'ACTIVE' : 'INACTIVE'}
              </div>
            </div>
            
            <div className="status-item">
              <div className="icon">
                <FaShieldAlt />
              </div>
              <div className="label">Protection</div>
              <div className="value">
                {systemStatus.system_protected ? 'ENABLED' : 'DISABLED'}
              </div>
            </div>
            
            <div className="status-item">
              <div className="icon">
                <FaRadiation />
              </div>
              <div className="label">Threats Detected</div>
              <div className="value">{systemStatus.threats_detected}</div>
            </div>
            
            <div className="status-item">
              <div className="icon">
                <FaLock />
              </div>
              <div className="label">Last Scan</div>
              <div className="value">
                {systemStatus.last_scan ? new Date(systemStatus.last_scan).toLocaleTimeString() : 'Never'}
              </div>
            </div>
          </div>
          
          <ControlButton 
            active={systemStatus.monitoring_active}
            onClick={toggleMonitoring}
            disabled={isLoading}
          >
            {systemStatus.monitoring_active ? <FaStop /> : <FaPlay />}
            {systemStatus.monitoring_active ? 'DEACTIVATE MONITORING' : 'ACTIVATE MONITORING'}
          </ControlButton>
        </MonitoringCard>

        {/* Auracast Defense System */}
        <SystemCard>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FaWifi />
            AURACAST DEFENSE SYSTEM
          </h2>
          <AuracastBlocker />
        </SystemCard>
      </SystemGrid>
    </Container>
  );
};

export default SecurityAnalyzerClean;