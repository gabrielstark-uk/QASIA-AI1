import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import axios from 'axios';
import { FaBolt, FaExclamationTriangle, FaBroadcastTower, FaShieldAlt, FaCrosshairs } from 'react-icons/fa';
import PageContainer from '../components/common/PageContainer';
import PageHeader from '../components/common/PageHeader';

// Animations
const pulseRed = keyframes`
  0% { box-shadow: 0 0 10px rgba(255, 0, 0, 0.5); }
  50% { box-shadow: 0 0 30px rgba(255, 0, 0, 0.8); }
  100% { box-shadow: 0 0 10px rgba(255, 0, 0, 0.5); }
`;

const scanLine = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

// Styled Components
const Container = styled(PageContainer)`
  padding: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const Card = styled.div`
  background: ${props => props.theme.colors.cardBackground};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
`;

const StatusCard = styled(Card)`
  border-color: ${props => props.$status === 'active' ? '#00ff00' : '#ff4444'};
  box-shadow: 0 0 20px ${props => props.$status === 'active' ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 68, 68, 0.2)'};
`;

const DistressCard = styled(Card)`
  border-color: #ff4444;
  background: linear-gradient(135deg, rgba(255, 68, 68, 0.1), rgba(255, 0, 0, 0.05));
`;

const ScanCard = styled(Card)`
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00ff00, transparent);
    animation: ${scanLine} 2s infinite;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  
  h3 {
    margin: 0;
    font-size: 1.2rem;
    color: ${props => props.theme.colors.textPrimary};
  }
  
  svg {
    font-size: 1.5rem;
    color: ${props => props.$iconColor || '#00ffff'};
  }
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background: ${props => props.$active ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 68, 68, 0.2)'};
  border: 1px solid ${props => props.$active ? '#00ff00' : '#ff4444'};
  margin-bottom: 1rem;
`;

const StatusDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.$active ? '#00ff00' : '#ff4444'};
  animation: ${props => props.$active ? 'none' : pulseRed} 2s infinite;
`;

const Button = styled.button`
  background: ${props => props.$variant === 'danger' ? 'linear-gradient(135deg, #ff4444, #cc0000)' : 'linear-gradient(135deg, #00ffff, #0088cc)'};
  border: none;
  border-radius: 8px;
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  justify-content: center;
  margin-top: 1rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px ${props => props.$variant === 'danger' ? 'rgba(255, 68, 68, 0.4)' : 'rgba(0, 255, 255, 0.4)'};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const DataGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin: 1rem 0;
`;

const DataItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem;
  background: rgba(0, 255, 255, 0.05);
  border-radius: 6px;
  border: 1px solid rgba(0, 255, 255, 0.2);
`;

const TargetList = styled.div`
  max-height: 300px;
  overflow-y: auto;
  margin-top: 1rem;
`;

const TargetItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background: rgba(255, 68, 68, 0.1);
  border: 1px solid rgba(255, 68, 68, 0.3);
  border-radius: 8px;
`;

const DistressForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Select = styled.select`
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 6px;
  color: ${props => props.theme.colors.textPrimary};
  padding: 0.75rem;
  font-size: 1rem;
  
  option {
    background: #1a1a1a;
    color: white;
  }
`;

const TextArea = styled.textarea`
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 6px;
  color: ${props => props.theme.colors.textPrimary};
  padding: 0.75rem;
  font-size: 1rem;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
`;

const DistressHistory = styled.div`
  max-height: 200px;
  overflow-y: auto;
  margin-top: 1rem;
`;

const DistressMessage = styled.div`
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background: rgba(255, 68, 68, 0.1);
  border: 1px solid rgba(255, 68, 68, 0.3);
  border-radius: 8px;
  font-size: 0.9rem;
`;

