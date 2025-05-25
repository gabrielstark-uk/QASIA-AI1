import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useAudio } from './AudioEffects';

// Keyframes for animations
const pulseKeyframe = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.05);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0.8;
  }
`;

const glowKeyframe = keyframes`
  0% { box-shadow: 0 0 5px var(--primary-color); }
  50% { box-shadow: 0 0 15px var(--primary-color); }
  100% { box-shadow: 0 0 5px var(--primary-color); }
`;

const rippleKeyframe = keyframes`
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
`;

// Styled components
const WaveformContainer = styled.div`
  position: relative;
  width: 100%;
  height: ${props => props.$height || '50px'};
  background: ${props => props.$background || 'rgba(0, 0, 0, 0.2)'};
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: ${props => props.$margin || '8px 0'};
  ${props => props.$active && css`
    animation: ${css`${glowKeyframe} 2s infinite ease-in-out`};
  `}
`;

const BarsContainer = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 100%;
  width: 100%;
  padding: 0 5px;
  gap: 2px;
`;

const AudioBar = styled.div`
  flex: 1;
  height: ${props => props.$height}px;
  background: ${props => props.$color || 'var(--primary-color)'};
  border-radius: 2px;
  transition: height 0.1s ease-out;
`;

const SignalIndicator = styled.div`
  position: absolute;
  top: ${props => props.$top || '5px'};
  right: ${props => props.$right || '5px'};
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${props => {
    switch(props.$status) {
      case 'active': return 'var(--success-color)';
      case 'warning': return 'var(--warning-color)';
      case 'error': return 'var(--error-color)';
      case 'offline': return 'var(--disabled-color)';
      default: return 'var(--primary-color)';
    }
  }};
  ${props => props.$status === 'active' && css`
    animation: ${css`${pulseKeyframe} 2s infinite ease-in-out`};
  `}
`;

const RippleEffect = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: transparent;
  border: 2px solid var(--accent-color);
  transform: translate(-50%, -50%);
  animation: ${css`${rippleKeyframe} 2s infinite ease-out`};
  opacity: 0;
`;

/**
 * Dynamic Audio Waveform visualization component
 */
const AudioWaveform = ({
  samples = 20,
  height = '50px',
  active = false,
  status = 'inactive',
  signalStrength = 0.5,
  playSound = false,
  soundType = 'notification',
  responsiveAnimation = false,
  background = 'rgba(0, 0, 0, 0.2)',
  margin = '8px 0',
  onTogglePlay,
  showRipple = false
}) => {
  const [barHeights, setBarHeights] = useState([]);
  const [isPlaying, setIsPlaying] = useState(active);
  const animationFrame = useRef(null);
  const audioContext = useRef(null);
  const analyserNode = useRef(null);
  const { play, stop } = useAudio();
  
  // Initialize audio system
  useEffect(() => {
    // Create random initial heights for bars
    const initialHeights = Array.from({ length: samples }, () => 
      Math.floor(Math.random() * (signalStrength * 30) + 5)
    );
    setBarHeights(initialHeights);
    
    // Set up Audio Context for responsive animation if needed
    if (responsiveAnimation && window.AudioContext) {
      try {
        audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
        analyserNode.current = audioContext.current.createAnalyser();
        analyserNode.current.fftSize = 128;
      } catch (error) {
        console.error('Error setting up AudioContext:', error);
      }
    }
    
    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
      
      if (audioContext.current && audioContext.current.state !== 'closed') {
        try {
          audioContext.current.close();
        } catch (error) {
          console.error('Error closing AudioContext:', error);
        }
      }
    };
  }, [samples, signalStrength, responsiveAnimation]);
  
  // Manage playing state and play sounds if needed
  useEffect(() => {
    setIsPlaying(active);
    
    // Play sound if requested
    if (active && playSound) {
      play(soundType, { volume: Math.min(signalStrength + 0.2, 1.0) });
    }
    
    // Start or stop animations based on active state
    if (active) {
      startAnimation();
    } else {
      // Reset to minimal heights when inactive
      setBarHeights(prev => 
        prev.map(() => Math.floor(Math.random() * 5) + 3)
      );
      
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    }
    
    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [active, playSound, soundType, signalStrength, play]);
  
  // Animation function for updating bar heights
  const startAnimation = () => {
    const updateBars = () => {
      // Non-responsive animation (random heights)
      if (!responsiveAnimation || !analyserNode.current) {
        const maxHeight = 40 * signalStrength; // Max height based on signal strength
        
        setBarHeights(prev => 
          prev.map(() => Math.floor(Math.random() * maxHeight) + 5)
        );
      } 
      // Responsive animation based on audio data
      else {
        const bufferLength = analyserNode.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserNode.current.getByteFrequencyData(dataArray);
        
        // Map the frequency data to bar heights
        const newHeights = Array.from({ length: samples }, (_, i) => {
          const dataIndex = Math.floor(i * (bufferLength / samples));
          const value = dataArray[dataIndex] || 0;
          return Math.max(3, (value / 255) * 40 * signalStrength);
        });
        
        setBarHeights(newHeights);
      }
      
      animationFrame.current = requestAnimationFrame(updateBars);
    };
    
    updateBars();
  };
  
  // Handle manual play toggle
  const handleClick = () => {
    const newPlayingState = !isPlaying;
    setIsPlaying(newPlayingState);
    
    if (onTogglePlay) {
      onTogglePlay(newPlayingState);
    }
    
    if (newPlayingState) {
      play(soundType, { volume: 0.3 });
      startAnimation();
    } else {
      stop(soundType);
      
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
      
      // Reset to static height
      setBarHeights(prev => 
        prev.map(() => Math.floor(Math.random() * 5) + 3)
      );
    }
  };
  
  // Generate colors based on signal strength and status
  const getBarColor = (index) => {
    if (status === 'offline') return 'var(--disabled-color)';
    
    if (active) {
      const intensity = (index / samples) * 100;
      
      if (signalStrength > 0.8) {
        return `rgba(255, ${30 + intensity}, ${30 + intensity}, 0.9)`;
      } else if (signalStrength > 0.5) {
        return `rgba(${180 + intensity}, ${90 + intensity}, 30, 0.9)`;
      } else {
        return `rgba(${100 + intensity}, ${30 + intensity}, ${30 + intensity}, 0.9)`;
      }
    }
    
    return 'rgba(120, 120, 120, 0.4)';
  };
  
  return (
    <WaveformContainer 
      $height={height} 
      $active={active}
      $background={background}
      $margin={margin}
      onClick={handleClick}
    >
      <BarsContainer>
        {barHeights.map((height, index) => (
          <AudioBar 
            key={index} 
            $height={active ? height : Math.min(height, 5)} 
            $color={getBarColor(index)}
          />
        ))}
      </BarsContainer>
      
      <SignalIndicator $status={status} />
      
      {showRipple && active && <RippleEffect />}
    </WaveformContainer>
  );
};

export default AudioWaveform;