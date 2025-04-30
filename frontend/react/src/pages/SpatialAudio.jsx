import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useLocation } from 'react-router-dom';
import { 
  getSpatialFormats, 
  processSpatialAudio, 
  processAllSpatialFormats,
  getSpatialAudioUrl
} from '../api/spatialAudioApi';
import AudioWaveform from '../components/AudioWaveform';

const Container = styled.div`
  padding: 20px;
  max-width: 1600px;
  margin: 0 auto;
`;

const Title = styled.h1`
  color: white;
  font-size: 28px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e61f32;
  padding-bottom: 10px;
`;

const Description = styled.p`
  color: #e0e0e0;
  margin-bottom: 20px;
  line-height: 1.5;
`;

const ControlPanel = styled.div`
  background-color: #2a2a2a;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const ControlRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 20px;
`;

const ControlGroup = styled.div`
  flex: 1;
  min-width: 200px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #e0e0e0;
  font-weight: 500;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border-radius: 4px;
  background-color: #3a3a3a;
  color: white;
  border: 1px solid #555;
  &:focus {
    border-color: #e61f32;
    outline: none;
  }
`;

const Slider = styled.input`
  width: 100%;
  margin-top: 5px;
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #e61f32;
    cursor: pointer;
  }
`;

const SliderValue = styled.div`
  text-align: right;
  color: #e0e0e0;
  font-size: 14px;
  margin-top: 5px;
`;

const Button = styled.button`
  background-color: #e61f32;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  &:hover {
    background-color: #ca1b2c;
  }
  &:disabled {
    background-color: #7a3b41;
    cursor: not-allowed;
  }
`;

const ProcessAllButton = styled(Button)`
  background-color: #333;
  &:hover {
    background-color: #444;
  }
`;

const WaveformSection = styled.div`
  background-color: #2a2a2a;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const Tabs = styled.div`
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #555;
`;

const Tab = styled.div`
  padding: 10px 20px;
  margin-right: 5px;
  border-radius: 4px 4px 0 0;
  cursor: pointer;
  color: ${(props) => (props.$active ? 'white' : '#aaa')};
  background-color: ${(props) => (props.$active ? '#3a3a3a' : 'transparent')};
  border-bottom: ${(props) => (props.$active ? '2px solid #e61f32' : 'none')};
  &:hover {
    color: white;
  }
`;

const LoadingMessage = styled.div`
  color: #e0e0e0;
  text-align: center;
  padding: 20px;
  font-style: italic;
`;

const Alert = styled.div`
  padding: 10px 15px;
  background-color: ${(props) => (props.$type === 'error' ? '#56181d' : '#1d5618')};
  color: white;
  border-radius: 4px;
  margin-bottom: 20px;
