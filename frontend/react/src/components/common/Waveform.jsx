import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import WaveSurfer from 'wavesurfer.js';

const WaveformContainer = styled.div`
  width: 100%;
  position: relative;
`;

const StyledWaveform = styled.div`
  width: 100%;
  height: ${props => props.height}px;
  overflow: hidden;
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 0.5rem;
`;

const Button = styled.button`
  background: ${props => props.isPrimary ? 'var(--color-primary)' : 'transparent'};
  color: ${props => props.isPrimary ? 'white' : 'var(--color-text-light)'};
  border: ${props => props.isPrimary ? 'none' : '1px solid rgba(255, 255, 255, 0.2)'};
  border-radius: 4px;
  padding: 0.35rem 0.75rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: ${props => props.isPrimary ? 'var(--color-primary-dark)' : 'rgba(255, 255, 255, 0.1)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Duration = styled.div`
  color: var(--color-text-light-secondary);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
`;

const Waveform = ({ 
  audioUrl,
  height = 80, 
  waveColor = 'rgba(255, 255, 255, 0.5)', 
  progressColor = 'rgba(255, 59, 48, 0.8)', 
  backgroundColor = 'transparent',
  barWidth = 2,
  barGap = 1,
  showControls = true,
  onReady = () => {},
}) => {
  const waveformRef = useRef(null);
  const wavesurfer = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  // Initialize wavesurfer
  useEffect(() => {
    if (waveformRef.current && audioUrl) {
      // Initialize WaveSurfer
      const options = {
        container: waveformRef.current,
        waveColor: waveColor,
        progressColor: progressColor,
        backgroundColor: backgroundColor,
        height: height,
        barWidth: barWidth,
        barGap: barGap,
        cursorWidth: 1,
        cursorColor: 'rgba(255, 255, 255, 0.5)',
        normalize: true,
        responsive: true,
      };
      
      // Create WaveSurfer instance
      wavesurfer.current = WaveSurfer.create(options);
      
      // Load audio file
      wavesurfer.current.load(audioUrl);
      
      // Add event listeners
      wavesurfer.current.on('ready', () => {
        const audioLength = wavesurfer.current.getDuration();
        setDuration(audioLength);
        onReady(wavesurfer.current);
      });
      
      wavesurfer.current.on('play', () => {
        setIsPlaying(true);
      });
      
      wavesurfer.current.on('pause', () => {
        setIsPlaying(false);
      });
      
      wavesurfer.current.on('audioprocess', (currentTime) => {
        setCurrentTime(currentTime);
      });
      
      // Clean up
      return () => {
        if (wavesurfer.current) {
          wavesurfer.current.destroy();
        }
      };
    }
  }, [audioUrl, height, waveColor, progressColor, backgroundColor, barWidth, barGap, onReady]);
  
  const handlePlayPause = () => {
    if (wavesurfer.current) {
      wavesurfer.current.playPause();
    }
  };
  
  const handleStop = () => {
    if (wavesurfer.current) {
      wavesurfer.current.stop();
      setIsPlaying(false);
    }
  };
  
  // Format time (seconds) to MM:SS format
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '00:00';
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  return (
    <WaveformContainer>
      <StyledWaveform height={height} ref={waveformRef} />
      
      {showControls && (
        <Controls>
          <Button onClick={handlePlayPause} isPrimary>
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          
          <Button onClick={handleStop} disabled={!isPlaying}>
            Stop
          </Button>
          
          <Duration>
            {formatTime(currentTime)} / {formatTime(duration)}
          </Duration>
        </Controls>
      )}
    </WaveformContainer>
  );
};

export default Waveform;