const LaserWeaponDefense = () => {
  const [systemStatus, setSystemStatus] = useState({
    operational: false,
    range: 3000,
    power: 100000,
    targetsDetected: 0
  });
  
  const [targets, setTargets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [distressSignals, setDistressSignals] = useState([]);
  const [selectedFacility, setSelectedFacility] = useState('');
  const [distressMessage, setDistressMessage] = useState('');

  const armyFacilities = [
    { id: 'pentagon', name: 'Pentagon Command Center', location: 'Washington DC' },
    { id: 'norad', name: 'NORAD Defense Command', location: 'Colorado Springs' },
    { id: 'stratcom', name: 'Strategic Command', location: 'Nebraska' },
    { id: 'centcom', name: 'Central Command', location: 'Florida' },
    { id: 'local_base', name: 'Nearest Military Base', location: 'Auto-Detect' }
  ];

  useEffect(() => {
    fetchSystemStatus();
    const interval = setInterval(fetchSystemStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchSystemStatus = async () => {
    try {
      const response = await axios.get('/api/ada-laser/status');
      setSystemStatus({
        operational: response.data.system_status === 'OPERATIONAL',
        range: response.data.range_meters || 3000,
        power: response.data.max_power_output || 100000,
        targetsDetected: response.data.targets_detected || 0
      });
    } catch (error) {
      console.error('Error fetching system status:', error);
    }
  };

  const performScan = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/ada-laser/scan');
      setTargets(response.data.targets || []);
      setSystemStatus(prev => ({ 
        ...prev, 
        targetsDetected: response.data.targets_found || 0 
      }));
    } catch (error) {
      console.error('Error performing scan:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendDistressSignal = async () => {
    if (!selectedFacility || !distressMessage.trim()) {
      alert('Please select a facility and enter a message');
      return;
    }

    const facility = armyFacilities.find(f => f.id === selectedFacility);
    const signal = {
      id: Date.now(),
      facility: facility.name,
      location: facility.location,
      message: distressMessage,
      timestamp: new Date().toISOString(),
      priority: 'TOP PRIORITY',
      status: 'SENT'
    };

    try {
      // Send to backend for processing
      await axios.post('/api/ada-laser/distress', {
        facility_id: selectedFacility,
        message: distressMessage,
        threat_level: 'CRITICAL',
        coordinates: window.navigator.geolocation ? 'AUTO-DETECT' : 'UNKNOWN'
      });

      setDistressSignals(prev => [signal, ...prev]);
      setDistressMessage('');
      alert(`Distress signal sent to ${facility.name} with TOP PRIORITY classification`);
    } catch (error) {
      console.error('Error sending distress signal:', error);
      // Add to local history even if backend fails
      setDistressSignals(prev => [{ ...signal, status: 'LOCAL_ONLY' }, ...prev]);
    }
  };

  const executeDestruction = async (targetId) => {
    if (!confirm('This will initiate laser weapon destruction. Distress signals should be sent first. Continue?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('/api/ada-laser/destroy', {
        target_id: targetId
      });
      
      if (response.data.success) {
        alert(`Target ${targetId} destroyed successfully`);
        performScan(); // Refresh targets
      }
    } catch (error) {
      console.error('Error executing destruction:', error);
      alert('Destruction command failed');
    } finally {
      setLoading(false);
    }
  };

  const executeAreaSweep = async () => {
    if (!confirm('This will execute a complete 3km area sweep. All detected laser weapons will be destroyed. Continue?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('/api/ada-laser/area-sweep');
      
      if (response.data.targets_destroyed) {
        alert(`Area sweep complete: ${response.data.targets_destroyed} targets destroyed`);
        performScan(); // Refresh targets
      }
    } catch (error) {
      console.error('Error executing area sweep:', error);
      alert('Area sweep failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <PageHeader
        title="ADA Laser Weapon Defense System"
        subtitle="3km Range Directed Energy Weapon Detection & Neutralization"
        icon={<FaBolt />}
      />

      <Grid>
        <StatusCard $status={systemStatus.operational ? 'active' : 'inactive'}>
          <CardHeader $iconColor={systemStatus.operational ? '#00ff00' : '#ff4444'}>
            <FaShieldAlt />
            <h3>System Status</h3>
          </CardHeader>
          
          <StatusIndicator $active={systemStatus.operational}>
            <StatusDot $active={systemStatus.operational} />
            <span>{systemStatus.operational ? 'OPERATIONAL' : 'OFFLINE'}</span>
          </StatusIndicator>

          <DataGrid>
            <DataItem>
              <span>Range:</span>
              <span>{systemStatus.range}m</span>
            </DataItem>
            <DataItem>
              <span>Power Output:</span>
              <span>{systemStatus.power}W</span>
            </DataItem>
            <DataItem>
              <span>Targets Detected:</span>
              <span>{systemStatus.targetsDetected}</span>
            </DataItem>
            <DataItem>
              <span>Safety Mode:</span>
              <span>Python Fallback</span>
            </DataItem>
          </DataGrid>
        </StatusCard>

        <ScanCard>
          <CardHeader>
            <FaCrosshairs />
            <h3>3km Threat Scanning</h3>
          </CardHeader>
          
          <Button onClick={performScan} disabled={loading || !systemStatus.operational}>
            <FaCrosshairs />
            {loading ? 'Scanning...' : 'Scan for Laser Weapons'}
          </Button>

          <TargetList>
            {targets.map((target, index) => (
              <TargetItem key={target.target_id || index}>
                <div>
                  <strong>{target.target_id}</strong><br />
                  <small>{target.laser_type} - {target.distance}m - {target.threat_level}</small>
                </div>
                <Button 
                  $variant="danger" 
                  onClick={() => executeDestruction(target.target_id)}
                  style={{ width: 'auto', margin: 0, padding: '0.5rem 1rem' }}
                >
                  <FaBolt />
                  Destroy
                </Button>
              </TargetItem>
            ))}
          </TargetList>

          {targets.length > 0 && (
            <Button $variant="danger" onClick={executeAreaSweep} disabled={loading}>
              <FaBolt />
              Execute 3km Area Sweep
            </Button>
          )}
        </ScanCard>

        <DistressCard>
          <CardHeader $iconColor="#ff4444">
            <FaExclamationTriangle />
            <h3>Emergency Distress Signal</h3>
          </CardHeader>
          
          <p style={{ color: '#ff8888', marginBottom: '1rem', fontSize: '0.9rem' }}>
            Send TOP PRIORITY alert to army facilities before initiating destruction operations
          </p>

          <DistressForm>
            <Select 
              value={selectedFacility} 
              onChange={(e) => setSelectedFacility(e.target.value)}
            >
              <option value="">Select Army Facility</option>
              {armyFacilities.map(facility => (
                <option key={facility.id} value={facility.id}>
                  {facility.name} - {facility.location}
                </option>
              ))}
            </Select>

            <TextArea
              placeholder="Enter distress message detailing directed energy weapon threat..."
              value={distressMessage}
              onChange={(e) => setDistressMessage(e.target.value)}
            />

            <Button onClick={sendDistressSignal} $variant="danger">
              <FaBroadcastTower />
              Send TOP PRIORITY Distress Signal
            </Button>
          </DistressForm>

          <DistressHistory>
            {distressSignals.map(signal => (
              <DistressMessage key={signal.id}>
                <strong>{signal.priority}</strong> - {signal.facility}<br />
                <small>{new Date(signal.timestamp).toLocaleString()} - {signal.status}</small><br />
                {signal.message}
              </DistressMessage>
            ))}
          </DistressHistory>
        </DistressCard>
      </Grid>
    </Container>
  );
};

export default LaserWeaponDefense;