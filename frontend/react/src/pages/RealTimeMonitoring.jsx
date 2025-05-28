import { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import useRealTimeAudio from '../hooks/useRealTimeAudio';
import AudioWaveform from '../components/AudioWaveform';

// Styled components
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
`;

const Title = styled.h1`
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #ffffff 0%, #fbbf24 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1.5rem;
`;

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
  align-items: center;
`;

const Card = styled.div`
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
`;

const CardTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #3b82f6;
`;

const StatusContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1rem;
`;

const StatusItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatusLabel = styled.span`
  font-size: 0.9rem;
  color: var(--medium-text);
  margin-bottom: 0.25rem;
`;

const StatusValue = styled.span`
  font-weight: 500;
  color: var(--dark-text);
`;

const EnvironmentIndicator = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const EnvironmentDot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 0.5rem;
  background-color: ${props => {
    switch(props.type) {
      case 'quiet': return '#34C759'; // Green
      case 'normal': return '#30B0FF'; // Blue
      case 'noisy': return '#FF9500'; // Orange
      default: return '#8E8E93'; // Gray
    }
  }};
`;

const EnvironmentText = styled.span`
  font-weight: 500;
  color: var(--dark-text);
`;

const ParamSlider = styled.div`
  margin-bottom: 1.5rem;
`;

const SliderLabel = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const SliderName = styled.span`
  color: var(--dark-text);
`;

const SliderValue = styled.span`
  color: var(--medium-text);
`;

const Slider = styled.input.attrs({ type: 'range' })`
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  height: 4px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 2px;
  outline: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--primary-color);
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
  
  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--primary-color);
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
`;

const IssuesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const IssueItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
  color: var(--dark-text);

  &:before {
    content: '⚠️';
    margin-right: 0.5rem;
  }
`;

const AdaptiveToggle = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const ToggleLabel = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const ToggleSwitch = styled.span`
  position: relative;
  display: inline-block;
  width: 40px;
  height: 24px;
  background-color: ${props => props.checked ? 'var(--primary-color)' : '#ccc'};
  border-radius: 34px;
  transition: background-color 0.3s;
  margin-right: 0.5rem;

  &:before {
    position: absolute;
    content: "";
    height: 20px;
    width: 20px;
    left: 2px;
    bottom: 2px;
    background-color: white;
    border-radius: 50%;
    transition: transform 0.3s;
    transform: ${props => props.checked ? 'translateX(16px)' : 'translateX(0)'};
  }
`;

const InfoText = styled.p`
  color: var(--medium-text);
  margin-bottom: 1rem;
  font-size: 0.9rem;
`;

const WaveformContainer = styled.div`
  margin-top: 1.5rem;
  height: 200px;
`;

// Helper function to map issue codes to readable messages
const getIssueMessage = (issueCode) => {
  const issueMessages = {
    'audio_clipping': 'Audio clipping detected - reduce input volume',
    'low_signal': 'Low signal level - increase input volume',
    'high_noise': 'High background noise detected',
    'poor_snr': 'Poor signal-to-noise ratio'
  };
  
  return issueMessages[issueCode] || issueCode;
};

