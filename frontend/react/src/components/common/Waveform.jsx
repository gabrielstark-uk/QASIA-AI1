import React, { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';

const Waveform = ({
  audioUrl,
  height = 128,
  waveColor = 'rgba(255, 59, 48, 0.8)',
  progressColor = 'rgba(255, 59, 48, 0.3)',
  backgroundColor = 'transparent',
  barWidth = 2,
  barGap = 1,
  cursorColor = 'rgba(255, 59, 48, 0.5)',
  showPlayButton = true,
  showTime = true,
  onReady = () => {}
}) => {
  const containerRef = useRef(null);
  const wavesurferRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  // Initialize wavesurfer
  useEffect(() => {
    if (containerRef.current && audioUrl) {
      // Destroy previous instance if exists
      if (wavesurferRef.current) {
        wavesurferRef.current.destroy();
      }
      
      // Create new instance
      const wavesurfer = WaveSurfer.create({
        container: containerRef.current,
        height: height,
        waveColor: waveColor,
        progressColor: progressColor,
        backgroundColor: backgroundColor,
        barWidth: barWidth,
        barGap: barGap,
        cursorColor: cursorColor,
        normalize: true,
        responsive: true,
        fillParent: true,
      });
      
      // Load audio
      wavesurfer.load(audioUrl);
      
      // Set reference
      wavesurferRef.current = wavesurfer;
      
      // Event handlers
      wavesurfer.on('ready', () => {
        setDuration(wavesurfer.getDuration());
        onReady(wavesurfer);
      });
      
      wavesurfer.on('audioprocess', () => {
        setCurrentTime(wavesurfer.getCurrentTime());
      });
      
      wavesurfer.on('seek', () => {
        setCurrentTime(wavesurfer.getCurrentTime());
      });
      
      wavesurfer.on('play', () => {
        setIsPlaying(true);
      });
      
      wavesurfer.on('pause', () => {
        setIsPlaying(false);
      });
      
      // Cleanup on unmount
      return () => {
        if (wavesurferRef.current) {
          wavesurferRef.current.destroy();
        }
      };
    }
  }, [audioUrl, height, waveColor, progressColor, backgroundColor, barWidth, barGap, cursorColor, onReady]);
  
  // Toggle play/pause
  const togglePlayPause = () => {
    if (wavesurferRef.current) {
      wavesurferRef.current.playPause();
    }
  };
  
  // Format time (seconds to MM:SS)
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '00:00';
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div ref={containerRef} style={{ width: '100%' }} />
      
      {showPlayButton && (
        <button
          onClick={togglePlayPause}
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '8px',
            background: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            zIndex: 10
          }}
        >
          {isPlaying ? (
            <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="3" height="10" fill="white" />
              <rect x="7" y="2" width="3" height="10" fill="white" />
            </svg>
          ) : (
            <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 7L2 12V2L10 7Z" fill="white" />
            </svg>
          )}
        </button>
      )}
      
      {showTime && (
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            background: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '0.8rem',
            zIndex: 10
          }}
        >
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      )}
    </div>
  );
};

export default Waveform;