import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { FaMagic, FaFileAudio, FaDownload, FaPlay, FaPause, FaVolumeUp, FaWaveSquare, FaCog } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useAuth } from '../../contexts/AuthContext';
import WaveSurfer from 'wavesurfer.js';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1rem;
  border-radius: 12px;
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.8)'};
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  border: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'};
  overflow: hidden;
`;

const UploadSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const UploadBox = styled.div`
  width: 100%;
  border: 2px dashed ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
  border-radius: 8px;
  padding: 3rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background: ${({ isDragActive, $$$isDarkMode }) => 
    isDragActive 
      ? (isDarkMode ? 'rgba(255, 59, 48, 0.1)' : 'rgba(255, 59, 48, 0.05)')
      : 'transparent'
  };
  
  &:hover {
    border-color: var(--color-primary);
    background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 59, 48, 0.05)' : 'rgba(255, 59, 48, 0.02)'};
  }
  
  svg {
    font-size: 3rem;
    color: var(--color-primary);
    margin-bottom: 1rem;
  }
`;

const UploadText = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
`;

const UploadSubtext = styled.div`
  font-size: 0.9rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
`;

const VisuallyHiddenInput = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
`;

const ProcessingSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ControlsPanel = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ControlGroup = styled.div`
  flex: 1;
  min-width: 200px;
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.9)'};
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'};
`;

const ControlLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
`;

const RangeSlider = styled.input`
  width: 100%;
  height: 6px;
  -webkit-appearance: none;
  appearance: none;
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
  border-radius: 3px;
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--color-primary);
    cursor: pointer;
  }
  
  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--color-primary);
    cursor: pointer;
    border: none;
  }
`;

const SliderValue = styled.div`
  margin-top: 0.3rem;
  font-size: 0.8rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
  text-align: right;
`;

const CheckboxControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
`;

const Checkbox = styled.input`
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 4px;
  border: 2px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.8)'};
  outline: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  &:checked {
    background: var(--color-primary);
    border-color: var(--color-primary);
    
    &::after {
      content: '';
      width: 10px;
      height: 10px;
      background: white;
      border-radius: 2px;
      position: absolute;
    }
  }
`;

const CheckboxLabel = styled.label`
  font-size: 0.9rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  cursor: pointer;
`;

const WaveformContainer = styled.div`
  width: 100%;
  height: 150px;
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.9)'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'};
  overflow: hidden;
`;

const Waveform = styled.div`
  width: 100%;
  height: 100%;
`;

const AudioControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ControlButton = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background: ${({ $$$primary }) => $$$primary ? 'var(--color-$$$primary)' : 'rgba(255, 255, 255, 0.1)'};
  color: ${({ $$$primary }) => $$$primary ? 'white' : 'var(--color-$$$primary)'};
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const ProcessButton = styled.button`
  padding: 1rem 2rem;
  border-radius: 8px;
  border: none;
  background: linear-gradient(to right, var(--color-primary), var(--color-secondary));
  color: white;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  max-width: 300px;
  margin: 1rem auto;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 59, 48, 0.3);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const ComparisonSection = styled.div`
  display: ${({ visible }) => visible ? 'block' : 'none'};
  margin-top: 2rem;
`;

const ComparisonHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const ComparisonTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const DownloadButton = styled.button`
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  border: none;
  background: var(--color-success);
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 200, 0, 0.3);
  }
`;

const ComparisonTabs = styled.div`
  display: flex;
  margin-bottom: 1rem;
  border-bottom: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
`;

const ComparisonTab = styled.button`
  padding: 0.75rem 1.5rem;
  background: none;
  border: none;
  color: ${({ active, $$$isDarkMode }) => active ? 'var(--color-$$$primary)' : ($$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)')};
  font-size: 1rem;
  font-weight: ${({ active }) => active ? '600' : '400'};
  cursor: pointer;
  transition: all 0.2s;
  border-bottom: 2px solid ${({ active }) => active ? 'var(--color-$$$primary)' : 'transparent'};
  
  &:hover {
    color: var(--color-primary);
  }
`;

