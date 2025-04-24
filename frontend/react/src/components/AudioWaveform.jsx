import React, { useEffect, useRef, useState } from 'react';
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
 * @param {boolean} props.isRecording - Whether real-time recording visualization is active
 */
const AudioWaveform = ({ 
  audioUrl, 
  waveColor = '#FF3B30', 
  progressColor = '#FF9500',
  height = 80,
  showControls = true,
  isRecording = false
}) => {
  const waveformRef = useRef(null);
  const wavesurfer = useRef(null);
  const mediaStreamRef = useRef(null);
  const animationRef = useRef(null);
  const analyserRef = useRef(null);
  const audioContextRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [microphoneActive, setMicrophoneActive] = useState(false);
  
  // Format time in mm:ss
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  
  // Initialize WaveSurfer for audio file visualization
  useEffect(() => {
    if (waveformRef.current && audioUrl && !isRecording) {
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
  }, [audioUrl, waveColor, progressColor, height, isRecording]);
  
  // Initialize real-time visualization with microphone
  useEffect(() => {
    if (waveformRef.current && isRecording) {
      // Clean up any existing WaveSurfer instance
      if (wavesurfer.current) {
        wavesurfer.current.destroy();
        wavesurfer.current = null;
      }
      
      // Stop any existing microphone connection
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
      
      // Cancel any animation frames
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      // Draw the real-time waveform visualization
      const drawWaveform = () => {
        const canvas = waveformRef.current.querySelector('canvas');
        const ctx = canvas?.getContext('2d');
        
        if (ctx && analyserRef.current) {
          const analyser = analyserRef.current;
          const bufferLength = analyser.frequencyBinCount;
          const dataArray = new Uint8Array(bufferLength);
          
          analyser.getByteTimeDomainData(dataArray);
          
          // Clear canvas
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          
          // Set line style
          ctx.lineWidth = 2;
          ctx.strokeStyle = waveColor;
          ctx.beginPath();
          
          const sliceWidth = canvas.width / bufferLength;
          let x = 0;
          
          for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 128.0;
            const y = (v * canvas.height) / 2;
            
            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
            
            x += sliceWidth;
          }
          
          ctx.lineTo(canvas.width, canvas.height / 2);
          ctx.stroke();
        }
        
        animationRef.current = requestAnimationFrame(drawWaveform);
      };
      
      // Set up canvas for visualization
      const setupCanvas = () => {
        const canvas = document.createElement('canvas');
        canvas.width = waveformRef.current.clientWidth;
        canvas.height = height;
        
        // Clear any existing canvas
        while (waveformRef.current.firstChild) {
          waveformRef.current.removeChild(waveformRef.current.firstChild);
        }
        
        waveformRef.current.appendChild(canvas);
      };
      
      // Initialize audio context and connect to microphone
      const initMicrophone = async () => {
        try {
          // Create audio context
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          audioContextRef.current = new AudioContext();
          
          // Get microphone access
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaStreamRef.current = stream;
          
          // Create analyzer
          const analyser = audioContextRef.current.createAnalyser();
          analyser.fftSize = 2048;
          analyserRef.current = analyser;
          
          // Connect source
          const source = audioContextRef.current.createMediaStreamSource(stream);
          source.connect(analyser);
          
          // Set up canvas and start drawing
          setupCanvas();
          drawWaveform();
          
          setMicrophoneActive(true);
        } catch (err) {
          console.error('Error accessing microphone:', err);
          setMicrophoneActive(false);
        }
      };
      
      // Start microphone and visualization
      initMicrophone();
      
      // Cleanup on unmount or when recording stops
      return () => {
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach(track => track.stop());
        }
        
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }
        
        setMicrophoneActive(false);
      };
    }
  }, [isRecording, waveColor, height]);
  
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