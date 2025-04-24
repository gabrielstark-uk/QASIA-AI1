import React, { useEffect, useRef } from 'react';
import WaveSurfer from 'wavesurfer.js';
import styled from 'styled-components';

const WaveformContainer = styled.div`
  width: 100%;
  margin: 1rem 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

const ControlsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
`;

const Button = styled.button`
  background: var(--gradient);
  color: white;
  border: none;
  border-radius: 20px;
  padding: 0.4rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: opacity 0.3s ease;
  
  &:hover {
    opacity: 0.9;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const TimeDisplay = styled.div`
  font-size: 0.8rem;
  color: var(--light-text);
`;

/**
 * Audio Waveform Component
 * @param {Object} props
 * @param {string} props.audioUrl - URL of the audio file to display
 * @param {string} props.waveColor - Color of the waveform (default: #FF3B30)
 * @param {string} props.progressColor - Color of the progress (default: #FF9500)
 */
const AudioWaveform = ({ 
  audioUrl, 
  waveColor = '#FF3B30', 
  progressColor = '#FF9500',
  height = 80,
  showControls = true
}) => {
  const waveformRef = useRef(null);
  const wavesurfer = useRef(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  
  // Format time in mm:ss
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  
  // Initialize WaveSurfer
  useEffect(() => {
    if (waveformRef.current && audioUrl) {
      // Destroy previous instance
      if (wavesurfer.current) {
        wavesurfer.current.destroy();
      }
      
      // Create new WaveSurfer instance
      const ws = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: waveColor,
        progressColor: progressColor,
        height: height,
        barWidth: 2,
        barGap: 1,
        barRadius: 2,
        cursorWidth: 1,
        cursorColor: '#FF3B30',
        responsive: true
      });
      
      // Load audio
      ws.load(audioUrl);
      
      // Set up event handlers
      ws.on('ready', () => {
        wavesurfer.current = ws;
        setDuration(ws.getDuration());
      });
      
      ws.on('audioprocess', () => {
        setCurrentTime(ws.getCurrentTime());
      });
      
      ws.on('play', () => {
        setIsPlaying(true);
      });
      
      ws.on('pause', () => {
        setIsPlaying(false);
      });
      
      ws.on('finish', () => {
        setIsPlaying(false);
      });
      
      // Clean up on unmount
      return () => {
        if (ws) {
          ws.destroy();
        }
      };
    }
  }, [audioUrl, waveColor, progressColor, height]);
  
  // Toggle play/pause
  const togglePlayPause = () => {
    if (wavesurfer.current) {
      wavesurfer.current.playPause();
    }
  };
  
  // Reset to beginning
  const stop = () => {
    if (wavesurfer.current) {
      wavesurfer.current.stop();
    }
  };
  
  return (
    <div>
      <WaveformContainer ref={waveformRef} />
      
      {showControls && (
        <ControlsContainer>
          <Button onClick={togglePlayPause}>
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          
          <TimeDisplay>
            {formatTime(currentTime)} / {formatTime(duration)}
          </TimeDisplay>
          
          <Button onClick={stop} disabled={!isPlaying}>
            Stop
          </Button>
        </ControlsContainer>
      )}
    </div>
  );
};

export default AudioWaveform;