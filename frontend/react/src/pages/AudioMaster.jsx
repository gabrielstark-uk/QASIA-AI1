import React, { useState, useRef, useCallback } from 'react';
import styled from 'styled-components';
import { FaUpload, FaPlay, FaPause, FaDownload, FaVolumeUp, FaMicrophone, FaEye, FaCog } from 'react-icons/fa';

const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%);
  padding: 2rem;
  color: white;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #00FFFF, #FFD700);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 800px;
  margin: 0 auto;
`;

const ControlGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const ControlPanel = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 15px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 255, 255, 0.6);
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.2);
  }
`;

const PanelTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #00FFFF;
`;

const FileUploadArea = styled.div`
  border: 2px dashed rgba(0, 255, 255, 0.5);
  border-radius: 10px;
  padding: 2rem;
  text-align: center;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00FFFF;
    background: rgba(0, 255, 255, 0.1);
  }

  &.dragover {
    border-color: #FFD700;
    background: rgba(255, 215, 0, 0.1);
  }
`;

const Button = styled.button`
  background: linear-gradient(45deg, #00FFFF, #0080FF);
  border: none;
  border-radius: 8px;
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 255, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const AudioControls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 1rem 0;
`;

const Slider = styled.input`
  width: 100%;
  margin: 1rem 0;
  -webkit-appearance: none;
  appearance: none;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  outline: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    background: #00FFFF;
    border-radius: 50%;
    cursor: pointer;
  }
`;

const SliderLabel = styled.label`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
`;

const StatusMessage = styled.div`
  padding: 1rem;
  border-radius: 8px;
  margin: 1rem 0;
  background: ${props => 
    props.type === 'error' ? 'rgba(255, 0, 0, 0.2)' :
    props.type === 'success' ? 'rgba(0, 255, 0, 0.2)' :
    'rgba(0, 255, 255, 0.2)'
  };
  border: 1px solid ${props => 
    props.type === 'error' ? 'rgba(255, 0, 0, 0.5)' :
    props.type === 'success' ? 'rgba(0, 255, 0, 0.5)' :
    'rgba(0, 255, 255, 0.5)'
  };
