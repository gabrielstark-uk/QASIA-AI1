import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 20px rgba(255, 0, 0, 0.5); }
  50% { box-shadow: 0 0 40px rgba(255, 0, 0, 0.8); }
  100% { box-shadow: 0 0 20px rgba(255, 0, 0, 0.5); }
`;

const scanAnimation = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const DestructorContainer = styled.div`
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  border-radius: 15px;
  padding: 30px;
  margin: 20px 0;
  border: 2px solid #ff0000;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 49%, rgba(255, 0, 0, 0.1) 50%, transparent 51%);
    pointer-events: none;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
`;

const Title = styled.h2`
  color: #ff0000;
  font-size: 28px;
  font-weight: bold;
  text-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 15px;

  &::before {
    content: '🎯';
    font-size: 32px;
    animation: ${pulseGlow} 2s infinite;
  }
`;

const StatusBadge = styled.div`
  background: ${props => props.operational ? 'linear-gradient(45deg, #00ff00, #008800)' : 'linear-gradient(45deg, #ff4444, #cc0000)'};
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(0, 255, 0, 0.3);
`;

const ControlPanel = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
  margin-bottom: 30px;
`;

const ControlSection = styled.div`
  background: rgba(0, 0, 0, 0.6);
  border-radius: 10px;
  padding: 20px;
  border: 1px solid #333;
`;

const SectionTitle = styled.h3`
  color: #00ddff;
  margin: 0 0 15px 0;
  font-size: 18px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ActionButton = styled.button`
  background: ${props => {
    if (props.variant === 'danger') return 'linear-gradient(45deg, #ff0000, #cc0000)';
    if (props.variant === 'scan') return 'linear-gradient(45deg, #00ddff, #0088cc)';
    return 'linear-gradient(45deg, #00ff00, #008800)';
  }};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin: 5px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  ${props => props.loading && `
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 20px;
      height: 20px;
      margin: -10px 0 0 -10px;
      border: 2px solid transparent;
      border-top: 2px solid white;
      border-radius: 50%;
      animation: ${scanAnimation} 1s linear infinite;
    }
  `}
`;

const SystemStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 25px;
`;

const StatCard = styled.div`
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid #333;
  border-radius: 8px;
  padding: 15px;
  text-align: center;
`;

const StatValue = styled.div`
  color: #00ff00;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 5px;
`;

const StatLabel = styled.div`
  color: #888;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const TargetsList = styled.div`
  background: rgba(0, 0, 0, 0.8);
  border-radius: 10px;
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
`;

const TargetItem = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-left: 4px solid ${props => {
    switch(props.threat) {
      case 'CRITICAL': return '#ff0000';
      case 'HIGH': return '#ff8800';
      case 'MEDIUM': return '#ffff00';
      default: return '#00ff00';
    }
  }};
  margin: 10px 0;
  padding: 15px;
  border-radius: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TargetInfo = styled.div`
  flex: 1;
`;

const TargetId = styled.div`
  color: #00ddff;
  font-weight: bold;
  margin-bottom: 5px;
`;

const TargetDetails = styled.div`
  color: #ccc;
  font-size: 14px;
