import React, { useState, useEffect, useCallback, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { auracastApi } from '../api/auracastApi';
import { audioApi } from '../api/audioApi';
import realTimeApi from '../api/realTimeApi';
import { FaSignal, FaWifi, FaBroadcastTower, FaExclamationTriangle, FaShieldAlt, FaUpload, FaPlayCircle, FaStopCircle, FaRobot, FaCog, FaChartLine, FaWaveSquare, FaSatelliteDish, FaLock, FaUnlock } from 'react-icons/fa';
import AuracastBlockerControl from '../components/AuracastBlockerControl';

// Animation keyframes
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(238, 0, 0, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(238, 0, 0, 0); }
  100% { box-shadow: 0 0 0 0 rgba(238, 0, 0, 0); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// Styled components
const Container = styled.div`
  padding: 30px;
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
  max-width: 1400px;
  margin: 0 auto;
  animation: ${css`${fadeIn} 0.5s ease`};
`;

const PageGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const Header = styled.div`
  margin-bottom: 40px;
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -20px;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(to right, #e00, transparent);
  }
`;

const Title = styled.h1`
  font-size: 42px;
  font-weight: 700;
  color: #e00;
  margin: 0 0 12px 0;
  display: flex;
  align-items: center;
  gap: 15px;
  
  svg {
    filter: drop-shadow(0 2px 4px rgba(238, 0, 0, 0.3));
  }
`;

const Subtitle = styled.h2`
  font-size: 18px;
  font-weight: 400;
  color: #333;
  margin: 0;
  max-width: 800px;
  line-height: 1.5;
`;

const Section = styled.div`
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  padding: 30px;
  margin-bottom: 30px;
  border: 1px solid rgba(0, 0, 0, 0.03);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(to right, #e00, #e00, transparent);
  }
`;

const SectionTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #222;
  margin: 0 0 25px 0;
  display: flex;
  align-items: center;
  gap: 10px;
  
  svg {
    color: #e00;
  }
`;

const ControlPanel = styled.div`
  background-color: rgba(245, 245, 247, 0.7);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 25px;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
  border: 1px solid rgba(0, 0, 0, 0.03);
`;

const Button = styled.button`
  background-color: ${props => props.secondary ? '#2d2d2d' : '#e00'};
  color: white;
  border: none;
  border-radius: 10px;
  padding: 14px 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, ${props => props.secondary ? '0.1' : '0.15'});

  &:hover {
    background-color: ${props => props.secondary ? '#222' : '#c00'};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, ${props => props.secondary ? '0.15' : '0.2'});
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  ${props => props.danger && css`
    background-color: #d9534f;
    
    &:hover {
      background-color: #c9302c;
    }
  `}
  
  ${props => props.success && css`
    background-color: #5cb85c;
    
    &:hover {
      background-color: #449d44;
    }
  `}
  
  ${props => props.warning && css`
    background-color: #f0ad4e;
    
    &:hover {
      background-color: #ec971f;
    }
  `}
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SwitchLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 15px;
  color: #444;
`;

const Switch = styled.div`
  position: relative;
  width: 50px;
  height: 26px;
  background: ${props => props.checked ? '#5cb85c' : '#ccc'};
  border-radius: 13px;
  transition: all 0.3s;
  cursor: pointer;
  
  &:after {
    content: '';
    position: absolute;
    top: 3px;
    left: ${props => props.checked ? '27px' : '3px'};
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    transition: all 0.3s;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
`;

const HiddenCheckbox = styled.input.attrs({ type: 'checkbox' })`
  position: absolute;
  opacity: 0;
  height: 0;
  width: 0;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: white;
  background-color: ${props => {
    if (props.type === 'sound_cannon') return '#d9534f';
    if (props.type === 'auracast_standard') return '#5bc0de';
    if (props.type === 'jammer') return '#5cb85c';
    return '#f0ad4e';
  }};
  margin-left: 10px;
  
  svg {
    margin-right: 5px;
  }
`;

const TransmitterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const TransmitterCard = styled.div`
  background-color: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.03);
  position: relative;
  overflow: hidden;
  
  ${props => props.type === 'sound_cannon' && css`
    &:before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: #d9534f;
    }
    animation: ${css`${pulse} 2s infinite`};
  `}
  
  ${props => props.disabled && css`
    opacity: 0.7;
    background-color: #f8f8f8;
    box-shadow: none;
    
    &:before {
      background: #5cb85c;
    }
  `}
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  }
`;

const TransmitterHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

const TransmitterInfo = styled.div`
  flex: 1;
