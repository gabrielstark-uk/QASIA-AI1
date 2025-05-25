import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { 
  FaUserTag, 
  FaSignal, 
  FaChartLine, 
  FaRadiation, 
  FaWaveSquare, 
  FaVolumeUp,
  FaFileAudio,
  FaHeadset,
  FaBroadcastTower,
  FaLock,
  FaUnlock,
  FaMicrophone,
  FaMicrophoneSlash,
  FaShieldAlt,
  FaAtom,
  FaEyeSlash,
  FaVolumeOff,
  FaMapMarkerAlt,
  FaBolt,
  FaPlay,
  FaStop
} from 'react-icons/fa';
import { 
  isAppleSilicon, 
  getOptimalAudioSettings, 
  hasWideFieldMicrophones,
  getAudioInputDevices
} from '../utils/platformDetection';
import axios from 'axios';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, BarElement } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { v4 as uuidv4 } from 'uuid';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

// Animation keyframes
const floatAnimation = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const waveAnimation = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`;

const pulseAnimation = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.3;
  }
  100% {
    transform: scale(1);
    opacity: 0.6;
  }
`;

const glowAnimation = keyframes`
  0% {
    box-shadow: 0 0 10px rgba(255, 59, 48, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 59, 48, 0.5);
  }
  100% {
    box-shadow: 0 0 10px rgba(255, 59, 48, 0.3);
  }
`;

const Container = styled.div`
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled.div`
  text-align: center;
  padding: 3rem 2rem 2.5rem;
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.95) 0%, rgba(30, 30, 45, 0.95) 100%);
  border-radius: var(--border-radius-lg);
  margin-bottom: 2.5rem;
  backdrop-filter: var(--blur-backdrop);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 51, 0.3);
  border: 1px solid rgba(255, 51, 102, 0.3);
  position: relative;
  overflow: hidden;
  animation: ${css`${floatAnimation} 5s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.1), transparent);
    animation: ${css`${waveAnimation} 3s infinite linear`};
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #FF3B30, #FF2D55);
  }
`;

const PageTitle = styled.h1`
  margin-bottom: 1rem;
  font-size: 2.5rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  color: var(--light-text);
  font-size: 1.1rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

const ControlPanel = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const Card = styled.div`
  background: var(--card-bg);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow);
  backdrop-filter: var(--blur-backdrop);
  border: 1px solid var(--border-color);
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 20px rgba(0, 0, 0, 0.2), 0 0 15px rgba(255, 0, 51, 0.2);
    border-color: rgba(255, 51, 102, 0.5);
  }
  
  &::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 59, 48, 0.03), transparent);
    top: 0;
    left: 0;
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 0;
    background: linear-gradient(to bottom, #FF3B30, #FF2D55);
    transition: height 0.3s ease;
  }
  
  &:hover::after {
    height: 100%;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-color);
`;

const CardIcon = styled.div`
  font-size: 1.5rem;
  color: var(--primary-color);
  margin-right: 1rem;
`;

const CardTitle = styled.h2`
  font-size: 1.25rem;
  color: var(--light-text);
  margin: 0;
`;

const Button = styled.button`
  background: ${props => props.$secondary ? 'transparent' : 'linear-gradient(90deg, var(--primary-color), var(--accent-color))'};
  color: ${props => props.$secondary ? 'var(--primary-color)' : 'white'};
  border: ${props => props.$secondary ? '1px solid var(--primary-color)' : 'none'};
  padding: 0.6rem 1.25rem;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  margin-top: ${props => props.$marginTop ? props.$marginTop : '0'};
  margin-right: ${props => props.$marginRight ? props.$marginRight : '0'};
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 0, 51, 0.25);
  }

  &:disabled {
    background: #555;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  svg {
    margin-right: 0.5rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1.25rem;
  flex-wrap: wrap;
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const SpeakerProfile = styled.div`
  display: flex;
  align-items: center;
  padding: 0.75rem;
  margin-bottom: 0.75rem;
  background: ${props => props.$active ? 'rgba(255, 59, 48, 0.1)' : 'transparent'};
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid ${props => props.$active ? 'var(--primary-color)' : 'transparent'};
  
  &:hover {
    background: rgba(255, 59, 48, 0.05);
  }
`;

const SpeakerAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  margin-right: 1rem;
`;

const SpeakerInfo = styled.div`
  flex: 1;
`;

const SpeakerName = styled.div`
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const SpeakerDetails = styled.div`
  font-size: 0.85rem;
  color: var(--medium-text);
`;

const TransmitterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const TransmitterCard = styled.div`
  background: rgba(30, 30, 40, 0.5);
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid var(--border-color);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  
  ${props => props.$active && `
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(255, 59, 48, 0.3);
    border-color: var(--primary-color);
  `}
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.2);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => props.$warning ? 'orange' : props.$critical ? 'red' : 'var(--primary-color)'};
    transition: height 0.3s ease;
    
    ${props => props.$active && `
      height: 5px;
    `}
  }
`;

const TransmitterName = styled.div`
  font-weight: 600;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 0.5rem;
    color: ${props => props.$warning ? 'orange' : props.$critical ? 'red' : 'var(--primary-color)'};
  }
`;

const TransmitterDetails = styled.div`
  font-size: 0.85rem;
  color: var(--medium-text);
  margin-top: 0.5rem;
  
  div {
    margin-bottom: 0.25rem;
    display: flex;
    justify-content: space-between;
  }
  
  span:last-child {
    font-weight: 500;
    color: var(--light-text);
  }
`;

const TransmitterSignal = styled.div`
  height: 30px;
  margin-top: 0.5rem;
  display: flex;
  align-items: flex-end;
  gap: 2px;
`;

const SignalBar = styled.div`
  width: 4px;
  height: ${props => props.$height}%;
  background: ${props => props.$active ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 1px;
`;

const AudioWaveform = styled.div`
  height: 50px;
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  gap: 2px;
`;

const AudioBar = styled.div`
  flex: 1;
  height: ${props => props.$height}px;
  background: ${props => props.$color || 'var(--primary-color)'};
  border-radius: 1px;
`;

const StatusIndicator = styled.div`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${props => props.$active ? '#4CD964' : props.$warning ? '#FFC107' : props.$error ? '#FF3B30' : '#CCC'};
  margin-right: 0.5rem;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${props => props.$active ? 'rgba(76, 217, 100, 0.2)' : props.$warning ? 'rgba(255, 193, 7, 0.2)' : props.$error ? 'rgba(255, 59, 48, 0.2)' : 'rgba(153, 153, 153, 0.2)'};
  color: ${props => props.$active ? '#4CD964' : props.$warning ? '#FFC107' : props.$error ? '#FF3B30' : '#999'};
  margin-left: auto;
`;

const TabContainer = styled.div`
  margin-bottom: 1.5rem;
`;

const TabButtons = styled.div`
  display: flex;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 1.5rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  
  &::-webkit-scrollbar {
    height: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 2px;
  }
`;

const TabButton = styled.button`
  padding: 0.75rem 1.25rem;
  background: none;
  border: none;
  color: ${props => props.$active ? 'var(--primary-color)' : 'var(--medium-text)'};
  font-weight: ${props => props.$active ? '600' : '400'};
  cursor: pointer;
  position: relative;
  white-space: nowrap;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: ${props => props.$active ? 'var(--primary-color)' : 'transparent'};
  }
  
  &:hover {
    color: ${props => props.$active ? 'var(--primary-color)' : 'var(--light-text)'};
  }
  
  svg {
    margin-right: 0.5rem;
  }
`;

const TabContent = styled.div`
  min-height: 300px;
`;

const FormGroup = styled.div`
  margin-bottom: 1.25rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--light-text);
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  background: rgba(30, 30, 40, 0.5);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--light-text);
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  background: rgba(30, 30, 40, 0.5);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--light-text);
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }
`;

const DropZone = styled.div`
  border: 2px dashed ${props => props.isDragActive ? 'var(--primary-color)' : 'var(--border-color)'};
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.isDragActive ? 'rgba(255, 59, 48, 0.05)' : 'transparent'};
  
  &:hover {
    border-color: var(--primary-color);
    background: rgba(255, 59, 48, 0.05);
  }
`;

const ProgressContainer = styled.div`
  margin-top: 1.5rem;
`;

const ProgressBar = styled.div`
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: var(--primary-color);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const ProgressLabel = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
  color: var(--medium-text);
`;

const AlertBox = styled.div`
  background: ${props => props.$warning ? 'rgba(255, 193, 7, 0.1)' : props.$error ? 'rgba(255, 59, 48, 0.1)' : 'rgba(76, 217, 100, 0.1)'};
  border-left: 3px solid ${props => props.$warning ? '#FFC107' : props.$error ? '#FF3B30' : '#4CD964'};
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 0.75rem;
    font-size: 1.25rem;
    color: ${props => props.$warning ? '#FFC107' : props.$error ? '#FF3B30' : '#4CD964'};
  }
`;

const AlertText = styled.div`
  font-size: 0.9rem;
  color: var(--light-text);
`;

const IntercomControlContainer = styled.div`
  margin-top: 1rem;
  background: rgba(20, 20, 30, 0.6);
  border-radius: 10px;
  padding: 1.5rem;
  border: 1px solid var(--border-color);
`;

const IntercomChannelList = styled.div`
  margin-top: 1rem;
  max-height: 300px;
  overflow-y: auto;
`;

const IntercomChannel = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background: ${props => props.$active ? 'rgba(255, 59, 48, 0.1)' : 'rgba(20, 20, 35, 0.5)'};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid ${props => props.$active ? 'var(--primary-color)' : 'transparent'};
  
  &:hover {
    background: rgba(255, 59, 48, 0.05);
  }
`;

const IntercomControlButton = styled.button`
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: ${props => props.$active ? 'var(--primary-color)' : 'rgba(30, 30, 45, 0.8)'};
  color: ${props => props.$active ? 'white' : 'var(--medium-text)'};
  border: 1px solid ${props => props.$active ? 'var(--primary-color)' : 'var(--border-color)'};
  font-size: 1.25rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: scale(1.05);
    background: ${props => props.$active ? 'var(--primary-color)' : 'rgba(255, 59, 48, 0.15)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const IntercomControls = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const VolumeSlider = styled.input.attrs({ type: 'range' })`
  width: 100%;
  margin-top: 0.5rem;
  -webkit-appearance: none;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--primary-color);
    cursor: pointer;
  }
