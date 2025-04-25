import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { auracastApi } from '../api/auracastApi';
import { audioApi } from '../api/audioApi';

// Styled components
const Container = styled.div`
  padding: 24px;
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const Header = styled.div`
  margin-bottom: 24px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 600;
  color: #e00;
  margin: 0 0 8px 0;
`;

const Subtitle = styled.h2`
  font-size: 18px;
  font-weight: 400;
  color: #333;
  margin: 0;
`;

const ControlPanel = styled.div`
  background-color: #f5f5f7;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

const Button = styled.button`
  background-color: ${props => props.secondary ? '#444' : '#e00'};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background-color: ${props => props.secondary ? '#333' : '#c00'};
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const TransmitterList = styled.div`
  margin-top: 24px;
`;

const TransmitterCard = styled.div`
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  padding: 20px;
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TransmitterInfo = styled.div`
  flex: 1;
`;

const TransmitterName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: #333;
`;

const TransmitterDetail = styled.p`
  font-size: 14px;
  color: #555;
  margin: 4px 0;
`;

const SignalStrength = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SignalBar = styled.div`
  height: 8px;
  width: ${props => Math.min(props.strength * 100, 100)}%;
  background-color: ${props => {
    if (props.strength > 0.7) return '#4CAF50';
    if (props.strength > 0.3) return '#FFC107';
    return '#F44336';
  }};
  border-radius: 4px;
`;

const StrengthContainer = styled.div`
  width: 150px;
  height: 8px;
  background-color: #eee;
  border-radius: 4px;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f8f8f8;
  border-radius: 12px;
  padding: 60px 20px;
  text-align: center;
`;

const EmptyStateText = styled.p`
  font-size: 16px;
  color: #555;
  margin: 16px 0;
`;

const UploadSection = styled.div`
  margin-top: 24px;
  background-color: #f5f5f7;
  border-radius: 12px;
  padding: 20px;
`;

const FileInput = styled.input`
  display: none;
`;

const FileInputLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #444;
  color: white;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #333;
  }
`;

const UploadMessage = styled.p`
  font-size: 14px;
  color: #555;
  margin: 8px 0 0 0;
`;

