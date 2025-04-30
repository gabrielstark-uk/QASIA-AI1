import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { audioApi } from '../api/audioApi';
import WaveSurfer from 'wavesurfer.js';
import { useNavigate, useParams } from 'react-router-dom';
import { FaPlay, FaPause, FaSpinner, FaVolumeUp, FaMagic, FaFileAudio } from 'react-icons/fa';

const Container = styled.div`
  padding: 2rem;
  max-width: 1600px;
  margin: 0 auto;
  color: #f8f8f8;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  h2 {
    margin: 0;
    font-size: 1.8rem;
    font-weight: 600;
    color: #ff3b30;
  }
`;

const ControlPanel = styled.div`
  background: rgba(28, 28, 30, 0.7);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 59, 48, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
`;

const ParameterGroup = styled.div`
  margin-bottom: 1.5rem;
  
  h3 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
    color: #ff3b30;
    border-bottom: 1px solid rgba(255, 59, 48, 0.3);
    padding-bottom: 0.5rem;
  }
`;

const SliderContainer = styled.div`
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  
  label {
    width: 180px;
    display: inline-block;
    font-size: 0.9rem;
  }
  
  input[type="range"] {
    flex: 1;
    height: 6px;
    background: #333;
    border-radius: 3px;
    appearance: none;
    
    &::-webkit-slider-thumb {
      appearance: none;
      width: 18px;
      height: 18px;
      background: #ff3b30;
      border-radius: 50%;
      cursor: pointer;
    }
  }
  
  span {
    width: 50px;
    text-align: right;
    margin-left: 10px;
    font-size: 0.9rem;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const Button = styled.button`
  background: ${props => props.primary ? '#ff3b30' : 'rgba(28, 28, 30, 0.8)'};
  color: #fff;
  border: 1px solid ${props => props.primary ? '#ff3b30' : 'rgba(255, 255, 255, 0.2)'};
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.primary ? '#e0302a' : 'rgba(40, 40, 42, 0.8)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ResultsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 2rem;
`;

const ResultCard = styled.div`
  background: rgba(28, 28, 30, 0.7);
  border-radius: 12px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 59, 48, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  
  h3 {
    margin-top: 0;
    font-size: 1.2rem;
    color: #ff3b30;
    border-bottom: 1px solid rgba(255, 59, 48, 0.3);
    padding-bottom: 0.5rem;
    margin-bottom: 1rem;
  }
`;

const WaveformContainer = styled.div`
  margin-top: 2rem;
  padding: 1rem;
  background: rgba(20, 20, 22, 0.7);
  border-radius: 8px;
  border: 1px solid rgba(255, 59, 48, 0.2);
  height: 100px;
  position: relative;
`;

const PlaybackControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
`;

const NoiseComponentCard = styled.div`
  background: rgba(40, 40, 42, 0.8);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  h4 {
    margin-top: 0;
    margin-bottom: 0.5rem;
    font-size: 1rem;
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
  
  p {
    margin-top: 1rem;
    color: #fff;
    font-size: 1.2rem;
  }
  
  .spinner {
    animation: spin 1s linear infinite;
    font-size: 2rem;
    color: #ff3b30;
  }
  
  @keyframes spin {
    100% {
      transform: rotate(360deg);
    }
  }
`;

const DetectionResultItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  
  &:last-child {
    border-bottom: none;
  }
  
  .label {
    font-weight: 600;
  }
  
  .value {
    color: ${props => {
      if (props.color === 'red') return '#ff3b30';
      if (props.color === 'yellow') return '#ffcc00';
      if (props.color === 'green') return '#34c759';
      return '#fff';
    }};
  }