`;

const SpatialAudio = () => {
  const location = useLocation();
  const sessionData = location.state;
  const audioRef = useRef(null);
  
  const [formats, setFormats] = useState({});
  const [selectedFormat, setSelectedFormat] = useState('stereo');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFormats, setProcessedFormats] = useState([]);
  const [currentTab, setCurrentTab] = useState('original');
  const [alert, setAlert] = useState(null);
  
  // Spatial parameters
  const [elevation, setElevation] = useState(0);
  const [azimuth, setAzimuth] = useState(0);
  const [distance, setDistance] = useState(1.0);
  const [roomSize, setRoomSize] = useState(0.5);
  const [reverbAmount, setReverbAmount] = useState(0.2);
  
  // Audio source URLs
  const [audioSources, setAudioSources] = useState({
    original: '',
    processed: ''
  });
  
  useEffect(() => {
    if (!sessionData || !sessionData.sessionId) {
      setAlert({
        message: 'No session data found. Please upload and process an audio file first.',
        type: 'error'
      });
      return;
    }
    
    // Set original audio source
    setAudioSources(prev => ({
      ...prev,
      original: sessionData.processedUrl || sessionData.previewUrl
    }));
    
    // Load available spatial formats
    const loadFormats = async () => {
      try {
        const formatsData = await getSpatialFormats();
        setFormats(formatsData);
      } catch (error) {
        console.error('Error loading spatial formats:', error);
        setAlert({
          message: 'Error loading spatial formats. Please try again.',
          type: 'error'
        });
      }
    };
    
    loadFormats();
  }, [sessionData]);
  
  const handleProcessSpatial = async () => {
    if (!sessionData || !sessionData.sessionId) {
      setAlert({
        message: 'No session data found. Please upload and process an audio file first.',
        type: 'error'
      });
      return;
    }
    
    setIsProcessing(true);
    setAlert(null);
    
    try {
      // Process spatial audio
      await processSpatialAudio(
        sessionData.sessionId,
        selectedFormat,
        {
          elevation,
          azimuth,
          distance,
          roomSize,
          reverbAmount
        }
      );
      
      // Add to processed formats
      if (!processedFormats.includes(selectedFormat)) {
        setProcessedFormats([...processedFormats, selectedFormat]);
      }
      
      // Update audio source for the processed tab
      setAudioSources(prev => ({
        ...prev,
        processed: getSpatialAudioUrl(sessionData.sessionId, selectedFormat)
      }));
      
      // Switch to processed tab
      setCurrentTab('processed');
      
      setAlert({
        message: `Audio successfully processed with ${formats[selectedFormat]} format.`,
        type: 'success'
      });
    } catch (error) {
      console.error('Error processing spatial audio:', error);
      setAlert({
        message: 'Error processing spatial audio. Please try again.',
        type: 'error'
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleProcessAll = async () => {
    if (!sessionData || !sessionData.sessionId) {
      setAlert({
        message: 'No session data found. Please upload and process an audio file first.',
        type: 'error'
      });
      return;
    }
    
    setIsProcessing(true);
    setAlert(null);
    
    try {
      // Process all spatial formats
      const result = await processAllSpatialFormats(
        sessionData.sessionId,
        {
          elevation,
          azimuth,
          distance,
          roomSize,
          reverbAmount
        }
      );
      
      // Update processed formats based on successful results
      const successful = Object.entries(result.results)
        .filter(([format, status]) => status === 'success')
        .map(([format]) => format);
      
      setProcessedFormats(successful);
      
      // Update audio source for the processed tab (using the selected format)
      setAudioSources(prev => ({
        ...prev,
        processed: getSpatialAudioUrl(sessionData.sessionId, selectedFormat)
      }));
      
      // Switch to processed tab
      setCurrentTab('processed');
      
      setAlert({
        message: `Successfully processed ${successful.length} spatial audio formats.`,
        type: 'success'
      });
    } catch (error) {
      console.error('Error processing all spatial formats:', error);
      setAlert({
        message: 'Error processing all spatial formats. Please try again.',
        type: 'error'
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleTabChange = (tab) => {
    setCurrentTab(tab);
    
    // Ensure we have the correct audio source URL for the tab
    if (tab === 'processed' && processedFormats.includes(selectedFormat)) {
      setAudioSources(prev => ({
        ...prev,
        processed: getSpatialAudioUrl(sessionData.sessionId, selectedFormat)
      }));
    }
  };
  
  const handleFormatChange = (e) => {
    const newFormat = e.target.value;
    setSelectedFormat(newFormat);
    
    // If this format is already processed, update the audio source
    if (processedFormats.includes(newFormat) && currentTab === 'processed') {
      setAudioSources(prev => ({
        ...prev,
        processed: getSpatialAudioUrl(sessionData.sessionId, newFormat)
      }));
    }
  };
  
  // Helper function to get the active audio source based on current tab
  const getActiveAudioSource = () => {
    return currentTab === 'original' ? audioSources.original : audioSources.processed;
  };
  
  return (
    <Container>
      <Title>Dolby Atmos Spatial Audio Encoding</Title>
      
      <Description>
        Apply professional Dolby Atmos-like spatial audio processing to your audio files.
        Create immersive 3D soundscapes with precise control over spatial positioning, room
        characteristics, and distance perception. Perfect for creating spatial audio content
        for immersive experiences, game development, virtual reality, and professional audio production.
      </Description>
      
      {alert && (
        <Alert $type={alert.type}>{alert.message}</Alert>
      )}
      
      <ControlPanel>
        <ControlRow>
          <ControlGroup>
            <Label>Output Format</Label>
            <Select 
              value={selectedFormat} 
              onChange={handleFormatChange}
              disabled={isProcessing}
            >
              {Object.entries(formats).map(([key, name]) => (
                <option key={key} value={key}>{name}</option>
              ))}
            </Select>
          </ControlGroup>
          
          <ControlGroup>
            <Label>Elevation: {elevation}°</Label>
            <Slider
              type="range"
              min="-90"
              max="90"
              step="5"
              value={elevation}
              onChange={(e) => setElevation(Number(e.target.value))}
              disabled={isProcessing}
            />
            <SliderValue>(-90° to +90°)</SliderValue>
          </ControlGroup>
          
          <ControlGroup>
            <Label>Azimuth: {azimuth}°</Label>
            <Slider
              type="range"
              min="-180"
              max="180"
              step="5"
              value={azimuth}
              onChange={(e) => setAzimuth(Number(e.target.value))}
              disabled={isProcessing}
            />
            <SliderValue>(-180° to +180°)</SliderValue>
          </ControlGroup>
        </ControlRow>
        
        <ControlRow>
          <ControlGroup>
            <Label>Distance: {distance.toFixed(1)}</Label>
            <Slider
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              disabled={isProcessing}
            />
            <SliderValue>(0.1 to 10.0)</SliderValue>
          </ControlGroup>
          
          <ControlGroup>
            <Label>Room Size: {roomSize.toFixed(1)}</Label>
            <Slider
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={roomSize}
              onChange={(e) => setRoomSize(Number(e.target.value))}
              disabled={isProcessing}
            />
            <SliderValue>(0.0 to 1.0)</SliderValue>
          </ControlGroup>
          
          <ControlGroup>
            <Label>Reverb Amount: {reverbAmount.toFixed(1)}</Label>
            <Slider
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={reverbAmount}
              onChange={(e) => setReverbAmount(Number(e.target.value))}
              disabled={isProcessing}
            />
            <SliderValue>(0.0 to 1.0)</SliderValue>
          </ControlGroup>
        </ControlRow>
        
        <ControlRow>
          <Button 
            onClick={handleProcessSpatial} 
            disabled={isProcessing || !sessionData}
          >
            {isProcessing ? 'Processing...' : `Process with ${selectedFormat}`}
          </Button>
          
          <ProcessAllButton 
            onClick={handleProcessAll} 
            disabled={isProcessing || !sessionData}
          >
            Process All Formats
          </ProcessAllButton>
        </ControlRow>
      </ControlPanel>
      
      <WaveformSection>
        <Tabs>
          <Tab 
            $active={currentTab === 'original'} 
            onClick={() => handleTabChange('original')}
          >
            Original
          </Tab>
          <Tab 
            $active={currentTab === 'processed'} 
            onClick={() => handleTabChange('processed')}
            style={{ opacity: processedFormats.includes(selectedFormat) ? 1 : 0.5 }}
          >
            {formats[selectedFormat] || 'Processed'}
          </Tab>
        </Tabs>
        
        {!getActiveAudioSource() ? (
          <LoadingMessage>
            {currentTab === 'processed' && !processedFormats.includes(selectedFormat)
              ? `Process the audio with ${formats[selectedFormat]} format first.`
              : 'No audio available. Please upload and process an audio file.'}
          </LoadingMessage>
        ) : (
          <AudioWaveform
            ref={audioRef}
            audioUrl={getActiveAudioSource()}
            height={180}
            waveColor="#e61f32"
            progressColor="#ff8c94"
            showTimescale={true}
          />
        )}
      </WaveformSection>
    </Container>
  );
};

export default SpatialAudio;