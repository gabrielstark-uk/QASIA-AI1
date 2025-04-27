import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { FaPlay, FaPause, FaDownload, FaTrash, FaPlus } from 'react-icons/fa';
import { BiAnalyse } from 'react-icons/bi';
import useWebAudioProcessor from '../hooks/useWebAudioProcessor';
import ShaderAudioVisualizer from './ShaderAudioVisualizer';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(20, 20, 30, 0.8) 0%, rgba(40, 40, 60, 0.8) 100%);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const Title = styled.h3`
  color: var(--primary-color);
  margin: 0 0 1rem;
  border-bottom: 2px solid rgba(255, 51, 102, 0.3);
  padding-bottom: 0.5rem;
`;

const ControlsSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
`;

const Button = styled.button`
  background: ${props => props.$primary ? 
    'linear-gradient(90deg, var(--primary-color), var(--accent-color))' : 
    'rgba(40, 40, 60, 0.6)'};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1rem;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  backdrop-filter: blur(4px);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    background: ${props => props.$primary ? 
      'linear-gradient(90deg, var(--accent-color), var(--primary-color))' : 
      'rgba(60, 60, 80, 0.6)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const FileUpload = styled.div`
  position: relative;
  overflow: hidden;
  
  input[type="file"] {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
    width: 100%;
    height: 100%;
    cursor: pointer;
  }
`;

const ProcessingSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ProcessingControls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ProcessingNodesPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ProcessingNodeCard = styled.div`
  background: rgba(30, 30, 40, 0.6);
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  h4 {
    color: var(--primary-color);
    margin: 0 0 0.8rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    
    .control-group {
      flex: 1;
      min-width: 150px;
      
      label {
        display: block;
        font-size: 0.8rem;
        margin-bottom: 0.3rem;
        color: rgba(255, 255, 255, 0.7);
      }
    }
  }
`;

const Slider = styled.div`
  display: flex;
  flex-direction: column;
  
  .slider-container {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    input[type="range"] {
      flex: 1;
      -webkit-appearance: none;
      height: 6px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.1);
      outline: none;
      
      &::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--primary-color);
        cursor: pointer;
      }
    }
    
    .value {
      min-width: 40px;
      text-align: right;
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.8);
    }
  }
`;

const VisualizerContainer = styled.div`
  width: 100%;
  height: 150px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 1rem;
`;

const ProcessingOptionsMenu = styled.div`
  position: relative;
  
  .options-button {
    background: rgba(255, 51, 102, 0.2);
    border: 1px solid rgba(255, 51, 102, 0.3);
    color: white;
    border-radius: 4px;
    padding: 0.4rem 0.8rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    cursor: pointer;
    font-size: 0.85rem;
    
    &:hover {
      background: rgba(255, 51, 102, 0.3);
    }
  }
  
  .dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 0.5rem;
    background: rgba(20, 20, 30, 0.95);
    border-radius: 8px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.1);
    z-index: 10;
    overflow: hidden;
    
    button {
      display: block;
      width: 100%;
      text-align: left;
      padding: 0.6rem 1rem;
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      
      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }
    }
  }
`;

const CurrentFileDisplay = styled.div`
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 250px;
  
  &.no-file {
    color: rgba(255, 255, 255, 0.4);
  }
`;

const VolumeControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
  
  label {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.7);
  }
  
  input[type="range"] {
    width: 100px;
    -webkit-appearance: none;
    height: 4px;
    border-radius: 2px;
    background: rgba(255, 255, 255, 0.2);
    outline: none;
    
    &::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--primary-color);
      cursor: pointer;
    }
  }
`;

/**
 * JavaScript Audio Processor Component
 * Demonstrates client-side audio processing with Web Audio API
 */