const LoadingIndicator = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
`;

const Spinner = styled.div`
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  border-top: 4px solid var(--color-primary);
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const LoadingText = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  margin-bottom: 0.5rem;
`;

const LoadingSubtext = styled.div`
  font-size: 0.9rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
`;

const AudioRestorationSuite = () => {
  const { darkMode } = useDarkMode();
  const { requireAuth } = useAuth();
  
  const [audioFile, setAudioFile] = useState(null);
  const [processedAudio, setProcessedAudio] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('processed');
  
  // Processing parameters
  const [noiseReduction, setNoiseReduction] = useState(70);
  const [clickReduction, setClickReduction] = useState(50);
  const [hissReduction, setHissReduction] = useState(60);
  const [crackleReduction, setCrackleReduction] = useState(50);
  const [humRemoval, setHumRemoval] = useState(80);
  const [bandwidthExtension, setBandwidthExtension] = useState(30);
  const [dynamicRange, setDynamicRange] = useState(50);
  const [isSpectralRepairEnabled, setIsSpectralRepairEnabled] = useState(true);
  const [isPhaseCorrection, setIsPhaseCorrection] = useState(true);
  
  const waveformRef = useRef(null);
  const wavesurferRef = useRef(null);
  const fileInputRef = useRef(null);
  
  // Initialize WaveSurfer when the component mounts
  useEffect(() => {
    return () => {
      if (wavesurferRef.current) {
        wavesurferRef.current.destroy();
      }
    };
  }, []);
  
  // Update WaveSurfer when audio file changes
  useEffect(() => {
    if (!audioFile) return;
    
    if (wavesurferRef.current) {
      wavesurferRef.current.destroy();
    }
    
    const wavesurfer = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: darkMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)',
      progressColor: 'var(--color-primary)',
      cursorColor: 'var(--color-secondary)',
      barWidth: 2,
      barRadius: 3,
      cursorWidth: 1,
      height: 80,
      barGap: 2,
    });
    
    wavesurferRef.current = wavesurfer;
    
    const audioUrl = URL.createObjectURL(audioFile);
    wavesurfer.load(audioUrl);
    
    wavesurfer.on('ready', () => {
      // Wavesurfer is ready
    });
    
    wavesurfer.on('play', () => {
      setIsPlaying(true);
    });
    
    wavesurfer.on('pause', () => {
      setIsPlaying(false);
    });
    
    wavesurfer.on('finish', () => {
      setIsPlaying(false);
    });
    
    return () => {
      URL.revokeObjectURL(audioUrl);
    };
  }, [audioFile, darkMode]);
  
  // Update WaveSurfer when activeTab and processedAudio change
  useEffect(() => {
    if (!wavesurferRef.current || (!audioFile && !processedAudio)) return;
    
    if (activeTab === 'original' && audioFile) {
      const audioUrl = URL.createObjectURL(audioFile);
      wavesurferRef.current.load(audioUrl);
      return () => URL.revokeObjectURL(audioUrl);
    } else if (activeTab === 'processed' && processedAudio) {
      wavesurferRef.current.load(processedAudio);
    }
  }, [activeTab, processedAudio, audioFile]);
  
  const handleFileChange = (event) => {
    // Check if the user is authenticated before allowing file upload
    if (!requireAuth(() => handleFileChange(event))) {
      return;
    }
    
    const file = event.target.files[0];
    if (file) {
      validateAndSetAudioFile(file);
    }
  };
  
  const handleDrop = (event) => {
    event.preventDefault();
    
    // Check if the user is authenticated before allowing file drop
    if (!requireAuth(() => handleDrop(event))) {
      return;
    }
    
    setIsDragActive(false);
    
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      validateAndSetAudioFile(event.dataTransfer.files[0]);
    }
  };
  
  const validateAndSetAudioFile = (file) => {
    const validAudioTypes = ['audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/mp3', 'audio/ogg', 'audio/flac', 'audio/aac', 'audio/m4a', 'audio/mp4'];
    
    if (validAudioTypes.includes(file.type)) {
      setAudioFile(file);
      setProcessedAudio(null);
      toast.success('Audio file loaded successfully');
    } else {
      toast.error('Please upload a valid audio file');
    }
  };
  
  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragActive(true);
  };
  
  const handleDragLeave = () => {
    setIsDragActive(false);
  };
  
  const handlePlayPause = () => {
    if (wavesurferRef.current) {
      wavesurferRef.current.playPause();
    }
  };
  
  const handleProcess = async () => {
    // Check if the user is authenticated before allowing processing
    if (!requireAuth(() => handleProcess())) {
      return;
    }
    
    if (!audioFile) {
      toast.error('Please upload an audio file first');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      formData.append('audio', audioFile);
      formData.append('noise_reduction', noiseReduction);
      formData.append('click_reduction', clickReduction);
      formData.append('hiss_reduction', hissReduction);
      formData.append('crackle_reduction', crackleReduction);
      formData.append('hum_removal', humRemoval);
      formData.append('bandwidth_extension', bandwidthExtension);
      formData.append('dynamic_range', dynamicRange);
      formData.append('spectral_repair', isSpectralRepairEnabled);
      formData.append('phase_correction', isPhaseCorrection);
      
      const response = await fetch('/api/audio-restoration/process', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Audio processing failed');
      }
      
      const blob = await response.blob();
      setProcessedAudio(URL.createObjectURL(blob));
      
      setActiveTab('processed');
      toast.success('Audio successfully restored');
    } catch (error) {
      console.error('Error processing audio:', error);
      toast.error('Failed to process audio. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleDownload = () => {
    if (processedAudio) {
      const a = document.createElement('a');
      a.href = processedAudio;
      a.download = `restored_${audioFile.name}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };
  
  return (
    <Container $$$isDarkMode={darkMode}>
      {!audioFile ? (
        <UploadSection>
          <UploadBox 
            $$$isDarkMode={darkMode} 
            isDragActive={isDragActive}
            onClick={() => fileInputRef.current.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <FaFileAudio />
            <UploadText $$$isDarkMode={darkMode}>Drop your audio file here</UploadText>
            <UploadSubtext $$$isDarkMode={darkMode}>
              Supports MP3, WAV, FLAC, AAC, OGG, and other audio formats
            </UploadSubtext>
            <VisuallyHiddenInput 
              type="file" 
              accept="audio/*" 
              onChange={handleFileChange}
              ref={fileInputRef}
            />
          </UploadBox>
        </UploadSection>
      ) : (
        <ProcessingSection>
          <SectionTitle $$$isDarkMode={darkMode}>
            <FaWaveSquare /> Audio Restoration Controls
          </SectionTitle>
          
          <WaveformContainer $$$isDarkMode={darkMode}>
            <Waveform ref={waveformRef} />
          </WaveformContainer>
          
          <AudioControls>
            <ControlButton primary onClick={handlePlayPause}>
              {isPlaying ? <FaPause /> : <FaPlay />}
            </ControlButton>
          </AudioControls>
          
          <ControlsPanel>
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Noise Reduction</ControlLabel>
              <RangeSlider
                type="range"
                min="0"
                max="100"
                value={noiseReduction}
                onChange={(e) => setNoiseReduction(parseInt(e.target.value))}
                $$$isDarkMode={darkMode}
              />
              <SliderValue $$$isDarkMode={darkMode}>{noiseReduction}%</SliderValue>
            </ControlGroup>
            
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Click & Pop Removal</ControlLabel>
              <RangeSlider
                type="range"
                min="0"
                max="100"
                value={clickReduction}
                onChange={(e) => setClickReduction(parseInt(e.target.value))}
                $$$isDarkMode={darkMode}
              />
              <SliderValue $$$isDarkMode={darkMode}>{clickReduction}%</SliderValue>
            </ControlGroup>
            
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Hiss Reduction</ControlLabel>
              <RangeSlider
                type="range"
                min="0"
                max="100"
                value={hissReduction}
                onChange={(e) => setHissReduction(parseInt(e.target.value))}
                $$$isDarkMode={darkMode}
              />
              <SliderValue $$$isDarkMode={darkMode}>{hissReduction}%</SliderValue>
            </ControlGroup>
            
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Crackle Removal</ControlLabel>
              <RangeSlider
                type="range"
                min="0"
                max="100"
                value={crackleReduction}
                onChange={(e) => setCrackleReduction(parseInt(e.target.value))}
                $$$isDarkMode={darkMode}
              />
              <SliderValue $$$isDarkMode={darkMode}>{crackleReduction}%</SliderValue>
            </ControlGroup>
            
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Hum Removal</ControlLabel>
              <RangeSlider
                type="range"
                min="0"
                max="100"
                value={humRemoval}
                onChange={(e) => setHumRemoval(parseInt(e.target.value))}
                $$$isDarkMode={darkMode}
              />
              <SliderValue $$$isDarkMode={darkMode}>{humRemoval}%</SliderValue>
            </ControlGroup>
            
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Bandwidth Extension</ControlLabel>
              <RangeSlider
                type="range"
                min="0"
                max="100"
                value={bandwidthExtension}
                onChange={(e) => setBandwidthExtension(parseInt(e.target.value))}
                $$$isDarkMode={darkMode}
              />
              <SliderValue $$$isDarkMode={darkMode}>{bandwidthExtension}%</SliderValue>
            </ControlGroup>
            
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Dynamic Range Optimization</ControlLabel>
              <RangeSlider
                type="range"
                min="0"
                max="100"
                value={dynamicRange}
                onChange={(e) => setDynamicRange(parseInt(e.target.value))}
                $$$isDarkMode={darkMode}
              />
              <SliderValue $$$isDarkMode={darkMode}>{dynamicRange}%</SliderValue>
            </ControlGroup>
            
            <ControlGroup $$$isDarkMode={darkMode}>
              <ControlLabel $$$isDarkMode={darkMode}>Advanced Options</ControlLabel>
              <CheckboxControl>
                <Checkbox
                  type="checkbox"
                  checked={isSpectralRepairEnabled}
                  onChange={(e) => setIsSpectralRepairEnabled(e.target.checked)}
                  id="spectral-repair"
                  $$$isDarkMode={darkMode}
                />
                <CheckboxLabel htmlFor="spectral-repair" $$$isDarkMode={darkMode}>
                  Spectral Repair
                </CheckboxLabel>
              </CheckboxControl>
              
              <CheckboxControl>
                <Checkbox
                  type="checkbox"
                  checked={isPhaseCorrection}
                  onChange={(e) => setIsPhaseCorrection(e.target.checked)}
                  id="phase-correction"
                  $$$isDarkMode={darkMode}
                />
                <CheckboxLabel htmlFor="phase-correction" $$$isDarkMode={darkMode}>
                  Phase Correction
                </CheckboxLabel>
              </CheckboxControl>
            </ControlGroup>
          </ControlsPanel>
          
          {isProcessing ? (
            <LoadingIndicator>
              <Spinner />
              <LoadingText $$$isDarkMode={darkMode}>Processing Audio</LoadingText>
              <LoadingSubtext $$$isDarkMode={darkMode}>
                Our unrivaled tech is working to restore your audio. Please wait...
              </LoadingSubtext>
            </LoadingIndicator>
          ) : (
            <ProcessButton onClick={handleProcess} disabled={isProcessing}>
              <FaMagic /> Restore Audio
            </ProcessButton>
          )}
          
          <ComparisonSection visible={processedAudio !== null}>
            <ComparisonHeader>
              <ComparisonTitle $$$isDarkMode={darkMode}>
                <FaVolumeUp /> Audio Comparison
              </ComparisonTitle>
              <DownloadButton onClick={handleDownload}>
                <FaDownload /> Download Restored Audio
              </DownloadButton>
            </ComparisonHeader>
            
            <ComparisonTabs $$$isDarkMode={darkMode}>
              <ComparisonTab
                active={activeTab === 'original'}
                onClick={() => setActiveTab('original')}
                $$$isDarkMode={darkMode}
              >
                Original
              </ComparisonTab>
              <ComparisonTab
                active={activeTab === 'processed'}
                onClick={() => setActiveTab('processed')}
                $$$isDarkMode={darkMode}
              >
                Restored
              </ComparisonTab>
            </ComparisonTabs>
          </ComparisonSection>
        </ProcessingSection>
      )}
    </Container>
  );
};

export default AudioRestorationSuite;