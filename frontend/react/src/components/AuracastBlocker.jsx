import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaShieldAlt, FaRadiation, FaLock, FaUnlock, FaPlay, FaStop, FaSatelliteDish } from 'react-icons/fa';
import { auracastBlockerApi } from '../api/auracastBlockerApi';

const BlockerContainer = styled.div`
  background: var(--gradient-main);
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
`;

const BlockerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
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

const Status = styled.div`
  display: flex;
  padding: 0.5rem 1rem;
  align-items: center;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  margin-bottom: 1rem;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  margin-right: 1rem;
  color: #fff;
  font-size: 0.9rem;

  svg {
    margin-right: 0.5rem;
    color: ${props => props.$active ? '#4CD964' : '#FF3B30'};
  }
`;

const InfoText = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const ButtonsRow = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;

const Button = styled.button`
  background: ${props => props.$$primary ? 'var(--gradient-royal-blue)' : 'rgba(0, 0, 0, 0.3)'};
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.$$primary ? 'var(--gradient-royal-blue-hover)' : 'rgba(0, 0, 0, 0.4)'};
    transform: translateY(-2px);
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

const TransmitterList = styled.div`
  margin-top: 1rem;
`;

const TransmitterItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  margin-bottom: 0.5rem;
  animation: fadeIn 0.3s ease-in-out;
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const TransmitterInfo = styled.div`
  color: #fff;
  
  .name {
    font-weight: bold;
    margin-bottom: 0.25rem;
  }
  
  .details {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.7);
  }
`;

const TransmitterActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const BlockList = styled.div`
  margin-top: 1rem;
`;

const BlockItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: rgba(255, 59, 48, 0.2);
  border-radius: 4px;
  margin-bottom: 0.5rem;
  
  .block-type {
    font-weight: bold;
    color: #FF3B30;
    text-transform: uppercase;
    font-size: 0.8rem;
    margin-right: 0.5rem;
  }
`;

const Tabs = styled.div`
  display: flex;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Tab = styled.div`
  padding: 0.5rem 1rem;
  color: ${props => props.$active ? '#fff' : 'rgba(255, 255, 255, 0.5)'};
  font-weight: ${props => props.$active ? 'bold' : 'normal'};
  cursor: pointer;
  position: relative;
  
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
  
  &:hover {
    color: #fff;
  }
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s linear infinite;
  margin-right: 0.5rem;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const NoTransmitters = styled.div`
  text-align: center;
  padding: 2rem 0;
  color: rgba(255, 255, 255, 0.5);
  font-style: italic;
`;

