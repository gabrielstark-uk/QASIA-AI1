import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  FaShieldAlt, 
  FaBolt, 
  FaMapMarkerAlt, 
  FaSearch,
  FaRadiation,
  FaPlay,
  FaStop
} from 'react-icons/fa';

// Animations
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const glow = keyframes`
  0% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.5); }
  50% { box-shadow: 0 0 20px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.5); }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #00FFFF, #0080FF);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
`;

const PanelTitle = styled.h2`
  color: #00FFFF;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatusIndicator = styled.div`
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.active ? '#00FF00' : '#FF0000'};
  animation: ${props => props.active ? glow : 'none'} 2s infinite;
`;

const Button = styled.button`
  padding: 1rem 2rem;
  background: ${props => props.variant === 'danger' ? 
    'linear-gradient(135deg, #FF0033, #FF3366)' : 
    'linear-gradient(135deg, #00FFFF, #0080FF)'};
  color: ${props => props.variant === 'danger' ? 'white' : '#000'};
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
  width: 100%;
  justify-content: center;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    animation: ${pulse} 0.5s ease;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const CoordinateInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 8px;
  color: white;
  margin: 0.5rem 0;

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }

  &:focus {
    outline: none;
    border-color: #00FFFF;
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
  }
`;

const ResultsArea = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 1rem;
  max-height: 400px;
  overflow-y: auto;
`;

const ThreatItem = styled.div`
  background: rgba(255, 0, 51, 0.1);
  border: 1px solid rgba(255, 0, 51, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin: 0.5rem 0;
`;

