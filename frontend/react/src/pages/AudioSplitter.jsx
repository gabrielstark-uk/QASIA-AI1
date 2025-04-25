import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { v4 as uuidv4 } from 'uuid';
import * as audioApi from '../api/audioApi';

// Styled Components
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageHeader = styled.div`
  text-align: center;
  padding: 2rem 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(245,245,247,0.8) 100%);
  border-radius: 16px;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.h3`
  font-weight: 400;
  color: #86868b;
  margin-bottom: 0;
`;

const Card = styled.div`
  background: linear-gradient(135deg, rgba(255,59,48,0.05) 0%, rgba(255,149,0,0.05) 100%);
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

const MethodCard = styled.div`
  background: ${props => props.selected ? 'linear-gradient(135deg, rgba(255,45,85,0.15) 0%, rgba(255,59,48,0.15) 100%)' : 'white'};
  border-radius: 12px;
  padding: 1.2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.2s ease;
  cursor: pointer;
  border: 1px solid ${props => props.selected ? '#FF2D55' : 'transparent'};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const MethodTitle = styled.h3`
  margin-top: 0;
  margin-bottom: 0.5rem;
  color: ${props => props.selected ? '#FF2D55' : '#333'};
`;

const MethodDescription = styled.p`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0;
`;

const UploadArea = styled.div`
  border: 2px dashed #ccc;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  margin-bottom: 1.5rem;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #FF2D55;
  }