function AuracastBlocker() {
  const [activeTab, setActiveTab] = useState('transmitters');
  const [status, setStatus] = useState({ 
    detectorRunning: false,
    blockerRunning: false,
    transmittersDetected: 0,
    activeBlocks: 0
  });
  const [transmitters, setTransmitters] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState({ 
    status: false, 
    transmitters: false, 
    blocks: false,
    startDetector: false,
    stopDetector: false,
    startBlocker: false,
    stopBlocker: false,
    scan: false
  });
  const [error, setError] = useState(null);
  const [scanInProgress, setScanInProgress] = useState(false);
  
  // Get status on component mount
  useEffect(() => {
    fetchStatus();
    fetchTransmitters();
    fetchBlocks();
    
    // Set up polling for updates
    const interval = setInterval(() => {
      fetchStatus();
      fetchTransmitters();
      fetchBlocks();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  const fetchStatus = async () => {
    setLoading(prev => ({ ...prev, status: true }));
    try {
      const response = await auracastBlockerApi.getStatus();
      setStatus(response);
      setError(null);
    } catch (err) {
      console.error('Error fetching status:', err);
      setError('Failed to load Auracast status');
    } finally {
      setLoading(prev => ({ ...prev, status: false }));
    }
  };
  
  const fetchTransmitters = async () => {
    setLoading(prev => ({ ...prev, transmitters: true }));
    try {
      const response = await auracastBlockerApi.getTransmitters();
      setTransmitters(response.transmitters || []);
    } catch (err) {
      console.error('Error fetching transmitters:', err);
    } finally {
      setLoading(prev => ({ ...prev, transmitters: false }));
    }
  };
  
  const fetchBlocks = async () => {
    setLoading(prev => ({ ...prev, blocks: true }));
    try {
      const response = await auracastBlockerApi.getBlocks();
      setBlocks(response || {});
    } catch (err) {
      console.error('Error fetching blocks:', err);
      setBlocks({});
    } finally {
      setLoading(prev => ({ ...prev, blocks: false }));
    }
  };
  
  const startDetection = async () => {
    setLoading(prev => ({ ...prev, startDetector: true }));
    try {
      await auracastBlockerApi.startDetection();
      await fetchStatus();
      await fetchTransmitters();
    } catch (err) {
      console.error('Error starting detection:', err);
      setError('Failed to start detection');
    } finally {
      setLoading(prev => ({ ...prev, startDetector: false }));
    }
  };
  
  const stopDetection = async () => {
    setLoading(prev => ({ ...prev, stopDetector: true }));
    try {
      await auracastBlockerApi.stopDetection();
      await fetchStatus();
    } catch (err) {
      console.error('Error stopping detection:', err);
      setError('Failed to stop detection');
    } finally {
      setLoading(prev => ({ ...prev, stopDetector: false }));
    }
  };
  
  const startBlocker = async () => {
    setLoading(prev => ({ ...prev, startBlocker: true }));
    try {
      await auracastBlockerApi.startBlocker({
        auto_block: true,
        sensitivity: 0.7
      });
      await fetchStatus();
    } catch (err) {
      console.error('Error starting blocker:', err);
      setError('Failed to start blocker');
    } finally {
      setLoading(prev => ({ ...prev, startBlocker: false }));
    }
  };
  
  const stopBlocker = async () => {
    setLoading(prev => ({ ...prev, stopBlocker: true }));
    try {
      await auracastBlockerApi.stopBlocker();
      await fetchStatus();
    } catch (err) {
      console.error('Error stopping blocker:', err);
      setError('Failed to stop blocker');
    } finally {
      setLoading(prev => ({ ...prev, stopBlocker: false }));
    }
  };
  
  const blockTransmitter = async (transmitterId) => {
    try {
      await auracastBlockerApi.blockTransmitter({
        transmitter_id: transmitterId,
        block_type: 'adaptive', // Using advanced blocking method
        duration: null // Indefinite duration
      });
      await fetchBlocks();
      await fetchStatus();
    } catch (err) {
      console.error('Error blocking transmitter:', err);
      setError('Failed to block transmitter');
    }
  };
  
  const disableBlock = async (blockId) => {
    try {
      await auracastBlockerApi.disableBlock(blockId);
      await fetchBlocks();
      await fetchStatus();
    } catch (err) {
      console.error('Error disabling block:', err);
      setError('Failed to disable block');
    }
  };
  
  const startScan = async () => {
    setLoading(prev => ({ ...prev, scan: true }));
    setScanInProgress(true);
    try {
      await auracastBlockerApi.scanEnvironment({ duration: 15 });
      
      // Poll for transmitters during scan
      let scanInterval = setInterval(async () => {
        await fetchTransmitters();
      }, 2000);
      
      // End scan after 15 seconds
      setTimeout(() => {
        clearInterval(scanInterval);
        setScanInProgress(false);
        setLoading(prev => ({ ...prev, scan: false }));
        fetchTransmitters();
      }, 16000);
      
    } catch (err) {
      console.error('Error starting scan:', err);
      setError('Failed to start scan');
      setScanInProgress(false);
      setLoading(prev => ({ ...prev, scan: false }));
    }
  };
  
  return (
    <BlockerContainer>
      <BlockerHeader>
        <Title>
          <FaShieldAlt /> Auracast Blocker
          <Slogan>UNPRECEDENTED TECHNOLOGY</Slogan>
        </Title>
      </BlockerHeader>
      
      <Status>
        <StatusItem $active={status.detectorRunning}>
          {status.detectorRunning ? <FaPlay /> : <FaStop />}
          Detector: {status.detectorRunning ? 'Running' : 'Stopped'}
        </StatusItem>
        <StatusItem $active={status.blockerRunning}>
          {status.blockerRunning ? <FaShieldAlt /> : <FaLock />}
          Blocker: {status.blockerRunning ? 'Active' : 'Inactive'}
        </StatusItem>
        <StatusItem $active={status.transmittersDetected > 0}>
          <FaRadiation />
          Transmitters: {status.transmittersDetected}
        </StatusItem>
        <StatusItem $active={status.activeBlocks > 0}>
          <FaLock />
          Active Blocks: {status.activeBlocks}
        </StatusItem>
      </Status>
      
      <InfoText>
        The Auracast Blocker provides unrivalled protection against unwanted audio transmissions. 
        Detect and block Auracast signals, sound cannons, and other audio-based transmitters
        with military-grade precision.
      </InfoText>
      
      <ButtonsRow>
        {!status.detectorRunning ? (
          <Button $$primary="true" onClick={startDetection} disabled={loading.startDetector}>
            {loading.startDetector ? <LoadingSpinner /> : <FaPlay />}
            Start Detection
          </Button>
        ) : (
          <Button onClick={stopDetection} disabled={loading.stopDetector}>
            {loading.stopDetector ? <LoadingSpinner /> : <FaStop />}
            Stop Detection
          </Button>
        )}
        
        {!status.blockerRunning ? (
          <Button $$primary="true" onClick={startBlocker} disabled={loading.startBlocker}>
            {loading.startBlocker ? <LoadingSpinner /> : <FaShieldAlt />}
            Activate Blocker
          </Button>
        ) : (
          <Button onClick={stopBlocker} disabled={loading.stopBlocker}>
            {loading.stopBlocker ? <LoadingSpinner /> : <FaUnlock />}
            Deactivate Blocker
          </Button>
        )}
        
        <Button onClick={startScan} disabled={loading.scan || scanInProgress}>
          {loading.scan ? <LoadingSpinner /> : <FaSatelliteDish />}
          {scanInProgress ? 'Scanning...' : 'Quick Scan (15s)'}
        </Button>
      </ButtonsRow>
      
      <Tabs>
        <Tab 
          $active={activeTab === 'transmitters'} 
          onClick={() => setActiveTab('transmitters')}
        >
          Detected Transmitters
        </Tab>
        <Tab 
          $active={activeTab === 'blocks'} 
          onClick={() => setActiveTab('blocks')}
        >
          Active Blocks
        </Tab>
      </Tabs>
      
      {activeTab === 'transmitters' && (
        <TransmitterList>
          {loading.transmitters && (
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <LoadingSpinner /> Loading transmitters...
            </div>
          )}
          
          {!loading.transmitters && transmitters.length === 0 && (
            <NoTransmitters>
              <FaSatelliteDish style={{ fontSize: '2rem', opacity: 0.3, marginBottom: '1rem' }} /><br />
              No transmitters detected<br />
              <small>Start detection or run a quick scan</small>
            </NoTransmitters>
          )}
          
          {transmitters.map(transmitter => (
            <TransmitterItem key={transmitter.id}>
              <TransmitterInfo>
                <div className="name">{transmitter.name}</div>
                <div className="details">
                  Type: {transmitter.type || 'Unknown'} | 
                  Signal: {transmitter.signal_strength ? 
                    (typeof transmitter.signal_strength === 'number' ? 
                      transmitter.signal_strength.toFixed(1) + ' dBm' : 
                      transmitter.signal_strength) : 'N/A'} | 
                  Band: {transmitter.frequency_band || 'Unknown'}
                </div>
              </TransmitterInfo>
              <TransmitterActions>
                <Button $$primary="true" onClick={() => blockTransmitter(transmitter.id)}>
                  <FaShieldAlt /> Block
                </Button>
              </TransmitterActions>
            </TransmitterItem>
          ))}
        </TransmitterList>
      )}
      
      {activeTab === 'blocks' && (
        <BlockList>
          {loading.blocks && (
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <LoadingSpinner /> Loading blocks...
            </div>
          )}
          
          {!loading.blocks && Object.values(blocks).length === 0 && (
            <NoTransmitters>
              <FaLock style={{ fontSize: '2rem', opacity: 0.3, marginBottom: '1rem' }} /><br />
              No active blocks<br />
              <small>Block transmitters to see them here</small>
            </NoTransmitters>
          )}
          
          {Object.entries(blocks).map(([blockId, block]) => (
            <BlockItem key={blockId}>
              <TransmitterInfo>
                <div className="name">
                  <span className="block-type">{block.block_type}</span>
                  {block.transmitter_name || block.frequency_band}
                </div>
                <div className="details">
                  {block.transmitter_type && `Type: ${block.transmitter_type} | `}
                  {block.frequency_band && `Band: ${block.frequency_band} | `}
                  Duration: {block.end_time ? `${Math.round((block.end_time - block.start_time))}s` : 'Indefinite'}
                </div>
              </TransmitterInfo>
              <TransmitterActions>
                <Button onClick={() => disableBlock(blockId)}>
                  <FaUnlock /> Disable
                </Button>
              </TransmitterActions>
            </BlockItem>
          ))}
        </BlockList>
      )}
    </BlockerContainer>
  );
}

export default AuracastBlocker;