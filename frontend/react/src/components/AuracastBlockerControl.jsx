import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { FaShieldAlt, FaRadiation, FaTimes, FaExclamationTriangle, 
  FaWifi, FaVolumeMute, FaBan, FaLock, FaUnlock, FaSatelliteDish } from 'react-icons/fa';
import { auracastApi } from '../api/auracastApi';
import { auracastBlockerApi } from '../api/auracastBlockerApi';

// Animations
const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(255, 59, 48, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// Styled Components
const BlockerContainer = styled.div`
  background: var(--gradient-royal-glass);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  color: #fff;
  box-shadow: 0 20px 40px rgba(59, 130, 246, 0.1), 0 0 0 1px var(--glass-border);
  animation: ${css`${fadeIn} 0.5s ease`};
  border: 1px solid var(--glass-border);
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(20px);
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, var(--royal-blue) 0%, var(--royal-gold) 50%, var(--royal-blue-light) 100%);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
  }
  
  &:after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: conic-gradient(from 0deg, transparent, rgba(59, 130, 246, 0.03), transparent, rgba(255, 215, 0, 0.03), transparent);
    animation: ${css`${rotate} 20s linear infinite`};
    pointer-events: none;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--glass-border);
  position: relative;
  z-index: 2;
`;

const Title = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  color: var(--royal-blue-light);
  text-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
  
  svg {
    margin-right: 1rem;
    color: var(--royal-gold);
    filter: drop-shadow(0 0 15px rgba(255, 215, 0, 0.4));
    animation: ${css`${pulse} 3s infinite`};
  }
`;

const UnprecedentedTag = styled.span`
  background: linear-gradient(135deg, var(--royal-gold), var(--royal-blue-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 0.9rem;
  font-weight: 700;
  margin-left: 1rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
`;

const ControlsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 24px;
`;

const ControlButton = styled.button`
  background: ${props => props.active 
    ? 'linear-gradient(135deg, var(--royal-blue) 0%, var(--royal-gold) 100%)' 
    : 'var(--gradient-royal-glass)'};
  border: 1px solid ${props => props.active ? 'var(--royal-gold)' : 'var(--glass-border)'};
  border-radius: 12px;
  padding: 1rem 1.5rem;
  color: white;
  font-weight: 600;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${props => props.active 
    ? '0 8px 25px rgba(59, 130, 246, 0.3), 0 0 20px rgba(255, 215, 0, 0.2)' 
    : '0 4px 15px rgba(0, 0, 0, 0.1)'};
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 2;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: ${props => props.active 
      ? '0 6px 16px rgba(255, 59, 48, 0.4)' 
      : '0 4px 12px rgba(0, 0, 0, 0.3)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  svg {
    margin-right: 8px;
  }
  
  ${props => props.warning && `
    background: linear-gradient(135deg, #FF9500 0%, #FF3B30 100%);
  `}
  
  ${props => props.success && `
    background: linear-gradient(135deg, #34C759 0%, #30B0C9 100%);
  `}
`;

const StatusPanel = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 15px;
  margin-bottom: 24px;
`;

const StatusCard = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 15px;
  display: flex;
  flex-direction: column;
  
  .status-header {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    color: rgba(255, 255, 255, 0.7);
    font-size: 14px;
    
    svg {
      margin-right: 8px;
    }
  }
  
  .status-value {
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    display: flex;
    align-items: center;
    
    .indicator {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-right: 10px;
      background: ${props => props.active ? '#34C759' : '#FF3B30'};
      box-shadow: ${props => props.active 
        ? '0 0 10px rgba(52, 199, 89, 0.6)' 
        : '0 0 10px rgba(255, 59, 48, 0.6)'};
    }
  }
`;

const ContentTabs = styled.div`
  display: flex;
  gap: 2px;
  margin-bottom: 20px;
`;

const ContentTab = styled.div`
  padding: 12px 20px;
  background: ${props => props.active ? 'rgba(255, 59, 48, 0.15)' : 'rgba(0, 0, 0, 0.2)'};
  color: ${props => props.active ? '#fff' : 'rgba(255, 255, 255, 0.6)'};
  border-radius: 8px 8px 0 0;
  font-weight: ${props => props.active ? '600' : '400'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.active ? 'rgba(255, 59, 48, 0.15)' : 'rgba(255, 59, 48, 0.1)'};
    color: #fff;
  }
`;

const ContentArea = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0 8px 8px 8px;
  padding: 20px;
  min-height: 300px;
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
`;

const ItemCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 16px;
  transition: all 0.3s ease;
  
  ${props => props.type === 'sound_cannon' && `
    border-left: 3px solid #FF3B30;
    animation: ${css`${pulse} 2s infinite`};
  `}
  
  ${props => props.type === 'auracast_standard' && `
    border-left: 3px solid #5AC8FA;
  `}
  
  ${props => props.blocked && `
    opacity: 0.6;
    border-left: 3px solid #34C759;
  `}
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
  }
`;

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const ItemTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 8px;
    color: ${props => {
      if (props.type === 'sound_cannon') return '#FF3B30';
      if (props.type === 'jammer') return '#34C759';
      return '#5AC8FA';
    }}
  }
`;

const ItemType = styled.span`
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 12px;
  text-transform: uppercase;
  font-weight: 700;
  background: ${props => {
    if (props.type === 'sound_cannon') return 'rgba(255, 59, 48, 0.2)';
    if (props.type === 'jammer') return 'rgba(52, 199, 89, 0.2)';
    return 'rgba(90, 200, 250, 0.2)';
  }};
  color: ${props => {
    if (props.type === 'sound_cannon') return '#FF3B30';
    if (props.type === 'jammer') return '#34C759';
    return '#5AC8FA';
  }};
`;

const ItemDetails = styled.div`
  margin-bottom: 15px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  
  div {
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    
    svg {
      margin-right: 8px;
      min-width: 16px;
      opacity: 0.7;
    }
  }
`;

const ItemActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  background: ${props => props.danger 
    ? 'rgba(255, 59, 48, 0.2)' 
    : props.success 
      ? 'rgba(52, 199, 89, 0.2)'
      : 'rgba(255, 255, 255, 0.1)'};
  color: ${props => props.danger 
    ? '#FF3B30' 
    : props.success 
      ? '#34C759'
      : '#fff'};
  border: none;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.danger 
      ? 'rgba(255, 59, 48, 0.3)' 
      : props.success 
        ? 'rgba(52, 199, 89, 0.3)'
        : 'rgba(255, 255, 255, 0.2)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  svg {
    margin-right: 6px;
  }
`;

const SignalStrength = styled.div`
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SignalLabel = styled.span`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  min-width: 60px;
`;

const SignalBar = styled.div`
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  
  .fill {
    height: 100%;
    width: ${props => props.strength * 100}%;
    background: ${props => {
      if (props.strength > 0.7) return '#FF3B30';
      if (props.strength > 0.3) return '#FF9500';
      return '#34C759';
    }};
    border-radius: 4px;
    transition: width 0.3s ease;
  }
`;

const SignalValue = styled.span`
  font-size: 12px;
  min-width: 40px;
  font-weight: 600;
  color: ${props => {
    if (props.strength > 0.7) return '#FF3B30';
    if (props.strength > 0.3) return '#FF9500';
    return '#34C759';
  }};
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
  
  svg {
    font-size: 48px;
    margin-bottom: 20px;
    opacity: 0.5;
  }
  
  h3 {
    margin: 0 0 10px 0;
    font-size: 18px;
  }
  
  p {
    margin: 0;
    font-size: 14px;
    max-width: 400px;
  }
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: ${css`${rotate} 1s linear infinite`};
  margin-right: 8px;
`;

const AuracastBlockerControl = () => {
  const [activeTab, setActiveTab] = useState('transmitters');
  const [isDetecting, setIsDetecting] = useState(false);
  const [isBlocking, setIsBlocking] = useState(false);
  const [transmitters, setTransmitters] = useState([]);
  const [jammers, setJammers] = useState([]);
  const [loading, setLoading] = useState({
    transmitters: false,
    jammers: false,
    startDetection: false,
    stopDetection: false,
    startBlocker: false,
    stopBlocker: false,
    blockAction: null,
    unblockAction: null,
  });
  const [stats, setStats] = useState({
    totalDetected: 0,
    activeCannons: 0,
    blockedTransmitters: 0
  });

  // Fetch transmitters when component mounts or detection state changes
  useEffect(() => {
    if (isDetecting) {
      fetchTransmitters();
      fetchJammers();
      
      // Set up polling
      const transmittersInterval = setInterval(fetchTransmitters, 3000);
      const jammersInterval = setInterval(fetchJammers, 3000);
      
      return () => {
        clearInterval(transmittersInterval);
        clearInterval(jammersInterval);
      };
    }
  }, [isDetecting]);

  // Update stats when transmitters or jammers change
  useEffect(() => {
    updateStats();
  }, [transmitters, jammers]);

  const updateStats = () => {
    const soundCannons = transmitters.filter(t => t.type === 'sound_cannon').length;
    
    setStats({
      totalDetected: transmitters.length,
      activeCannons: soundCannons,
      blockedTransmitters: jammers.length
    });
  };

  const fetchTransmitters = useCallback(async () => {
    setLoading(prev => ({ ...prev, transmitters: true }));
    try {
      // Use the updated API client
      const response = await auracastBlockerApi.getTransmitters();
      setTransmitters(response.transmitters || []);
    } catch (error) {
      console.error('Failed to fetch transmitters:', error);
    } finally {
      setLoading(prev => ({ ...prev, transmitters: false }));
    }
  }, []);

  const fetchJammers = useCallback(async () => {
    setLoading(prev => ({ ...prev, jammers: true }));
    try {
      // Use the updated API client
      const response = await auracastBlockerApi.getActiveJammers();
      setJammers(response.jammers || []);
    } catch (error) {
      console.error('Failed to fetch jammers:', error);
    } finally {
      setLoading(prev => ({ ...prev, jammers: false }));
    }
  }, []);

  const handleStartDetection = async () => {
    setLoading(prev => ({ ...prev, startDetection: true }));
    try {
      // Use auracast API directly - this endpoint exists
      const response = await auracastApi.startDetection(1.0, true);
      setIsDetecting(true);
      // Start fetching right away
      fetchTransmitters();
      fetchJammers();
    } catch (error) {
      console.error('Failed to start detection:', error);
    } finally {
      setLoading(prev => ({ ...prev, startDetection: false }));
    }
  };

  const handleStopDetection = async () => {
    setLoading(prev => ({ ...prev, stopDetection: true }));
    try {
      // Use auracast API directly - this endpoint exists
      await auracastApi.stopDetection();
      setIsDetecting(false);
      setIsBlocking(false);
    } catch (error) {
      console.error('Failed to stop detection:', error);
    } finally {
      setLoading(prev => ({ ...prev, stopDetection: false }));
    }
  };

  const handleStartBlocker = async () => {
    setLoading(prev => ({ ...prev, startBlocker: true }));
    try {
      await auracastBlockerApi.startBlocker(0.8, true);
      setIsBlocking(true);
    } catch (error) {
      console.error('Failed to start blocker:', error);
    } finally {
      setLoading(prev => ({ ...prev, startBlocker: false }));
    }
  };

  const handleStopBlocker = async () => {
    setLoading(prev => ({ ...prev, stopBlocker: true }));
    try {
      await auracastBlockerApi.stopBlocker();
      setIsBlocking(false);
    } catch (error) {
      console.error('Failed to stop blocker:', error);
    } finally {
      setLoading(prev => ({ ...prev, stopBlocker: false }));
    }
  };

  const handleDisableSoundCannon = async (cannonId) => {
    setLoading(prev => ({ ...prev, blockAction: cannonId }));
    try {
      // Use the updated API client
      await auracastBlockerApi.disableSoundCannon(cannonId);
      // The next fetchTransmitters and fetchJammers will update the lists
      fetchTransmitters();
      fetchJammers();
    } catch (error) {
      console.error('Failed to disable sound cannon:', error);
    } finally {
      setLoading(prev => ({ ...prev, blockAction: null }));
    }
  };

  const handleStopTransmitter = async (transmitterId) => {
    setLoading(prev => ({ ...prev, blockAction: transmitterId }));
    try {
      // Use the updated API client
      await auracastBlockerApi.blockTransmitter(transmitterId);
      fetchTransmitters();
      fetchJammers();
    } catch (error) {
      console.error('Failed to stop transmitter:', error);
    } finally {
      setLoading(prev => ({ ...prev, blockAction: null }));
    }
  };

  const handleSimulateTransmitter = async (soundCannon = false) => {
    try {
      // Use the original API directly since the endpoint exists
      await auracastApi.simulateTransmitter(null, soundCannon);
      fetchTransmitters();
      if (soundCannon) {
        fetchJammers();
      }
    } catch (error) {
      console.error('Failed to simulate transmitter:', error);
    }
  };

  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return 'Unknown';
    
    const now = Math.floor(Date.now() / 1000);
    const seconds = now - timestamp;
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  return (
    <BlockerContainer>
      <Header>
        <Title>
          <FaShieldAlt /> Auracast Blocker & Sound Cannon Disabler
          <UnprecedentedTag>UNPRECEDENTED TECHNOLOGY</UnprecedentedTag>
        </Title>
      </Header>
      
      <StatusPanel>
        <StatusCard active={isDetecting}>
          <div className="status-header">
            <FaSatelliteDish /> Detection System
          </div>
          <div className="status-value">
            <div className="indicator"></div>
            {isDetecting ? 'ACTIVE' : 'INACTIVE'}
          </div>
        </StatusCard>
        
        <StatusCard active={isBlocking}>
          <div className="status-header">
            <FaShieldAlt /> Blocking System
          </div>
          <div className="status-value">
            <div className="indicator"></div>
            {isBlocking ? 'ACTIVE' : 'INACTIVE'}
          </div>
        </StatusCard>
        
        <StatusCard active={stats.totalDetected > 0}>
          <div className="status-header">
            <FaWifi /> Detected Transmitters
          </div>
          <div className="status-value">
            {stats.totalDetected}
          </div>
        </StatusCard>
        
        <StatusCard active={stats.blockedTransmitters > 0}>
          <div className="status-header">
            <FaBan /> Active Blocks
          </div>
          <div className="status-value">
            {stats.blockedTransmitters}
          </div>
        </StatusCard>
      </StatusPanel>
      
      <ControlsRow>
        {!isDetecting ? (
          <ControlButton 
            onClick={handleStartDetection} 
            disabled={loading.startDetection}
          >
            {loading.startDetection ? <LoadingSpinner /> : <FaSatelliteDish />}
            Start Detection
          </ControlButton>
        ) : (
          <ControlButton 
            active
            onClick={handleStopDetection} 
            disabled={loading.stopDetection}
          >
            {loading.stopDetection ? <LoadingSpinner /> : <FaTimes />}
            Stop Detection
          </ControlButton>
        )}
        
        {!isBlocking ? (
          <ControlButton 
            onClick={handleStartBlocker} 
            disabled={loading.startBlocker}
          >
            {loading.startBlocker ? <LoadingSpinner /> : <FaShieldAlt />}
            Activate Blocker
          </ControlButton>
        ) : (
          <ControlButton 
            active
            onClick={handleStopBlocker} 
            disabled={loading.stopBlocker}
          >
            {loading.stopBlocker ? <LoadingSpinner /> : <FaUnlock />}
            Deactivate Blocker
          </ControlButton>
        )}
        
        <ControlButton 
          warning
          onClick={() => handleSimulateTransmitter(true)}
        >
          <FaExclamationTriangle />
          Simulate Sound Cannon
        </ControlButton>
        
        <ControlButton 
          onClick={() => handleSimulateTransmitter(false)}
        >
          <FaWifi />
          Simulate Transmitter
        </ControlButton>
      </ControlsRow>
      
      <ContentTabs>
        <ContentTab 
          active={activeTab === 'transmitters'} 
          onClick={() => setActiveTab('transmitters')}
        >
          Active Transmitters
        </ContentTab>
        <ContentTab 
          active={activeTab === 'jammers'} 
          onClick={() => setActiveTab('jammers')}
        >
          Blocked Signals
        </ContentTab>
      </ContentTabs>
      
      <ContentArea>
        {activeTab === 'transmitters' && (
          <>
            {loading.transmitters && transmitters.length === 0 && (
              <EmptyState>
                <LoadingSpinner style={{ width: '30px', height: '30px' }} />
                <h3>Loading transmitters...</h3>
              </EmptyState>
            )}
            
            {!loading.transmitters && transmitters.length === 0 && (
              <EmptyState>
                <FaSatelliteDish />
                <h3>No transmitters detected</h3>
                <p>
                  Start detection to scan for Auracast transmitters and sound cannons.
                  You can also simulate a transmitter for testing.
                </p>
              </EmptyState>
            )}
            
            {transmitters.length > 0 && (
              <GridContainer>
                {transmitters.map(transmitter => (
                  <ItemCard 
                    key={transmitter.id} 
                    type={transmitter.type}
                    blocked={transmitter.disabled}
                  >
                    <ItemHeader>
                      <ItemTitle type={transmitter.type}>
                        {transmitter.type === 'sound_cannon' 
                          ? <FaExclamationTriangle /> 
                          : <FaWifi />}
                        {transmitter.name}
                      </ItemTitle>
                      <ItemType type={transmitter.type}>
                        {transmitter.type === 'sound_cannon' 
                          ? 'Sound Cannon' 
                          : 'Transmitter'}
                      </ItemType>
                    </ItemHeader>
                    
                    <ItemDetails>
                      <div>
                        <FaWifi /> 
                        Frequency: {transmitter.frequency ? `${transmitter.frequency.toFixed(1)} Hz` : 'Unknown'}
                      </div>
                      <div>
                        <FaSatelliteDish /> 
                        Detected: {formatTimeAgo(transmitter.detected_at)}
                      </div>
                      {transmitter.disabled && (
                        <div>
                          <FaBan />
                          Status: Disabled
                        </div>
                      )}
                    </ItemDetails>
                    
                    <SignalStrength>
                      <SignalLabel>Signal:</SignalLabel>
                      <SignalBar strength={transmitter.signal_strength}>
                        <div className="fill" />
                      </SignalBar>
                      <SignalValue strength={transmitter.signal_strength}>
                        {Math.round(transmitter.signal_strength * 100)}%
                      </SignalValue>
                    </SignalStrength>
                    
                    <ItemActions>
                      {transmitter.type === 'sound_cannon' && !transmitter.disabled ? (
                        <ActionButton 
                          danger
                          onClick={() => handleDisableSoundCannon(transmitter.id)}
                          disabled={loading.blockAction === transmitter.id}
                        >
                          {loading.blockAction === transmitter.id 
                            ? <LoadingSpinner /> 
                            : <FaVolumeMute />}
                          Disable Sound Cannon
                        </ActionButton>
                      ) : !transmitter.disabled ? (
                        <ActionButton
                          onClick={() => handleStopTransmitter(transmitter.id)}
                          disabled={loading.blockAction === transmitter.id}
                        >
                          {loading.blockAction === transmitter.id 
                            ? <LoadingSpinner /> 
                            : <FaShieldAlt />}
                          Block Transmitter
                        </ActionButton>
                      ) : (
                        <ActionButton success disabled>
                          <FaLock />
                          Already Blocked
                        </ActionButton>
                      )}
                    </ItemActions>
                  </ItemCard>
                ))}
              </GridContainer>
            )}
          </>
        )}
        
        {activeTab === 'jammers' && (
          <>
            {loading.jammers && jammers.length === 0 && (
              <EmptyState>
                <LoadingSpinner style={{ width: '30px', height: '30px' }} />
                <h3>Loading blocked signals...</h3>
              </EmptyState>
            )}
            
            {!loading.jammers && jammers.length === 0 && (
              <EmptyState>
                <FaShieldAlt />
                <h3>No active blocks</h3>
                <p>
                  When you block transmitters or disable sound cannons, 
                  they will appear here.
                </p>
              </EmptyState>
            )}
            
            {jammers.length > 0 && (
              <GridContainer>
                {jammers.map(jammer => (
                  <ItemCard 
                    key={jammer.id} 
                    type="jammer"
                  >
                    <ItemHeader>
                      <ItemTitle type="jammer">
                        <FaShieldAlt />
                        {jammer.target_name} Jammer
                      </ItemTitle>
                      <ItemType type="jammer">ACTIVE</ItemType>
                    </ItemHeader>
                    
                    <ItemDetails>
                      <div>
                        <FaWifi /> 
                        Target Frequency: {jammer.target_frequency.toFixed(1)} Hz
                      </div>
                      <div>
                        <FaShieldAlt /> 
                        Protection Type: {jammer.type === 'adaptive' 
                          ? 'Adaptive Shielding' 
                          : 'Standard Blocking'}
                      </div>
                      <div>
                        <FaVolumeMute /> 
                        Duration: {jammer.duration ? `${jammer.duration}s` : 'Indefinite'}
                      </div>
                    </ItemDetails>
                    
                    <SignalStrength>
                      <SignalLabel>Effectiveness:</SignalLabel>
                      <SignalBar strength={jammer.effectiveness}>
                        <div className="fill" />
                      </SignalBar>
                      <SignalValue strength={jammer.effectiveness}>
                        {Math.round(jammer.effectiveness * 100)}%
                      </SignalValue>
                    </SignalStrength>
                  </ItemCard>
                ))}
              </GridContainer>
            )}
          </>
        )}
      </ContentArea>
    </BlockerContainer>
  );
};

export default AuracastBlockerControl;