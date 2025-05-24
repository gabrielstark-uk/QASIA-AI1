import React, { useState, useEffect } from 'react';
import { FaShield, FaRadar, FaExclamationTriangle, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';
import styled from 'styled-components';
import axios from 'axios';

const CounterDazzlerContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border-radius: 15px;
  color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(45deg, #00ff88, #00d4ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  p {
    font-size: 1.1rem;
    color: #a0a0a0;
  }
`;

const StatusCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  
  .status-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  .status-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
  }
  
  .status-value {
    color: #00ff88;
    font-weight: bold;
  }
`;

const ControlPanel = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ControlCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  
  h3 {
    margin-bottom: 1rem;
    color: #00d4ff;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const Button = styled.button`
  background: linear-gradient(45deg, #00ff88, #00d4ff);
  color: #000;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-bottom: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 136, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ThreatDisplay = styled.div`
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  
  .threat-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
    color: #ff4444;
    font-weight: bold;
  }
  
  .threat-details {
    font-size: 0.9rem;
    color: #ccc;
  }
`;

const CoordinateInput = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  
  input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 5px;
    background: rgba(255, 255, 255, 0.1);
    color: white;
    
    &::placeholder {
      color: #aaa;
    }
  }
`;

const CounterDazzlerProtection = () => {
  const [systemStatus, setSystemStatus] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);
  const [coordinates, setCoordinates] = useState({
    lat: '40.7128',
    lon: '-74.0060'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSystemStatus();
  }, []);

  const fetchSystemStatus = async () => {
    try {
      const response = await axios.get('/api/counter-dazzler/status');
      setSystemStatus(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching counter-dazzler status:', error);
      setLoading(false);
    }
  };

  const startProtectionScan = async () => {
    setScanning(true);
    try {
      const response = await axios.post('/api/counter-dazzler/simulate', {
        center_lat: parseFloat(coordinates.lat),
        center_lon: parseFloat(coordinates.lon),
        duration: 10.0,
        sample_rate: 1000.0,
        include_threats: true
      });
      
      setScanResults(response.data);
    } catch (error) {
      console.error('Error performing counter-dazzler scan:', error);
    } finally {
      setScanning(false);
    }
  };

  const runTestScan = async () => {
    setScanning(true);
    try {
      const response = await axios.post('/api/counter-dazzler/simulate', {
        center_lat: parseFloat(coordinates.lat),
        center_lon: parseFloat(coordinates.lon),
        duration: 5.0,
        sample_rate: 500.0,
        include_threats: false
      });
      
      setScanResults(response.data);
    } catch (error) {
      console.error('Error performing test scan:', error);
    } finally {
      setScanning(false);
    }
  };

  if (loading) {
    return (
      <CounterDazzlerContainer>
        <Header>
          <h1>Loading Counter-Dazzler System...</h1>
        </Header>
      </CounterDazzlerContainer>
    );
  }

  return (
    <CounterDazzlerContainer>
      <Header>
        <h1><FaShield /> Counter-Dazzler Protection System</h1>
        <p>Advanced laser dazzler detection and neutralization - 2km defensive radius</p>
      </Header>

      {systemStatus && (
        <StatusCard>
          <div className="status-row">
            <div className="status-label">
              <FaCheckCircle style={{ color: '#00ff88' }} />
              System Status
            </div>
            <div className="status-value">{systemStatus.status}</div>
          </div>
          <div className="status-row">
            <div className="status-label">
              <FaRadar />
              Detection Radius
            </div>
            <div className="status-value">{systemStatus.detection_radius_m}m</div>
          </div>
          <div className="status-row">
            <div className="status-label">
              <FaMapMarkerAlt />
              Processing Method
            </div>
            <div className="status-value">
              {systemStatus.julia_available ? 'Julia High-Performance' : 'Python Fallback'}
            </div>
          </div>
        </StatusCard>
      )}

      <ControlPanel>
        <ControlCard>
          <h3><FaMapMarkerAlt /> Protection Zone Coordinates</h3>
          <CoordinateInput>
            <input
              type="number"
              step="any"
              placeholder="Latitude"
              value={coordinates.lat}
              onChange={(e) => setCoordinates({...coordinates, lat: e.target.value})}
            />
            <input
              type="number"
              step="any"
              placeholder="Longitude"
              value={coordinates.lon}
              onChange={(e) => setCoordinates({...coordinates, lon: e.target.value})}
            />
          </CoordinateInput>
          <Button onClick={startProtectionScan} disabled={scanning}>
            {scanning ? 'Scanning...' : 'Start Protection Scan'}
          </Button>
          <Button onClick={runTestScan} disabled={scanning}>
            Run Test Scan (No Threats)
          </Button>
        </ControlCard>

        <ControlCard>
          <h3><FaShield /> System Capabilities</h3>
          {systemStatus?.capabilities?.map((capability, index) => (
            <div key={index} style={{ 
              padding: '0.5rem', 
              margin: '0.25rem 0', 
              background: 'rgba(0, 255, 136, 0.1)',
              borderRadius: '5px',
              fontSize: '0.9rem'
            }}>
              ✓ {capability}
            </div>
          ))}
        </ControlCard>
      </ControlPanel>

      {scanResults && (
        <div>
          <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>
            Scan Results - {scanResults.system_status}
          </h3>
          
          <StatusCard>
            <div className="status-row">
              <div className="status-label">
                <FaRadar />
                Threats Detected
              </div>
              <div className="status-value">{scanResults.threat_count}</div>
            </div>
            <div className="status-row">
              <div className="status-label">
                <FaMapMarkerAlt />
                Coverage Area
              </div>
              <div className="status-value">{scanResults.coverage_area?.length || 0} points mapped</div>
            </div>
            <div className="status-row">
              <div className="status-label">
                <FaCheckCircle />
                Processing Method
              </div>
              <div className="status-value">{scanResults.processing_method}</div>
            </div>
          </StatusCard>

          {scanResults.detected_signatures && Object.keys(scanResults.detected_signatures).length > 0 && (
            <div>
              <h4 style={{ color: '#ff4444', marginBottom: '1rem' }}>
                <FaExclamationTriangle /> Detected Laser Threats
              </h4>
              {Object.entries(scanResults.detected_signatures).map(([id, signature]) => (
                <ThreatDisplay key={id}>
                  <div className="threat-header">
                    <FaExclamationTriangle />
                    Threat Level: {signature.threat_level}
                  </div>
                  <div className="threat-details">
                    Frequency: {(signature.frequency / 1e12).toFixed(2)} THz<br/>
                    Power: {signature.power.toExponential(2)} W<br/>
                    Detected at: {new Date(signature.detected_at * 1000).toLocaleTimeString()}
                  </div>
                </ThreatDisplay>
              ))}
            </div>
          )}

          {scanResults.neutralization_commands && scanResults.neutralization_commands.length > 0 && (
            <div>
              <h4 style={{ color: '#00ff88', marginBottom: '1rem' }}>
                <FaShield /> Active Neutralization Commands
              </h4>
              {scanResults.neutralization_commands.map((command, index) => (
                <div key={index} style={{
                  background: 'rgba(0, 255, 136, 0.1)',
                  border: '1px solid rgba(0, 255, 136, 0.3)',
                  padding: '1rem',
                  borderRadius: '8px',
                  marginBottom: '0.5rem'
                }}>
                  <div style={{ fontWeight: 'bold', color: '#00ff88' }}>
                    Defensive Counter-Signal Active
                  </div>
                  <div style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                    Target: {(command.target_frequency / 1e12).toFixed(2)} THz<br/>
                    Counter: {(command.counter_frequency / 1e12).toFixed(2)} THz<br/>
                    Duration: {command.duration}s | Priority: {command.priority}
                  </div>
                </div>
              ))}
            </div>
          )}

          {scanResults.simulation && (
            <div style={{ 
              marginTop: '1rem', 
              padding: '1rem', 
              background: 'rgba(255, 255, 0, 0.1)',
              border: '1px solid rgba(255, 255, 0, 0.3)',
              borderRadius: '8px',
              fontSize: '0.9rem'
            }}>
              <strong>Simulation Mode:</strong> This was a test scan with simulated data.
              Duration: {scanResults.simulation_parameters?.duration}s, 
              Sample Rate: {scanResults.simulation_parameters?.sample_rate}Hz
            </div>
          )}
        </div>
      )}
    </CounterDazzlerContainer>
  );
};

export default CounterDazzlerProtection;