`;

const TransmitterName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: #222;
  display: flex;
  align-items: center;
  gap: 8px;
  
  svg {
    color: ${props => {
      if (props.type === 'sound_cannon') return '#d9534f';
      if (props.type === 'auracast_standard') return '#5bc0de';
      return '#f0ad4e';
    }};
  }
`;

const TransmitterDetail = styled.div`
  font-size: 14px;
  color: #666;
  margin: 8px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  
  svg {
    color: #888;
    min-width: 16px;
  }
`;

const SignalStrength = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 5px;
`;

const StrengthLabel = styled.span`
  font-size: 13px;
  color: #666;
  min-width: 50px;
`;

const SignalBar = styled.div`
  height: 8px;
  width: ${props => Math.min(props.strength * 100, 100)}%;
  background-color: ${props => {
    if (props.strength > 0.7) return '#5cb85c';
    if (props.strength > 0.3) return '#f0ad4e';
    return '#d9534f';
  }};
  border-radius: 4px;
  transition: width 0.3s ease;
`;

const StrengthContainer = styled.div`
  width: 100%;
  height: 8px;
  background-color: #eee;
  border-radius: 4px;
  overflow: hidden;
`;

const StrengthValue = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${props => {
    if (props.strength > 0.7) return '#5cb85c';
    if (props.strength > 0.3) return '#f0ad4e';
    return '#d9534f';
  }};
  min-width: 40px;
  text-align: right;
`;

const TransmitterActions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 8px;
  justify-content: flex-end;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: rgba(248, 248, 248, 0.5);
  border-radius: 14px;
  padding: 60px 30px;
  text-align: center;
  border: 1px dashed rgba(0, 0, 0, 0.1);
  margin-top: 20px;
`;

const IconContainer = styled.div`
  font-size: 48px;
  color: #ccc;
  margin-bottom: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: rgba(245, 245, 247, 0.7);
  
  svg {
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  }
`;

const EmptyStateText = styled.p`
  font-size: 16px;
  color: #666;
  margin: 0;
  max-width: 450px;
  line-height: 1.6;
`;

const UploadSection = styled.div`
  background-color: rgba(245, 245, 247, 0.7);
  border-radius: 16px;
  padding: 25px;
  border: 1px solid rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const DropzoneContainer = styled.div`
  border: 2px dashed ${props => props.isDragActive ? '#e00' : '#ccc'};
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: ${props => props.isDragActive ? 'rgba(238, 0, 0, 0.05)' : 'transparent'};
  
  &:hover {
    border-color: #e00;
    background-color: rgba(238, 0, 0, 0.05);
  }
`;

const DropzoneIcon = styled.div`
  font-size: 36px;
  color: #999;
  margin-bottom: 10px;
  
  svg {
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  }
`;

const DropzoneText = styled.p`
  color: #666;
  margin: 0;
  font-size: 16px;
`;

const UploadMessage = styled.div`
  font-size: 14px;
  color: #666;
  padding: 10px;
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.7);
  
  ${props => props.type === 'error' && css`
    color: #d9534f;
    background-color: rgba(217, 83, 79, 0.1);
  `}
  
  ${props => props.type === 'success' && css`
    color: #5cb85c;
    background-color: rgba(92, 184, 92, 0.1);
  `}
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 30px;
  font-size: 14px;
  font-weight: 600;
  background-color: ${props => props.$active ? '#5cb85c' : '#f0ad4e'};
  color: white;
  margin-right: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  
  svg {
    margin-right: 6px;
  }
  
  ${props => props.$active && css`
    animation: ${pulse} 2s infinite;
  `}
`;

const LoadingSpinner = styled.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid white;
  width: 20px;
  height: 20px;
  animation: ${css`${rotate} 1s linear infinite`};
`;

const JammerItem = styled.div`
  display: flex;
  align-items: center;
  padding: 15px;
  background-color: rgba(92, 184, 92, 0.1);
  border-radius: 10px;
  margin-bottom: 15px;
  gap: 15px;
  
  svg {
    color: #5cb85c;
    font-size: 24px;
  }
`;

const JammerInfo = styled.div`
  flex: 1;
`;

const JammerName = styled.div`
  font-weight: 600;
  margin-bottom: 5px;
`;

const JammerDetail = styled.div`
  font-size: 14px;
  color: #666;
`;

const JammerEffectiveness = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  min-width: 100px;
`;

const JammerEffectivenessValue = styled.div`
  font-weight: 600;
  color: #5cb85c;
`;