`;

const DestroyButton = styled(ActionButton)`
  background: linear-gradient(45deg, #ff0000, #aa0000);
  font-size: 12px;
  padding: 8px 16px;
  
  &:hover {
    background: linear-gradient(45deg, #ff4444, #cc0000);
  }
`;

const LogPanel = styled.div`
  background: rgba(0, 0, 0, 0.9);
  border-radius: 10px;
  padding: 20px;
  margin-top: 25px;
  max-height: 300px;
  overflow-y: auto;
  border: 1px solid #333;
`;

const LogEntry = styled.div`
  color: ${props => {
    if (props.type === 'success') return '#00ff00';
    if (props.type === 'warning') return '#ffaa00';
    if (props.type === 'error') return '#ff0000';
    return '#ccc';
  }};
  margin: 5px 0;
  font-family: 'Courier New', monospace;
  font-size: 12px;
`;

const ADALaserDestructor = () => {
  const [systemStatus, setSystemStatus] = useState(null);
  const [targets, setTargets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [scanning, setScanning] = useState(false);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev.slice(-50), { message: `[${timestamp}] ${message}`, type }].slice(-50));
  };

  const fetchSystemStatus = async () => {
    try {
      const response = await fetch('http://localhost:5002/api/ada-laser/status');
      const data = await response.json();
      if (data.error) {
        addLog(`Status error: ${data.error}`, 'error');
        return;
      }
      setSystemStatus(data);
      addLog('System status updated', 'success');
    } catch (error) {
      addLog(`Failed to fetch status: ${error.message}`, 'error');
    }
  };

  const scanTargets = async () => {
    setScanning(true);
    setLoading(true);
    addLog('Initiating 3km laser target scan...', 'info');
    
    try {
      const response = await fetch('http://localhost:5002/api/ada-laser/scan-targets');
      const data = await response.json();
      
      if (data.error) {
        addLog(`Scan failed: ${data.error}`, 'error');
        return;
      }
      
      setTargets(data.targets || []);
      addLog(`Scan complete: ${data.targets_found} targets detected within 3km`, 'success');
    } catch (error) {
      addLog(`Scan error: ${error.message}`, 'error');
    } finally {
      setScanning(false);
      setLoading(false);
    }
  };

  const destroyTarget = async (targetId) => {
    setLoading(true);
    addLog(`Initiating destruction sequence for ${targetId}...`, 'warning');
    
    try {
      const response = await fetch('http://localhost:5002/api/ada-laser/destroy-target', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_id: targetId })
      });
      
      const result = await response.json();
      
      if (result.error) {
        addLog(`Destruction failed: ${result.error}`, 'error');
        return;
      }
      
      addLog(`Target ${targetId} destroyed successfully`, 'success');
      setTargets(prev => prev.filter(t => t.target_id !== targetId));
      await fetchSystemStatus(); // Update stats
    } catch (error) {
      addLog(`Destruction error: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const executeAreaSweep = async () => {
    setLoading(true);
    addLog('Executing 3km area sweep - TOTAL DESTRUCTION MODE', 'warning');
    
    try {
      const response = await fetch('http://localhost:5002/api/ada-laser/area-sweep', {
        method: 'POST'
      });
      
      const result = await response.json();
      
      if (result.error) {
        addLog(`Area sweep failed: ${result.error}`, 'error');
        return;
      }
      
      addLog(`Area sweep complete: ${result.targets_destroyed}/${result.targets_found} targets destroyed`, 'success');
      addLog(`Destruction efficiency: ${result.destruction_efficiency}%`, 'success');
      setTargets([]);
      await fetchSystemStatus();
    } catch (error) {
      addLog(`Area sweep error: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSystemStatus();
    const interval = setInterval(fetchSystemStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <DestructorContainer>
      <Header>
        <Title>ADA Laser Destructor - 3km Range</Title>
        <StatusBadge operational={systemStatus?.system_status === 'OPERATIONAL'}>
          {systemStatus?.system_status || 'UNKNOWN'}
        </StatusBadge>
      </Header>

      {systemStatus && (
        <SystemStats>
          <StatCard>
            <StatValue>{systemStatus.range_meters}m</StatValue>
            <StatLabel>Maximum Range</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{systemStatus.max_power_output}W</StatValue>
            <StatLabel>Power Output</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{systemStatus.total_destructions}</StatValue>
            <StatLabel>Total Destructions</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{systemStatus.ada_compiler ? 'ADA' : 'Python'}</StatValue>
            <StatLabel>Processing Mode</StatLabel>
          </StatCard>
        </SystemStats>
      )}

      <ControlPanel>
        <ControlSection>
          <SectionTitle>Target Scanning</SectionTitle>
          <ActionButton 
            variant="scan" 
            onClick={scanTargets} 
            disabled={loading}
            loading={scanning}
          >
            {scanning ? 'Scanning...' : 'Scan 3km Radius'}
          </ActionButton>
          <ActionButton 
            variant="primary" 
            onClick={fetchSystemStatus} 
            disabled={loading}
          >
            Refresh Status
          </ActionButton>
        </ControlSection>

        <ControlSection>
          <SectionTitle>Destruction Controls</SectionTitle>
          <ActionButton 
            variant="danger" 
            onClick={executeAreaSweep} 
            disabled={loading || targets.length === 0}
          >
            Execute Area Sweep
          </ActionButton>
          <div style={{ color: '#ff8800', fontSize: '12px', marginTop: '10px' }}>
            ⚠ Warning: Area sweep will destroy ALL detected targets
          </div>
        </ControlSection>
      </ControlPanel>

      {targets.length > 0 && (
        <div>
          <SectionTitle>Detected Targets ({targets.length})</SectionTitle>
          <TargetsList>
            {targets.map((target, index) => (
              <TargetItem key={index} threat={target.threat_level}>
                <TargetInfo>
                  <TargetId>{target.target_id}</TargetId>
                  <TargetDetails>
                    Type: {target.laser_type} | Power: {target.power_level}W | 
                    Distance: {Math.round(target.distance)}m | Threat: {target.threat_level}
                  </TargetDetails>
                </TargetInfo>
                <DestroyButton 
                  onClick={() => destroyTarget(target.target_id)}
                  disabled={loading}
                >
                  Destroy
                </DestroyButton>
              </TargetItem>
            ))}
          </TargetsList>
        </div>
      )}

      <LogPanel>
        <SectionTitle>System Log</SectionTitle>
        {logs.length === 0 && (
          <LogEntry>System ready for laser weapon destruction operations...</LogEntry>
        )}
        {logs.map((log, index) => (
          <LogEntry key={index} type={log.type}>
            {log.message}
          </LogEntry>
        ))}
      </LogPanel>
    </DestructorContainer>
  );
};

export default ADALaserDestructor;