`;

const VolumeControl = styled.div`
  margin-top: 1rem;
`;

const OverrideSwitch = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
  justify-content: space-between;
  padding: 0.5rem 0;
`;

const OverrideSwitchTrack = styled.div`
  width: 40px;
  height: 20px;
  background: ${props => props.$active ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 20px;
  position: relative;
  transition: all 0.2s ease;
`;

const OverrideSwitchThumb = styled.div`
  width: 16px;
  height: 16px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: ${props => props.$active ? '22px' : '2px'};
  transition: all 0.2s ease;
`;

const TransmitterActionBar = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const TransmitterActionButton = styled.button`
  background: ${props => props.$active ? 'var(--primary-color)' : 'rgba(30, 30, 45, 0.8)'};
  color: ${props => props.$active ? 'white' : 'var(--medium-text)'};
  border: 1px solid ${props => props.$active ? 'var(--primary-color)' : 'var(--border-color)'};
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.875rem;
  
  &:hover {
    background: ${props => props.$active ? 'var(--primary-color)' : 'rgba(255, 59, 48, 0.15)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ChartContainer = styled.div`
  background: var(--card-bg);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow);
  backdrop-filter: var(--blur-backdrop);
  border: 1px solid var(--border-color);
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const ChartTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  color: var(--light-text);
`;

// API data fetching functions
const fetchSpeakers = async () => {
  try {
    const response = await axios.get('/api/speakers');
    return response.data;
  } catch (error) {
    console.error('Error fetching speakers:', error);
    return [];
  }
};

const fetchTransmitters = async () => {
  try {
    const response = await axios.get('/api/transmitters');
    return response.data;
  } catch (error) {
    console.error('Error fetching transmitters:', error);
    return [];
  }
};

const fetchSignalData = async () => {
  try {
    const response = await axios.get('/api/monitoring/signal-data');
    return response.data;
  } catch (error) {
    console.error('Error fetching signal data:', error);
    // Return empty chart data structure
    const labels = [];
    const now = new Date();
    
    for (let i = 10; i >= 0; i--) {
      const time = new Date(now);
      time.setMinutes(now.getMinutes() - i * 5);
      labels.push(time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
    }
    
    return {
      labels,
      datasets: [
        {
          label: 'Signal Strength',
          data: Array(11).fill(0),
          borderColor: 'rgba(255, 59, 48, 1)',
          backgroundColor: 'rgba(255, 59, 48, 0.2)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Background Noise',
          data: Array(11).fill(0),
          borderColor: 'rgba(0, 122, 255, 1)',
          backgroundColor: 'rgba(0, 122, 255, 0.2)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  }
};

const fetchTransmitterStrengthData = async () => {
  try {
    const response = await axios.get('/api/monitoring/transmitter-strength');
    return response.data;
  } catch (error) {
    console.error('Error fetching transmitter strength data:', error);
    // Return empty chart data structure
    return {
      labels: [],
      datasets: [
        {
          label: 'Signal Strength',
          data: [],
          backgroundColor: [],
          borderColor: [],
          borderWidth: 1
        }
      ]
    };
  }
};

const fetchIntercomChannels = async () => {
  try {
    const response = await axios.get('/api/intercom/channels');
    return response.data;
  } catch (error) {
    console.error('Error fetching intercom channels:', error);
    return [];
  }
};

// Component for signal strength bars
const SignalStrengthBars = ({ strength }) => {
  const numBars = 8;
  const activeBars = Math.floor(strength * numBars);
  
  return (
    <TransmitterSignal>
      {[...Array(numBars)].map((_, i) => (
        <SignalBar key={i} $height={(i + 1) * (100 / numBars)} $active={i < activeBars} />
      ))}
    </TransmitterSignal>
  );
};

// Import audio effects components
import { AnimatedAudioVisualizer, useAudio } from '../components/AudioEffects';
import EnhancedAudioWaveform from '../components/AudioWaveform';

// Legacy component for backward compatibility
const AudioWaveformViz = ({ 
  samples = 20, 
  animated = false, 
  intensity = 0.5, 
  active = false, 
  status = 'inactive',
  signalStrength = 0.5,
  playSound = false, 
  soundType = 'notification',
  height = '50px',
  showRipple = false
}) => {
  const { play, stop, isPlaying } = useAudio();
  const [localPlaying, setLocalPlaying] = useState(false);
  
  useEffect(() => {
    // Start audio feedback when animated is true
    if (animated && localPlaying) {
      const stopAudio = play('ambient', { volume: 0.2, loop: true });
      
      return () => {
        if (stopAudio) stopAudio();
      };
    }
  }, [animated, localPlaying, play]);
  
  // Handle toggle play for animated version
  const handleTogglePlay = (playing) => {
    setLocalPlaying(playing);
    
    if (playing) {
      // Play notification sound when starting
      play('notification', { volume: 0.3 });
    } else {
      // Stop ambient sound when stopping
      stop('ambient');
    }
  };
  
  // Use enhanced animated visualizer if animated flag is true
  if (animated) {
    return (
      <AnimatedAudioVisualizer 
        playing={localPlaying}
        intensity={intensity}
        bars={samples}
        activeColor="#FF3B30"
        inactiveColor="rgba(255, 59, 48, 0.3)"
        showControls={true}
        onTogglePlay={handleTogglePlay}
      />
    );
  }
  
  // Use our new enhanced AudioWaveform component
  return (
    <EnhancedAudioWaveform
      samples={samples}
      height={height}
      active={active}
      status={status}
      signalStrength={signalStrength}
      playSound={playSound}
      soundType={soundType}
      showRipple={showRipple}
    />
  );
};

const MergedMonitoringSystem = () => {
  const [activeTab, setActiveTab] = useState('monitoring');
  const [activeTransmitter, setActiveTransmitter] = useState(null);
  const [activeSpeaker, setActiveSpeaker] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [monitoringActive, setMonitoringActive] = useState(true);
  const [speakers, setSpeakers] = useState([]);
  const [transmitters, setTransmitters] = useState([]);
  const [lineChartData, setLineChartData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Signal Strength',
        data: [],
        borderColor: 'rgba(255, 59, 48, 1)',
        backgroundColor: 'rgba(255, 59, 48, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Background Noise',
        data: [],
        borderColor: 'rgba(0, 122, 255, 1)',
        backgroundColor: 'rgba(0, 122, 255, 0.2)',
        tension: 0.4,
        fill: true
      }
    ]
  });
  const [barChartData, setBarChartData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Signal Strength',
        data: [],
        backgroundColor: [],
        borderColor: [],
        borderWidth: 1
      }
    ]
  });
  const [alerts, setAlerts] = useState([]);
  const chartRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const rafIdRef = useRef(null);
  const recordingInterval = useRef(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  
  // Platform detection 
  useEffect(() => {
    // Check for Apple Silicon M-series
    const appleSiliconDetected = isAppleSilicon();
    
    // Get optimal audio settings based on platform
    const settings = getOptimalAudioSettings();
    console.log('Optimal audio settings:', settings);
  }, []);
  const [speakerSearchTerm, setSpeakerSearchTerm] = useState('');
  
  // AuraCast override functionality
  const [overrideEnabled, setOverrideEnabled] = useState(false);
  const [overrideTransmitters, setOverrideTransmitters] = useState({});
  
  // Intercom functionality
  const [intercomActive, setIntercomActive] = useState(false);
  const [intercomMuted, setIntercomMuted] = useState(false);
  const [intercomVolume, setIntercomVolume] = useState(80);
  const [activeIntercomChannel, setActiveIntercomChannel] = useState('main');
  const [intercomChannels, setIntercomChannels] = useState([]);
  
  // Microphone state
  const [micPermissionGranted, setMicPermissionGranted] = useState(false);
  const [micPermissionRequesting, setMicPermissionRequesting] = useState(false);
  const [availableMicrophones, setAvailableMicrophones] = useState([]);
  const [selectedMicrophone, setSelectedMicrophone] = useState('default');
  const [isWideFieldMicrophone, setIsWideFieldMicrophone] = useState(false);
  const [isM1Optimized, setIsM1Optimized] = useState(false);
  
  // Function to request microphone permissions and detect available microphones
  const requestMicrophonePermissions = async () => {
    try {
      setMicPermissionRequesting(true);
      
      // Using our utility function to get microphones (already requests permissions)
      const mics = await getAudioInputDevices();
      setAvailableMicrophones(mics);
      
      // Permission granted if we got here
      setMicPermissionGranted(true);
      
      // Check for wide field microphone capabilities using our utility
      const hasWideField = hasWideFieldMicrophones(mics);
      setIsWideFieldMicrophone(hasWideField);
      
      // Detect Apple Silicon M-series using our utility
      const appleSiliconDetected = isAppleSilicon();
      setIsM1Optimized(appleSiliconDetected);
      
      // Get optimal settings
      const settings = getOptimalAudioSettings();
      console.log('Optimal audio settings for device:', settings);
      
      // Add an alert about the detection
      setAlerts(prev => [
        { 
          type: 'info', 
          message: `Microphone access granted. ${mics.length} microphone(s) detected.${hasWideField ? ' Wide-field microphone available.' : ''}${appleSiliconDetected ? ' Apple Silicon optimization enabled.' : ''}${settings.enableAdvancedFilters ? ' Advanced filters enabled.' : ''}`
        },
        ...prev
      ]);
      
      return true;
    } catch (error) {
      console.error('Microphone permission denied or error:', error);
      setMicPermissionGranted(false);
      
      // Add an alert about the error
      setAlerts(prev => [
        { 
          type: 'error', 
          message: 'Microphone access denied. Intercom functionality will be limited.'
        },
        ...prev
      ]);
      
      return false;
    } finally {
      setMicPermissionRequesting(false);
    }
  };
  
  // Load initial data
  useEffect(() => {
    // Fetch speakers from API
    const loadSpeakers = async () => {
      try {
        const data = await fetchSpeakers();
        setSpeakers(data);
        
        // Set default active speaker after data is loaded
        if (data.length > 0) {
          setActiveSpeaker(data[0].id);
        }
      } catch (error) {
        console.error('Failed to load speakers:', error);
        // Show error alert
        setAlerts(prev => [
          { type: 'error', message: 'Failed to load speaker data' },
          ...prev
        ]);
      }
    };
    
    // Fetch transmitters from API
    const loadTransmitters = async () => {
      try {
        const data = await fetchTransmitters();
        setTransmitters(data);
        
        // Set default active transmitter after data is loaded
        if (data.length > 0) {
          setActiveTransmitter(data[0].id);
        }
      } catch (error) {
        console.error('Failed to load transmitters:', error);
        // Show error alert
        setAlerts(prev => [
          { type: 'error', message: 'Failed to load transmitter data' },
          ...prev
        ]);
      }
    };
    
    // Load chart data
    const loadChartData = async () => {
      try {
        const signalData = await fetchSignalData();
        setLineChartData(signalData);
        
        const transmitterStrength = await fetchTransmitterStrengthData();
        setBarChartData(transmitterStrength);
      } catch (error) {
        console.error('Failed to load chart data:', error);
      }
    };
    
    // Load intercom channels from API
    const loadIntercomChannels = async () => {
      try {
        const data = await fetchIntercomChannels();
        setIntercomChannels(data);
        
        // Set default active channel after data is loaded
        if (data.length > 0) {
          setActiveIntercomChannel(data[0].id);
        }
      } catch (error) {
        console.error('Failed to load intercom channels:', error);
        // Show error alert
        setAlerts(prev => [
          { type: 'error', message: 'Failed to load intercom channel data' },
          ...prev
        ]);
      }
    };
    
    // Initial data loads
    loadSpeakers();
    loadTransmitters();
    loadChartData();
    loadIntercomChannels();
    
    // Initialize default alerts if none received from the API
    if (alerts.length === 0) {
      setAlerts([
        { type: 'info', message: 'Monitoring system initialized' }
      ]);
    }
    
    // Update chart data periodically
    const chartUpdateInterval = setInterval(() => {
      loadChartData();
    }, 5000);
    
    return () => {
      clearInterval(chartUpdateInterval);
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Filter speakers based on search term
  const filteredSpeakers = speakers.filter(speaker => 
    speaker.name.toLowerCase().includes(speakerSearchTerm.toLowerCase())
  );
  
  // Handle recording start/stop
  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      clearInterval(recordingInterval.current);
      
      // Simulate processing the recorded audio
      setIsProcessing(true);
      let progress = 0;
      const processingInterval = setInterval(() => {
        progress += 5;
        setProcessingProgress(progress);
        if (progress >= 100) {
          clearInterval(processingInterval);
          setIsProcessing(false);
          setProcessingProgress(0);
          
          // Record a new speaker profile via API
          const createNewSpeaker = () => {
            // In a real application, we would make a POST request to the API
            axios.post('/api/speakers/create', {
              name: `New Speaker ${new Date().toISOString().slice(0, 10)}`,
              audioData: "recording_data_placeholder" // In real app, this would be actual audio data
            })
            .then(response => {
              // Add the new speaker to our list
              if (response.data && response.data.id) {
                setSpeakers(prev => [...prev, response.data]);
              }
            })
            .catch(error => {
              console.error('Failed to create new speaker:', error);
              
              // If API call fails, create a local entry
              const newSpeakerId = speakers.length > 0 ? Math.max(...speakers.map(s => s.id)) + 1 : 1;
              setSpeakers(prev => [...prev, {
                id: newSpeakerId,
                name: `New Speaker ${newSpeakerId}`,
                confidence: 0.77,
                audioSamples: 1,
                lastDetected: 'Just now'
              }]);
            })
            .finally(() => {
              // Show success alert
              setAlerts(prevAlerts => [
                { type: 'info', message: 'New speaker profile created successfully' },
                ...prevAlerts.slice(0, 2)
              ]);
            });
          };
          
          // Call the function to create a new speaker
          createNewSpeaker();
        }
      }, 100);
    } else {
      // Start recording
      setIsRecording(true);
      setRecordingTime(0);
      recordingInterval.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
      // Simulated audio visualization (would use Web Audio API in real implementation)
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        
        // In a real app, we would get user media and connect source
        // For now, use oscillator as fake source
        const oscillator = audioContextRef.current.createOscillator();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioContextRef.current.currentTime);
        
        sourceRef.current = oscillator;
        sourceRef.current.connect(analyserRef.current);
        sourceRef.current.connect(audioContextRef.current.destination);
        sourceRef.current.start();
      }
    }
  };
  
  // Toggle real-time monitoring
  const toggleMonitoring = () => {
    setMonitoringActive(prev => !prev);
    
    // Show appropriate alert
    if (!monitoringActive) {
      setAlerts([
        { type: 'info', message: 'Real-time monitoring activated' },
        ...alerts.slice(0, 2)
      ]);
    } else {
      setAlerts([
        { type: 'warning', message: 'Real-time monitoring paused' },
        ...alerts.slice(0, 2)
      ]);
    }
  };
  
  // Format recording time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };
  
  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    // Simulate processing the file
    setIsProcessing(true);
    let progress = 0;
    const processingInterval = setInterval(() => {
      progress += 3;
      setProcessingProgress(progress);
      if (progress >= 100) {
        clearInterval(processingInterval);
        setIsProcessing(false);
        setProcessingProgress(0);
        
        // Show success alert
        setAlerts([
          { type: 'info', message: `File "${file.name}" processed successfully` },
          ...alerts.slice(0, 2)
        ]);
      }
    }, 100);
  };
  
  // Chart options
  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    },
    plugins: {
      legend: {
        labels: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    }
  };
  
  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 1,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    },
    plugins: {
      legend: {
        labels: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    }
  };
  
  return (
    <Container>
      <Header>
        <PageTitle>Advanced Monitoring System</PageTitle>
        <Subtitle>
          Comprehensive solution that combines Speaker Recognition, Auracast Detection, and Real-Time Monitoring
          with exceptional accuracy and advanced transmitter identification capabilities.
        </Subtitle>
      </Header>
      
      <TabContainer>
        <TabButtons>
          <TabButton 
            $active={activeTab === 'monitoring'} 
            onClick={() => setActiveTab('monitoring')}
          >
            <FaChartLine /> Real-Time Monitoring
          </TabButton>
          <TabButton 
            $active={activeTab === 'speakers'} 
            onClick={() => setActiveTab('speakers')}
          >
            <FaUserTag /> Speaker Recognition
          </TabButton>
          <TabButton 
            $active={activeTab === 'transmitters'} 
            onClick={() => setActiveTab('transmitters')}
          >
            <FaRadiation /> Auracast Transmitters
          </TabButton>
          <TabButton 
            $active={activeTab === 'intercom'} 
            onClick={() => setActiveTab('intercom')}
          >
            <FaHeadset /> Intercom
          </TabButton>
          <TabButton 
            $active={activeTab === 'analysis'} 
            onClick={() => setActiveTab('analysis')}
          >
            <FaWaveSquare /> Signal Analysis
          </TabButton>
          <TabButton 
            $active={activeTab === 'auracast-defense'} 
            onClick={() => setActiveTab('auracast-defense')}
          >
            <FaShieldAlt /> Auracast Defense
          </TabButton>
        </TabButtons>
        
        <TabContent>
          {activeTab === 'monitoring' && (
            <>
              <ControlPanel>
                <Card>
                  <CardHeader>
                    <CardIcon><FaChartLine /></CardIcon>
                    <CardTitle>Monitoring Status</CardTitle>
                  </CardHeader>
                  
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>
                        <StatusIndicator $active={monitoringActive} />
                        <span>Monitoring Status</span>
                      </div>
                      <StatusBadge $active={monitoringActive}>
                        {monitoringActive ? 'ACTIVE' : 'PAUSED'}
                      </StatusBadge>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>
                        <span>Active Transmitters</span>
                      </div>
                      <span style={{ fontWeight: '500' }}>
                        {transmitters.filter(t => t.status === 'active').length}/{transmitters.length}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <span>Signal Quality</span>
                      </div>
                      <span style={{ fontWeight: '500', color: 'var(--primary-color)' }}>
                        Good
                      </span>
                    </div>
                  </div>
                  
                  <ButtonGroup>
                    <Button onClick={toggleMonitoring}>
                      {monitoringActive ? 'Pause Monitoring' : 'Start Monitoring'}
                    </Button>
                    <Button $secondary>
                      Export Data
                    </Button>
                  </ButtonGroup>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardIcon><FaVolumeUp /></CardIcon>
                    <CardTitle>Latest Alerts</CardTitle>
                  </CardHeader>
                  
                  <div>
                    {alerts.map((alert, index) => (
                      <AlertBox 
                        key={index} 
                        $warning={alert.type === 'warning'} 
                        $error={alert.type === 'error'}
                      >
                        <div>
                          {alert.type === 'warning' ? (
                            <FaSignal />
                          ) : alert.type === 'error' ? (
                            <FaRadiation />
                          ) : (
                            <FaVolumeUp />
                          )}
                        </div>
                        <AlertText>{alert.message}</AlertText>
                      </AlertBox>
                    ))}
                  </div>
                  
                  <Button $secondary $marginTop="0.5rem">
                    View All Alerts
                  </Button>
                </Card>
              </ControlPanel>
              
              <ChartContainer>
                <ChartHeader>
                  <ChartTitle>Signal Strength & Noise Levels (Last Hour)</ChartTitle>
                </ChartHeader>
                <div style={{ height: '300px' }}>
                  <Line data={lineChartData} options={lineChartOptions} />
                </div>
              </ChartContainer>
              
              <GridContainer>
                <Card>
                  <CardHeader>
                    <CardTitle>Active Transmitters</CardTitle>
                  </CardHeader>
                  <TransmitterGrid>
                    {transmitters.map(transmitter => (
                      <TransmitterCard 
                        key={transmitter.id}
                        $warning={transmitter.status === 'warning'}
                        $critical={transmitter.status === 'critical'}
                      >
                        <TransmitterName
                          $warning={transmitter.status === 'warning'}
                          $critical={transmitter.status === 'critical'}
                        >
                          <FaRadiation /> {transmitter.name}
                        </TransmitterName>
                        <AudioWaveformViz 
  active={transmitter.id === activeTransmitter}
  status={transmitter.status}
  signalStrength={transmitter.signalStrength}
  playSound={transmitter.id === activeTransmitter}
  soundType="transmitterDetect"
/>
                        <TransmitterDetails>
                          <div>
                            <span>Frequency:</span>
                            <span>{transmitter.frequency}</span>
                          </div>
                          <div>
                            <span>Signal:</span>
                            <span>{Math.round(transmitter.signalStrength * 100)}%</span>
                          </div>
                          <div>
                            <span>Status:</span>
                            <span style={{ 
                              color: transmitter.status === 'active' ? '#4CD964' 
                                   : transmitter.status === 'warning' ? '#FFC107' 
                                   : '#FF3B30'
                            }}>
                              {transmitter.status.toUpperCase()}
                            </span>
                          </div>
                        </TransmitterDetails>
                        <SignalStrengthBars strength={transmitter.signalStrength} />
                      </TransmitterCard>
                    ))}
                  </TransmitterGrid>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Detected Speakers</CardTitle>
                  </CardHeader>
                  
                  <FormGroup>
                    <Input 
                      type="text" 
                      placeholder="Search speakers..."
                      value={speakerSearchTerm}
                      onChange={(e) => setSpeakerSearchTerm(e.target.value)}
                    />
                  </FormGroup>
                  
                  {filteredSpeakers.slice(0, 4).map(speaker => (
                    <SpeakerProfile 
                      key={speaker.id}
                      $active={speaker.id === activeSpeaker}
                      onClick={() => setActiveSpeaker(speaker.id)}
                    >
                      <SpeakerAvatar>
                        {speaker.name.charAt(0)}
                      </SpeakerAvatar>
                      <SpeakerInfo>
                        <SpeakerName>{speaker.name}</SpeakerName>
                        <SpeakerDetails>
                          Confidence: {Math.round(speaker.confidence * 100)}% • Last detected: {speaker.lastDetected}
                        </SpeakerDetails>
                      </SpeakerInfo>
                    </SpeakerProfile>
                  ))}
                  
                  <Button $marginTop="1rem">
                    Add New Speaker
                  </Button>
                </Card>
              </GridContainer>
            </>
          )}
          
          {activeTab === 'speakers' && (
            <>
              <GridContainer>
                <Card>
                  <CardHeader>
                    <CardIcon><FaUserTag /></CardIcon>
                    <CardTitle>Speaker Profiles</CardTitle>
                  </CardHeader>
                  
                  <FormGroup>
                    <Input 
                      type="text" 
                      placeholder="Search speaker profiles..."
                      value={speakerSearchTerm}
                      onChange={(e) => setSpeakerSearchTerm(e.target.value)}
                    />
                  </FormGroup>
                  
                  {filteredSpeakers.map(speaker => (
                    <SpeakerProfile 
                      key={speaker.id}
                      $active={speaker.id === activeSpeaker}
                      onClick={() => setActiveSpeaker(speaker.id)}
                    >
                      <SpeakerAvatar>
                        {speaker.name.charAt(0)}
                      </SpeakerAvatar>
                      <SpeakerInfo>
                        <SpeakerName>{speaker.name}</SpeakerName>
                        <SpeakerDetails>
                          Confidence: {Math.round(speaker.confidence * 100)}% • Audio samples: {speaker.audioSamples}
                        </SpeakerDetails>
                      </SpeakerInfo>
                    </SpeakerProfile>
                  ))}
                  
                  <ButtonGroup>
                    <Button>
                      Add New Profile
                    </Button>
                    <Button $secondary>
                      Import Profiles
                    </Button>
                  </ButtonGroup>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardIcon><FaUserTag /></CardIcon>
                    <CardTitle>Record New Speaker</CardTitle>
                  </CardHeader>
                  
                  {isRecording ? (
                    <>
                      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: '600', color: 'var(--primary-color)' }}>
                          {formatTime(recordingTime)}
                        </div>
                        <div style={{ color: 'var(--medium-text)' }}>Recording...</div>
                      </div>
                      
                      <AudioWaveformViz 
                        samples={40}
                        active={true} 
                        status="active"
                        signalStrength={0.8}
                        playSound={true}
                        soundType="ambient"
                        height="80px"
                        showRipple={true}
                      />
                    </>
                  ) : isProcessing ? (
                    <ProgressContainer>
                      <div style={{ marginBottom: '1rem', color: 'var(--light-text)' }}>
                        Processing audio...
                      </div>
                      <ProgressBar>
                        <ProgressFill $progress={processingProgress} />
                      </ProgressBar>
                      <ProgressLabel>
                        <span>{processingProgress}% Complete</span>
                        <span>Please wait</span>
                      </ProgressLabel>
                    </ProgressContainer>
                  ) : (
                    <>
                      <FormGroup>
                        <Label>Speaker Name</Label>
                        <Input type="text" placeholder="Enter speaker name" />
                      </FormGroup>
                      
                      <FormGroup>
                        <Label>Notes (Optional)</Label>
                        <Input type="text" placeholder="Additional information" />
                      </FormGroup>
                      
                      <FormGroup>
                        <Label>Ambient Noise Level</Label>
                        <Select defaultValue="medium">
                          <option value="low">Low (Quiet Environment)</option>
                          <option value="medium">Medium (Normal Background)</option>
                          <option value="high">High (Noisy Environment)</option>
                        </Select>
                      </FormGroup>
                    </>
                  )}
                  
                  <ButtonGroup>
                    <Button onClick={toggleRecording}>
                      {isRecording ? 'Stop Recording' : 'Start Recording'}
                    </Button>
                    <Button $secondary disabled={isRecording || isProcessing}>
                      Upload Audio File
                    </Button>
                  </ButtonGroup>
                  
                  {!isRecording && !isProcessing && (
                    <div style={{ marginTop: '1rem' }}>
                      <input
                        type="file"
                        id="file-upload"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                        accept="audio/*"
                      />
                      <DropZone 
                        onClick={() => document.getElementById('file-upload').click()}
                      >
                        <div style={{ marginBottom: '0.5rem', color: 'var(--primary-color)' }}>
                          <FaFileAudio style={{ fontSize: '2rem' }} />
                        </div>
                        <div style={{ marginBottom: '0.5rem', fontWeight: '500' }}>
                          Drag & drop audio file or click to browse
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--medium-text)' }}>
                          Supported formats: WAV, MP3, AIFF, FLAC (max 50MB)
                        </div>
                      </DropZone>
                    </div>
                  )}
                </Card>
              </GridContainer>
              
              <ChartContainer>
                <ChartHeader>
                  <ChartTitle>Speaker Recognition Confidence</ChartTitle>
                </ChartHeader>
                <div style={{ height: '300px' }}>
                  <Bar 
                    data={{
                      labels: speakers.map(s => s.name),
                      datasets: [{
                        label: 'Recognition Confidence',
                        data: speakers.map(s => s.confidence),
                        backgroundColor: 'rgba(255, 59, 48, 0.7)',
                        borderColor: 'rgba(255, 59, 48, 1)',
                        borderWidth: 1
                      }]
                    }} 
                    options={barChartOptions} 
                  />
                </div>
              </ChartContainer>
            </>
          )}
          
          {activeTab === 'transmitters' && (
            <>
              <GridContainer>
                <Card>
                  <CardHeader>
                    <CardIcon><FaRadiation /></CardIcon>
                    <CardTitle>Auracast Transmitters</CardTitle>
                  </CardHeader>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    {transmitters.map(transmitter => (
                      <SpeakerProfile 
                        key={transmitter.id}
                        $active={transmitter.id === activeTransmitter}
                        onClick={() => setActiveTransmitter(transmitter.id)}
                      >
                        <SpeakerAvatar>
                          <FaRadiation />
                        </SpeakerAvatar>
                        <SpeakerInfo>
                          <SpeakerName>{transmitter.name}</SpeakerName>
                          <SpeakerDetails>
                            {transmitter.frequency} • Signal: {Math.round(transmitter.signalStrength * 100)}% • {transmitter.lastActive}
                          </SpeakerDetails>
                        </SpeakerInfo>
                        <StatusIndicator 
                          $active={transmitter.status === 'active'} 
                          $warning={transmitter.status === 'warning'}
                          $error={transmitter.status === 'critical'}
                        />
                      </SpeakerProfile>
                    ))}
                  </div>
                  
                  <Button>
                    Scan for New Transmitters
                  </Button>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardIcon><FaRadiation /></CardIcon>
                    <CardTitle>Transmitter Details</CardTitle>
                  </CardHeader>
                  
                  {activeTransmitter && (
                    <>
                      {transmitters.filter(t => t.id === activeTransmitter).map(transmitter => (
                        <div key={transmitter.id}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <span style={{ fontWeight: '600', fontSize: '1.2rem' }}>{transmitter.name}</span>
                            <StatusBadge 
                              $active={transmitter.status === 'active'} 
                              $warning={transmitter.status === 'warning'}
                              $error={transmitter.status === 'critical'}
                            >
                              {transmitter.status.toUpperCase()}
                            </StatusBadge>
                          </div>
                          
                          <AudioWaveformViz 
                            samples={30}
                            active={true}
                            status={transmitter.status}
                            signalStrength={transmitter.signalStrength}
                            playSound={true}
                            soundType="transmitterDetect"
                            height="70px"
                            showRipple={true}
                          />
                          
                          <div style={{ marginTop: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                              <div>Frequency</div>
                              <div style={{ fontWeight: '500' }}>{transmitter.frequency}</div>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                              <div>Signal Strength</div>
                              <div style={{ fontWeight: '500' }}>{Math.round(transmitter.signalStrength * 100)}%</div>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                              <div>Battery Level</div>
                              <div style={{ fontWeight: '500', color: parseInt(transmitter.batteryLevel) < 30 ? 'var(--primary-color)' : 'inherit' }}>
                                {transmitter.batteryLevel}
                              </div>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                              <div>Estimated Distance</div>
                              <div style={{ fontWeight: '500' }}>{transmitter.distance}</div>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <div>Last Active</div>
                              <div style={{ fontWeight: '500' }}>{transmitter.lastActive}</div>
                            </div>
                            
                            {transmitter.location && (
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                                <div>Location</div>
                                <div style={{ fontWeight: '500', maxWidth: '60%', textAlign: 'right' }}>
                                  {transmitter.location.address}
                                </div>
                              </div>
                            )}
                            
                            {transmitter.connected_intercom && (
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                                <div>Connected Intercom</div>
                                <div style={{ fontWeight: '500', color: 'var(--primary-color)' }}>
                                  {intercomChannels.find(c => c.id === transmitter.connected_intercom)?.name || transmitter.connected_intercom}
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <SignalStrengthBars strength={transmitter.signalStrength} />
                          
                          <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                            <OverrideSwitch onClick={() => {
                              setOverrideEnabled(prev => {
                                const newState = !prev;
                                if (newState) {
                                  // When enabling override, add this to the alert log
                                  setAlerts(prev => [
                                    { type: 'warning', message: `AuraCast override enabled for ${transmitter.name}` },
                                    ...prev
                                  ]);
                                }
                                return newState;
                              });
                              
                              setOverrideTransmitters(prev => ({
                                ...prev,
                                [transmitter.id]: !prev[transmitter.id]
                              }));
                            }}>
                              <div>
                                <div style={{ fontWeight: '500', marginBottom: '0.25rem' }}>
                                  AuraCast Override
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--medium-text)' }}>
                                  {overrideEnabled || overrideTransmitters[transmitter.id] ? 
                                    'Override active - security protocols bypassed' : 
                                    'Normal operation mode'}
                                </div>
                              </div>
                              <OverrideSwitchTrack $active={overrideEnabled || overrideTransmitters[transmitter.id]}>
                                <OverrideSwitchThumb $active={overrideEnabled || overrideTransmitters[transmitter.id]} />
                              </OverrideSwitchTrack>
                            </OverrideSwitch>
                          </div>
                          
                          <TransmitterActionBar>
                            <TransmitterActionButton 
                              title="Lock/Unlock Transmitter"
                              $active={overrideTransmitters[transmitter.id]}
                              onClick={() => {
                                setOverrideTransmitters(prev => ({
                                  ...prev,
                                  [transmitter.id]: !prev[transmitter.id]
                                }));
                                setAlerts(prev => [
                                  { 
                                    type: overrideTransmitters[transmitter.id] ? 'info' : 'warning', 
                                    message: `${transmitter.name} ${overrideTransmitters[transmitter.id] ? 'locked' : 'unlocked'}`
                                  },
                                  ...prev
                                ]);
                              }}
                            >
                              {overrideTransmitters[transmitter.id] ? <FaLock /> : <FaUnlock />}
                            </TransmitterActionButton>
                            
                            <TransmitterActionButton 
                              title="Force Reconnect"
                              onClick={() => {
                                setAlerts(prev => [
                                  { type: 'info', message: `Forcing reconnection to ${transmitter.name}` },
                                  ...prev
                                ]);
                              }}
                            >
                              <FaBroadcastTower />
                            </TransmitterActionButton>
                          </TransmitterActionBar>
                        </div>
                      ))}
                      
                      <ButtonGroup>
                        <Button>
                          Connect
                        </Button>
                        <Button $secondary>
                          Remove
                        </Button>
                      </ButtonGroup>
                    </>
                  )}
                </Card>
              </GridContainer>
              
              <ChartContainer>
                <ChartHeader>
                  <ChartTitle>Transmitter Signal Strength Comparison</ChartTitle>
                </ChartHeader>
                <div style={{ height: '300px' }}>
                  <Bar data={barChartData} options={barChartOptions} />
                </div>
              </ChartContainer>
            </>
          )}
          
          {activeTab === 'intercom' && (
            <>
              <GridContainer>
                <Card>
                  <CardHeader>
                    <CardIcon><FaHeadset /></CardIcon>
                    <CardTitle>Intercom Channels</CardTitle>
                  </CardHeader>
                  
                  <IntercomChannelList>
                    {intercomChannels.map(channel => (
                      <IntercomChannel 
                        key={channel.id}
                        $active={channel.id === activeIntercomChannel}
                        onClick={() => setActiveIntercomChannel(channel.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <StatusIndicator $active={channel.active} />
                          <div>
                            <div style={{ fontWeight: '500', marginBottom: '0.25rem' }}>{channel.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--medium-text)' }}>
                              {channel.participants} participants
                            </div>
                          </div>
                        </div>
                        <AudioWaveformViz 
                          samples={10}
                          active={channel.id === activeIntercomChannel}
                          status={channel.active ? 'active' : 'inactive'}
                          signalStrength={0.6}
                          height="40px"
                          showRipple={channel.id === activeIntercomChannel}
                          playSound={channel.id === activeIntercomChannel && channel.active}
                          soundType="intercomBeep"
                        />
                      </IntercomChannel>
                    ))}
                  </IntercomChannelList>
                  
                  <Button $marginTop="1rem">
                    Create New Channel
                  </Button>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardIcon><FaHeadset /></CardIcon>
                    <CardTitle>Intercom Control</CardTitle>
                  </CardHeader>
                  
                  {activeIntercomChannel ? (
                    <>
                      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                        <div style={{ fontWeight: '600', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                          {intercomChannels.find(c => c.id === activeIntercomChannel)?.name || 'Channel'}
                        </div>
                        <StatusBadge $active={intercomActive}>
                          {intercomActive ? 'CONNECTED' : 'DISCONNECTED'}
                        </StatusBadge>
                      </div>
                      
                      <IntercomControlContainer>
                        <AudioWaveformViz 
                          samples={40}
                          active={intercomActive && !intercomMuted}
                          status={intercomActive ? 'active' : 'inactive'}
                          signalStrength={intercomActive ? 0.9 : 0.3}
                          height="80px"
                          showRipple={intercomActive && !intercomMuted}
                          playSound={intercomActive && !intercomMuted}
                          soundType="intercomVoice"
                        />
                        
                        <VolumeControl style={{ marginBottom: '1rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <div>Microphone</div>
                            <div>
                              {isM1Optimized && (
                                <span style={{ fontSize: '0.8rem', color: '#4CD964', marginRight: '8px' }}>
                                  M-Series
                                </span>
                              )}
                              {isWideFieldMicrophone && (
                                <span style={{ fontSize: '0.8rem', color: '#FF9500', marginRight: '8px' }}>
                                  Wide-Field
                                </span>
                              )}
                            </div>
                          </div>
                          <select 
                            style={{ 
                              width: '100%', 
                              padding: '0.5rem',
                              backgroundColor: 'var(--card-bg)',
                              color: 'var(--text-color)',
                              border: '1px solid var(--border-color)',
                              borderRadius: '4px',
                              marginBottom: '0.5rem'
                            }}
                            value={selectedMicrophone}
                            onChange={(e) => {
                              setSelectedMicrophone(e.target.value);
                              // Add alert about microphone change
                              const micLabel = availableMicrophones.find(mic => mic.deviceId === e.target.value)?.label || 'Default Microphone';
                              setAlerts(prev => [
                                { 
                                  type: 'info', 
                                  message: `Switched to microphone: ${micLabel}` 
                                },
                                ...prev
                              ]);
                            }}
                            disabled={!micPermissionGranted || !intercomActive}
                          >
                            <option value="default">Default Microphone</option>
                            {availableMicrophones.map((mic, index) => (
                              <option 
                                key={mic.deviceId} 
                                value={mic.deviceId}
                              >
                                {mic.label || `Microphone ${index + 1}`}
                                {mic.label && mic.label.toLowerCase().includes('wide') ? ' (Wide-field)' : ''}
                              </option>
                            ))}
                          </select>
                          {!micPermissionGranted && (
                            <div style={{ fontSize: '0.8rem', color: 'var(--primary-color)', marginBottom: '0.75rem' }}>
                              Connect to grant microphone access
                            </div>
                          )}
                        </VolumeControl>
                        
                        <VolumeControl>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <div>Volume</div>
                            <div>{intercomVolume}%</div>
                          </div>
                          <VolumeSlider 
                            min="0" 
                            max="100" 
                            value={intercomVolume}
                            onChange={(e) => setIntercomVolume(e.target.value)}
                          />
                        </VolumeControl>
                        
                        <div style={{ marginTop: '1rem' }}>
                          <div style={{ fontWeight: '500', marginBottom: '0.5rem' }}>Transmit On</div>
                          <select 
                            style={{ 
                              width: '100%', 
                              padding: '0.5rem',
                              backgroundColor: 'var(--card-bg)',
                              color: 'var(--text-color)',
                              border: '1px solid var(--border-color)',
                              borderRadius: '4px'
                            }}
                            defaultValue={transmitters.find(t => t.connected_intercom === activeIntercomChannel)?.id || ""}
                            onChange={(e) => {
                              // If a transmitter is selected, add an alert
                              if (e.target.value) {
                                const transmitter = transmitters.find(t => t.id.toString() === e.target.value);
                                if (transmitter) {
                                  setAlerts(prev => [
                                    { 
                                      type: 'info', 
                                      message: `Intercom channel now transmitting on ${transmitter.name}` 
                                    },
                                    ...prev
                                  ]);
                                }
                              }
                            }}
                          >
                            <option value="">Select a transmitter...</option>
                            {transmitters.map(transmitter => (
                              <option 
                                key={transmitter.id} 
                                value={transmitter.id}
                              >
                                {transmitter.name} ({Math.round(transmitter.signalStrength * 100)}% signal)
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <IntercomControls>
                          <IntercomControlButton
                            title="Connect/Disconnect"
                            $active={intercomActive}
                            onClick={async () => {
                              if (!intercomActive) {
                                // Request microphone permission if not already granted
                                if (!micPermissionGranted && !micPermissionRequesting) {
                                  const granted = await requestMicrophonePermissions();
                                  if (!granted) {
                                    return; // Don't proceed if permission denied
                                  }
                                }
                                
                                setIntercomActive(true);
                                // Add alert
                                setAlerts(prev => [
                                  { 
                                    type: 'info', 
                                    message: `Intercom connected to ${intercomChannels.find(c => c.id === activeIntercomChannel)?.name}${isM1Optimized ? ' with Apple Silicon optimization' : ''}${isWideFieldMicrophone ? ', wide-field microphone active' : ''}` 
                                  },
                                  ...prev
                                ]);
                              } else {
                                setIntercomActive(false);
                                // Add alert
                                setAlerts(prev => [
                                  { 
                                    type: 'warning', 
                                    message: `Intercom disconnected from ${intercomChannels.find(c => c.id === activeIntercomChannel)?.name}` 
                                  },
                                  ...prev
                                ]);
                              }
                            }}
                          >
                            <FaHeadset />
                          </IntercomControlButton>
                          
                          <IntercomControlButton
                            title="Mute/Unmute Microphone"
                            $active={!intercomMuted}
                            disabled={!intercomActive}
                            onClick={() => {
                              setIntercomMuted(prev => !prev);
                              // Add alert
                              setAlerts(prev => [
                                { 
                                  type: 'info', 
                                  message: `Microphone ${intercomMuted ? 'unmuted' : 'muted'}` 
                                },
                                ...prev
                              ]);
                            }}
                          >
                            {intercomMuted ? <FaMicrophoneSlash /> : <FaMicrophone />}
                          </IntercomControlButton>
                        </IntercomControls>
                      </IntercomControlContainer>
                      
                      <div style={{ marginTop: '1.5rem' }}>
                        <div style={{ marginBottom: '0.75rem', fontWeight: '500' }}>Active Participants</div>
                        <div>
                          {Array.from({ length: intercomChannels.find(c => c.id === activeIntercomChannel)?.participants || 0 }).map((_, i) => (
                            <SpeakerProfile key={i}>
                              <SpeakerAvatar>
                                {String.fromCharCode(65 + i)}
                              </SpeakerAvatar>
                              <SpeakerInfo>
                                <SpeakerName>Participant {i + 1}</SpeakerName>
                                <SpeakerDetails>
                                  {i === 0 ? 'Speaking now' : 'Listening'}
                                </SpeakerDetails>
                              </SpeakerInfo>
                              {i === 0 && <StatusIndicator $active />}
                            </SpeakerProfile>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                      <div style={{ color: 'var(--medium-text)', marginBottom: '1rem' }}>
                        Select a channel to start using the intercom
                      </div>
                      <FaHeadset style={{ fontSize: '3rem', color: 'var(--primary-color)', opacity: 0.5 }} />
                    </div>
                  )}
                </Card>
              </GridContainer>
            </>
          )}
          
          {activeTab === 'analysis' && (
            <>
              <ChartContainer>
                <ChartHeader>
                  <ChartTitle>Real-Time Signal Analysis</ChartTitle>
                </ChartHeader>
                <div style={{ height: '300px' }}>
                  <Line data={lineChartData} options={lineChartOptions} />
                </div>
              </ChartContainer>
              
              <GridContainer>
                <Card>
                  <CardHeader>
                    <CardIcon><FaWaveSquare /></CardIcon>
                    <CardTitle>Advanced Spectrum Analysis</CardTitle>
                  </CardHeader>
                  
                  <div style={{ padding: '1rem', background: 'rgba(10, 10, 15, 0.3)', borderRadius: '8px', marginBottom: '1rem' }}>
                    <AudioWaveformViz 
                      samples={50}
                      active={monitoringActive}
                      status="active"
                      signalStrength={0.75}
                      playSound={false}
                      height="120px"
                      showRipple={false}
                    />
                  </div>
                  
                  <FormGroup>
                    <Label>Frequency Range</Label>
                    <Select defaultValue="low">
                      <option value="all">All Frequencies</option>
                      <option value="low">Low Range (20Hz - 500Hz)</option>
                      <option value="mid">Mid Range (500Hz - 2kHz)</option>
                      <option value="high">High Range (2kHz - 20kHz)</option>
                    </Select>
                  </FormGroup>
                  
                  <FormGroup>
                    <Label>Resolution</Label>
                    <Select defaultValue="medium">
                      <option value="low">Low (256 points)</option>
                      <option value="medium">Medium (512 points)</option>
                      <option value="high">High (1024 points)</option>
                      <option value="ultra">Ultra (2048 points)</option>
                    </Select>
                  </FormGroup>
                  
                  <Button>
                    Run FFT Analysis
                  </Button>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardIcon><FaSignal /></CardIcon>
                    <CardTitle>Signal Intelligence</CardTitle>
                  </CardHeader>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>Signal-to-Noise Ratio</div>
                      <div style={{ fontWeight: '500' }}>24.7 dB</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>Dominant Frequency</div>
                      <div style={{ fontWeight: '500' }}>433.92 MHz</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>Peak Amplitude</div>
                      <div style={{ fontWeight: '500' }}>-12.3 dBFS</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div>Active Channels</div>
                      <div style={{ fontWeight: '500' }}>4</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>Interference Level</div>
                      <div style={{ fontWeight: '500', color: 'var(--primary-color)' }}>Moderate</div>
                    </div>
                  </div>
                  
                  <AlertBox $warning>
                    <div>
                      <FaSignal />
                    </div>
                    <AlertText>Potential interference detected on 868 MHz band</AlertText>
                  </AlertBox>
                  
                  <ButtonGroup>
                    <Button>
                      Detailed Report
                    </Button>
                    <Button $secondary>
                      Export Data
                    </Button>
                  </ButtonGroup>
                </Card>
              </GridContainer>
            </>
          )}
          
          {activeTab === 'auracast-defense' && (
            <>
              {/* Grey Banner Section */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(128, 128, 128, 0.1), rgba(169, 169, 169, 0.05))',
                border: '1px solid rgba(128, 128, 128, 0.2)',
                borderRadius: '12px',
                padding: '1.5rem',
                marginBottom: '2rem',
                backdropFilter: 'blur(10px)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
                    borderRadius: '50%',
                    padding: '0.75rem',
                    color: '#FFD700'
                  }}>
                    <FaShieldAlt size={24} />
                  </div>
                  <div>
                    <h2 style={{
                      margin: 0,
                      background: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontSize: '1.5rem',
                      fontWeight: '700'
                    }}>
                      Auracast Defense System
                    </h2>
                    <p style={{
                      margin: 0,
                      color: '#FFD700',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}>
                      Multi-Language Protection Engine • 2km Radius Defense
                    </p>
                  </div>
                </div>
              </div>

              <GridContainer>
                <Card>
                  <CardHeader>
                    <CardIcon style={{ color: '#1E3A8A' }}><FaAtom /></CardIcon>
                    <CardTitle style={{ color: '#1E3A8A' }}>Quantum Protection Status</CardTitle>
                  </CardHeader>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      marginBottom: '1rem',
                      padding: '1rem',
                      background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.1), rgba(59, 130, 246, 0.05))',
                      borderRadius: '8px',
                      border: '1px solid rgba(30, 58, 138, 0.2)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <StatusIndicator $active={true} />
                        <span style={{ fontWeight: '600', color: '#1E3A8A' }}>Multi-Language Engine</span>
                      </div>
                      <StatusBadge $active={true} style={{ 
                        background: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
                        color: '#FFD700'
                      }}>
                        ACTIVE
                      </StatusBadge>
                    </div>
                    
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(2, 1fr)', 
                      gap: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <div style={{
                        padding: '0.75rem',
                        background: 'rgba(30, 58, 138, 0.05)',
                        borderRadius: '6px',
                        border: '1px solid rgba(30, 58, 138, 0.1)'
                      }}>
                        <div style={{ color: '#FFD700', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Julia Engine</div>
                        <div style={{ fontWeight: '600', color: '#1E3A8A' }}>98.7% Accuracy</div>
                      </div>
                      <div style={{
                        padding: '0.75rem',
                        background: 'rgba(30, 58, 138, 0.05)',
                        borderRadius: '6px',
                        border: '1px solid rgba(30, 58, 138, 0.1)'
                      }}>
                        <div style={{ color: '#FFD700', fontSize: '0.8rem', marginBottom: '0.25rem' }}>R Engine</div>
                        <div style={{ fontWeight: '600', color: '#1E3A8A' }}>99.2% Accuracy</div>
                      </div>
                      <div style={{
                        padding: '0.75rem',
                        background: 'rgba(30, 58, 138, 0.05)',
                        borderRadius: '6px',
                        border: '1px solid rgba(30, 58, 138, 0.1)'
                      }}>
                        <div style={{ color: '#FFD700', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Python Engine</div>
                        <div style={{ fontWeight: '600', color: '#1E3A8A' }}>97.9% Accuracy</div>
                      </div>
                      <div style={{
                        padding: '0.75rem',
                        background: 'rgba(30, 58, 138, 0.05)',
                        borderRadius: '6px',
                        border: '1px solid rgba(30, 58, 138, 0.1)'
                      }}>
                        <div style={{ color: '#FFD700', fontSize: '0.8rem', marginBottom: '0.25rem' }}>C++ Engine</div>
                        <div style={{ fontWeight: '600', color: '#1E3A8A' }}>99.8% Accuracy</div>
                      </div>
                    </div>
                  </div>
                  
                  <ButtonGroup>
                    <Button style={{
                      background: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
                      color: '#FFD700',
                      border: 'none'
                    }}>
                      <FaPlay style={{ marginRight: '0.5rem' }} />
                      Activate Defense
                    </Button>
                    <Button $secondary style={{
                      borderColor: '#1E3A8A',
                      color: '#1E3A8A'
                    }}>
                      View Configuration
                    </Button>
                  </ButtonGroup>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardIcon style={{ color: '#1E3A8A' }}><FaMapMarkerAlt /></CardIcon>
                    <CardTitle style={{ color: '#1E3A8A' }}>2km Protection Zone</CardTitle>
                  </CardHeader>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{
                      background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.1), rgba(59, 130, 246, 0.05))',
                      borderRadius: '8px',
                      padding: '1rem',
                      marginBottom: '1rem',
                      border: '1px solid rgba(30, 58, 138, 0.2)'
                    }}>
                      <AudioWaveformViz 
                        samples={40}
                        active={true}
                        status="active"
                        signalStrength={0.95}
                        playSound={true}
                        soundType="defenseActive"
                        height="80px"
                        showRipple={true}
                        color="#1E3A8A"
                      />
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div style={{ color: '#FFD700' }}>Coverage Radius</div>
                      <div style={{ fontWeight: '600', color: '#1E3A8A' }}>2.0 km</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div style={{ color: '#FFD700' }}>Threats Detected</div>
                      <div style={{ fontWeight: '600', color: '#1E3A8A' }}>0 Active</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div style={{ color: '#FFD700' }}>Protection Level</div>
                      <div style={{ fontWeight: '600', color: '#1E3A8A' }}>Maximum</div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div style={{ color: '#FFD700' }}>Response Time</div>
                      <div style={{ fontWeight: '600', color: '#1E3A8A' }}>&lt; 0.1ms</div>
                    </div>
                  </div>
                  
                  <ButtonGroup>
                    <Button style={{
                      background: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
                      color: '#FFD700',
                      border: 'none'
                    }}>
                      <FaBolt style={{ marginRight: '0.5rem' }} />
                      Scan Zone
                    </Button>
                  </ButtonGroup>
                </Card>
              </GridContainer>
              
              <Card style={{ marginTop: '1.5rem' }}>
                <CardHeader>
                  <CardIcon style={{ color: '#1E3A8A' }}><FaEyeSlash /></CardIcon>
                  <CardTitle style={{ color: '#1E3A8A' }}>Sound Cannon Disabler</CardTitle>
                </CardHeader>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '1.5rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    padding: '1rem',
                    background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.1), rgba(59, 130, 246, 0.05))',
                    borderRadius: '8px',
                    border: '1px solid rgba(30, 58, 138, 0.2)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <FaVolumeOff style={{ color: '#FFD700' }} />
                      <span style={{ fontWeight: '600', color: '#1E3A8A' }}>LRAD Detection</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1E3A8A', marginBottom: '0.5rem' }}>0</div>
                    <div style={{ color: '#FFD700', fontSize: '0.9rem' }}>Active Sound Cannons</div>
                  </div>
                  
                  <div style={{
                    padding: '1rem',
                    background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.1), rgba(59, 130, 246, 0.05))',
                    borderRadius: '8px',
                    border: '1px solid rgba(30, 58, 138, 0.2)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <FaShieldAlt style={{ color: '#FFD700' }} />
                      <span style={{ fontWeight: '600', color: '#1E3A8A' }}>Neutralized</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1E3A8A', marginBottom: '0.5rem' }}>0</div>
                    <div style={{ color: '#FFD700', fontSize: '0.9rem' }}>Threats Disabled</div>
                  </div>
                  
                  <div style={{
                    padding: '1rem',
                    background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.1), rgba(59, 130, 246, 0.05))',
                    borderRadius: '8px',
                    border: '1px solid rgba(30, 58, 138, 0.2)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <FaBolt style={{ color: '#FFD700' }} />
                      <span style={{ fontWeight: '600', color: '#1E3A8A' }}>Response Rate</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1E3A8A', marginBottom: '0.5rem' }}>100%</div>
                    <div style={{ color: '#FFD700', fontSize: '0.9rem' }}>Success Rate</div>
                  </div>
                </div>
                
                <ButtonGroup>
                  <Button style={{
                    background: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
                    color: '#FFD700',
                    border: 'none'
                  }}>
                    <FaPlay style={{ marginRight: '0.5rem' }} />
                    Enable Auto-Disable
                  </Button>
                  <Button $secondary style={{
                    borderColor: '#1E3A8A',
                    color: '#1E3A8A'
                  }}>
                    Manual Override
                  </Button>
                  <Button $secondary style={{
                    borderColor: '#1E3A8A',
                    color: '#1E3A8A'
                  }}>
                    View Logs
                  </Button>
                </ButtonGroup>
              </Card>
            </>
          )}
        </TabContent>
      </TabContainer>
    </Container>
  );
};

export default MergedMonitoringSystem;