const JammerEffectivenessBar = styled.div`
  width: 100%;
  height: 6px;
  background-color: #e9e9e9;
  border-radius: 3px;
  overflow: hidden;
  
  &:after {
    content: '';
    display: block;
    height: 100%;
    width: ${props => props.value * 100}%;
    background-color: #5cb85c;
    border-radius: 3px;
    transition: width 0.3s ease;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
`;

const StatCard = styled.div`
  background-color: white;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.03);
`;

const StatValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #e00;
  margin-bottom: 10px;
`;

const StatLabel = styled.div`
  font-size: 14px;
  color: #666;
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 25px;
  gap: 5px;
`;

const Tab = styled.button`
  padding: 12px 20px;
  border: none;
  background: none;
  font-size: 16px;
  font-weight: ${props => props.active ? '600' : '400'};
  color: ${props => props.active ? '#e00' : '#666'};
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 3px solid ${props => props.active ? '#e00' : 'transparent'};
  
  &:hover {
    color: #e00;
  }
`;

const FileInput = styled.input`
  display: none;
`;

const AuracastDetector = () => {
  // Core state
  const [isDetecting, setIsDetecting] = useState(false);
  const [transmitters, setTransmitters] = useState([]);
  const [jammers, setJammers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const [uploadMessageType, setUploadMessageType] = useState('info');
  const [sessionId, setSessionId] = useState('');
  const [uploadLoading, setUploadLoading] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [autoStopEnabled, setAutoStopEnabled] = useState(true);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [activeTab, setActiveTab] = useState('transmitters');
  const [blockerTab, setBlockerTab] = useState('transmitters');
  const [stats, setStats] = useState({
    totalDetected: 0,
    soundCannonsBlocked: 0,
    activeTransmitters: 0
  });

  const fileInputRef = useRef(null);
  
  // Handle drag and drop
  const [isDragActive, setIsDragActive] = useState(false);
  
  // Dropdown state
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Fetch transmitters when detection is active
  useEffect(() => {
    let transmittersIntervalId;
    let jammersIntervalId;
    
    if (isDetecting) {
      // Immediately fetch transmitters and jammers
      fetchTransmitters();
      fetchJammers();
      
      // Set up intervals to fetch regularly
      transmittersIntervalId = setInterval(fetchTransmitters, 2000);
      jammersIntervalId = setInterval(fetchJammers, 3000);
    }
    
    return () => {
      if (transmittersIntervalId) clearInterval(transmittersIntervalId);
      if (jammersIntervalId) clearInterval(jammersIntervalId);
    };
  }, [isDetecting]);
  
  // Monitor state updates
  useEffect(() => {
    updateStats();
  }, [transmitters, jammers]);

  // Update statistics
  const updateStats = () => {
    setStats({
      totalDetected: transmitters.length + jammers.length,
      soundCannonsBlocked: jammers.length,
      activeTransmitters: transmitters.length
    });
  };

  // Fetch transmitters function - connects to real hardware backend
  const fetchTransmitters = async () => {
    try {
      const response = await fetch('/api/auracast/transmitters');
      if (!response.ok) {
        throw new Error('Failed to fetch real hardware transmitters');
      }
      const data = await response.json();
      
      // Process authentic hardware scan results
      const realTransmitters = data.transmitters || [];
      setTransmitters(realTransmitters);
      
      // Update stats based on real hardware data
      setStats(prev => ({
        ...prev,
        totalDetected: realTransmitters.length,
        activeTransmitters: realTransmitters.filter(t => t.threat_level === 'HIGH').length
      }));
      
    } catch (error) {
      console.error('Real hardware transmitter scan failed:', error);
      setTransmitters([]); // Clear data on error - no fallback to mock data
    }
  };
  
  // Fetch active blocks from real hardware backend
  const fetchJammers = async () => {
    try {
      const response = await fetch('/api/auracast/blocks');
      if (!response.ok) {
        throw new Error('Failed to fetch real hardware blocking data');
      }
      const data = await response.json();
      
      // Process real hardware blocking status
      const realBlocks = data.active_blocks || [];
      setJammers(realBlocks);
      
      // Update stats with authentic blocking data
      setStats(prev => ({
        ...prev,
        soundCannonsBlocked: realBlocks.length
      }));
      
    } catch (error) {
      console.error('Real hardware blocking status failed:', error);
      setJammers([]); // Clear data on error - no fallback to synthetic data
    }
  };

  // Start detection and monitoring - connects to real hardware backend
  const handleStartDetection = async () => {
    setIsLoading(true);
    try {
      // Start real hardware scanning
      const response = await fetch('/api/auracast/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          scanning_intensity: 1.0, 
          auto_block_enabled: autoStopEnabled 
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to start real hardware scanning');
      }
      
      setIsDetecting(true);
      
      // Start real-time monitoring
      if (!isMonitoring) {
        const result = await realTimeApi.startMonitoring();
        setIsMonitoring(result.success);
      }
    } catch (error) {
      console.error('Failed to start detection:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Stop detection and monitoring
  const handleStopDetection = async () => {
    setIsLoading(true);
    try {
      // Stop auracast detection
      await auracastApi.stopDetection();
      setIsDetecting(false);
      
      // Stop real-time monitoring
      if (isMonitoring) {
        await realTimeApi.stopMonitoring();
        setIsMonitoring(false);
      }
    } catch (error) {
      console.error('Failed to stop detection:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Stop transmitter
  const handleStopTransmitter = async (transmitterId) => {
    try {
      await auracastApi.stopTransmitter(transmitterId);
      // Remove the stopped transmitter from the list
      setTransmitters(prevTransmitters => 
        prevTransmitters.filter(t => t.id !== transmitterId)
      );
    } catch (error) {
      console.error('Failed to stop transmitter:', error);
    }
  };
  
  // Disable sound cannon
  const handleDisableSoundCannon = async (soundCannonId) => {
    try {
      await auracastApi.disableSoundCannon(soundCannonId);
      // The next fetchTransmitters and fetchJammers will update the lists
    } catch (error) {
      console.error('Failed to disable sound cannon:', error);
    }
  };

  // Simulate transmitter
  const handleSimulateTransmitter = async (soundCannon = false) => {
    setIsSimulating(true);
    try {
      await auracastApi.simulateTransmitter(null, soundCannon);
      // Refresh the transmitter list
      fetchTransmitters();
      if (soundCannon) {
        fetchJammers();
      }
    } catch (error) {
      console.error('Failed to simulate transmitter:', error);
    } finally {
      setIsSimulating(false);
    }
  };

  // Click handler for dropzone
  const handleDropzoneClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  // Drag handlers
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };
  
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // File upload handler
  const handleFileInputChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      handleFileUpload(file);
    }
    // Reset the input
    if (event.target) {
      event.target.value = '';
    }
  };
  
  // Process uploaded file
  const handleFileUpload = async (file) => {
    if (!file) return;
    
    setUploadLoading(true);
    setUploadMessage('Uploading file...');
    setUploadMessageType('info');
    
    try {
      // Upload file
      const uploadResult = await audioApi.uploadFile(file);
      setSessionId(uploadResult.session_id);
      
      setUploadMessage('Detecting Auracast transmitters in file...');
      
      // Detect transmitters in file
      const fileTransmitters = await auracastApi.detectFromFile(uploadResult.session_id);
      
      if (fileTransmitters.length > 0) {
        setUploadMessage(`Detected ${fileTransmitters.length} Auracast transmitters in file.`);
        setUploadMessageType('success');
        // Refresh transmitter list
        fetchTransmitters();
      } else {
        setUploadMessage('No Auracast transmitters detected in file.');
        setUploadMessageType('info');
      }
    } catch (error) {
      console.error('File upload or processing failed:', error);
      setUploadMessage(`Error: ${error.message}`);
      setUploadMessageType('error');
    } finally {
      setUploadLoading(false);
    }
  };

  // Format date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString();
  };
  
  // Format duration
  const formatDuration = (seconds) => {
    if (seconds < 60) {
      return `${seconds.toFixed(1)}s`;
    } else {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = (seconds % 60).toFixed(0);
      return `${minutes}m ${remainingSeconds}s`;
    }
  };

  return (
    <Container>
      <Header>
        <Title>
          <FaBroadcastTower /> Advanced Auracast Monitoring System
        </Title>
        <Subtitle>
          Advanced detection and neutralization of audio transmitters, featuring real-time monitoring and automatic sound cannon disabling technology
        </Subtitle>
      </Header>
      
      <PageGrid>
        <Section>
          <SectionTitle>
            <FaSignal /> Detection Control Center
          </SectionTitle>
          
          <ControlPanel>
            {!isDetecting ? (
              <Button onClick={handleStartDetection} disabled={isLoading}>
                {isLoading ? <LoadingSpinner /> : <FaPlayCircle />} Start Detection & Monitoring
              </Button>
            ) : (
              <Button danger onClick={handleStopDetection} disabled={isLoading}>
                {isLoading ? <LoadingSpinner /> : <FaStopCircle />} Stop Detection & Monitoring
              </Button>
            )}
            
            <ButtonGroup>
              <Button 
                secondary 
                onClick={() => handleSimulateTransmitter(false)} 
                disabled={isSimulating}
              >
                {isSimulating ? <LoadingSpinner /> : <FaWifi />} Simulate Transmitter
              </Button>
              
              <Button 
                warning 
                onClick={() => handleSimulateTransmitter(true)} 
                disabled={isSimulating}
              >
                {isSimulating ? <LoadingSpinner /> : <FaExclamationTriangle />} Simulate Sound Cannon
              </Button>
            </ButtonGroup>
            
            <SwitchContainer>
              <HiddenCheckbox 
                id="auto-stop-switch"
                checked={autoStopEnabled}
                onChange={() => setAutoStopEnabled(!autoStopEnabled)}
              />
              <SwitchLabel htmlFor="auto-stop-switch">
                <Switch checked={autoStopEnabled} />
                Auto-disable Sound Cannons
              </SwitchLabel>
            </SwitchContainer>
            
            <StatusBadge $active={isDetecting}>
              {isDetecting ? <FaWifi /> : <FaStopCircle />}
              {isDetecting ? 'Active Detection' : 'Detection Inactive'}
            </StatusBadge>
          </ControlPanel>
          
          <StatsGrid>
            <StatCard>
              <StatValue>{stats.totalDetected}</StatValue>
              <StatLabel>Total Detected</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{stats.soundCannonsBlocked}</StatValue>
              <StatLabel>Sound Cannons Blocked</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{stats.activeTransmitters}</StatValue>
              <StatLabel>Active Transmitters</StatLabel>
            </StatCard>
          </StatsGrid>
          
          <Tabs>
            <Tab 
              $active={activeTab === 'transmitters'} 
              onClick={() => setActiveTab('transmitters')}
            >
              Transmitters
            </Tab>
            <Tab 
              $active={activeTab === 'jammers'} 
              onClick={() => setActiveTab('jammers')}
            >
              Active Jammers
            </Tab>
            <Tab 
              $active={activeTab === 'blocker'} 
              onClick={() => setActiveTab('blocker')}
            >
              UNPRECEDENTED BLOCKER
            </Tab>
          </Tabs>
          
          {activeTab === 'transmitters' && (
            <>
              {transmitters.length === 0 ? (
                <EmptyState>
                  <IconContainer>
                    <FaWifi />
                  </IconContainer>
                  <EmptyStateText>
                    No Auracast transmitters detected.
                    {!isDetecting && " Start detection or upload an audio file to detect transmitters."}
                  </EmptyStateText>
                </EmptyState>
              ) : (
                <TransmitterGrid>
                  {transmitters.map(transmitter => (
                    <TransmitterCard 
                      key={transmitter.id} 
                      type={transmitter.type}
                      disabled={transmitter.disabled}
                    >
                      <TransmitterHeader>
                        <TransmitterName type={transmitter.type}>
                          {transmitter.type === 'sound_cannon' 
                            ? <FaExclamationTriangle /> 
                            : transmitter.type.includes('proprietary') 
                              ? <FaBroadcastTower /> 
                              : <FaWifi />}
                          {transmitter.name}
                          <Badge type={transmitter.type}>
                            {transmitter.type === 'sound_cannon' 
                              ? 'DANGER' 
                              : transmitter.type.includes('proprietary') 
                                ? 'PROPRIETARY' 
                                : 'STANDARD'}
                          </Badge>
                        </TransmitterName>
                      </TransmitterHeader>
                      
                      <TransmitterInfo>
                        {transmitter.frequency && (
                          <TransmitterDetail>
                            <FaWaveSquare />
                            Frequency: {transmitter.frequency.toFixed(1)} Hz
                          </TransmitterDetail>
                        )}
                        
                        {transmitter.directionality && (
                          <TransmitterDetail>
                            <FaSignal />
                            Directionality: {(transmitter.directionality * 100).toFixed(0)}%
                          </TransmitterDetail>
                        )}
                        
                        <TransmitterDetail>
                          <FaCog />
                          Detected at: {formatDate(transmitter.detected_at)}
                        </TransmitterDetail>
                        
                        <SignalStrength>
                          <StrengthLabel>Signal:</StrengthLabel>
                          <StrengthContainer>
                            <SignalBar strength={transmitter.signal_strength} />
                          </StrengthContainer>
                          <StrengthValue strength={transmitter.signal_strength}>
                            {Math.round(transmitter.signal_strength * 100)}%
                          </StrengthValue>
                        </SignalStrength>
                      </TransmitterInfo>
                      
                      <TransmitterActions>
                        {transmitter.type === 'sound_cannon' ? (
                          <Button 
                            success 
                            onClick={() => handleDisableSoundCannon(transmitter.id)}
                          >
                            <FaShieldAlt /> Disable
                          </Button>
                        ) : (
                          <Button 
                            secondary 
                            onClick={() => handleStopTransmitter(transmitter.id)}
                          >
                            <FaStopCircle /> Stop
                          </Button>
                        )}
                      </TransmitterActions>
                    </TransmitterCard>
                  ))}
                </TransmitterGrid>
              )}
            </>
          )}
          
          {activeTab === 'jammers' && (
            <>
              {jammers.length === 0 ? (
                <EmptyState>
                  <IconContainer>
                    <FaShieldAlt />
                  </IconContainer>
                  <EmptyStateText>
                    No active jammers. When sound cannons are detected and disabled, jammers will appear here.
                  </EmptyStateText>
                </EmptyState>
              ) : (
                <div>
                  {jammers.map(jammer => (
                    <JammerItem key={jammer.id}>
                      <FaShieldAlt />
                      <JammerInfo>
                        <JammerName>Sound Cannon Jammer: {jammer.target_name}</JammerName>
                        <JammerDetail>Target frequency: {jammer.target_frequency.toFixed(1)} Hz</JammerDetail>
                        <JammerDetail>Duration: {formatDuration(jammer.duration)}</JammerDetail>
                      </JammerInfo>
                      <JammerEffectiveness>
                        <JammerEffectivenessValue>
                          {(jammer.effectiveness * 100).toFixed(0)}% Effective
                        </JammerEffectivenessValue>
                        <JammerEffectivenessBar value={jammer.effectiveness} />
                      </JammerEffectiveness>
                    </JammerItem>
                  ))}
                </div>
              )}
            </>
          )}
          
          {activeTab === 'blocker' && (
            <div>
              <AuracastBlockerControl />
            </div>
          )}
        </Section>
        
        <Section>
          <SectionTitle>
            <FaUpload /> Upload and Analyze Audio Files
          </SectionTitle>
          
          <UploadSection>
            <DropzoneContainer 
              isDragActive={isDragActive}
              onClick={handleDropzoneClick}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <DropzoneIcon>
                <FaUpload />
              </DropzoneIcon>
              <DropzoneText>
                Drag & drop an audio file here, or click to select
              </DropzoneText>
            </DropzoneContainer>
            
            <FileInput 
              ref={fileInputRef}
              type="file" 
              accept=".wav,.mp3,.aac,.ogg,.m4a,.flac"
              onChange={handleFileInputChange}
              disabled={uploadLoading}
            />
            
            {uploadMessage && (
              <UploadMessage type={uploadMessageType}>
                {uploadLoading ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '20px', height: '20px', position: 'relative' }}>
                      <LoadingSpinner style={{ 
                        border: '2px solid rgba(0, 0, 0, 0.1)', 
                        borderTop: '2px solid #e00' 
                      }} />
                    </span>
                    {uploadMessage}
                  </div>
                ) : (
                  uploadMessage
                )}
              </UploadMessage>
            )}
          </UploadSection>
          
          <SectionTitle style={{ marginTop: '30px' }}>
            <FaChartLine /> Real-Time Monitoring Status
          </SectionTitle>
          
          <div>
            <StatusBadge $active={isMonitoring}>
              {isMonitoring ? <FaChartLine /> : <FaStopCircle />}
              {isMonitoring ? 'Active Monitoring' : 'Monitoring Inactive'}
            </StatusBadge>
            
            <p style={{ margin: '20px 0', color: '#666', lineHeight: '1.6' }}>
              When active, the real-time monitoring system continuously analyzes audio input 
              for potential threats including sound cannons and unauthorized transmitters. 
              The system adaptively enhances voice detection while filtering out background noise.
            </p>
            
            {isMonitoring && (
              <Button 
                success
                onClick={() => window.location.href = '/real-time-monitoring'}
              >
                <FaChartLine /> View Detailed Monitoring
              </Button>
            )}
          </div>
        </Section>
      </PageGrid>
    </Container>
  );
};

export default AuracastDetector;