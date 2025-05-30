import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { 
  FaShieldAlt, 
  FaRadiation, 
  FaLock, 
  FaUnlock, 
  FaPlay, 
  FaStop, 
  FaSatelliteDish,
  FaExclamationTriangle,
  FaWifi,
  FaBroadcastTower,
  FaUpload,
  FaRobot,
  FaChartLine,
  FaSignal,
  FaWaveSquare,
  FaCog
} from 'react-icons/fa';
import { auracastBlockerApi } from '../api/auracastBlockerApi';

const DefenseContainer = styled.div`
  background: var(--gradient-main);
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
`;

const DefenseHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const Title = styled.h2`
  color: #fff;
  margin: 0;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 10px;
    color: #FF3B30;
  }
`;

const Slogan = styled.span`
  font-size: 0.8rem;
  color: #FF9500;
  margin-left: 10px;
  font-style: italic;
`;

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Tab = styled.div`
  padding: 0.75rem 1.5rem;
  color: ${props => props.$active ? '#fff' : 'rgba(255, 255, 255, 0.6)'};
  font-weight: ${props => props.$active ? 'bold' : 'normal'};
  cursor: pointer;
  position: relative;
  border-radius: 8px 8px 0 0;
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  transition: all 0.3s ease;
  
  &:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.05);
  }
  
  &:after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 2px;
    background: ${props => props.$active ? 'var(--gradient-royal-blue)' : 'transparent'};
    transition: all 0.3s ease;
  }
`;

const TabContent = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 1.5rem;
  min-height: 400px;
`;

const ControlPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Button = styled.button`
  background: ${props => props.$primary ? 'var(--gradient-royal-blue)' : 
                     props.$danger ? '#FF3B30' : 
                     props.$warning ? '#FF9500' : 'rgba(0, 0, 0, 0.3)'};
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
  
  svg {
    margin-right: 0.5rem;
  }
`;

const StatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const StatusCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StatusInfo = styled.div`
  color: #fff;
  
  .label {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 0.25rem;
  }
  
  .value {
    font-size: 1.2rem;
    font-weight: bold;
  }
`;

const StatusIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.$active ? '#4CD964' : '#FF3B30'};
  
  svg {
    color: #fff;
  }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const FeatureCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 1.5rem;
  border-left: 4px solid ${props => props.$color || '#FF3B30'};
`;

const FeatureTitle = styled.h3`
  color: #fff;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 0.5rem;
    color: ${props => props.$color || '#FF3B30'};
  }
`;

const FeatureDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  margin: 0 0 1rem 0;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const ItemList = styled.div`
  max-height: 300px;
  overflow-y: auto;
`;