`;

const AudioMaster = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedAudio, setProcessedAudio] = useState(null);
  const [amplification, setAmplification] = useState(2.0);
  const [noiseReduction, setNoiseReduction] = useState(0.7);
  const [statusMessage, setStatusMessage] = useState(null);
  
  const fileInputRef = useRef(null);
  const audioRef = useRef(null);

  const handleFileUpload = useCallback((file) => {
    if (file && file.type.startsWith('audio/')) {
      setUploadedFile(file);
      setStatusMessage({ type: 'success', text: `Audio file "${file.name}" loaded successfully` });
      
      // Create audio URL for playback
      const audioUrl = URL.createObjectURL(file);
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
      }
    } else {
      setStatusMessage({ type: 'error', text: 'Please upload a valid audio file' });
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const processAudio = async () => {
    if (!uploadedFile) {
      setStatusMessage({ type: 'error', text: 'Please upload an audio file first' });
      return;
    }

    setIsProcessing(true);
    setStatusMessage({ type: 'info', text: 'Processing audio with quantum enhancement algorithms...' });

    try {
      const formData = new FormData();
      formData.append('audio', uploadedFile);
      formData.append('amplification', amplification);
      formData.append('noise_reduction', noiseReduction);

      const response = await fetch('/api/audio/process', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const blob = await response.blob();
        const processedUrl = URL.createObjectURL(blob);
        setProcessedAudio(processedUrl);
        setStatusMessage({ type: 'success', text: 'Audio processing completed successfully' });
      } else {
        throw new Error('Audio processing failed');
      }
    } catch (error) {
      setStatusMessage({ type: 'error', text: 'Audio processing failed. Please try again.' });
    } finally {
      setIsProcessing(false);
    }
  };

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

  const downloadProcessed = () => {
    if (processedAudio) {
      const link = document.createElement('a');
      link.href = processedAudio;
      link.download = 'processed_audio.wav';
      link.click();
    }
  };

  return (
    <PageContainer>
      <Header>
        <Title>Audio Master Control</Title>
        <Subtitle>
          Advanced quantum audio processing with military-grade voice enhancement, 
          noise reduction, and spatial audio capabilities
        </Subtitle>
      </Header>

      <ControlGrid>
        {/* File Upload Panel */}
        <ControlPanel>
          <PanelTitle>
            <FaUpload /> Audio Input
          </PanelTitle>
          
          <FileUploadArea
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <FaUpload size={48} style={{ color: '#00FFFF', marginBottom: '1rem' }} />
            <p>Drop audio files here or click to browse</p>
            <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>
              Supports: MP3, WAV, M4A, FLAC, OGG
            </p>
          </FileUploadArea>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={(e) => handleFileUpload(e.target.files[0])}
            style={{ display: 'none' }}
          />

          {uploadedFile && (
            <div style={{ padding: '1rem', background: 'rgba(0, 255, 255, 0.1)', borderRadius: '8px' }}>
              <strong>Loaded: </strong>{uploadedFile.name}
              <br />
              <small>Size: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</small>
            </div>
          )}
        </ControlPanel>

        {/* Audio Controls Panel */}
        <ControlPanel>
          <PanelTitle>
            <FaVolumeUp /> Audio Controls
          </PanelTitle>

          <audio ref={audioRef} style={{ width: '100%', marginBottom: '1rem' }} controls />

          <AudioControls>
            <Button onClick={togglePlayback} disabled={!uploadedFile}>
              {isPlaying ? <FaPause /> : <FaPlay />}
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
          </AudioControls>

          <SliderLabel>
            <span>Voice Amplification</span>
            <span>{amplification.toFixed(1)}x</span>
          </SliderLabel>
          <Slider
            type="range"
            min="1"
            max="5"
            step="0.1"
            value={amplification}
            onChange={(e) => setAmplification(parseFloat(e.target.value))}
          />

          <SliderLabel>
            <span>Noise Reduction</span>
            <span>{(noiseReduction * 100).toFixed(0)}%</span>
          </SliderLabel>
          <Slider
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={noiseReduction}
            onChange={(e) => setNoiseReduction(parseFloat(e.target.value))}
          />
        </ControlPanel>

        {/* Processing Panel */}
        <ControlPanel>
          <PanelTitle>
            <FaCog /> Audio Processing
          </PanelTitle>

          <AudioControls>
            <Button onClick={processAudio} disabled={!uploadedFile || isProcessing}>
              <FaMicrophone />
              {isProcessing ? 'Processing...' : 'Enhance Audio'}
            </Button>

            {processedAudio && (
              <Button onClick={downloadProcessed}>
                <FaDownload />
                Download Enhanced
              </Button>
            )}
          </AudioControls>

          <div style={{ marginTop: '1rem' }}>
            <h4 style={{ color: '#FFD700', marginBottom: '0.5rem' }}>Enhancement Features:</h4>
            <ul style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              <li>Quantum voice isolation and amplification</li>
              <li>Advanced spectral noise reduction</li>
              <li>Distant voice recovery algorithms</li>
              <li>Real-time frequency analysis</li>
              <li>Professional studio-quality output</li>
            </ul>
          </div>
        </ControlPanel>

        {/* Analysis Panel */}
        <ControlPanel>
          <PanelTitle>
            <FaEye /> Audio Analysis
          </PanelTitle>

          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', marginBottom: '1rem' }}>
              Real-time audio spectrum analysis will appear here during processing
            </p>
            
            <div style={{ 
              height: '120px', 
              background: 'rgba(0, 0, 0, 0.3)', 
              border: '1px solid rgba(0, 255, 255, 0.3)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                Frequency Spectrum Visualization
              </span>
            </div>
          </div>
        </ControlPanel>
      </ControlGrid>

      {statusMessage && (
        <StatusMessage type={statusMessage.type}>
          {statusMessage.text}
        </StatusMessage>
      )}
    </PageContainer>
  );
};

export default AudioMaster;