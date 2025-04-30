import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FiUpload, FiDownload, FiSettings, FiInfo } from 'react-icons/fi';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';
import AuthRequiredModal from '../common/AuthRequiredModal';
import SubscriptionRequiredModal from '../common/SubscriptionRequiredModal';
import Waveform from '../common/Waveform';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  background: ${({ isDarkMode }) => isDarkMode ? 'var(--color-background-dark)' : 'var(--color-background-light)'};
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  max-width: 1600px;
  width: 100%;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid ${({ isDarkMode }) => isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
  padding-bottom: 1rem;
`;

const Title = styled.h2`
  font-size: 1.8rem;
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  margin: 0;
  display: flex;
  align-items: center;

  svg {
    margin-right: 0.5rem;
    color: var(--color-primary);
  }
`;

const ContentArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (min-width: 992px) {
    flex-direction: row;
  }
`;

const Sidebar = styled.div`
  flex: 0 0 300px;
  background: ${({ isDarkMode }) => isDarkMode ? 'rgba(30, 30, 30, 0.6)' : 'rgba(245, 245, 245, 0.8)'};
  border-radius: 8px;
  padding: 1.5rem;
  height: fit-content;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const UploadSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ isDarkMode }) => isDarkMode ? 'rgba(30, 30, 30, 0.4)' : 'rgba(245, 245, 245, 0.6)'};
  border: 2px dashed ${({ isDarkMode }) => isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
  border-radius: 8px;
  padding: 3rem 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    border-color: var(--color-primary);
  }
`;

const UploadIcon = styled(FiUpload)`
  font-size: 3rem;
  color: var(--color-primary);
  margin-bottom: 1rem;
`;

const UploadText = styled.p`
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  margin-bottom: 1.5rem;
`;

const UploadInput = styled.input`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
`;

const Button = styled.button`
  background: ${({ primary }) => primary ? 'var(--color-primary)' : 'transparent'};
  color: ${({ primary, isDarkMode }) => 
    primary ? 'white' : isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  border: ${({ primary, isDarkMode }) => 
    primary ? 'none' : `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'}`};
  padding: 0.8rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({ primary }) => primary ? 'var(--color-primary-dark)' : 'rgba(255, 59, 48, 0.1)'};
  }
  
  &:disabled {
    background: ${({ primary }) => primary ? 'rgba(255, 59, 48, 0.5)' : 'transparent'};
    cursor: not-allowed;
  }
`;

const RestorationTitle = styled.h3`
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  font-size: 1.2rem;
  margin-top: 0;
  margin-bottom: 1rem;
`;

const FileInfo = styled.div`
  background: ${({ isDarkMode }) => isDarkMode ? 'rgba(30, 30, 30, 0.6)' : 'rgba(245, 245, 245, 0.8)'};
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

const FileInfoItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const FileInfoLabel = styled.span`
  font-weight: bold;
`;

const FileInfoValue = styled.span`
  color: ${({ isDarkMode }) => isDarkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)'};
`;

const WaveformContainer = styled.div`
  width: 100%;
  background: ${({ isDarkMode }) => isDarkMode ? 'rgba(30, 30, 30, 0.4)' : 'rgba(245, 245, 245, 0.6)'};
  border-radius: 8px;
  padding: 1.5rem;
  height: 150px;
`;

const RestorationOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const RestorationOption = styled.div`
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  background: ${({ selected, isDarkMode }) => 
    selected 
      ? isDarkMode ? 'rgba(255, 59, 48, 0.2)' : 'rgba(255, 59, 48, 0.1)' 
      : 'transparent'};
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  border: 1px solid ${({ selected }) => 
    selected ? 'var(--color-primary)' : 'transparent'};
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({ isDarkMode }) => 
      isDarkMode ? 'rgba(255, 59, 48, 0.15)' : 'rgba(255, 59, 48, 0.05)'};
  }
`;

const OptionLabel = styled.span`
  flex: 1;
`;

const TierBadge = styled.span`
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  background: ${({ tier }) => {
    switch(tier.toLowerCase()) {
      case 'basic': return 'var(--color-tier-basic)';
      case 'pro': return 'var(--color-tier-pro)';
      case 'professional': return 'var(--color-tier-pro)';
      case 'ultimate': return 'var(--color-tier-ultimate)';
      default: return 'var(--color-tier-free)';
    }
  }};
  color: white;
`;

const ParameterSection = styled.div`
  margin-top: 1.5rem;
`;

const ParameterTitle = styled.h4`
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  font-size: 1rem;
  margin-top: 0;
  margin-bottom: 1rem;
`;

