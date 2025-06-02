import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { FaVolumeUp, FaVolumeMute, FaPlay, FaPause, FaAdjust, FaBell, FaExclamationTriangle } from 'react-icons/fa';

const AudioFeedbackContainer = styled.div`
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.95) 0%, rgba(30, 30, 50, 0.95) 100%);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(59, 130, 246, 0.3);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
`;

const FeedbackHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const HeaderTitle = styled.h3`
  color: #3b82f6;
  margin: 0;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AudioControls = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const AudioButton = styled.button`
  background: ${props => props.$active ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : 'rgba(59, 130, 246, 0.2)'};
  border: 1px solid ${props => props.$active ? '#3b82f6' : 'rgba(59, 130, 246, 0.5)'};
  color: white;
  padding: 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  }
`;

const VolumeControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #94a3b8;
`;

const VolumeSlider = styled.input`
  width: 100px;
  accent-color: #3b82f6;
`;

const FeedbackGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const FeedbackMode = styled.div`
  background: ${props => props.$active ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 30, 50, 0.8)'};
  border: 1px solid ${props => props.$active ? '#3b82f6' : 'rgba(59, 130, 246, 0.3)'};
  border-radius: 12px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.15);
  }
`;

const ModeTitle = styled.h4`
  color: ${props => props.$active ? '#3b82f6' : '#94a3b8'};
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ModeDescription = styled.p`
  color: #64748b;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const ThreatLevelIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
  background: rgba(30, 30, 50, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(59, 130, 246, 0.3);
`;

const ThreatLevel = styled.span`
  color: ${props => {
    switch(props.$level) {
      case 'CRITICAL': return '#ef4444';
      case 'HIGH': return '#f97316';
      case 'MEDIUM': return '#eab308';
      case 'LOW': return '#22c55e';
      default: return '#64748b';
    }
  }};
  font-weight: bold;
  font-size: 1.1rem;
`;

const AudioIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.$playing ? '#22c55e' : '#64748b'};
`;

const WaveformDisplay = styled.div`
  height: 60px;
  background: rgba(10, 10, 20, 0.8);
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(59, 130, 246, 0.3);
`;

const WaveformBars = styled.div`
  display: flex;
  align-items: end;
  gap: 2px;
  height: 40px;
`;

const WaveformBar = styled.div`
  width: 4px;
  background: linear-gradient(to top, #3b82f6, #1d4ed8);
  border-radius: 2px;
  height: ${props => props.$height}%;
  animation: ${props => props.$animate ? 'pulse 0.8s ease-in-out infinite alternate' : 'none'};

  @keyframes pulse {
    0% { opacity: 0.6; }
    100% { opacity: 1; }
  }
`;

const AdaptiveAudioFeedback = ({ currentThreatLevel = 'LOW', detectedThreats = [], isScanning = false }) => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [volume, setVolume] = useState(0.7);
  const [selectedMode, setSelectedMode] = useState('adaptive');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioContext, setAudioContext] = useState(null);
  const [currentFrequency, setCurrentFrequency] = useState(440);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);

  const feedbackModes = [
    {
      id: 'adaptive',
      title: 'Adaptive Frequency',
      description: 'Dynamic audio frequency based on threat level and proximity',
      icon: FaAdjust
    },
    {
      id: 'geiger',
      title: 'Geiger Counter',
      description: 'Click rate increases with threat density',
      icon: FaBell
    },
    {
      id: 'spatial',
      title: 'Spatial Audio',
      description: 'Directional audio feedback indicating threat locations',
      icon: FaVolumeUp
    },
    {
      id: 'voice',
      title: 'Voice Alerts',
      description: 'Spoken threat level announcements and guidance',
      icon: FaExclamationTriangle
    }
  ];

  useEffect(() => {
    // Initialize Web Audio API
    const initAudio = async () => {
      try {
        const context = new (window.AudioContext || window.webkitAudioContext)();
        setAudioContext(context);
      } catch (error) {
        console.log('Audio context initialization failed:', error);
      }
    };

    initAudio();
  }, []);

  useEffect(() => {
    if (isEnabled && audioContext && isScanning) {
      startAdaptiveAudio();
    } else {
      stopAudio();
    }

    return () => stopAudio();
  }, [isEnabled, audioContext, currentThreatLevel, detectedThreats.length, isScanning, selectedMode]);

  const startAdaptiveAudio = () => {
    if (!audioContext || oscillatorRef.current) return;

    try {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Calculate frequency based on threat level
      let baseFrequency;
      switch(currentThreatLevel) {
        case 'CRITICAL':
          baseFrequency = 880; // High pitch for critical threats
          break;
        case 'HIGH':
          baseFrequency = 660;
          break;
        case 'MEDIUM':
          baseFrequency = 440;
          break;
        case 'LOW':
          baseFrequency = 220;
          break;
        default:
          baseFrequency = 110;
      }

      // Adjust frequency based on threat count
      const threatMultiplier = Math.min(detectedThreats.length / 10, 2);
      const finalFrequency = baseFrequency * (1 + threatMultiplier * 0.5);

      setCurrentFrequency(finalFrequency);

      if (selectedMode === 'adaptive') {
        oscillator.frequency.setValueAtTime(finalFrequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        // Pulsing effect for higher threat levels
        if (currentThreatLevel === 'CRITICAL' || currentThreatLevel === 'HIGH') {
          const pulseRate = currentThreatLevel === 'CRITICAL' ? 4 : 2;
          gainNode.gain.setValueAtTime(0, audioContext.currentTime);
          for (let i = 0; i < 10; i++) {
            const time = audioContext.currentTime + i * 0.5;
            gainNode.gain.setValueAtTime(volume * 0.3, time);
            gainNode.gain.setValueAtTime(0, time + 0.1);
          }
        } else {
          gainNode.gain.setValueAtTime(volume * 0.2, audioContext.currentTime);
        }
      } else if (selectedMode === 'geiger') {
        // Geiger counter simulation
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.type = 'square';
        
        const clickRate = Math.max(detectedThreats.length * 0.1, 0.5);
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        
        for (let i = 0; i < 20; i++) {
          const time = audioContext.currentTime + i * clickRate;
          gainNode.gain.setValueAtTime(volume * 0.4, time);
          gainNode.gain.setValueAtTime(0, time + 0.05);
        }
      }

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 10); // Auto-stop after 10 seconds

      oscillatorRef.current = oscillator;
      gainNodeRef.current = gainNode;
      setIsPlaying(true);

      oscillator.onended = () => {
        oscillatorRef.current = null;
        setIsPlaying(false);
      };
    } catch (error) {
      console.log('Audio generation failed:', error);
    }
  };

  const stopAudio = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
      } catch (error) {
        // Ignore if already stopped
      }
      oscillatorRef.current = null;
      setIsPlaying(false);
    }
  };

  const toggleAudio = () => {
    if (isPlaying) {
      stopAudio();
    } else if (isEnabled && audioContext) {
      startAdaptiveAudio();
    }
  };

  const playVoiceAlert = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `Threat level ${currentThreatLevel.toLowerCase()}. ${detectedThreats.length} threats detected within scanning radius.`
      );
      utterance.rate = 1.2;
      utterance.pitch = 1;
      utterance.volume = volume;
      speechSynthesis.speak(utterance);
    }
  };

  const generateWaveformBars = () => {
    const bars = [];
    for (let i = 0; i < 20; i++) {
      const height = isPlaying ? 
        Math.random() * 100 * (detectedThreats.length / 50 + 0.2) : 
        20;
      bars.push(
        <WaveformBar 
          key={i} 
          $height={height} 
          $animate={isPlaying && isScanning}
        />
      );
    }
    return bars;
  };

  return (
    <AudioFeedbackContainer>
      <FeedbackHeader>
        <HeaderTitle>
          <FaVolumeUp />
          Adaptive Audio Feedback
        </HeaderTitle>
        <AudioControls>
          <VolumeControl>
            <FaVolumeUp size={14} />
            <VolumeSlider
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
            />
            <span>{Math.round(volume * 100)}%</span>
          </VolumeControl>
          <AudioButton 
            $active={isEnabled}
            onClick={() => setIsEnabled(!isEnabled)}
          >
            {isEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
            {isEnabled ? 'Enabled' : 'Disabled'}
          </AudioButton>
          <AudioButton onClick={toggleAudio}>
            {isPlaying ? <FaPause /> : <FaPlay />}
            {isPlaying ? 'Stop' : 'Test'}
          </AudioButton>
        </AudioControls>
      </FeedbackHeader>

      <ThreatLevelIndicator>
        <ThreatLevel $level={currentThreatLevel}>
          Current Threat Level: {currentThreatLevel}
        </ThreatLevel>
        <AudioIndicator $playing={isPlaying}>
          <FaVolumeUp />
          {isPlaying ? `Playing ${Math.round(currentFrequency)}Hz` : 'Audio Standby'}
        </AudioIndicator>
      </ThreatLevelIndicator>

      <WaveformDisplay>
        <WaveformBars>
          {generateWaveformBars()}
        </WaveformBars>
      </WaveformDisplay>

      <FeedbackGrid>
        {feedbackModes.map(mode => {
          const IconComponent = mode.icon;
          const isActive = selectedMode === mode.id;
          
          return (
            <FeedbackMode
              key={mode.id}
              $active={isActive}
              onClick={() => setSelectedMode(mode.id)}
            >
              <ModeTitle $active={isActive}>
                <IconComponent />
                {mode.title}
              </ModeTitle>
              <ModeDescription>{mode.description}</ModeDescription>
              {mode.id === 'voice' && (
                <AudioButton 
                  style={{ marginTop: '0.5rem', width: '100%' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    playVoiceAlert();
                  }}
                >
                  <FaBell />
                  Test Voice Alert
                </AudioButton>
              )}
            </FeedbackMode>
          );
        })}
      </FeedbackGrid>
    </AudioFeedbackContainer>
  );
};

export default AdaptiveAudioFeedback;