const LoadingSpinner = styled.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid white;
  width: 20px;
  height: 20px;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const AuracastDetector = () => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [transmitters, setTransmitters] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [uploadLoading, setUploadLoading] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  // Fetch transmitters when detection is active
  useEffect(() => {
    let intervalId;
    
    if (isDetecting) {
      // Immediately fetch transmitters
      fetchTransmitters();
      
      // Then set up interval to fetch regularly
      intervalId = setInterval(fetchTransmitters, 3000);
    }
    
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isDetecting]);

  // Fetch transmitters function
  const fetchTransmitters = async () => {
    try {
      const fetchedTransmitters = await auracastApi.getTransmitters();
      setTransmitters(fetchedTransmitters);
    } catch (error) {
      console.error('Failed to fetch transmitters:', error);
    }
  };

  // Start detection
  const handleStartDetection = async () => {
    setIsLoading(true);
    try {
      await auracastApi.startDetection();
      setIsDetecting(true);
    } catch (error) {
      console.error('Failed to start detection:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Stop detection
  const handleStopDetection = async () => {
    setIsLoading(true);
    try {
      await auracastApi.stopDetection();
      setIsDetecting(false);
    } catch (error) {
      console.error('Failed to stop detection:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Stop transmitter
  const handleStopTransmitter = async (transmitterId) => {
    try {
      await auracastApi.stopTransmitter(transmitterId);
      // Remove the stopped transmitter from the list
      setTransmitters(prevTransmitters => 
        prevTransmitters.filter(t => t.id !== transmitterId)
      );
    } catch (error) {
      console.error('Failed to stop transmitter:', error);
    }
  };

  // Simulate transmitter
  const handleSimulateTransmitter = async () => {
    setIsSimulating(true);
    try {
      await auracastApi.simulateTransmitter();
      // Refresh the transmitter list
      fetchTransmitters();
    } catch (error) {
      console.error('Failed to simulate transmitter:', error);
    } finally {
      setIsSimulating(false);
    }
  };

  // File upload handler
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    setUploadLoading(true);
    setUploadMessage('Uploading file...');
    
    try {
      // Upload file
      const uploadResult = await audioApi.uploadFile(file);
      setSessionId(uploadResult.session_id);
      
      setUploadMessage('Detecting Auracast transmitters in file...');
      
      // Detect transmitters in file
      const fileTransmitters = await auracastApi.detectFromFile(uploadResult.session_id);
      
      if (fileTransmitters.length > 0) {
        setUploadMessage(`Detected ${fileTransmitters.length} Auracast transmitters in file.`);
        // Refresh transmitter list
        fetchTransmitters();
      } else {
        setUploadMessage('No Auracast transmitters detected in file.');
      }
    } catch (error) {
      console.error('File upload or processing failed:', error);
      setUploadMessage(`Error: ${error.message}`);
    } finally {
      setUploadLoading(false);
      // Clear the file input
      event.target.value = '';
    }
  };

  // Format date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString();
  };

  return (
    <Container>
      <Header>
        <Title>Auracast Detector</Title>
        <Subtitle>
          Detect and manage Bluetooth LE Audio transmitters in your environment
        </Subtitle>
      </Header>

      <ControlPanel>
        {!isDetecting ? (
          <Button onClick={handleStartDetection} disabled={isLoading}>
            {isLoading ? <LoadingSpinner /> : '📡'} Start Detection
          </Button>
        ) : (
          <Button onClick={handleStopDetection} disabled={isLoading}>
            {isLoading ? <LoadingSpinner /> : '⏹️'} Stop Detection
          </Button>
        )}
        
        <Button 
          secondary 
          onClick={handleSimulateTransmitter} 
          disabled={isSimulating}
        >
          {isSimulating ? <LoadingSpinner /> : '🔄'} Simulate Transmitter
        </Button>
      </ControlPanel>

      <UploadSection>
        <FileInputLabel htmlFor="file-upload">
          📂 Upload Audio File
        </FileInputLabel>
        <FileInput 
          id="file-upload" 
          type="file" 
          accept=".wav,.mp3,.aac,.ogg,.m4a,.flac"
          onChange={handleFileUpload}
          disabled={uploadLoading}
        />
        {uploadMessage && <UploadMessage>{uploadMessage}</UploadMessage>}
      </UploadSection>

      <TransmitterList>
        <h2>Detected Transmitters</h2>
        
        {transmitters.length === 0 ? (
          <EmptyState>
            <span style={{ fontSize: '48px' }}>📡</span>
            <EmptyStateText>
              No Auracast transmitters detected.
              {!isDetecting && " Start detection or upload an audio file to detect transmitters."}
            </EmptyStateText>
          </EmptyState>
        ) : (
          transmitters.map(transmitter => (
            <TransmitterCard key={transmitter.id}>
              <TransmitterInfo>
                <TransmitterName>{transmitter.name}</TransmitterName>
                <TransmitterDetail>Frequency Band: {transmitter.frequency_band}</TransmitterDetail>
                <TransmitterDetail>Modulation: {transmitter.modulation}</TransmitterDetail>
                <TransmitterDetail>Detected at: {formatDate(transmitter.detected_at)}</TransmitterDetail>
                <SignalStrength>
                  <span>Signal:</span>
                  <StrengthContainer>
                    <SignalBar strength={transmitter.signal_strength} />
                  </StrengthContainer>
                  <span>{Math.round(transmitter.signal_strength * 100)}%</span>
                </SignalStrength>
              </TransmitterInfo>
              <Button 
                secondary 
                onClick={() => handleStopTransmitter(transmitter.id)}
              >
                🛑 Stop
              </Button>
            </TransmitterCard>
          ))
        )}
      </TransmitterList>
    </Container>
  );
};

export default AuracastDetector;