const ParameterControl = styled.div`
  margin-bottom: 1rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ParameterLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: ${({ isDarkMode }) => isDarkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)'};
  font-size: 0.9rem;
`;

const RangeInput = styled.input`
  width: 100%;
  -webkit-appearance: none;
  height: 6px;
  border-radius: 3px;
  background: ${({ isDarkMode }) => isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--color-primary);
    cursor: pointer;
  }
  
  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--color-primary);
    cursor: pointer;
    border: none;
  }
`;

const RangeValues = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: ${({ isDarkMode }) => isDarkMode ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)'};
  margin-top: 0.25rem;
`;

const CurrentValue = styled.div`
  text-align: center;
  font-size: 0.9rem;
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  font-weight: bold;
  margin-top: 0.25rem;
`;

const SelectInput = styled.select`
  width: 100%;
  padding: 0.5rem;
  border-radius: 4px;
  background: ${({ isDarkMode }) => isDarkMode ? 'rgba(30, 30, 30, 0.6)' : 'white'};
  color: ${({ isDarkMode }) => isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  border: 1px solid ${({ isDarkMode }) => isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`;

// Map API restoration technique names to display names
const RESTORATION_DISPLAY_MAP = {
  noise_reduction: "Noise Reduction",
  click_removal: "Click & Pop Removal",
  hiss_reduction: "Hiss Reduction",
  crackle_removal: "Crackle Removal",
  audio_dehum: "Hum Remover",
  bandwidth_extension: "Bandwidth Extension",
  dynamic_range_optimization: "Dynamic Range Optimization",
  spectral_repair: "Spectral Repair",
  phase_correction: "Phase Correction"
};

// Default parameters for restoration techniques
const DEFAULT_PARAMETERS = {
  noise_reduction: {
    strength: 0.5,
    smoothing: 0.2
  },
  click_removal: {
    threshold: 0.7,
    window_size: 0.001
  },
  hiss_reduction: {
    strength: 0.5,
    frequency: 6000
  },
  crackle_removal: {
    sensitivity: 0.6,
    smoothing: 0.2
  },
  audio_dehum: {
    frequency: 50,
    bandwidth: 5,
    depth: 0.8
  },
  bandwidth_extension: {
    target_high: 16000,
    strength: 0.6
  },
  dynamic_range_optimization: {
    target_lufs: -14,
    threshold: -24,
    ratio: 2
  },
  spectral_repair: {
    sensitivity: 0.7
  },
  phase_correction: {
    strength: 0.8
  }
};

const AudioRestorationSuite = () => {
  const { darkMode } = useDarkMode();
  const { isAuthenticated, userSubscription } = useAuth();
  
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [requiredTier, setRequiredTier] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [techniques, setTechniques] = useState([]);
  const [selectedTechnique, setSelectedTechnique] = useState('noise_reduction');
  const [parameters, setParameters] = useState({});
  
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('');
  const [fileSize, setFileSize] = useState(0);
  const [fileDuration, setFileDuration] = useState(0);
  const [fileUrl, setFileUrl] = useState('');
  const [processedFileUrl, setProcessedFileUrl] = useState('');
  
  // Fetch available restoration techniques
  useEffect(() => {
    const fetchTechniques = async () => {
      try {
        const response = await axios.get('/api/restoration/techniques', {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        if (response.data.status === 'success') {
          setTechniques(response.data.techniques);
        }
      } catch (error) {
        console.error('Error fetching restoration techniques:', error);
        if (error.response && error.response.status === 401) {
          setShowAuthModal(true);
        } else {
          toast.error('Failed to load restoration techniques');
        }
      }
    };
    
    if (isAuthenticated) {
      fetchTechniques();
    }
  }, [isAuthenticated]);
  
  // Update parameters when selected technique changes
  useEffect(() => {
    if (techniques && selectedTechnique && techniques[selectedTechnique]) {
      // Use the default parameters from the API if available, otherwise fallback to local defaults
      const defaultParams = DEFAULT_PARAMETERS[selectedTechnique] || {};
      const newParams = {};
      
      // Initialize parameters with default values
      if (techniques[selectedTechnique].parameters) {
        techniques[selectedTechnique].parameters.forEach(param => {
          newParams[param.name] = defaultParams[param.name] !== undefined 
            ? defaultParams[param.name] 
            : param.default;
        });
      }
      
      setParameters(newParams);
    }
  }, [selectedTechnique, techniques]);
  
  const handleFileChange = (e) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    
    // Set file info
    setFile(selectedFile);
    setFileName(selectedFile.name);
    setFileType(selectedFile.type);
    setFileSize(selectedFile.size);
    
    // Create URL for waveform preview
    const fileUrl = URL.createObjectURL(selectedFile);
    setFileUrl(fileUrl);
    
    // Reset processed file
    setProcessedFileUrl('');
  };
  
  const handleTechniqueChange = (techniqueId) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    // Check if user has access to this technique based on subscription
    const technique = techniques[techniqueId];
    if (!technique) return;
    
    const requiredTier = technique.tier.toLowerCase();
    const userTier = userSubscription?.toLowerCase() || 'free';
    
    // Map subscription tiers to levels
    const tierLevels = {
      'free': 0,
      'basic': 1,
      'pro': 2,
      'professional': 2,
      'ultimate': 3
    };
    
    if (tierLevels[userTier] < tierLevels[requiredTier]) {
      setRequiredTier(requiredTier);
      setShowSubscriptionModal(true);
      return;
    }
    
    setSelectedTechnique(techniqueId);
  };
  
  const handleParameterChange = (paramName, value) => {
    setParameters(prev => ({
      ...prev,
      [paramName]: value
    }));
  };
  
  const handleProcessAudio = async () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    if (!file) {
      toast.warning('Please upload an audio file first');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('restoration_type', selectedTechnique);
      
      // Add all parameters to the request
      Object.keys(parameters).forEach(paramName => {
        formData.append(paramName, parameters[paramName]);
      });
      
      const response = await axios.post('/api/restoration/process', formData, {
        responseType: 'blob',
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      // Create URL for the processed file
      const processedUrl = URL.createObjectURL(response.data);
      setProcessedFileUrl(processedUrl);
      
      toast.success('Audio processed successfully');
    } catch (error) {
      console.error('Error processing audio:', error);
      
      if (error.response) {
        if (error.response.status === 401) {
          setShowAuthModal(true);
        } else if (error.response.status === 403) {
          // Try to parse the error response
          try {
            const reader = new FileReader();
            reader.onload = () => {
              const errorData = JSON.parse(reader.result);
              setRequiredTier(errorData.required_tier?.toLowerCase() || 'pro');
              setShowSubscriptionModal(true);
            };
            reader.readAsText(error.response.data);
          } catch (e) {
            setRequiredTier('pro');
            setShowSubscriptionModal(true);
          }
        } else {
          toast.error('Failed to process audio. Please try again.');
        }
      } else {
        toast.error('Connection error. Please check your network.');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDownload = () => {
    if (processedFileUrl) {
      const link = document.createElement('a');
      link.href = processedFileUrl;
      link.download = `restored_${fileName}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  const renderParameterControls = () => {
    if (!techniques || !selectedTechnique || !techniques[selectedTechnique]) {
      return null;
    }
    
    const technique = techniques[selectedTechnique];
    
    return (
      <ParameterSection>
        <ParameterTitle isDarkMode={darkMode}>Settings</ParameterTitle>
        {technique.parameters && technique.parameters.map(param => (
          <ParameterControl key={param.name}>
            <ParameterLabel isDarkMode={darkMode}>{param.description}</ParameterLabel>
            
            {param.type === 'range' ? (
              <>
                <RangeInput
                  type="range"
                  min={param.min}
                  max={param.max}
                  step={(param.max - param.min) / 100}
                  value={parameters[param.name] || param.default}
                  onChange={(e) => handleParameterChange(param.name, parseFloat(e.target.value))}
                  isDarkMode={darkMode}
                />
                <RangeValues isDarkMode={darkMode}>
                  <span>{param.min}</span>
                  <span>{param.max}</span>
                </RangeValues>
                <CurrentValue isDarkMode={darkMode}>
                  {parameters[param.name] !== undefined ? parameters[param.name].toFixed(2) : param.default.toFixed(2)}
                </CurrentValue>
              </>
            ) : param.type === 'select' ? (
              <SelectInput
                value={parameters[param.name] || param.default}
                onChange={(e) => handleParameterChange(param.name, parseFloat(e.target.value))}
                isDarkMode={darkMode}
              >
                {param.options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </SelectInput>
            ) : null}
          </ParameterControl>
        ))}
      </ParameterSection>
    );
  };
  
  return (
    <Container isDarkMode={darkMode}>
      <Header isDarkMode={darkMode}>
        <Title isDarkMode={darkMode}>
          <FiSettings /> Audio Restoration Suite
        </Title>
      </Header>
      
      <ContentArea>
        <Sidebar isDarkMode={darkMode}>
          <RestorationTitle isDarkMode={darkMode}>Restoration Techniques</RestorationTitle>
          <RestorationOptions>
            {techniques && Object.keys(techniques).map(techniqueId => (
              <RestorationOption
                key={techniqueId}
                isDarkMode={darkMode}
                selected={selectedTechnique === techniqueId}
                onClick={() => handleTechniqueChange(techniqueId)}
              >
                <OptionLabel>{techniques[techniqueId].name}</OptionLabel>
                <TierBadge tier={techniques[techniqueId].tier}>
                  {techniques[techniqueId].tier}
                </TierBadge>
              </RestorationOption>
            ))}
          </RestorationOptions>
          
          {renderParameterControls()}
          
          <ActionButtons>
            <Button
              primary
              isDarkMode={darkMode}
              onClick={handleProcessAudio}
              disabled={!file || isLoading}
            >
              {isLoading ? <LoadingSpinner size={16} /> : <FiSettings />} Process Audio
            </Button>
          </ActionButtons>
        </Sidebar>
        
        <MainContent>
          {!file ? (
            <UploadSection isDarkMode={darkMode}>
              <UploadIcon />
              <UploadText isDarkMode={darkMode}>
                Drag and drop your audio file here or click to browse
              </UploadText>
              <Button primary isDarkMode={darkMode}>
                <FiUpload /> Select File
              </Button>
              <UploadInput
                type="file"
                accept="audio/*"
                onChange={handleFileChange}
              />
            </UploadSection>
          ) : (
            <>
              <FileInfo isDarkMode={darkMode}>
                <FileInfoItem isDarkMode={darkMode}>
                  <FileInfoLabel>File Name:</FileInfoLabel>
                  <FileInfoValue isDarkMode={darkMode}>{fileName}</FileInfoValue>
                </FileInfoItem>
                <FileInfoItem isDarkMode={darkMode}>
                  <FileInfoLabel>File Type:</FileInfoLabel>
                  <FileInfoValue isDarkMode={darkMode}>{fileType}</FileInfoValue>
                </FileInfoItem>
                <FileInfoItem isDarkMode={darkMode}>
                  <FileInfoLabel>File Size:</FileInfoLabel>
                  <FileInfoValue isDarkMode={darkMode}>{formatFileSize(fileSize)}</FileInfoValue>
                </FileInfoItem>
                {fileDuration > 0 && (
                  <FileInfoItem isDarkMode={darkMode}>
                    <FileInfoLabel>Duration:</FileInfoLabel>
                    <FileInfoValue isDarkMode={darkMode}>{formatDuration(fileDuration)}</FileInfoValue>
                  </FileInfoItem>
                )}
              </FileInfo>
              
              <WaveformContainer isDarkMode={darkMode}>
                <Waveform
                  audioUrl={fileUrl}
                  height={100}
                  waveColor={darkMode ? 'rgba(255, 59, 48, 0.6)' : 'rgba(255, 59, 48, 0.8)'}
                  progressColor="rgba(255, 59, 48, 0.3)"
                  backgroundColor="transparent"
                  barWidth={2}
                  barGap={1}
                  onReady={(wavesurfer) => {
                    const duration = wavesurfer.getDuration();
                    setFileDuration(duration);
                  }}
                />
              </WaveformContainer>
              
              {processedFileUrl && (
                <>
                  <RestorationTitle isDarkMode={darkMode}>Processed Audio</RestorationTitle>
                  <WaveformContainer isDarkMode={darkMode}>
                    <Waveform
                      audioUrl={processedFileUrl}
                      height={100}
                      waveColor={darkMode ? 'rgba(52, 199, 89, 0.6)' : 'rgba(52, 199, 89, 0.8)'}
                      progressColor="rgba(52, 199, 89, 0.3)"
                      backgroundColor="transparent"
                      barWidth={2}
                      barGap={1}
                    />
                  </WaveformContainer>
                  
                  <Button primary isDarkMode={darkMode} onClick={handleDownload}>
                    <FiDownload /> Download Processed Audio
                  </Button>
                </>
              )}
              
              <Button isDarkMode={darkMode} onClick={() => {
                setFile(null);
                setFileName('');
                setFileType('');
                setFileSize(0);
                setFileDuration(0);
                setFileUrl('');
                setProcessedFileUrl('');
              }}>
                <FiUpload /> Upload New File
              </Button>
            </>
          )}
        </MainContent>
      </ContentArea>
      
      <AuthRequiredModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
      
      <SubscriptionRequiredModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        requiredTier={requiredTier}
      />
    </Container>
  );
};

export default AudioRestorationSuite;