import React, { useEffect, useRef, useState } from 'react';
import styled, { keyframes, css  } from 'styled-components';

// Audio paths
const NOTIFICATION_SOUND = '/audio/notification.mp3';
const ALERT_SOUND = '/audio/alert.mp3';
const TRANSMITTER_DETECT_SOUND = '/audio/transmitter-detect.mp3';
const AMBIENT_SOUND = '/audio/ambient-background.mp3';
const INTERCOM_BEEP = '/audio/intercom-beep.mp3';

// Preload common sounds
const preloadAudio = (src) => {
  const audio = new Audio();
  audio.src = src;
  return audio;
};

// Singleton for audio manager
let audioManager = null;

class AudioManager {
  constructor() {
    if (audioManager) {
      return audioManager;
    }
    
    this.sounds = {
      notification: preloadAudio(NOTIFICATION_SOUND),
      alert: preloadAudio(ALERT_SOUND),
      transmitterDetect: preloadAudio(TRANSMITTER_DETECT_SOUND),
      ambient: preloadAudio(AMBIENT_SOUND),
      intercomBeep: preloadAudio(INTERCOM_BEEP)
    };
    
    this.playingSounds = new Set();
    this.muted = false;
    
    // Configure ambient sound
    this.sounds.ambient.loop = true;
    this.sounds.ambient.volume = 0.2;
    
    audioManager = this;
  }
  
  play(sound, options = {}) {
    if (this.muted) return;
    
    const { volume = 1.0, loop = false } = options;
    const audioToPlay = this.sounds[sound];
    
    if (!audioToPlay) return;
    
    // Setup audio
    audioToPlay.volume = volume;
    audioToPlay.loop = loop;
    
    // Play the sound
    audioToPlay.currentTime = 0;
    const playPromise = audioToPlay.play();
    
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.error('Error playing audio:', error);
      });
    }
    
    this.playingSounds.add(sound);
    
    // Return stop function
    return () => {
      audioToPlay.pause();
      audioToPlay.currentTime = 0;
      this.playingSounds.delete(sound);
    };
  }
  
  stop(sound) {
    if (!this.sounds[sound]) return;
    
    this.sounds[sound].pause();
    this.sounds[sound].currentTime = 0;
    this.playingSounds.delete(sound);
  }
  
  stopAll() {
    Object.values(this.sounds).forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
    this.playingSounds.clear();
  }
  
  toggleMute() {
    this.muted = !this.muted;
    
    if (this.muted) {
      this.stopAll();
    }
    
    return this.muted;
  }
  
  setMute(muted) {
    if (this.muted === muted) return;
    
    this.muted = muted;
    
    if (muted) {
      this.stopAll();
    }
    
    return this.muted;
  }
  
  isPlaying(sound) {
    return this.playingSounds.has(sound);
  }
}

// Create audio files
export const createAudioFiles = async () => {
  try {
    // Create public/audio directory if it doesn't exist
    const response = await fetch('/api/create-audio-directory', {
      method: 'POST'
    });
    
    if (!response.ok) {
      console.error('Failed to create audio directory');
      return false;
    }
    
    // Create the audio files if they don't exist
    const files = [
      {
        name: 'notification.mp3',
        type: 'notification'
      },
      {
        name: 'alert.mp3',
        type: 'alert'
      },
      {
        name: 'transmitter-detect.mp3',
        type: 'transmitter'
      },
      {
        name: 'ambient-background.mp3',
        type: 'ambient'
      },
      {
        name: 'intercom-beep.mp3',
        type: 'intercom'
      }
    ];
    
    const createFilePromises = files.map(file => 
      fetch('/api/create-audio-file', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(file)
      })
    );
    
    await Promise.all(createFilePromises);
    return true;
  } catch (error) {
    console.error('Error creating audio files:', error);
    return false;
  }
};

export const useAudio = () => {
  const [manager] = useState(() => new AudioManager());
  const [muted, setMuted] = useState(manager.muted);
  
  const play = (sound, options) => {
    return manager.play(sound, options);
  };
  
  const stop = (sound) => {
    manager.stop(sound);
  };
  
  const stopAll = () => {
    manager.stopAll();
  };
  
  const toggleMute = () => {
    const newMuteState = manager.toggleMute();
    setMuted(newMuteState);
    return newMuteState;
  };
  
  const setMuteState = (muteState) => {
    const newMuteState = manager.setMute(muteState);
    setMuted(newMuteState);
    return newMuteState;
  };
  
  const isPlaying = (sound) => {
    return manager.isPlaying(sound);
  };
  
  return {
    play,
    stop,
    stopAll,
    toggleMute,
    setMute: setMuteState,
    isPlaying,
    muted
  };
};

// Animations for audio visualization
const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.05);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0.7;
  }