const RealTimeMonitoring = () => {
  // Use our custom hook for real-time audio
  const {
    isRecording,
    isProcessing,
    isMonitoring,
    enhancementParams,
    detectedIssues,
    environmentType,
    error,
    startRecording,
    stopRecording,
    updateEnhancementParams
  } = useRealTimeAudio({ chunkSizeMs: 2000 });
  
  // Local state for UI
  const [localParams, setLocalParams] = useState({
    noise_reduction: 0.5,
    voice_amplification: 1.5,
    clarity_boost: 0.3,
    adaptive_mode: true
  });
  
  // Update local params when backend params change
  useEffect(() => {
    setLocalParams(prevParams => ({
      ...prevParams,
      ...enhancementParams
    }));
  }, [enhancementParams]);
  
  // Handle parameter change
  const handleParamChange = (param, value) => {
    const numValue = parseFloat(value);
    setLocalParams(prev => ({
      ...prev,
      [param]: numValue
    }));
  };
  
  // Handle adaptive mode toggle
  const handleAdaptiveToggle = (checked) => {
    setLocalParams(prev => ({
      ...prev,
      adaptive_mode: checked
    }));
  };
  
  // Apply parameters to backend
  const applyParams = () => {
    updateEnhancementParams(localParams);
  };
  
  // Format environment name for display
  const formatEnvironment = (env) => {
    return env.charAt(0).toUpperCase() + env.slice(1);
  };
  
  return (
    <Container>
      <Header>
        <Title>Real-Time Adaptive Voice Enhancement</Title>
        <Subtitle>
          State-of-the-art voice detection with adaptive enhancement. 
          The system continuously monitors audio and automatically optimizes 
          enhancement parameters in real-time.
        </Subtitle>
        
        <Controls>
          {!isRecording ? (
            <button onClick={startRecording}>
              Start Monitoring
            </button>
          ) : (
            <button onClick={stopRecording}>
              Stop Monitoring
            </button>
          )}
          {!localParams.adaptive_mode && (
            <button 
              onClick={applyParams}
              disabled={!isMonitoring}
              className="secondary"
            >
              Apply Settings
            </button>
          )}
        </Controls>
        
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}
      </Header>
      
      <div className="row">
        <div className="col-md-8">
          <Card>
            <CardTitle>Real-Time Monitoring</CardTitle>
            <StatusContainer>
              <StatusItem>
                <StatusLabel>Status</StatusLabel>
                <StatusValue>{isMonitoring ? 'Active' : 'Inactive'}</StatusValue>
              </StatusItem>
              <StatusItem>
                <StatusLabel>Processing</StatusLabel>
                <StatusValue>{isProcessing ? 'Processing' : 'Idle'}</StatusValue>
              </StatusItem>
            </StatusContainer>
            
            <EnvironmentIndicator>
              <EnvironmentDot type={environmentType} />
              <EnvironmentText>
                Environment: {formatEnvironment(environmentType)}
              </EnvironmentText>
            </EnvironmentIndicator>
            
            {detectedIssues.length > 0 && (
              <>
                <CardTitle>Detected Issues</CardTitle>
                <IssuesList>
                  {detectedIssues.map((issue, index) => (
                    <IssueItem key={index}>
                      {getIssueMessage(issue)}
                    </IssueItem>
                  ))}
                </IssuesList>
              </>
            )}
            
            <WaveformContainer>
              {isRecording ? (
                <AudioWaveform 
                  isRecording={true} 
                  waveColor={environmentType === 'quiet' ? '#34C759' : 
                             environmentType === 'noisy' ? '#FF3B30' : '#30B0FF'} 
                  height={150}
                  showControls={false}
                />
              ) : (
                <div style={{ 
                  height: '150px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'var(--medium-text)',
                  border: '1px dashed rgba(0, 0, 0, 0.1)',
                  borderRadius: '8px'
                }}>
                  Start monitoring to see real-time audio visualization
                </div>
              )}
            </WaveformContainer>
          </Card>
        </div>
        
        <div className="col-md-4">
          <Card>
            <CardTitle>Enhancement Settings</CardTitle>
            
            <AdaptiveToggle>
              <ToggleLabel>
                <ToggleSwitch 
                  checked={localParams.adaptive_mode}
                  onClick={() => handleAdaptiveToggle(!localParams.adaptive_mode)}
                />
                Adaptive Mode
              </ToggleLabel>
            </AdaptiveToggle>
            
            <InfoText>
              {localParams.adaptive_mode 
                ? 'The system will automatically adjust parameters based on environmental conditions.' 
                : 'You have manual control over enhancement parameters.'}
            </InfoText>
            
            <ParamSlider>
              <SliderLabel>
                <SliderName>Noise Reduction</SliderName>
                <SliderValue>{(localParams.noise_reduction * 100).toFixed(0)}%</SliderValue>
              </SliderLabel>
              <Slider
                min="0"
                max="1"
                step="0.05"
                value={localParams.noise_reduction}
                onChange={(e) => handleParamChange('noise_reduction', e.target.value)}
                disabled={localParams.adaptive_mode}
              />
            </ParamSlider>
            
            <ParamSlider>
              <SliderLabel>
                <SliderName>Voice Amplification</SliderName>
                <SliderValue>{localParams.voice_amplification.toFixed(1)}x</SliderValue>
              </SliderLabel>
              <Slider
                min="1"
                max="3"
                step="0.1"
                value={localParams.voice_amplification}
                onChange={(e) => handleParamChange('voice_amplification', e.target.value)}
                disabled={localParams.adaptive_mode}
              />
            </ParamSlider>
            
            <ParamSlider>
              <SliderLabel>
                <SliderName>Clarity Boost</SliderName>
                <SliderValue>{(localParams.clarity_boost * 100).toFixed(0)}%</SliderValue>
              </SliderLabel>
              <Slider
                min="0"
                max="1"
                step="0.05"
                value={localParams.clarity_boost}
                onChange={(e) => handleParamChange('clarity_boost', e.target.value)}
                disabled={localParams.adaptive_mode}
              />
            </ParamSlider>
          </Card>
        </div>
      </div>
    </Container>
  );
};

export default RealTimeMonitoring;