const ListItem = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  padding: 1rem;
  margin-bottom: 0.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .info {
    color: #fff;
    
    .name {
      font-weight: bold;
      margin-bottom: 0.25rem;
    }
    
    .details {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.7);
    }
  }
  
  .actions {
    display: flex;
    gap: 0.5rem;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 2rem;
  color: rgba(255, 255, 255, 0.5);
  
  svg {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.3;
  }
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const FileUploadZone = styled.div`
  border: 2px dashed rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.6);
    background: rgba(255, 255, 255, 0.05);
  }
  
  .upload-icon {
    font-size: 2rem;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 1rem;
  }
  
  .upload-text {
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 0.5rem;
  }
  
  .upload-hint {
    color: rgba(255, 255, 255, 0.5);
    font-size: 0.8rem;
  }
`;

const AuracastDefenseSystem = () => {
  const [activeTab, setActiveTab] = useState('detection');
  const [status, setStatus] = useState({
    detectorRunning: false,
    blockerRunning: false,
    transmittersDetected: 0,
    activeBlocks: 0,
    soundCannonsBlocked: 0,
    realTimeMonitoring: false
  });
  
  const [transmitters, setTransmitters] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [soundCannons, setSoundCannons] = useState([]);
  const [loading, setLoading] = useState({});
  const [isScanning, setIsScanning] = useState(false);
  const [autoDisableEnabled, setAutoDisableEnabled] = useState(true);
  
  const fileInputRef = useRef();

  useEffect(() => {
    fetchStatus();
    fetchTransmitters();
    fetchBlocks();
    
    const interval = setInterval(() => {
      fetchStatus();
      if (status.detectorRunning) {
        fetchTransmitters();
        fetchBlocks();
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, [status.detectorRunning]);

  const fetchStatus = async () => {
    try {
      const response = await auracastBlockerApi.getStatus();
      setStatus(prev => ({
        ...prev,
        detectorRunning: response.active || false,
        blockerRunning: response.blocks_active > 0,
        transmittersDetected: response.transmitters_detected || 0,
        activeBlocks: response.blocks_active || 0
      }));
    } catch (err) {
      console.error('Error fetching status:', err);
    }
  };

  const fetchTransmitters = async () => {
    try {
      const response = await auracastBlockerApi.getTransmitters();
      setTransmitters(response.transmitters || []);
      
      // Separate sound cannons
      const cannons = (response.transmitters || []).filter(t => 
        t.type === 'sound_cannon' || t.threat_level === 'high'
      );
      setSoundCannons(cannons);
    } catch (err) {
      console.error('Error fetching transmitters:', err);
    }
  };

  const fetchBlocks = async () => {
    try {
      const response = await auracastBlockerApi.getBlocks();
      setBlocks(response.blocks || []);
    } catch (err) {
      console.error('Error fetching blocks:', err);
    }
  };

  const startDetection = async () => {
    setLoading(prev => ({ ...prev, detection: true }));
    try {
      await auracastBlockerApi.startDetection();
      await fetchStatus();
    } catch (err) {
      console.error('Error starting detection:', err);
    } finally {
      setLoading(prev => ({ ...prev, detection: false }));
    }
  };

  const stopDetection = async () => {
    setLoading(prev => ({ ...prev, detection: true }));
    try {
      await auracastBlockerApi.stopDetection();
      await fetchStatus();
    } catch (err) {
      console.error('Error stopping detection:', err);
    } finally {
      setLoading(prev => ({ ...prev, detection: false }));
    }
  };

  const startBlocker = async () => {
    setLoading(prev => ({ ...prev, blocker: true }));
    try {
      await auracastBlockerApi.startBlocker();
      await fetchStatus();
      await fetchBlocks();
    } catch (err) {
      console.error('Error starting blocker:', err);
    } finally {
      setLoading(prev => ({ ...prev, blocker: false }));
    }
  };

  const stopBlocker = async () => {
    setLoading(prev => ({ ...prev, blocker: true }));
    try {
      await auracastBlockerApi.stopBlocker();
      await fetchStatus();
      await fetchBlocks();
    } catch (err) {
      console.error('Error stopping blocker:', err);
    } finally {
      setLoading(prev => ({ ...prev, blocker: false }));
    }
  };

  const performQuickScan = async () => {
    setIsScanning(true);
    try {
      await auracastBlockerApi.performScan(15);
      setTimeout(() => {
        fetchTransmitters();
        fetchBlocks();
        setIsScanning(false);
      }, 15000);
    } catch (err) {
      console.error('Error performing scan:', err);
      setIsScanning(false);
    }
  };

  const simulateTransmitter = async (type = 'standard') => {
    setLoading(prev => ({ ...prev, simulate: true }));
    try {
      await auracastBlockerApi.simulateTransmitter({}, type === 'sound_cannon');
      await fetchTransmitters();
    } catch (err) {
      console.error('Error simulating transmitter:', err);
    } finally {
      setLoading(prev => ({ ...prev, simulate: false }));
    }
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const processAudioFile = async (file) => {
    console.log('Processing audio file:', file.name);
    // File processing would be implemented here
  };

  const renderDetectionTab = () => (
    <TabContent>
      <ControlPanel>
        <StatusGrid>
          <StatusCard>
            <StatusInfo>
              <div className="label">Detection Status</div>
              <div className="value">{status.detectorRunning ? 'Active' : 'Inactive'}</div>
            </StatusInfo>
            <StatusIcon $active={status.detectorRunning}>
              {status.detectorRunning ? <FaPlay /> : <FaStop />}
            </StatusIcon>
          </StatusCard>
          
          <StatusCard>
            <StatusInfo>
              <div className="label">Transmitters Found</div>
              <div className="value">{status.transmittersDetected}</div>
            </StatusInfo>
            <StatusIcon $active={status.transmittersDetected > 0}>
              <FaWifi />
            </StatusIcon>
          </StatusCard>
          
          <StatusCard>
            <StatusInfo>
              <div className="label">Sound Cannons</div>
              <div className="value">{soundCannons.length}</div>
            </StatusInfo>
            <StatusIcon $active={soundCannons.length > 0}>
              <FaExclamationTriangle />
            </StatusIcon>
          </StatusCard>
        </StatusGrid>

        <ButtonRow>
          {!status.detectorRunning ? (
            <Button $primary onClick={startDetection} disabled={loading.detection}>
              {loading.detection ? <LoadingSpinner /> : <FaPlay />}
              Start Detection
            </Button>
          ) : (
            <Button onClick={stopDetection} disabled={loading.detection}>
              {loading.detection ? <LoadingSpinner /> : <FaStop />}
              Stop Detection
            </Button>
          )}
          
          <Button onClick={performQuickScan} disabled={isScanning}>
            {isScanning ? <LoadingSpinner /> : <FaSatelliteDish />}
            {isScanning ? 'Scanning...' : 'Quick Scan (15s)'}
          </Button>
          
          <Button onClick={() => simulateTransmitter('standard')} disabled={loading.simulate}>
            {loading.simulate ? <LoadingSpinner /> : <FaRobot />}
            Simulate Transmitter
          </Button>
          
          <Button $warning onClick={() => simulateTransmitter('sound_cannon')} disabled={loading.simulate}>
            {loading.simulate ? <LoadingSpinner /> : <FaExclamationTriangle />}
            Simulate Sound Cannon
          </Button>
        </ButtonRow>

        <FileUploadZone onClick={handleFileUpload}>
          <FaUpload className="upload-icon" />
          <div className="upload-text">Upload Audio File for Analysis</div>
          <div className="upload-hint">Support for WAV, MP3, FLAC formats</div>
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files[0] && processAudioFile(e.target.files[0])}
          />
        </FileUploadZone>
      </ControlPanel>

      <ItemList>
        {transmitters.length === 0 ? (
          <EmptyState>
            <FaWifi />
            <div>No transmitters detected</div>
            <div style={{ fontSize: '0.8rem' }}>Start detection to scan for Auracast signals</div>
          </EmptyState>
        ) : (
          transmitters.map(transmitter => (
            <ListItem key={transmitter.id}>
              <div className="info">
                <div className="name">
                  {transmitter.type === 'sound_cannon' ? <FaExclamationTriangle /> : <FaWifi />}
                  {transmitter.name}
                </div>
                <div className="details">
                  {transmitter.frequency}MHz • {transmitter.power_dbm}dBm • {transmitter.distance_m}m
                </div>
              </div>
              <div className="actions">
                <Button onClick={() => auracastBlockerApi.blockTransmitter(transmitter.id)}>
                  <FaLock />
                  Block
                </Button>
              </div>
            </ListItem>
          ))
        )}
      </ItemList>
    </TabContent>
  );

  const renderBlockerTab = () => (
    <TabContent>
      <ControlPanel>
        <StatusGrid>
          <StatusCard>
            <StatusInfo>
              <div className="label">Blocker Status</div>
              <div className="value">{status.blockerRunning ? 'Active' : 'Inactive'}</div>
            </StatusInfo>
            <StatusIcon $active={status.blockerRunning}>
              {status.blockerRunning ? <FaShieldAlt /> : <FaLock />}
            </StatusIcon>
          </StatusCard>
          
          <StatusCard>
            <StatusInfo>
              <div className="label">Active Blocks</div>
              <div className="value">{status.activeBlocks}</div>
            </StatusInfo>
            <StatusIcon $active={status.activeBlocks > 0}>
              <FaLock />
            </StatusIcon>
          </StatusCard>
        </StatusGrid>

        <ButtonRow>
          {!status.blockerRunning ? (
            <Button $primary onClick={startBlocker} disabled={loading.blocker}>
              {loading.blocker ? <LoadingSpinner /> : <FaShieldAlt />}
              Activate Quantum Blocker
            </Button>
          ) : (
            <Button onClick={stopBlocker} disabled={loading.blocker}>
              {loading.blocker ? <LoadingSpinner /> : <FaUnlock />}
              Deactivate Blocker
            </Button>
          )}
        </ButtonRow>
      </ControlPanel>

      <ItemList>
        {blocks.length === 0 ? (
          <EmptyState>
            <FaShieldAlt />
            <div>No active interference blocks</div>
            <div style={{ fontSize: '0.8rem' }}>Activate blocker to start quantum interference</div>
          </EmptyState>
        ) : (
          blocks.map(block => (
            <ListItem key={block.id}>
              <div className="info">
                <div className="name">{block.block_type}</div>
                <div className="details">Target: {block.target_id} • {block.effectiveness}% effective</div>
              </div>
            </ListItem>
          ))
        )}
      </ItemList>
    </TabContent>
  );

  const renderAdvancedTab = () => (
    <TabContent>
      <FeatureGrid>
        <FeatureCard $color="#4CD964">
          <FeatureTitle $color="#4CD964">
            <FaChartLine />
            Real-Time Analytics
          </FeatureTitle>
          <FeatureDescription>
            Advanced signal analysis with machine learning-powered pattern recognition 
            for enhanced threat detection accuracy.
          </FeatureDescription>
          <Button $primary>
            <FaPlay />
            Enable Analytics
          </Button>
        </FeatureCard>

        <FeatureCard $color="#FF9500">
          <FeatureTitle $color="#FF9500">
            <FaBroadcastTower />
            Directional Blocking
          </FeatureTitle>
          <FeatureDescription>
            Precision-targeted interference patterns that block specific transmitters 
            without affecting legitimate communications.
          </FeatureDescription>
          <Button>
            <FaCog />
            Configure
          </Button>
        </FeatureCard>

        <FeatureCard $color="#007AFF">
          <FeatureTitle $color="#007AFF">
            <FaSignal />
            Adaptive Shielding
          </FeatureTitle>
          <FeatureDescription>
            Dynamic protection that automatically adjusts interference patterns 
            based on detected threat characteristics.
          </FeatureDescription>
          <Button>
            <FaCog />
            Settings
          </Button>
        </FeatureCard>
      </FeatureGrid>
    </TabContent>
  );

  return (
    <DefenseContainer>
      <DefenseHeader>
        <Title>
          <FaShieldAlt />
          COMPREHENSIVE AURACAST DEFENSE SYSTEM
          <Slogan>UNPRECEDENTED TECHNOLOGY</Slogan>
        </Title>
      </DefenseHeader>

      <TabContainer>
        <Tab $active={activeTab === 'detection'} onClick={() => setActiveTab('detection')}>
          <FaSatelliteDish /> Detection & Monitoring
        </Tab>
        <Tab $active={activeTab === 'blocker'} onClick={() => setActiveTab('blocker')}>
          <FaShieldAlt /> Quantum Blocker
        </Tab>
        <Tab $active={activeTab === 'advanced'} onClick={() => setActiveTab('advanced')}>
          <FaCog /> Advanced Features
        </Tab>
      </TabContainer>

      {activeTab === 'detection' && renderDetectionTab()}
      {activeTab === 'blocker' && renderBlockerTab()}
      {activeTab === 'advanced' && renderAdvancedTab()}
    </DefenseContainer>
  );
};

export default AuracastDefenseSystem;