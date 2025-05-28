import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { audioApi } from '../api/audioApi';
import AudioWaveform from '../components/AudioWaveform';
import PresetManager from '../components/PresetManager';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  max-width: 1600px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageHeader = styled.div`
  text-align: center;
  padding: 2rem 0;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border-radius: 16px;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(59, 130, 246, 0.3);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #fbbf24 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.h3`
  font-weight: 400;
  color: #86868b;
  margin-bottom: 0;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
`;

const UploadZone = styled.div`
  border: 2px dashed ${props => props.isDragActive ? '#3b82f6' : 'rgba(59, 130, 246, 0.3)'};
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.isDragActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent'};
  
  &:hover {
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.05);
  }
  
  input {
    display: none;
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 0.6rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
    background: linear-gradient(135deg, #2563eb, #7c3aed);
  }
  
  &:disabled {
    background: rgba(100, 116, 139, 0.5);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const SliderContainer = styled.div`
  margin-bottom: 1.5rem;
`;

const SliderLabel = styled.label`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  
  span {
    font-weight: 500;
    color: var(--primary-color);
  }
`;

const Slider = styled.input`
  -webkit-appearance: none;
  width: 100%;
  height: 8px;
  border-radius: 5px;
  background: #e1e1e1;
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--primary-color);
    cursor: pointer;
  }
  
  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--primary-color);
    cursor: pointer;
    border: none;
  }
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  color: white;
  
  h3 {
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    margin: 0;
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.8);
  }
`;

const ProgressContainer = styled.div`
  width: 80%;
  max-width: 400px;
  margin-top: 1rem;
`;

const ProgressBar = styled.div`
  height: 8px;
  background: #e1e1e1;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #FF3B30, #FF9500);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const ResultsContainer = styled.div`
  margin-top: 2rem;
  
  h2 {
    text-align: center;
    margin-bottom: 1.5rem;
  }
`;

const DownloadButton = styled.a`
  display: inline-block;
  background: linear-gradient(90deg, #FF3B30, #FF9500);
  color: white;
  text-decoration: none;
  border-radius: 50px;
  padding: 0.6rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  margin-top: 1rem;
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
`;

const VoiceEnhancement = () => {
  const navigate = useNavigate();
  const [supportedFormats, setSupportedFormats] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [originalAudioUrl, setOriginalAudioUrl] = useState(null);
  const [enhancedAudioUrl, setEnhancedAudioUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);
  
  // Processing parameters
  const [voiceThreshold, setVoiceThreshold] = useState(0.5);
  const [amplificationFactor, setAmplificationFactor] = useState(2.0);
  const [noiseReduction, setNoiseReduction] = useState(0.7);
  const [distantFocus, setDistantFocus] = useState(0.7);
  const [modelType, setModelType] = useState('advanced');
  
  // Get supported formats on component mount
  useEffect(() => {
    const fetchFormats = async () => {
      try {
        const formats = await audioApi.getFormats();
        setSupportedFormats(formats);
      } catch (error) {
        console.error('Error fetching formats:', error);
      }
    };
    
    fetchFormats();
  }, []);
  
  // Format list of supported formats for display
  const formatsString = supportedFormats.length > 0 
    ? supportedFormats.map(fmt => `.${fmt}`).join(', ')
    : 'Loading supported formats...';
  
  // Handle drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };
  
  const handleDragLeave = () => {
    setIsDragActive(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };
  
  // Handle file selection
  const handleFileSelection = (file) => {
    // Check if file format is supported
    const fileExtension = file.name.split('.').pop().toLowerCase();
    if (supportedFormats.includes(fileExtension)) {
      setSelectedFile(file);
      setShowResults(false);
      setEnhancedAudioUrl(null);
    } else {
      alert(`Unsupported file format. Please select one of: ${formatsString}`);
    }
  };
  
  // Handle file upload
  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setIsLoading(true);
    setLoadingStep('Uploading and converting file...');
    setProgress(10);
    
    try {
      // Upload file
      const result = await audioApi.uploadFile(selectedFile);
      setSessionId(result.session_id);
      
      setLoadingStep('Processing audio...');
      setProgress(40);
      
      // Get preview URL
      const previewUrl = audioApi.getPreviewUrl(result.session_id);
      setOriginalAudioUrl(previewUrl);
      
      setProgress(70);
      setIsLoading(false);
    } catch (error) {
      console.error('Error uploading file:', error);
      setIsLoading(false);
      alert('Error uploading file. Please try again.');
    }
  };
  
  // Handle audio enhancement
  const handleEnhance = async () => {
    if (!sessionId) return;
    
    setIsLoading(true);
    setLoadingStep('Enhancing audio with AI algorithms...');
    setProgress(20);
    
    try {
      // Process audio
      const params = {
        session_id: sessionId,
        voice_threshold: voiceThreshold,
        amplification_factor: amplificationFactor,
        noise_reduction: noiseReduction,
        distant_focus: distantFocus,
        model_type: modelType
      };
      
      await new Promise(resolve => {
        // Simulate step progression
        const interval = setInterval(() => {
          setProgress(prev => {
            if (prev >= 90) {
              clearInterval(interval);
              return 90;
            }
            return prev + 10;
          });
        }, 500);
        
        setTimeout(() => {
          clearInterval(interval);
          resolve();
        }, 3000);
      });
      
      const result = await audioApi.enhanceAudio(params);
      
      setProgress(100);
      setLoadingStep('Enhancement complete!');
      
      // Get enhanced audio URL
      const enhancedUrl = audioApi.getEnhancedUrl(sessionId);
      setEnhancedAudioUrl(enhancedUrl);
      
      setShowResults(true);
      
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error enhancing audio:', error);
      setIsLoading(false);
      alert('Error enhancing audio. Please try again.');
    }
  };
  
  // Current settings object for preset handling
  const getCurrentSettings = () => {
    return {
      voice_threshold: voiceThreshold,
      amplification_factor: amplificationFactor,
      noise_reduction: noiseReduction,
      distant_focus: distantFocus,
      model_type: modelType
    };
  };
  
  // Handle loading a preset
  const handlePresetLoad = (settings) => {
    if (!settings) return;
    
    // Apply settings from the preset
    if (settings.voice_threshold !== undefined) setVoiceThreshold(settings.voice_threshold);
    if (settings.amplification_factor !== undefined) setAmplificationFactor(settings.amplification_factor);
    if (settings.noise_reduction !== undefined) setNoiseReduction(settings.noise_reduction);
    if (settings.distant_focus !== undefined) setDistantFocus(settings.distant_focus);
    if (settings.model_type !== undefined) setModelType(settings.model_type);
  };
  
  return (
    <Container>
      <PageHeader>
        <Title>Voice Enhancement</Title>
        <Subtitle>Unprecedented Distant Voice Detection & Amplification</Subtitle>
      </PageHeader>
      
      {/* Preset Manager */}
      {sessionId && (
        <PresetManager 
          presetType="voice_enhancement" 
          currentSettings={getCurrentSettings()}
          onPresetLoad={handlePresetLoad}
        />
      )}
      
      <ContentGrid>
        <div>
          <Card>
            <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Upload Audio</h3>
            <p style={{ marginBottom: '1rem' }}>
              Upload your audio or video file to begin voice enhancement
            </p>
            
            <p style={{ fontSize: '0.9rem', color: '#86868b', marginBottom: '1rem' }}>
              Supported formats: {formatsString}
            </p>
            
            <UploadZone
              isDragActive={isDragActive}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <input
                id="fileInput"
                type="file"
                accept={supportedFormats.map(fmt => `.${fmt}`).join(',')}
                onChange={(e) => handleFileSelection(e.target.files[0])}
              />
              
              {selectedFile ? (
                <div>
                  <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Selected file:</p>
                  <p>{selectedFile.name}</p>
                </div>
              ) : (
                <div>
                  <p>Drag & drop your audio file here</p>
                  <p style={{ fontSize: '0.9rem', color: '#86868b', marginTop: '0.5rem' }}>
                    or click to browse files
                  </p>
                </div>
              )}
            </UploadZone>
            
            <div style={{ textAlign: 'center' }}>
              <Button 
                onClick={handleUpload}
                disabled={!selectedFile}
              >
                Upload & Convert
              </Button>
            </div>
          </Card>
          
          {originalAudioUrl && (
            <Card>
              <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Original Audio</h3>
              <AudioWaveform 
                audioUrl={originalAudioUrl} 
                waveColor="#FF3B30"
                progressColor="#FF9500"
              />
            </Card>
          )}
        </div>
        
        <div>
          <Card>
            <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Enhancement Controls</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              Professional audio processing controls
            </p>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <SliderLabel>
                <div style={{ color: '#FF3B30', fontWeight: 'bold' }}>Voice Detection Model</div>
                <span>{modelType}</span>
              </SliderLabel>
              <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
                <div>ML Model Type</div>
                <div>Choose the AI model to detect voices</div>
              </SliderLabel>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                <select 
                  value={modelType}
                  onChange={(e) => setModelType(e.target.value)}
                  disabled={!sessionId}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    background: 'white',
                    color: '#333',
                    fontSize: '1rem'
                  }}
                >
                  <option value="basic">Basic (Statistical)</option>
                  <option value="cnn">CNN (Deep Learning)</option>
                  <option value="transformer">Transformer (Advanced Technology)</option>
                  <option value="advanced">Advanced Hybrid (Default)</option>
                  <option value="ensemble">Ensemble (Most Accurate)</option>
                </select>
              </div>
            </div>
            
            <SliderContainer>
              <SliderLabel>
                <div style={{ color: '#FF3B30', fontWeight: 'bold' }}>Voice Detection</div>
                <span>{voiceThreshold.toFixed(2)}</span>
              </SliderLabel>
              <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
                <div>Sensitivity</div>
                <div>Higher values detect more sounds as voices</div>
              </SliderLabel>
              <Slider
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={voiceThreshold}
                onChange={(e) => setVoiceThreshold(parseFloat(e.target.value))}
                disabled={!sessionId}
              />
            </SliderContainer>
            
            <SliderContainer>
              <SliderLabel>
                <div style={{ color: '#FF9500', fontWeight: 'bold' }}>Distant Voice Enhancement</div>
                <span>{distantFocus.toFixed(2)}</span>
              </SliderLabel>
              <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
                <div>Focus</div>
                <div>Higher values focus more on distant voices</div>
              </SliderLabel>
              <Slider
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={distantFocus}
                onChange={(e) => setDistantFocus(parseFloat(e.target.value))}
                disabled={!sessionId}
              />
            </SliderContainer>
            
            <SliderContainer>
              <SliderLabel>
                <div style={{ color: '#FF3B30', fontWeight: 'bold' }}>Amplification</div>
                <span>{amplificationFactor.toFixed(1)}x</span>
              </SliderLabel>
              <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
                <div>Power</div>
                <div>Amplify detected voices by this factor</div>
              </SliderLabel>
              <Slider
                type="range"
                min="1"
                max="5"
                step="0.1"
                value={amplificationFactor}
                onChange={(e) => setAmplificationFactor(parseFloat(e.target.value))}
                disabled={!sessionId}
              />
            </SliderContainer>
            
            <SliderContainer>
              <SliderLabel>
                <div style={{ color: '#FF9500', fontWeight: 'bold' }}>Noise Reduction</div>
                <span>{noiseReduction.toFixed(2)}</span>
              </SliderLabel>
              <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
                <div>Strength</div>
                <div>Higher values remove more background noise</div>
              </SliderLabel>
              <Slider
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={noiseReduction}
                onChange={(e) => setNoiseReduction(parseFloat(e.target.value))}
                disabled={!sessionId}
              />
            </SliderContainer>
            
            <div style={{ textAlign: 'center' }}>
              <Button 
                onClick={handleEnhance}
                disabled={!sessionId}
              >
                Process Audio
              </Button>
            </div>
          </Card>
          
          {enhancedAudioUrl && (
            <Card>
              <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Enhanced Audio</h3>
              <AudioWaveform 
                audioUrl={enhancedAudioUrl} 
                waveColor="#FF9500"
                progressColor="#FF3B30"
              />
              
              <div style={{ textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <DownloadButton href={enhancedAudioUrl} download="enhanced_audio.wav">
                  Download Enhanced Audio
                </DownloadButton>
                <Button 
                  onClick={() => navigate('/spatial-audio', { 
                    state: { 
                      sessionId: sessionId,
                      previewUrl: originalAudioUrl,
                      processedUrl: enhancedAudioUrl
                    } 
                  })}
                  style={{ background: '#333', marginTop: '1rem' }}
                >
                  Apply Dolby Atmos Spatial Audio
                </Button>
                <Button 
                  onClick={() => navigate('/speaker-recognition', { 
                    state: { 
                      sessionId: sessionId,
                      fileId: fileId 
                    } 
                  })}
                  style={{ background: '#FF9500', marginTop: '1rem' }}
                >
                  Identify Speakers
                </Button>
                <Button 
                  onClick={() => navigate(`/comprehensive-analysis/${sessionId}`)}
                  style={{ background: '#AF52DE', marginTop: '1rem' }}
                >
                  Advanced Analysis
                </Button>
              </div>
            </Card>
          )}
        </div>
      </ContentGrid>
      
      {isLoading && (
        <LoadingOverlay>
          <span className="loader"></span>
          <h3>{loadingStep}</h3>
          <ProgressContainer>
            <ProgressBar>
              <ProgressFill progress={progress} />
            </ProgressBar>
            <div style={{ textAlign: 'right', fontSize: '0.8rem' }}>{progress}%</div>
          </ProgressContainer>
        </LoadingOverlay>
      )}
    </Container>
  );
};

export default VoiceEnhancement;