const SecurityAnalyzer = () => {
  const [systemStatus, setSystemStatus] = useState({
    active: false,
    threats_detected: 0,
    threats_neutralized: 0,
    protection_radius: 2000
  });

  const [gpsCoordinates, setGpsCoordinates] = useState({
    latitude: 0,
    longitude: 0,
    altitude: 0,
    scanRadius: 1000
  });

  const [detectedThreats, setDetectedThreats] = useState([]);
  const [scanInProgress, setScanInProgress] = useState(false);
  const [threatHistory, setThreatHistory] = useState([]);
  
  // Auracast states
  const [auracastTransmitters, setAuracastTransmitters] = useState([]);
  const [auracastBlocks, setAuracastBlocks] = useState([]);
  const [auracastStatus, setAuracastStatus] = useState({
    active: false,
    transmitters_detected: 0,
    blocks_active: 0
  });

  // Fetch system status
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('/api/security/system-status');
        const data = await response.json();
        setSystemStatus(data);
      } catch (error) {
        console.log('Connecting to quantum backend...');
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  // Fetch threat history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch('/api/security/threat-history');
        const data = await response.json();
        setThreatHistory(data.history || []);
      } catch (error) {
        console.log('Loading threat history...');
      }
    };

    fetchHistory();
  }, []);

  // Fetch Auracast data
  useEffect(() => {
    const fetchAuracastData = async () => {
      try {
        const [statusRes, transmittersRes, blocksRes] = await Promise.all([
          fetch('/api/auracast/status'),
          fetch('/api/auracast/transmitters'),
          fetch('/api/auracast/blocks')
        ]);
        
        if (statusRes.ok) {
          const statusData = await statusRes.json();
          setAuracastStatus(statusData);
        }
        
        if (transmittersRes.ok) {
          const transmittersData = await transmittersRes.json();
          setAuracastTransmitters(transmittersData.transmitters || []);
        }
        
        if (blocksRes.ok) {
          const blocksData = await blocksRes.json();
          setAuracastBlocks(blocksData.blocks || []);
        }
      } catch (error) {
        console.log('Loading Auracast data...');
      }
    };

    fetchAuracastData();
    const interval = setInterval(fetchAuracastData, 10000);
    return () => clearInterval(interval);
  }, []);

  const activateProtection = async () => {
    try {
      const response = await fetch('/api/security/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Universal protection activated:', result);
        setSystemStatus(prev => ({ ...prev, active: true }));
      }
    } catch (error) {
      console.error('Protection activation failed:', error);
    }
  };

  const performScan = async () => {
    setScanInProgress(true);
    try {
      const response = await fetch('/api/security/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'comprehensive' })
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Comprehensive scan completed:', result);
        
        // Update system status
        setSystemStatus(prev => ({
          ...prev,
          threats_detected: prev.threats_detected + result.threats_found
        }));
      }
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setScanInProgress(false);
    }
  };

  const detectPrecisionThreats = async () => {
    setScanInProgress(true);
    try {
      const response = await fetch('/api/precision/detect-all-threats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          latitude: gpsCoordinates.latitude,
          longitude: gpsCoordinates.longitude,
          altitude: gpsCoordinates.altitude,
          scan_radius: gpsCoordinates.scanRadius
        })
      });
      
      if (response.ok) {
        const result = await response.json();
        setDetectedThreats(result.detections || []);
        console.log(`Precision detection: ${result.total_devices_detected} threats found`);
      }
    } catch (error) {
      console.error('Precision detection failed:', error);
    } finally {
      setScanInProgress(false);
    }
  };

  const getUserLocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser.');
      return;
    }

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    };

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, options);
      });

      const { latitude, longitude, altitude } = position.coords;
      
      setGpsCoordinates(prev => ({
        ...prev,
        latitude: parseFloat(latitude.toFixed(6)),
        longitude: parseFloat(longitude.toFixed(6)),
        altitude: altitude ? parseFloat(altitude.toFixed(1)) : 0
      }));

      console.log(`Location acquired: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
      alert(`Location successfully acquired!\nLatitude: ${latitude.toFixed(6)}\nLongitude: ${longitude.toFixed(6)}\nAccuracy: ${position.coords.accuracy}m`);
      
    } catch (error) {
      let errorMessage = 'Unable to get your location. ';
      
      switch(error.code) {
        case error.PERMISSION_DENIED:
          errorMessage += 'Location access was denied. Please enable location permissions for this site.';
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage += 'Location information is unavailable.';
          break;
        case error.TIMEOUT:
          errorMessage += 'Location request timed out.';
          break;
        default:
          errorMessage += 'An unknown error occurred.';
          break;
      }
      
      alert(errorMessage);
      console.error('Geolocation error:', error);
    }
  };

  // Auracast Blocker Functions
  const startAuracastBlocker = async () => {
    try {
      const response = await fetch('/api/auracast/start-blocker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protection_mode: 'MAXIMUM' })
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Auracast blocker activated:', result);
        setAuracastStatus(prev => ({ ...prev, active: true }));
      }
    } catch (error) {
      console.error('Auracast blocker activation failed:', error);
    }
  };

  const stopAuracastBlocker = async () => {
    try {
      const response = await fetch('/api/auracast/stop-blocker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Auracast blocker deactivated:', result);
        setAuracastStatus(prev => ({ ...prev, active: false }));
      }
    } catch (error) {
      console.error('Auracast blocker deactivation failed:', error);
    }
  };

  const blockAllTransmitters = async () => {
    try {
      const response = await fetch('/api/auracast/block-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log(`Blocked ${result.blocked_count} transmitters`);
      }
    } catch (error) {
      console.error('Mass block failed:', error);
    }
  };

  const blockTransmitter = async (transmitterId) => {
    try {
      const response = await fetch(`/api/auracast/block-transmitter/${transmitterId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log(`Transmitter ${transmitterId} blocked:`, result);
      }
    } catch (error) {
      console.error('Block transmitter failed:', error);
    }
  };

  const unblockTransmitter = async (transmitterId) => {
    try {
      const response = await fetch(`/api/auracast/unblock-transmitter/${transmitterId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log(`Transmitter ${transmitterId} unblocked:`, result);
      }
    } catch (error) {
      console.error('Unblock transmitter failed:', error);
    }
  };

  return (
    <Container>
      <Header>
        <Title>Quantum Security Analyzer</Title>
        <Subtitle>Advanced threat detection and neutralization system</Subtitle>
      </Header>

      <MainGrid>
        {/* System Control Panel */}
        <Panel>
          <PanelTitle>
            <FaShieldAlt />
            System Control
            <StatusIndicator active={systemStatus.active} />
          </PanelTitle>
          
          <div>
            <p>Protection Status: {systemStatus.active ? 'ACTIVE' : 'INACTIVE'}</p>
            <p>Threats Detected: {systemStatus.threats_detected}</p>
            <p>Threats Neutralized: {systemStatus.threats_neutralized}</p>
            <p>Protection Radius: {systemStatus.protection_radius}m</p>
          </div>

          <Button onClick={activateProtection} disabled={systemStatus.active}>
            <FaBolt />
            {systemStatus.active ? 'Protection Active' : 'Activate Protection'}
          </Button>

          <Button onClick={performScan} disabled={scanInProgress}>
            <FaSearch />
            {scanInProgress ? 'Scanning...' : 'Comprehensive Scan'}
          </Button>
        </Panel>

        {/* GPS Precision Detection */}
        <Panel>
          <PanelTitle>
            <FaMapMarkerAlt />
            GPS Precision Detection
          </PanelTitle>
          
          <CoordinateInput
            type="number"
            step="0.000001"
            placeholder="Latitude"
            value={gpsCoordinates.latitude}
            onChange={(e) => setGpsCoordinates(prev => ({
              ...prev, 
              latitude: parseFloat(e.target.value) || 0
            }))}
          />
          
          <CoordinateInput
            type="number"
            step="0.000001"
            placeholder="Longitude"
            value={gpsCoordinates.longitude}
            onChange={(e) => setGpsCoordinates(prev => ({
              ...prev, 
              longitude: parseFloat(e.target.value) || 0
            }))}
          />
          
          <CoordinateInput
            type="number"
            placeholder="Scan Radius (meters)"
            value={gpsCoordinates.scanRadius}
            onChange={(e) => setGpsCoordinates(prev => ({
              ...prev, 
              scanRadius: parseInt(e.target.value) || 1000
            }))}
          />

          <Button onClick={getUserLocation}>
            <FaMapMarkerAlt />
            Get My Current Location
          </Button>

          <Button onClick={detectPrecisionThreats} disabled={scanInProgress}>
            <FaRadiation />
            {scanInProgress ? 'Detecting...' : 'Precision Threat Detection'}
          </Button>
        </Panel>
      </MainGrid>

      {/* Detection Results */}
      {detectedThreats.length > 0 && (
        <Panel>
          <PanelTitle>
            <FaSearch />
            Detected Threats ({detectedThreats.length})
          </PanelTitle>
          
          <ResultsArea>
            {detectedThreats.map((threat, index) => (
              <ThreatItem key={index}>
                <strong>{threat.type.toUpperCase()}</strong> - {threat.id}
                <br />
                Location: {threat.latitude?.toFixed(6)}, {threat.longitude?.toFixed(6)}
                <br />
                Distance: {threat.distance_m}m | Threat Level: {threat.threat_level}
                <br />
                Detected: {new Date(threat.detected_at).toLocaleTimeString()}
              </ThreatItem>
            ))}
          </ResultsArea>
        </Panel>
      )}

      {/* Auracast Blocker Section */}
      <Panel>
        <PanelTitle>
          <FaRadiation />
          Auracast Blocker System
          <StatusIndicator active={auracastStatus.active} />
        </PanelTitle>
        
        <div>
          <p>Blocker Status: {auracastStatus.active ? 'ACTIVE' : 'INACTIVE'}</p>
          <p>Transmitters Detected: {auracastTransmitters.length}</p>
          <p>Active Blocks: {auracastBlocks.length}</p>
          <p>Quantum Interference: {auracastStatus.active ? 'ENABLED' : 'DISABLED'}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
          <Button 
            onClick={auracastStatus.active ? stopAuracastBlocker : startAuracastBlocker}
            variant={auracastStatus.active ? 'danger' : 'default'}
          >
            {auracastStatus.active ? <FaStop /> : <FaPlay />}
            {auracastStatus.active ? 'Stop Blocker' : 'Start Blocker'}
          </Button>

          <Button onClick={blockAllTransmitters}>
            <FaBan />
            Block All Transmitters
          </Button>
        </div>

        {/* Detected Transmitters */}
        {auracastTransmitters.length > 0 && (
          <ResultsArea>
            <h4 style={{ color: '#00FFFF', marginBottom: '1rem' }}>Detected Auracast Transmitters</h4>
            {auracastTransmitters.map((transmitter, index) => (
              <div key={index} style={{
                background: transmitter.blocked ? 'rgba(255, 0, 51, 0.1)' : 'rgba(255, 255, 0, 0.1)',
                border: `1px solid ${transmitter.blocked ? 'rgba(255, 0, 51, 0.3)' : 'rgba(255, 255, 0, 0.3)'}`,
                borderRadius: '8px',
                padding: '1rem',
                margin: '0.5rem 0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <strong>{transmitter.name}</strong> - {transmitter.id}
                  <br />
                  Frequency: {transmitter.frequency}MHz | Power: {transmitter.power_dbm}dBm
                  <br />
                  Distance: {transmitter.distance_m}m | Threat Level: {transmitter.threat_level}
                  <br />
                  Status: {transmitter.blocked ? 'BLOCKED' : 'ACTIVE'}
                </div>
                <div>
                  <Button
                    onClick={() => transmitter.blocked ? 
                      unblockTransmitter(transmitter.id) : 
                      blockTransmitter(transmitter.id)
                    }
                    variant={transmitter.blocked ? 'default' : 'danger'}
                    style={{ minWidth: '120px' }}
                  >
                    {transmitter.blocked ? 'Unblock' : 'Block'}
                  </Button>
                </div>
              </div>
            ))}
          </ResultsArea>
        )}

        {/* Active Blocks */}
        {auracastBlocks.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h4 style={{ color: '#00FFFF', marginBottom: '1rem' }}>Active Quantum Interference Blocks</h4>
            <ResultsArea>
              {auracastBlocks.map((block, index) => (
                <div key={index} style={{
                  background: 'rgba(0, 255, 0, 0.1)',
                  border: '1px solid rgba(0, 255, 0, 0.3)',
                  borderRadius: '8px',
                  padding: '1rem',
                  margin: '0.5rem 0'
                }}>
                  <strong>Block {block.id}</strong>
                  <br />
                  Target: {block.target_id} | Type: {block.block_type}
                  <br />
                  Effectiveness: {block.effectiveness}% | Status: {block.status}
                  <br />
                  Started: {new Date(block.started_at).toLocaleString()}
                </div>
              ))}
            </ResultsArea>
          </div>
        )}
      </Panel>

      {/* Threat History */}
      {threatHistory.length > 0 && (
        <Panel>
          <PanelTitle>
            <FaBolt />
            Recent Scans ({threatHistory.length})
          </PanelTitle>
          
          <ResultsArea>
            {threatHistory.map((scan, index) => (
              <div key={index} style={{
                background: 'rgba(0, 255, 255, 0.1)',
                border: '1px solid rgba(0, 255, 255, 0.3)',
                borderRadius: '8px',
                padding: '1rem',
                margin: '0.5rem 0'
              }}>
                <strong>Scan {scan.scan_id}</strong>
                <br />
                Threats Found: {scan.threats_found} | Duration: {scan.scan_duration_ms}ms
                <br />
                Time: {new Date(scan.timestamp).toLocaleString()}
              </div>
            ))}
          </ResultsArea>
        </Panel>
      )}
    </Container>
  );
};

export default SecurityAnalyzer;