const JavaScriptAudioProcessor = () => {
  const {
    isInitialized,
    isPlaying,
    audioBuffer,
    volume,
    setVolume,
    processingNodes,
    loadAudio,
    playAudio,
    stopAudio,
    addFilter,
    updateFilterParams,
    addCompressor,
    addDelay,
    addReverb,
    removeProcessingNode,
    clearProcessingNodes,
    exportAsWav,
    getVisualizationData,
    audioContext
  } = useWebAudioProcessor();
  
  const [currentFile, setCurrentFile] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [visualizationData, setVisualizationData] = useState({
    frequencyData: new Uint8Array(0),
    timeDomainData: new Uint8Array(0)
  });
  
  const animationRef = useRef(null);
  const dropdownRef = useRef(null);
  
  const [errorMessage, setErrorMessage] = useState(null);
  
  // Handle file selection
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setCurrentFile(file);
    setErrorMessage(null);
    
    // Check if file is likely a video based on its type or extension
    const isLikelyVideo = 
      file.type.includes('video') || 
      file.name.toLowerCase().match(/\.(mp4|mov|avi|wmv|flv|mkv|webm)$/);
    
    // Provide helpful message for video files
    if (isLikelyVideo) {
      // Still try to load it, but warn the user
      setErrorMessage(
        "Note: You've selected a video file. Web browsers can extract audio from some video formats, " +
        "but this may not work in all browsers. If you encounter issues, try using the server-side " + 
        "processor in the Audio Master section, which can handle all video formats."
      );
    }
    
    const result = await loadAudio(file);
    if (!result.success) {
      console.error('Error loading audio:', result.error);
      
      // Special message for video files that failed to load
      if (isLikelyVideo && result.error) {
        setErrorMessage(
          "Could not extract audio from this video file in your browser. " +
          "Please use the Audio Master processor instead for video files. " +
          "Technical details: " + result.error
        );
      } else {
        setErrorMessage(result.error || 'Failed to load audio file');
      }
    } else if (!isLikelyVideo) {
      // Clear any warning messages if the file loaded successfully and wasn't a video
      setErrorMessage(null);
    }
  };
  
  // Toggle playback
  const togglePlayback = async () => {
    if (isPlaying) {
      stopAudio();
    } else {
      try {
        // Web Audio requires a user gesture to start audio context in many browsers
        // Force a context resume before trying to play
        if (audioContext && audioContext.state === 'suspended') {
          console.log('Resuming suspended audio context on user interaction');
          await audioContext.resume();
        }
        
        // Brief delay to ensure context is fully resumed
        await new Promise(resolve => setTimeout(resolve, 100));
        
        await playAudio(0);
      } catch (error) {
        console.error('Error in togglePlayback:', error);
        setErrorMessage('Playback failed: ' + (error.message || 'Unknown error'));
      }
    }
  };
  
  // Export processed audio
  const handleExport = async () => {
    const wavBlob = await exportAsWav();
    if (!wavBlob) return;
    
    // Create download link
    const url = URL.createObjectURL(wavBlob);
    const filename = currentFile 
      ? `processed_${currentFile.name.replace(/\.[^/.]+$/, "")}.wav` 
      : 'processed_audio.wav';
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    
    // Clean up
    URL.revokeObjectURL(url);
  };
  
  // Add a new processing node
  const addProcessingNode = (type) => {
    switch (type) {
      case 'lowpass':
        addFilter('lowpass', { frequency: 1000, Q: 1 });
        break;
      case 'highpass':
        addFilter('highpass', { frequency: 500, Q: 1 });
        break;
      case 'bandpass':
        addFilter('bandpass', { frequency: 1500, Q: 2 });
        break;
      case 'compressor':
        addCompressor({ threshold: -24, ratio: 4, attack: 0.003, release: 0.25 });
        break;
      case 'delay':
        addDelay({ delayTime: 0.3, feedback: 0.4, mix: 0.3 });
        break;
      case 'reverb':
        addReverb({ decayTime: 2.0, mix: 0.3 });
        break;
      default:
        console.warn(`Unknown processing type: ${type}`);
    }
    
    setIsDropdownOpen(false);
  };
  
  // Handle clicks outside the dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // Update visualization
  useEffect(() => {
    if (!isInitialized) return;
    
    const updateVisualization = () => {
      const data = getVisualizationData();
      setVisualizationData(data);
      animationRef.current = requestAnimationFrame(updateVisualization);
    };
    
    updateVisualization();
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInitialized, getVisualizationData]);
  
  // Render filter controls
  const renderFilterControls = (node) => {
    const params = node.params || {};
    
    return (
      <div className="controls">
        {node.filterType !== 'notch' && node.filterType !== 'allpass' && (
          <div className="control-group">
            <label>Frequency</label>
            <Slider>
              <div className="slider-container">
                <input 
                  type="range" 
                  min="20" 
                  max="20000" 
                  step="1" 
                  value={params.frequency || 1000}
                  onChange={(e) => updateFilterParams(node.id, { frequency: Number(e.target.value) })}
                />
                <span className="value">{params.frequency || 1000} Hz</span>
              </div>
            </Slider>
          </div>
        )}
        
        <div className="control-group">
          <label>Q Factor</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0.1" 
                max="20" 
                step="0.1" 
                value={params.Q || 1}
                onChange={(e) => updateFilterParams(node.id, { Q: Number(e.target.value) })}
              />
              <span className="value">{params.Q?.toFixed(1) || '1.0'}</span>
            </div>
          </Slider>
        </div>
        
        {(node.filterType === 'lowshelf' || node.filterType === 'highshelf' || node.filterType === 'peaking') && (
          <div className="control-group">
            <label>Gain</label>
            <Slider>
              <div className="slider-container">
                <input 
                  type="range" 
                  min="-40" 
                  max="40" 
                  step="0.5" 
                  value={params.gain || 0}
                  onChange={(e) => updateFilterParams(node.id, { gain: Number(e.target.value) })}
                />
                <span className="value">{params.gain || 0} dB</span>
              </div>
            </Slider>
          </div>
        )}
      </div>
    );
  };
  
  // Render compressor controls
  const renderCompressorControls = (node) => {
    const params = node.params || {};
    
    return (
      <div className="controls">
        <div className="control-group">
          <label>Threshold</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="-60" 
                max="0" 
                step="1" 
                value={params.threshold || -24}
                onChange={(e) => updateFilterParams(node.id, { threshold: Number(e.target.value) })}
              />
              <span className="value">{params.threshold || -24} dB</span>
            </div>
          </Slider>
        </div>
        
        <div className="control-group">
          <label>Ratio</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="1" 
                max="20" 
                step="0.5" 
                value={params.ratio || 4}
                onChange={(e) => updateFilterParams(node.id, { ratio: Number(e.target.value) })}
              />
              <span className="value">{params.ratio || 4}:1</span>
            </div>
          </Slider>
        </div>
        
        <div className="control-group">
          <label>Attack</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0.001" 
                max="1" 
                step="0.001" 
                value={params.attack || 0.003}
                onChange={(e) => updateFilterParams(node.id, { attack: Number(e.target.value) })}
              />
              <span className="value">{(params.attack || 0.003) * 1000} ms</span>
            </div>
          </Slider>
        </div>
        
        <div className="control-group">
          <label>Release</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0.01" 
                max="2" 
                step="0.01" 
                value={params.release || 0.25}
                onChange={(e) => updateFilterParams(node.id, { release: Number(e.target.value) })}
              />
              <span className="value">{params.release || 0.25} s</span>
            </div>
          </Slider>
        </div>
      </div>
    );
  };
  
  // Render delay controls
  const renderDelayControls = (node) => {
    const params = node.params || {};
    
    return (
      <div className="controls">
        <div className="control-group">
          <label>Delay Time</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0.01" 
                max="2" 
                step="0.01" 
                value={params.delayTime || 0.3}
                onChange={(e) => updateFilterParams(node.id, { delayTime: Number(e.target.value) })}
              />
              <span className="value">{(params.delayTime || 0.3) * 1000} ms</span>
            </div>
          </Slider>
        </div>
        
        <div className="control-group">
          <label>Feedback</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0" 
                max="0.95" 
                step="0.01" 
                value={params.feedback || 0.4}
                onChange={(e) => updateFilterParams(node.id, { feedback: Number(e.target.value) })}
              />
              <span className="value">{Math.round((params.feedback || 0.4) * 100)}%</span>
            </div>
          </Slider>
        </div>
        
        <div className="control-group">
          <label>Mix</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01" 
                value={params.mix || 0.3}
                onChange={(e) => updateFilterParams(node.id, { mix: Number(e.target.value) })}
              />
              <span className="value">{Math.round((params.mix || 0.3) * 100)}%</span>
            </div>
          </Slider>
        </div>
      </div>
    );
  };
  
  // Render reverb controls
  const renderReverbControls = (node) => {
    const params = node.params || {};
    
    return (
      <div className="controls">
        <div className="control-group">
          <label>Decay Time</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0.1" 
                max="10" 
                step="0.1" 
                value={params.decayTime || 2.0}
                onChange={(e) => updateFilterParams(node.id, { decayTime: Number(e.target.value) })}
              />
              <span className="value">{params.decayTime || 2.0} s</span>
            </div>
          </Slider>
        </div>
        
        <div className="control-group">
          <label>Mix</label>
          <Slider>
            <div className="slider-container">
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01" 
                value={params.mix || 0.3}
                onChange={(e) => updateFilterParams(node.id, { mix: Number(e.target.value) })}
              />
              <span className="value">{Math.round((params.mix || 0.3) * 100)}%</span>
            </div>
          </Slider>
        </div>
      </div>
    );
  };
  
  // Render processing node controls based on type
  const renderNodeControls = (node) => {
    switch (node.type) {
      case 'filter':
        return renderFilterControls(node);
      case 'compressor':
        return renderCompressorControls(node);
      case 'delay':
        return renderDelayControls(node);
      case 'reverb':
        return renderReverbControls(node);
      default:
        return <div>No controls available for this node type.</div>;
    }
  };
  
  // Get node display name
  const getNodeDisplayName = (node) => {
    switch (node.type) {
      case 'filter':
        return `${node.filterType.charAt(0).toUpperCase() + node.filterType.slice(1)} Filter`;
      case 'compressor':
        return 'Dynamics Compressor';
      case 'delay':
        return 'Delay Effect';
      case 'reverb':
        return 'Reverb Effect';
      default:
        return 'Processing Node';
    }
  };
  
  return (
    <Container>
      <Title>JavaScript Audio Processor <small style={{ fontSize: '0.7em', opacity: 0.7 }}>Client-side audio processing with Web Audio API</small></Title>
      
      <VisualizerContainer>
        <ShaderAudioVisualizer 
          height="150px"
          active={isPlaying}
          status={isPlaying ? 'active' : 'inactive'}
          signalStrength={0.7}
          visualizationType="waveform"
          colorScheme={{
            baseColor: 'rgb(180, 50, 50)',
            accentColor: 'rgb(255, 80, 80)'
          }}
          background="rgba(15, 15, 25, 0.7)"
        />
      </VisualizerContainer>
      
      <ControlsSection>
        <FileUpload>
          <Button as="div">
            Select Audio File
            <input 
              type="file" 
              accept="audio/*,video/*,.mp3,.wav,.m4a,.aac,.flac,.ogg,.opus,.aiff,.wma,.alac,.mp4,.mov,.avi,.wmv"
              onChange={handleFileChange}
            />
          </Button>
        </FileUpload>
        
        <CurrentFileDisplay className={!currentFile ? 'no-file' : ''}>
          {currentFile ? currentFile.name : 'No file selected'}
        </CurrentFileDisplay>
        
        {errorMessage && (
          <div style={{
            color: '#ff3366',
            background: 'rgba(255, 51, 102, 0.1)',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            margin: '0.5rem 0',
            fontSize: '0.85rem',
            borderLeft: '3px solid #ff3366',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            {errorMessage}
          </div>
        )}
        
        <VolumeControl>
          <label>Volume:</label>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </VolumeControl>
        
        <Button 
          onClick={togglePlayback}
          disabled={!audioBuffer}
          $primary
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
          {isPlaying ? 'Pause' : 'Play'}
        </Button>
        
        <Button 
          onClick={handleExport}
          disabled={!audioBuffer}
        >
          <FaDownload />
          Export
        </Button>
        
        <Button 
          onClick={clearProcessingNodes}
          disabled={processingNodes.length === 0}
        >
          <FaTrash />
          Clear Effects
        </Button>
      </ControlsSection>
      
      <ProcessingSection>
        <ProcessingControls>
          <ProcessingOptionsMenu ref={dropdownRef}>
            <div 
              className="options-button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <FaPlus />
              Add Effect
            </div>
            
            {isDropdownOpen && (
              <div className="dropdown">
                <button onClick={() => addProcessingNode('lowpass')}>Lowpass Filter</button>
                <button onClick={() => addProcessingNode('highpass')}>Highpass Filter</button>
                <button onClick={() => addProcessingNode('bandpass')}>Bandpass Filter</button>
                <button onClick={() => addProcessingNode('compressor')}>Compressor</button>
                <button onClick={() => addProcessingNode('delay')}>Delay</button>
                <button onClick={() => addProcessingNode('reverb')}>Reverb</button>
              </div>
            )}
          </ProcessingOptionsMenu>
        </ProcessingControls>
        
        <ProcessingNodesPanel>
          {processingNodes.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.5)', padding: '1rem' }}>
              <BiAnalyse style={{ fontSize: '2rem', marginBottom: '0.5rem' }} />
              <p>No effects added yet. Add an effect to start processing.</p>
            </div>
          ) : (
            processingNodes.map(node => (
              <ProcessingNodeCard key={node.id}>
                <h4>
                  {getNodeDisplayName(node)}
                  <Button 
                    onClick={() => removeProcessingNode(node.id)}
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.1)', 
                      padding: '0.3rem',
                      borderRadius: '4px'
                    }}
                  >
                    <FaTrash size={12} />
                  </Button>
                </h4>
                {renderNodeControls(node)}
              </ProcessingNodeCard>
            ))
          )}
        </ProcessingNodesPanel>
      </ProcessingSection>
    </Container>
  );
};

export default JavaScriptAudioProcessor;