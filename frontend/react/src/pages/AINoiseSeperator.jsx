import React, { useState, useCallback, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useDropzone } from 'react-dropzone';
import AudioWaveform from '../components/AudioWaveform';
import { audioApi } from '../api/audioApi';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  position: relative;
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
  background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DropzoneContainer = styled.div`
  border: 2px dashed ${props => props.isDragActive ? '#FF3B30' : '#ccc'};
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  background-color: ${props => props.isDragActive ? 'rgba(255, 59, 48, 0.1)' : 'rgba(255, 255, 255, 0.5)'};
  color: #333;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #FF3B30;
    background-color: rgba(255, 59, 48, 0.05);
  }
`;

const ComponentCard = styled.div`
  background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(245,245,247,0.9) 100%);
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
`;

const ComponentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const ComponentTitle = styled.h4`
  margin: 0;
  color: #FF3B30;
`;

const SliderContainer = styled.div`
  margin: 0.5rem 0;
`;

const SliderLabel = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.25rem;
`;

const Slider = styled.input`
  -webkit-appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 5px;
  background: #e0e0e0;
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #FF3B30;
    cursor: pointer;
  }
  
  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #FF3B30;
    cursor: pointer;
  }
  
  &:disabled {
    opacity: 0.5;
  }
`;

const Button = styled.button`
  background: linear-gradient(90deg, #FF3B30 0%, #FF9500 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease;
  margin-top: 1rem;
  
  &:hover {
    opacity: 0.9;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const DownloadButton = styled.a`
  display: inline-block;
  background: linear-gradient(90deg, #FF9500 0%, #FF2D55 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  margin-top: 0.5rem;
  text-align: center;
  transition: opacity 0.2s ease;
  
  &:hover {
    opacity: 0.9;
  }
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
  
  h3 {
    margin-top: 2rem;
    color: #FF3B30;
  }
  
  .loader {
    width: 48px;
    height: 48px;
    border: 5px solid #FF3B30;
    border-bottom-color: transparent;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    animation: rotation 1s linear infinite;
  }
  
  @keyframes rotation {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

const ProgressContainer = styled.div`
  width: 80%;
  max-width: 400px;
  margin-top: 1rem;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background-color: #e0e0e0;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #FF3B30 0%, #FF9500 100%);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const ComponentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const AINoiseSeperator = () => {
  const [sessionId, setSessionId] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [numComponents, setNumComponents] = useState(3);
  const [sensitivity, setSensitivity] = useState(0.7);
  const [components, setComponents] = useState([]);
  const [masterVolume, setMasterVolume] = useState(1.0);
  const [formats, setFormats] = useState([]);
  const [audioFileName, setAudioFileName] = useState('');

  // References to audio elements
  const audioRefs = useRef({});

  // Helper functions for component display
  const formatComponentName = (name) => {
    // Convert snake_case or component_1 to readable format
    if (name === 'primary_sound') return 'Primary Sound';
    if (name === 'background_noise') return 'Background Noise';
    
    // Replace underscores with spaces and capitalize
    return name.split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
      .replace(/Component (\d+)/i, 'Sound Component $1');
  };
  
  const getComponentType = (name) => {
    if (name === 'primary_sound') return 'voice';
    if (name === 'background_noise') return 'noise';
    return 'sound';
  };
  
  const getComponentDescription = (name) => {
    if (name === 'primary_sound') return 'Main audio source, usually contains human voice or primary sounds';
    if (name === 'background_noise') return 'Background ambient noise and less prominent sounds';
    if (name.includes('component_1')) return 'Distinct sound component with unique spectral characteristics';
    if (name.includes('component_2')) return 'Secondary sound component with mid-range frequency profile';
    return 'Isolated sound component detected by AI separation algorithm';
  };

  // Get supported formats on mount
  useEffect(() => {
    audioApi.getFormats()
      .then(formats => setFormats(formats))
      .catch(error => console.error('Failed to get formats:', error));
  }, []);

  // Handle file drop
  const onDrop = useCallback(acceptedFiles => {
    const file = acceptedFiles[0];
    if (!file) return;
    
    setAudioFileName(file.name);
    uploadFile(file);
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'audio/*': formats.map(format => `.${format}`)
    },
    maxFiles: 1,
    maxSize: 1024 * 1024 * 1024 // 1GB
  });

  // Upload file to server
  const uploadFile = async (file) => {
    try {
      setIsLoading(true);
      setLoadingStep('Uploading audio file...');
      setProgress(10);
      
      const response = await audioApi.uploadFile(file);
      setSessionId(response.session_id);
      
      setProgress(30);
      setLoadingStep('Processing audio...');
      setAudioUrl(audioApi.getPreviewUrl(response.session_id));
      
      setIsLoading(false);
    } catch (error) {
      console.error('Error uploading file:', error);
      setIsLoading(false);
    }
  };

  // Process audio with AI noise separation
  const handleSeparateNoise = async () => {
    if (!sessionId) return;
    
    try {
      setIsLoading(true);
      setLoadingStep('Separating audio components with AI...');
      setProgress(40);
      
      const response = await audioApi.separateNoiseComponents({
        session_id: sessionId,
        num_components: numComponents,
        sensitivity: sensitivity
      });
      
      setProgress(80);
      setLoadingStep('Generating waveforms...');
      
      // Create components data
      // The backend returns an array of component names, not objects
      const componentsList = response.components.map(compName => ({
        id: compName, // Use the name as ID since that's what we have
        name: formatComponentName(compName),
        type: getComponentType(compName),
        description: getComponentDescription(compName),
        url: audioApi.getNoiseComponentUrl(sessionId, compName),
        volume: 1.0,
        muted: false
      }));
      
      setComponents(componentsList);
      setProgress(100);
      setLoadingStep('Ready!');
      
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
      
    } catch (error) {
      console.error('Error separating noise:', error);
      setIsLoading(false);
    }
  };

  // Handle volume change
  const handleVolumeChange = (id, value) => {
    setComponents(prev => 
      prev.map(comp => 
        comp.id === id ? { ...comp, volume: value } : comp
      )
    );
    
    if (audioRefs.current[id]) {
      audioRefs.current[id].volume = value * masterVolume;
    }
    
    // If the component has a numeric ID (from database), update in database
    if (!isNaN(id) && Number.isInteger(Number(id))) {
      // We're working with a database component, update in DB
      audioApi.updateNoiseComponentVolume(id, value)
        .then(response => {
          console.log('Component volume updated in database:', response);
        })
        .catch(error => {
          console.error('Failed to update component volume in database:', error);
        });
    }
  };

  // Handle mute toggle
  const handleMuteToggle = (id) => {
    // Get the current component to check if it's being muted or unmuted
    const component = components.find(comp => comp.id === id);
    const newMutedState = !component.muted;
    
    setComponents(prev => 
      prev.map(comp => 
        comp.id === id ? { ...comp, muted: newMutedState } : comp
      )
    );
    
    if (audioRefs.current[id]) {
      audioRefs.current[id].muted = newMutedState;
    }
    
    // If the component has a numeric ID (from database), update in database
    // Set volume to 0 when muted, or restore original volume when unmuted
    if (!isNaN(id) && Number.isInteger(Number(id))) {
      // When muting, we'll set is_active to false in the database
      const volumeValue = newMutedState ? 0 : component.volume;
      
      audioApi.updateNoiseComponentVolume(id, volumeValue, !newMutedState)
        .then(response => {
          console.log('Component mute state updated in database:', response);
        })
        .catch(error => {
          console.error('Failed to update component mute state in database:', error);
        });
    }
  };

  // Handle master volume change
  const handleMasterVolumeChange = (value) => {
    setMasterVolume(value);
    
    // Apply to all audio elements
    components.forEach(comp => {
      if (audioRefs.current[comp.id]) {
        audioRefs.current[comp.id].volume = comp.muted ? 0 : comp.volume * value;
      }
    });
  };

  return (
    <Container>
      <PageHeader>
        <Title>AI Noise Separator</Title>
        <Subtitle>Separate and control individual sound components with unprecedented AI technology</Subtitle>
      </PageHeader>
      
      <ContentGrid>
        <div>
          <Card>
            <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Upload Audio</h3>
            <p>Upload an audio file to separate into individual components using advanced AI algorithms.</p>
            
            <DropzoneContainer {...getRootProps()} isDragActive={isDragActive}>
              <input {...getInputProps()} />
              {isDragActive ? (
                <p>Drop the audio file here...</p>
              ) : (
                <div>
                  <p>Drag & drop an audio file here, or click to select</p>
                  <p style={{ fontSize: '0.8rem', color: '#666' }}>
                    Supported formats: {formats.join(', ')}
                  </p>
                </div>
              )}
            </DropzoneContainer>
            
            {audioUrl && (
              <div style={{ marginTop: '1rem' }}>
                <h4 style={{ color: '#FF3B30' }}>Input Audio</h4>
                <p>{audioFileName}</p>
                <AudioWaveform 
                  audioUrl={audioUrl} 
                  waveColor="#FF9500"
                  progressColor="#FF3B30"
                />
              </div>
            )}
          </Card>
          
          {sessionId && (
            <Card>
              <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>AI Separation Controls</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Adjust these parameters to control how the AI separates audio components
              </p>
              
              <SliderContainer>
                <SliderLabel>
                  <div style={{ color: '#FF3B30', fontWeight: 'bold' }}>Number of Components</div>
                  <span>{numComponents}</span>
                </SliderLabel>
                <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
                  <div>Detail Level</div>
                  <div>More components = more detailed separation</div>
                </SliderLabel>
                <Slider
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={numComponents}
                  onChange={(e) => setNumComponents(parseInt(e.target.value))}
                  disabled={isLoading}
                />
              </SliderContainer>
              
              <SliderContainer>
                <SliderLabel>
                  <div style={{ color: '#FF9500', fontWeight: 'bold' }}>Separation Sensitivity</div>
                  <span>{sensitivity.toFixed(2)}</span>
                </SliderLabel>
                <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
                  <div>Precision</div>
                  <div>Higher values give cleaner separation</div>
                </SliderLabel>
                <Slider
                  type="range"
                  min="0.3"
                  max="1"
                  step="0.05"
                  value={sensitivity}
                  onChange={(e) => setSensitivity(parseFloat(e.target.value))}
                  disabled={isLoading}
                />
              </SliderContainer>
              
              <div style={{ textAlign: 'center' }}>
                <Button 
                  onClick={handleSeparateNoise}
                  disabled={!sessionId || isLoading}
                >
                  Separate Audio Components
                </Button>
              </div>
            </Card>
          )}
        </div>
        
        <div>
          {components.length > 0 && (
            <Card>
              <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Master Controls</h3>
              
              <SliderContainer>
                <SliderLabel>
                  <div style={{ color: '#FF3B30', fontWeight: 'bold' }}>Master Volume</div>
                  <span>{(masterVolume * 100).toFixed(0)}%</span>
                </SliderLabel>
                <Slider
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={masterVolume}
                  onChange={(e) => handleMasterVolumeChange(parseFloat(e.target.value))}
                />
              </SliderContainer>
              
              <ComponentsGrid>
                {components.map((component) => (
                  <ComponentCard key={component.id}>
                    <ComponentHeader>
                      <ComponentTitle>{component.name}</ComponentTitle>
                      <button 
                        onClick={() => handleMuteToggle(component.id)}
                        style={{ 
                          background: 'none', 
                          border: 'none',
                          color: component.muted ? '#ccc' : '#FF3B30',
                          cursor: 'pointer',
                          fontWeight: 'bold'
                        }}
                      >
                        {component.muted ? 'Unmute' : 'Mute'}
                      </button>
                    </ComponentHeader>
                    
                    <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.5rem' }}>
                      {component.description}
                    </div>
                    
                    <AudioWaveform 
                      audioUrl={component.url} 
                      waveColor={component.muted ? '#ccc' : '#FF9500'}
                      progressColor={component.muted ? '#999' : '#FF3B30'}
                      height={60}
                      audioRef={ref => audioRefs.current[component.id] = ref}
                    />
                    
                    <SliderContainer>
                      <SliderLabel>
                        <div>Volume</div>
                        <span>{(component.volume * 100).toFixed(0)}%</span>
                      </SliderLabel>
                      <Slider
                        type="range"
                        min="0"
                        max="2"
                        step="0.05"
                        value={component.volume}
                        onChange={(e) => handleVolumeChange(component.id, parseFloat(e.target.value))}
                        disabled={component.muted}
                      />
                    </SliderContainer>
                    
                    <div style={{ textAlign: 'center' }}>
                      <DownloadButton href={component.url} download={`component_${component.id}.wav`}>
                        Download Component
                      </DownloadButton>
                    </div>
                  </ComponentCard>
                ))}
              </ComponentsGrid>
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

export default AINoiseSeperator;