`;

const Button = styled.button`
  background: linear-gradient(90deg, #FF2D55 0%, #FF3B30 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 1rem;
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`;

const ProcessingContainer = styled.div`
  margin-top: 1.5rem;
`;

const ProgressBar = styled.div`
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  margin: 1rem 0;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #FF2D55 0%, #FF3B30 100%);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const SettingsPanel = styled.div`
  margin-top: 1.5rem;
  background: #f9f9f9;
  padding: 1.2rem;
  border-radius: 8px;
`;

const SettingRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SettingLabel = styled.label`
  min-width: 150px;
`;

const Slider = styled.input`
  flex: 1;
  margin: 0 1rem;
`;

const SliderValue = styled.span`
  min-width: 40px;
  text-align: right;
`;

const ComponentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const ComponentCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
`;

const AudioPlayer = styled.audio`
  width: 100%;
  margin-top: 0.5rem;
`;

const AudioFileInfo = styled.div`
  background: rgba(255, 255, 255, 0.8);
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const EqBandsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const EqBand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const EqSlider = styled.input`
  height: 120px;
  writing-mode: bt-lr;
  -webkit-appearance: slider-vertical;
  margin: 0.5rem 0;
`;

const EqLabel = styled.span`
  font-size: 0.8rem;
  margin-top: 0.5rem;
`;

const TabGroup = styled.div`
  display: flex;
  gap: 2px;
  margin-bottom: 1rem;
  border-bottom: 1px solid #ddd;
`;

const Tab = styled.button`
  padding: 0.8rem 1.2rem;
  background: ${props => props.active ? 'linear-gradient(90deg, #FF2D55 0%, #FF3B30 100%)' : '#f5f5f7'};
  color: ${props => props.active ? 'white' : '#333'};
  border: none;
  cursor: pointer;
  border-radius: 8px 8px 0 0;
  font-weight: ${props => props.active ? 'bold' : 'normal'};
  
  &:hover {
    background: ${props => props.active ? 'linear-gradient(90deg, #FF2D55 0%, #FF3B30 100%)' : '#eaeaea'};
  }
`;

// Main Component
const AudioSplitter = () => {
  // State
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [methodSettings, setMethodSettings] = useState({});
  const [components, setComponents] = useState([]);
  const [activeTab, setActiveTab] = useState('basic');
  
  const fileInputRef = useRef(null);
  
  // Effect to simulate progress
  useEffect(() => {
    let progressInterval;
    
    if (isProcessing) {
      progressInterval = setInterval(() => {
        setProgress(prevProgress => {
          const newProgress = prevProgress + 5;
          if (newProgress >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return newProgress;
        });
      }, 200);
    }
    
    return () => {
      if (progressInterval) clearInterval(progressInterval);
    };
  }, [isProcessing]);
  
  // Reset settings when method changes
  useEffect(() => {
    // Default settings for each method
    if (selectedMethod) {
      switch(selectedMethod) {
        case 'stereo':
          setMethodSettings({});
          break;
        case 'frequency':
          setMethodSettings({ bands: 3 });
          break;
        case 'voice_background':
          setMethodSettings({});
          break;
        case 'stems':
          setMethodSettings({});
          break;
        case 'ai_noise':
          setMethodSettings({ 
            sensitivity: 0.7,
            num_components: 3 
          });
          break;
        case 'harmonic_percussive':
          setMethodSettings({ 
            margin: 1.0,
            power: 2.0 
          });
          break;
        case 'beat_detection':
          setMethodSettings({ 
            tempo_min: 60,
            tempo_max: 180 
          });
          break;
        case 'vocal_isolation':
          setMethodSettings({ margin: 3.0 });
          break;
        case 'audio_events':
          setMethodSettings({ 
            threshold: 0.5,
            min_duration: 0.1 
          });
          break;
        case 'equalize':
          setMethodSettings({
            eq_bands: {
              '60': 0,    // Sub bass
              '120': 0,   // Bass
              '250': 0,   // Low-mids
              '500': 0,   // Mids
              '1000': 0,  // High-mids
              '2000': 0,  // Upper-mids
              '4000': 0,  // Presence
              '8000': 0,  // Brilliance
              '16000': 0  // Air
            }
          });
          break;
        default:
          setMethodSettings({});
      }
    }
  }, [selectedMethod]);
  
  // Methods definitions
  const methodsBasic = [
    {
      id: 'stereo',
      title: 'Stereo to Mono',
      description: 'Split stereo audio into left and right channels.'
    },
    {
      id: 'frequency',
      title: 'Frequency Bands',
      description: 'Separate audio into low, mid, and high frequency bands.'
    },
    {
      id: 'voice_background',
      title: 'Voice & Background',
      description: 'Isolate voice from background sounds using advanced detection.'
    },
    {
      id: 'stems',
      title: 'Audio Stems',
      description: 'Split audio into stems (voice, bass, drums, other).'
    },
    {
      id: 'ai_noise',
      title: 'AI Noise Separator',
      description: 'Use AI to identify and separate different sound components.'
    }
  ];
  
  const methodsAdvanced = [
    {
      id: 'harmonic_percussive',
      title: 'Harmonic-Percussive',
      description: 'Separate harmonic content (tonal sounds) from percussive elements.'
    },
    {
      id: 'beat_detection',
      title: 'Beat Detection',
      description: 'Detect beats and split audio into beat-aligned segments.'
    },
    {
      id: 'vocal_isolation',
      title: 'Vocal Isolation',
      description: 'Extract vocals from a mix using advanced spectral filtering.'
    },
    {
      id: 'audio_events',
      title: 'Audio Events',
      description: 'Detect significant audio events like note onsets or sounds.'
    },
    {
      id: 'equalize',
      title: 'Frequency Equalizer',
      description: 'Apply multi-band equalization to enhance specific frequencies.'
    }
  ];
  
  // Handlers
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      
      // Generate a new session ID
      const newSessionId = uuidv4();
      setSessionId(newSessionId);
    }
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setUploadedFile(file);
      
      // Generate a new session ID
      const newSessionId = uuidv4();
      setSessionId(newSessionId);
    }
  };
  
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };
  
  const handleSettingChange = (key, value) => {
    setMethodSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };
  
  const handleEqBandChange = (freq, value) => {
    setMethodSettings(prev => ({
      ...prev,
      eq_bands: {
        ...prev.eq_bands,
        [freq]: parseFloat(value)
      }
    }));
  };
  
  const uploadFile = async () => {
    if (!uploadedFile || !sessionId) return;
    
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', uploadedFile);
    formData.append('session_id', sessionId);
    
    try {
      // Upload the file
      await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      
      setIsUploading(false);
    } catch (error) {
      console.error('Error uploading file:', error);
      setIsUploading(false);
    }
  };
  
  const processAudio = async () => {
    if (!selectedMethod || !sessionId) return;
    
    setIsProcessing(true);
    setProgress(0);
    
    try {
      // First upload the file if needed
      if (uploadedFile) {
        await uploadFile();
      }
      
      // Then process the audio
      const result = await audioApi.splitAudio({
        session_id: sessionId,
        method: selectedMethod,
        ...methodSettings
      });
      
      // Simulate completion
      setProgress(100);
      
      // Get the components
      setComponents(result.components.map(component => ({
        id: component,
        name: component.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
        url: audioApi.getSplitComponentUrl(sessionId, component)
      })));
      
      setTimeout(() => {
        setIsProcessing(false);
      }, 500);
      
    } catch (error) {
      console.error('Error processing audio:', error);
      setIsProcessing(false);
      setProgress(0);
    }
  };
  
  // Render settings based on selected method
  const renderSettings = () => {
    if (!selectedMethod) return null;
    
    switch(selectedMethod) {
      case 'ai_noise':
        return (
          <SettingsPanel>
            <h3>AI Noise Separator Settings</h3>
            <SettingRow>
              <SettingLabel>Sensitivity:</SettingLabel>
              <Slider 
                type="range" 
                min="0.1" 
                max="1.0" 
                step="0.1" 
                value={methodSettings.sensitivity} 
                onChange={e => handleSettingChange('sensitivity', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.sensitivity}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Components:</SettingLabel>
              <Slider 
                type="range" 
                min="2" 
                max="5" 
                step="1" 
                value={methodSettings.num_components} 
                onChange={e => handleSettingChange('num_components', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.num_components}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      case 'harmonic_percussive':
        return (
          <SettingsPanel>
            <h3>Harmonic-Percussive Separation Settings</h3>
            <SettingRow>
              <SettingLabel>Separation Margin:</SettingLabel>
              <Slider 
                type="range" 
                min="0.5" 
                max="3.0" 
                step="0.1" 
                value={methodSettings.margin} 
                onChange={e => handleSettingChange('margin', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.margin}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Power Factor:</SettingLabel>
              <Slider 
                type="range" 
                min="1.0" 
                max="3.0" 
                step="0.1" 
                value={methodSettings.power} 
                onChange={e => handleSettingChange('power', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.power}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      case 'beat_detection':
        return (
          <SettingsPanel>
            <h3>Beat Detection Settings</h3>
            <SettingRow>
              <SettingLabel>Min Tempo (BPM):</SettingLabel>
              <Slider 
                type="range" 
                min="40" 
                max="120" 
                step="1" 
                value={methodSettings.tempo_min} 
                onChange={e => handleSettingChange('tempo_min', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.tempo_min}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Max Tempo (BPM):</SettingLabel>
              <Slider 
                type="range" 
                min="121" 
                max="240" 
                step="1" 
                value={methodSettings.tempo_max} 
                onChange={e => handleSettingChange('tempo_max', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.tempo_max}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      case 'vocal_isolation':
        return (
          <SettingsPanel>
            <h3>Vocal Isolation Settings</h3>
            <SettingRow>
              <SettingLabel>Separation Margin:</SettingLabel>
              <Slider 
                type="range" 
                min="1.0" 
                max="5.0" 
                step="0.1" 
                value={methodSettings.margin} 
                onChange={e => handleSettingChange('margin', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.margin}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      case 'audio_events':
        return (
          <SettingsPanel>
            <h3>Audio Event Detection Settings</h3>
            <SettingRow>
              <SettingLabel>Detection Threshold:</SettingLabel>
              <Slider 
                type="range" 
                min="0.1" 
                max="0.9" 
                step="0.05" 
                value={methodSettings.threshold} 
                onChange={e => handleSettingChange('threshold', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.threshold}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Min Duration (s):</SettingLabel>
              <Slider 
                type="range" 
                min="0.05" 
                max="0.5" 
                step="0.01" 
                value={methodSettings.min_duration} 
                onChange={e => handleSettingChange('min_duration', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.min_duration.toFixed(2)}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      case 'equalize':
        return (
          <SettingsPanel>
            <h3>Frequency Equalizer</h3>
            <p>Adjust frequency bands to enhance or attenuate specific ranges</p>
            <EqBandsGrid>
              {Object.keys(methodSettings.eq_bands).map(freq => (
                <EqBand key={freq}>
                  <EqSlider 
                    type="range" 
                    min="-15" 
                    max="15" 
                    step="1" 
                    value={methodSettings.eq_bands[freq]} 
                    onChange={e => handleEqBandChange(freq, e.target.value)}
                  />
                  <EqLabel>{methodSettings.eq_bands[freq]} dB</EqLabel>
                  <EqLabel>{freq} Hz</EqLabel>
                </EqBand>
              ))}
            </EqBandsGrid>
          </SettingsPanel>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <Container>
      <PageHeader>
        <Title>Audio Splitter</Title>
        <Subtitle>Professional-grade audio splitting with multiple methods</Subtitle>
      </PageHeader>
      
      <Card>
        <TabGroup>
          <Tab 
            active={activeTab === 'basic'} 
            onClick={() => setActiveTab('basic')}
          >
            Basic Methods
          </Tab>
          <Tab 
            active={activeTab === 'advanced'} 
            onClick={() => setActiveTab('advanced')}
          >
            Advanced Methods
          </Tab>
        </TabGroup>
        
        <Grid>
          {(activeTab === 'basic' ? methodsBasic : methodsAdvanced).map(method => (
            <MethodCard 
              key={method.id} 
              selected={selectedMethod === method.id}
              onClick={() => setSelectedMethod(method.id)}
            >
              <MethodTitle selected={selectedMethod === method.id}>{method.title}</MethodTitle>
              <MethodDescription>{method.description}</MethodDescription>
            </MethodCard>
          ))}
        </Grid>
      </Card>
      
      {selectedMethod && (
        <>
          <Card>
            <h2>Upload Audio</h2>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="audio/*,video/*" 
              style={{ display: 'none' }} 
            />
            <UploadArea
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={handleUploadClick}
            >
              {uploadedFile ? (
                <AudioFileInfo>
                  <h3>File Selected:</h3>
                  <p>{uploadedFile.name}</p>
                  <p>Size: {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                </AudioFileInfo>
              ) : (
                <p>Drag and drop your audio or video file here, or click to browse</p>
              )}
              <Button disabled={isUploading}>
                {isUploading ? 'Uploading...' : 'Select Audio'}
              </Button>
            </UploadArea>
            
            {renderSettings()}
            
            <Button 
              onClick={processAudio} 
              disabled={!uploadedFile || isProcessing}
            >
              {isProcessing ? 'Processing...' : 'Process Audio'}
            </Button>
            
            {isProcessing && (
              <ProcessingContainer>
                <p>Processing audio using {selectedMethod.replace('_', ' ')} method...</p>
                <ProgressBar>
                  <ProgressFill progress={progress} />
                </ProgressBar>
              </ProcessingContainer>
            )}
          </Card>
          
          {components.length > 0 && (
            <Card>
              <h2>Split Components</h2>
              <ComponentsGrid>
                {components.map(component => (
                  <ComponentCard key={component.id}>
                    <h3>{component.name}</h3>
                    <AudioPlayer controls src={component.url} />
                  </ComponentCard>
                ))}
              </ComponentsGrid>
            </Card>
          )}
        </>
      )}
    </Container>
  );
};

export default AudioSplitter;