`;

const flicker = keyframes`
  0% { opacity: 0.4; }
  5% { opacity: 0.5; }
  10% { opacity: 0.6; }
  15% { opacity: 0.85; }
  25% { opacity: 0.5; }
  30% { opacity: 1; }
  35% { opacity: 0.1; }
  40% { opacity: 0.25; }
  45% { opacity: 0.5; }
  60% { opacity: 1; }
  70% { opacity: 0.85; }
  80% { opacity: 0.4; }
  90% { opacity: 0.5; }
  100% { opacity: 1; }
`;

const waveAnimation = keyframes`
  0% { height: 5px; }
  50% { height: 25px; }
  100% { height: 5px; }
`;

// Styled components for audio visualization
const Container = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.3);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  margin: 1rem 0;
  overflow: hidden;
`;

const ControlButton = styled.button`
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
  position: absolute;
  bottom: 10px;
  right: 10px;
  z-index: 10;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    background: var(--accent-color);
  }
`;

const WaveContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 3px;
  width: 100%;
  height: 60px;
  overflow: hidden;
`;

const WaveBar = styled.div`
  flex: 1;
  background: ${props => props.color || 'var(--primary-color)'};
  border-radius: 2px;
  transition: height 0.1s ease;
  height: ${props => (props.$active ? props.height : '3px')};
  opacity: ${props => (props.$active ? '0.8' : '0.3')};
  animation: ${css`${waveAnimation} ${props => props.$speed || '0.5s'} ease-in-out infinite`};
  animation-delay: ${props => props.$delay || '0s'};
`;

const PulseCircle = styled.div`
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--accent-color);
  animation: ${css`${pulse} 2s infinite`};
`;

// Component for animated audio bars
export const AnimatedAudioVisualizer = ({ 
  playing = false, 
  intensity = 0.5,
  bars = 20,
  activeColor = '#FF3B30',
  inactiveColor = 'rgba(255, 59, 48, 0.3)',
  showControls = true,
  onTogglePlay
}) => {
  const [isPlaying, setIsPlaying] = useState(playing);
  const [barHeights, setBarHeights] = useState([]);
  const animationRef = useRef(null);
  
  // Generate initial bar heights
  useEffect(() => {
    const initialHeights = Array.from({ length: bars }, () => Math.floor(Math.random() * 20) + 2);
    setBarHeights(initialHeights);
  }, [bars]);
  
  // Update local playing state when prop changes
  useEffect(() => {
    setIsPlaying(playing);
  }, [playing]);
  
  // Separate effect for animation to avoid dependency issues
  useEffect(() => {
    // Clear any existing animation
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    
    if (isPlaying) {
      // Function for updating bar heights
      const updateBars = () => {
        setBarHeights(prevHeights => 
          prevHeights.map(() => {
            // Generate a height based on intensity
            const maxHeight = 25 + (intensity * 20);
            return Math.floor(Math.random() * maxHeight) + 2;
          })
        );
        
        animationRef.current = requestAnimationFrame(updateBars);
      };
      
      // Start animation
      animationRef.current = requestAnimationFrame(updateBars);
    } else {
      // Reset to low heights when not playing
      setBarHeights(Array.from({ length: bars }, () => Math.floor(Math.random() * 5) + 2));
    }
    
    // Cleanup function
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isPlaying, intensity, bars]);
  
  // Handle toggle play
  const handleTogglePlay = () => {
    const newPlayingState = !isPlaying;
    setIsPlaying(newPlayingState);
    
    if (onTogglePlay) {
      onTogglePlay(newPlayingState);
    }
  };
  
  return (
    <Container>
      <WaveContainer>
        {barHeights.map((height, index) => (
          <WaveBar 
            key={index}
            height={`${height}px`}
            $active={isPlaying}
            color={isPlaying ? activeColor : inactiveColor}
            $speed={`${0.3 + (index % 5) * 0.1}s`}
            $delay={`${(index % 10) * 0.05}s`}
          />
        ))}
      </WaveContainer>
      
      {showControls && (
        <ControlButton onClick={handleTogglePlay}>
          {isPlaying ? '❚❚' : '▶'}
        </ControlButton>
      )}
    </Container>
  );
};

// Component that plays ambient sounds
export const AmbientSoundPlayer = ({ autoPlay = false, volume = 0.2 }) => {
  const { play, stop, muted, toggleMute } = useAudio();
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  
  // Only run this effect when the play state or mute state changes
  useEffect(() => {
    let stopFunc;
    
    if (isPlaying && !muted) {
      stopFunc = play('ambient', { volume, loop: true });
    } else {
      // Make sure to stop audio if not playing or muted
      stop('ambient');
    }
    
    return () => {
      if (stopFunc) stopFunc();
    };
  }, [isPlaying, muted]);
  
  const togglePlay = () => {
    // Update state first, let the effect handle the audio
    setIsPlaying(prevState => !prevState);
  };
  
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <button onClick={togglePlay}>
        {isPlaying ? 'Pause Ambient' : 'Play Ambient'}
      </button>
      <button onClick={toggleMute}>
        {muted ? 'Unmute' : 'Mute'}
      </button>
    </div>
  );
};

// No additional exports needed here since components are already exported individually