`;

const ComprehensiveAnalysis = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [session, setSession] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [activeAudio, setActiveAudio] = useState(null);

  // Component states
  const [componentGains, setComponentGains] = useState({});
  const [numComponents, setNumComponents] = useState(4);
  const [sensitivity, setSensitivity] = useState(0.7);
  const [heightFactor, setHeightFactor] = useState(0.5);
  const [roomSize, setRoomSize] = useState(0.7);
  
  // Refs for waveform
  const waveformRef = useRef(null);
  const wavesurfer = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Initialize session data
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await audioApi.getSessionInfo(sessionId);
        setSession(sessionData);
      } catch (error) {
        console.error('Failed to fetch session:', error);
      }
    };
    
    if (sessionId) {
      fetchSession();
    }
  }, [sessionId]);
  
  // Initialize waveform for current audio
  useEffect(() => {
    if (waveformRef.current && activeAudio) {
      // Destroy previous instance
      if (wavesurfer.current) {
        wavesurfer.current.destroy();
      }
      
      // Create new instance
      wavesurfer.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#ff9f9b',
        progressColor: '#ff3b30',
        cursorColor: '#ffffff',
        barWidth: 2,
        barGap: 1,
        barRadius: 2,
        height: 80,
        normalize: true,
      });
      
      wavesurfer.current.load(activeAudio);
      
      wavesurfer.current.on('ready', () => {
        console.log('Waveform ready');
      });
      
      wavesurfer.current.on('play', () => setIsPlaying(true));
      wavesurfer.current.on('pause', () => setIsPlaying(false));
      wavesurfer.current.on('finish', () => setIsPlaying(false));
      
      return () => {
        if (wavesurfer.current) {
          wavesurfer.current.destroy();
        }
      };
    }
  }, [activeAudio]);
  
  // Toggle play/pause
  const togglePlayPause = () => {
    if (wavesurfer.current) {
      wavesurfer.current.playPause();
    }
  };
  
  // Run the comprehensive analysis
  const runAnalysis = async () => {
    setLoading(true);
    setLoadingText('Running comprehensive audio analysis...');
    
    try {
      // Prepare component gains (default to 1.0 for each)
      const gains = {};
      for (let i = 1; i <= numComponents; i++) {
        gains[`component_${i}`] = componentGains[`component_${i}`] || 1.0;
      }
      
      const params = {
        analyzer: {},
        noise_components: {
          sensitivity: sensitivity,
          num_components: numComponents,
          component_gains: gains
        },
        atmos: {
          height_factor: heightFactor,
          room_size: roomSize
        }
      };
      
      const results = await audioApi.runComprehensiveAnalysis(sessionId, params);
      setAnalysisResults(results);
      
      // Set active audio to the recombined result
      setActiveAudio(audioApi.getAnalysisFileUrl(sessionId, 'recombined'));
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };
  
  // Handle component gain changes
  const handleGainChange = (component, value) => {
    setComponentGains({
      ...componentGains,
      [component]: parseFloat(value)
    });
  };
  
  // Play a specific component or result
  const playComponent = (component) => {
    setActiveAudio(audioApi.getAnalysisFileUrl(sessionId, component));
  };
  
  // Play original audio
  const playOriginal = () => {
    setActiveAudio(audioApi.getPreviewUrl(sessionId));
  };
  
  // Play Dolby Atmos encoded audio
  const playAtmos = () => {
    setActiveAudio(audioApi.getAnalysisFileUrl(sessionId, 'dolby_atmos'));
  };
  
  // Format analysis results for display
  const getDetectionLevel = (value) => {
    if (value < 0.3) return { text: 'Low', color: 'green' };
    if (value < 0.7) return { text: 'Medium', color: 'yellow' };
    return { text: 'High', color: 'red' };
  };
  
  return (
    <Container>
      <Header>
        <h2>AI-Powered Comprehensive Analysis</h2>
      </Header>
      
      <ControlPanel>
        <ParameterGroup>
          <h3>Noise Component Settings</h3>
          <SliderContainer>
            <label>Number of Components:</label>
            <input 
              type="range" 
              min="2" 
              max="5" 
              step="1" 
              value={numComponents} 
              onChange={(e) => setNumComponents(parseInt(e.target.value))}
            />
            <span>{numComponents}</span>
          </SliderContainer>
          
          <SliderContainer>
            <label>Sensitivity:</label>
            <input 
              type="range" 
              min="0.1" 
              max="1.0" 
              step="0.05" 
              value={sensitivity} 
              onChange={(e) => setSensitivity(parseFloat(e.target.value))}
            />
            <span>{sensitivity.toFixed(2)}</span>
          </SliderContainer>
        </ParameterGroup>
        
        <ParameterGroup>
          <h3>Dolby Atmos Settings</h3>
          <SliderContainer>
            <label>Height Factor:</label>
            <input 
              type="range" 
              min="0.1" 
              max="1.0" 
              step="0.05" 
              value={heightFactor} 
              onChange={(e) => setHeightFactor(parseFloat(e.target.value))}
            />
            <span>{heightFactor.toFixed(2)}</span>
          </SliderContainer>
          
          <SliderContainer>
            <label>Room Size:</label>
            <input 
              type="range" 
              min="0.1" 
              max="1.0" 
              step="0.05" 
              value={roomSize} 
              onChange={(e) => setRoomSize(parseFloat(e.target.value))}
            />
            <span>{roomSize.toFixed(2)}</span>
          </SliderContainer>
        </ParameterGroup>
        
        <ButtonContainer>
          <Button primary onClick={runAnalysis} disabled={loading}>
            <FaMagic /> Run Comprehensive Analysis
          </Button>
          <Button onClick={playOriginal} disabled={!session || loading}>
            <FaFileAudio /> Play Original Audio
          </Button>
        </ButtonContainer>
      </ControlPanel>
      
      {analysisResults && (
        <>
          <WaveformContainer>
            <div ref={waveformRef} style={{ width: '100%', height: '100%' }} />
          </WaveformContainer>
          
          <PlaybackControls>
            <Button onClick={togglePlayPause}>
              {isPlaying ? <FaPause /> : <FaPlay />} {isPlaying ? 'Pause' : 'Play'}
            </Button>
            {activeAudio && (
              <span>Currently playing: {
                activeAudio.includes('recombined') ? 'Recombined Audio' :
                activeAudio.includes('dolby_atmos') ? 'Dolby Atmos Encoded' :
                activeAudio.includes('component') ? `Component ${activeAudio.split('/').pop()}` :
                'Original Audio'
              }</span>
            )}
          </PlaybackControls>
          
          <ResultsContainer>
            <ResultCard>
              <h3>Sound Cannon Detection</h3>
              <DetectionResultItem color={getDetectionLevel(analysisResults.sound_cannon_detection.detection_score).color}>
                <span className="label">Detection Score:</span>
                <span className="value">
                  {getDetectionLevel(analysisResults.sound_cannon_detection.detection_score).text} 
                  ({(analysisResults.sound_cannon_detection.detection_score * 100).toFixed(1)}%)
                </span>
              </DetectionResultItem>
              <DetectionResultItem>
                <span className="label">Phase Coherence:</span>
                <span className="value">
                  {(analysisResults.sound_cannon_detection.phase_coherence * 100).toFixed(1)}%
                </span>
              </DetectionResultItem>
              <DetectionResultItem>
                <span className="label">Frequency Range:</span>
                <span className="value">
                  {analysisResults.sound_cannon_detection.frequency_range}
                </span>
              </DetectionResultItem>
            </ResultCard>
            
            <ResultCard>
              <h3>Age-Related Analysis</h3>
              <DetectionResultItem>
                <span className="label">Primary Age Range:</span>
                <span className="value">
                  {analysisResults.age_analysis.primary_age_range}
                </span>
              </DetectionResultItem>
              <DetectionResultItem>
                <span className="label">High Frequency Content:</span>
                <span className="value">
                  {(analysisResults.age_analysis.high_frequency_content * 100).toFixed(1)}%
                </span>
              </DetectionResultItem>
              <DetectionResultItem>
                <span className="label">Mid Frequency Content:</span>
                <span className="value">
                  {(analysisResults.age_analysis.mid_frequency_content * 100).toFixed(1)}%
                </span>
              </DetectionResultItem>
              <DetectionResultItem>
                <span className="label">Low Frequency Content:</span>
                <span className="value">
                  {(analysisResults.age_analysis.low_frequency_content * 100).toFixed(1)}%
                </span>
              </DetectionResultItem>
            </ResultCard>
            
            <ResultCard>
              <h3>Noise Components</h3>
              {analysisResults.noise_components.component_names.map((component, index) => (
                <NoiseComponentCard key={component}>
                  <h4>{component}</h4>
                  <SliderContainer>
                    <label>Volume:</label>
                    <input 
                      type="range" 
                      min="0" 
                      max="2" 
                      step="0.1" 
                      value={componentGains[component] || 1.0} 
                      onChange={(e) => handleGainChange(component, e.target.value)}
                    />
                    <span>{(componentGains[component] || 1.0).toFixed(1)}</span>
                  </SliderContainer>
                  <Button onClick={() => playComponent(component)}>
                    <FaPlay /> Play Component
                  </Button>
                </NoiseComponentCard>
              ))}
              <Button onClick={runAnalysis} style={{ marginTop: '1rem' }}>
                <FaMagic /> Re-analyze with Current Gain Settings
              </Button>
            </ResultCard>
            
            <ResultCard>
              <h3>Dolby Atmos Spatial Audio</h3>
              <p>
                The audio has been encoded with Dolby Atmos-compatible spatial representation
                using the following settings:
              </p>
              <DetectionResultItem>
                <span className="label">Height Factor:</span>
                <span className="value">{analysisResults.atmos_encoding.height_factor.toFixed(2)}</span>
              </DetectionResultItem>
              <DetectionResultItem>
                <span className="label">Room Size:</span>
                <span className="value">{analysisResults.atmos_encoding.room_size.toFixed(2)}</span>
              </DetectionResultItem>
              <Button onClick={playAtmos} style={{ marginTop: '1rem' }}>
                <FaVolumeUp /> Play Atmos Encoded Audio
              </Button>
              <Button onClick={() => playComponent('recombined')} style={{ marginTop: '1rem', marginLeft: '1rem' }}>
                <FaVolumeUp /> Play Recombined Audio
              </Button>
            </ResultCard>
          </ResultsContainer>
        </>
      )}
      
      {loading && (
        <LoadingOverlay>
          <FaSpinner className="spinner" />
          <p>{loadingText}</p>
        </LoadingOverlay>
      )}
    </Container>
  );
};

export default ComprehensiveAnalysis;