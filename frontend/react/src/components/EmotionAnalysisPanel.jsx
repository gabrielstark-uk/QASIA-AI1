import React, { useState, useRef } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { useDropzone } from 'react-dropzone';
import { FiUpload, FiPlay, FiPause, FiPlayCircle } from 'react-icons/fi';

// Animations
const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(255, 51, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0);
  }
`;

const spinAnimation = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

// Styled Components
const PanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const PanelHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  
  h2 {
    font-size: 1.5rem;
    background: linear-gradient(90deg, #FF3366, #FF9500);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0;
  }
`;

const DropzoneContainer = styled.div`
  border: 2px dashed ${props => props.$isDragActive ? '#FF3366' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 10px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.$isDragActive ? 'rgba(255, 51, 102, 0.1)' : 'transparent'};
  
  &:hover {
    border-color: #FF3366;
    background: rgba(255, 51, 102, 0.05);
  }
`;

const UploadIcon = styled(FiUpload)`
  font-size: 2.5rem;
  color: ${props => props.$isDragActive ? '#FF3366' : 'rgba(255, 255, 255, 0.6)'};
  margin-bottom: 1rem;
`;

const DropzoneText = styled.p`
  color: ${props => props.$isDragActive ? '#FF3366' : 'rgba(255, 255, 255, 0.6)'};
  font-size: 1rem;
  margin: 0.5rem 0;
`;

const FileInfo = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  svg {
    font-size: 1.5rem;
    color: #FF3366;
    margin-right: 1rem;
  }
`;

const FileDetails = styled.div`
  flex: 1;
  
  p {
    margin: 0;
    
    &:first-child {
      font-weight: 600;
      color: #FFFFFF;
    }
    
    &:last-child {
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.6);
      margin-top: 0.3rem;
    }
  }
`;

const AudioPlayerContainer = styled.div`
  margin-top: 1rem;
`;

const AudioControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
`;

const PlayButton = styled.button`
  background: linear-gradient(135deg, #FF3366, #FF0033);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  transition: all 0.3s ease;
  animation: ${css`${pulseAnimation} 2s infinite`};
  
  &:hover {
    transform: scale(1.05);
  }
  
  svg {
    font-size: 1.2rem;
  }
`;

const ProgressContainer = styled.div`
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
`;

const Progress = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  width: ${props => props.$progress}%;
  border-radius: 4px;
  transition: width 0.1s ease;
`;

const TimeInfo = styled.div`
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
  min-width: 80px;
  text-align: right;
`;

const AnalyzeButton = styled.button`
  background: linear-gradient(135deg, #FF3366, #FF9500);
  color: white;
  border: none;
  padding: 0.8rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 15px rgba(255, 51, 102, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid #FFFFFF;
  border-radius: 50%;
  animation: ${css`${spinAnimation} 0.8s linear infinite`};
`;

const InstructionText = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
  line-height: 1.5;
  margin-top: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  padding: 1rem;
  border-radius: 8px;
  border-left: 3px solid #FF3366;
`;

// Format time (seconds) to MM:SS
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const EmotionAnalysisPanel = ({ onFileUpload, onAnalyze, analyzing, audioFile }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  
  // File dropzone handler
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'audio/*': ['.mp3', '.wav', '.m4a', '.aac', '.flac']
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        onFileUpload(acceptedFiles[0]);
        
        // Reset audio player states
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
      }
    }
  });
  
  // Handle audio player controls
  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  // Handle audio time update
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };
  
  // Handle audio metadata loaded
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };
  
  // Handle audio ended
  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };
  
  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  // Calculate progress percentage
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  
  return (
    <PanelContainer>
      <PanelHeader>
        <h2>Audio Emotion Analysis</h2>
      </PanelHeader>
      
      {!audioFile ? (
        <DropzoneContainer {...getRootProps()} $isDragActive={isDragActive}>
          <input {...getInputProps()} />
          <UploadIcon $isDragActive={isDragActive} />
          <DropzoneText $isDragActive={isDragActive}>
            <strong>Drag & drop</strong> an audio file here, or <strong>click</strong> to select a file
          </DropzoneText>
          <DropzoneText $isDragActive={isDragActive} style={{ fontSize: '0.9rem' }}>
            Supported formats: MP3, WAV, M4A, AAC, FLAC
          </DropzoneText>
        </DropzoneContainer>
      ) : (
        <>
          <FileInfo>
            <FiPlayCircle />
            <FileDetails>
              <p>{audioFile.name}</p>
              <p>{formatFileSize(audioFile.size)}</p>
            </FileDetails>
          </FileInfo>
          
          <AudioPlayerContainer>
            <audio 
              ref={audioRef}
              src={URL.createObjectURL(audioFile)}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleEnded}
            />
            
            <AudioControls>
              <PlayButton onClick={togglePlayback}>
                {isPlaying ? <FiPause /> : <FiPlay />}
              </PlayButton>
              
              <ProgressContainer>
                <Progress $progress={progressPercentage} />
              </ProgressContainer>
              
              <TimeInfo>
                {formatTime(currentTime)} / {formatTime(duration)}
              </TimeInfo>
            </AudioControls>
          </AudioPlayerContainer>
          
          <AnalyzeButton onClick={onAnalyze} disabled={analyzing}>
            {analyzing ? (
              <>
                <Spinner />
                Analyzing...
              </>
            ) : (
              'Analyze Emotions'
            )}
          </AnalyzeButton>
          
          <InstructionText>
            Click the Analyze button to process your audio and detect emotions. For best results, use clear
            audio with minimal background noise. The analysis works best with spoken content containing emotional expression.
          </InstructionText>
        </>
      )}
    </PanelContainer>
  );
};

export default EmotionAnalysisPanel;