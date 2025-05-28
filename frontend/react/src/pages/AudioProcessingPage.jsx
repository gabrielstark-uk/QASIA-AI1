import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import { 
  FiUpload, FiPlay, FiPause, FiPlayCircle, FiSettings, 
  FiCpu, FiFilter, FiBarChart2, FiHeadphones, FiX 
} from 'react-icons/fi';
import { API_ENDPOINTS } from '../api/apiConfig';
import { audioApi } from '../api/audioApi';
import EmotionTimeline from '../components/EmotionTimeline';
import EmotionSummary from '../components/EmotionSummary';
import AccessControl from '../components/AccessControl';
import { useSubscription } from '../contexts/SubscriptionContext';

// Animations
const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(255, 51, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0);
  }
`;

const spinAnimation = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const gradientText = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

// Styled Components with security analyzer theme
const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  max-width: 1000px;
  margin: 1rem auto;
  padding: 0 0.8rem;
  font-size: 0.9rem;
`;

const PageTitle = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6, #fbbf24);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${css`${gradientText} 3s ease infinite`};
  text-align: center;
  text-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
`;

const PageSubtitle = styled.p`
  font-size: 0.9rem;
  color: var(--light-text);
  text-align: center;
  margin-bottom: 1rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const FeatureHighlight = styled.span`
  color: #FF3366;
  font-weight: 600;
`;

const ContentSection = styled.section`
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
  border-radius: 12px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  padding: 1.2rem;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
  }
`;

const TabsContainer = styled.div`
  display: flex;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Tab = styled.button`
  background: transparent;
  color: ${props => props.$active ? '#FF3366' : 'rgba(255, 255, 255, 0.7)'};
  border: none;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-weight: ${props => props.$active ? '600' : '400'};
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: ${props => props.$active ? '#FF3366' : 'transparent'};
    transition: all 0.2s ease;
  }
  
  &:hover {
    color: #FF3366;
    
    &:after {
      background: ${props => props.$active ? '#FF3366' : 'rgba(255, 51, 102, 0.5)'};
    }
  }
  
  svg {
    margin-right: 5px;
    vertical-align: middle;
  }
`;

const DropzoneContainer = styled.div`
  border: 2px dashed ${props => props.$isDragActive ? '#FF3366' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.$isDragActive ? 'rgba(255, 51, 102, 0.1)' : 'transparent'};
  font-size: 0.9rem;
  
  &:hover {
    border-color: #FF3366;
    background: rgba(255, 51, 102, 0.05);
  }
`;

const UploadIcon = styled(FiUpload)`
  font-size: 2rem;
  color: ${props => props.$isDragActive ? '#FF3366' : 'rgba(255, 255, 255, 0.6)'};
  margin-bottom: 0.8rem;
`;

const DropzoneText = styled.p`
  color: ${props => props.$isDragActive ? '#FF3366' : 'rgba(255, 255, 255, 0.6)'};
  font-size: 0.9rem;
  margin: 0.3rem 0;
`;

const TwoColumnLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AudioPlayerCard = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1rem;
  margin-bottom: 1rem;
`;

const FileInfo = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
  
  svg {
    font-size: 1.2rem;
    color: #FF3366;
    margin-right: 0.8rem;
  }
`;

const FileDetails = styled.div`
  flex: 1;
  
  p {
    margin: 0;
    
    &:first-child {
      font-weight: 600;
      font-size: 0.9rem;
      color: #FFFFFF;
    }
    
    &:last-child {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.6);
      margin-top: 0.2rem;
    }
  }
`;

const AudioControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-top: 0.5rem;
`;

const PlayButton = styled.button`
  background: linear-gradient(135deg, #FF3366, #FF0033);
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  transition: all 0.2s ease;
  animation: ${css`${pulseAnimation} 2s infinite`};
  
  &:hover {
    transform: scale(1.05);
  }
  
  svg {
    font-size: 0.9rem;
  }
`;

const ProgressContainer = styled.div`
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  position: relative;
`;

const Progress = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  width: ${props => props.$progress}%;
  border-radius: 3px;
  transition: width 0.1s ease;
`;

const TimeInfo = styled.div`
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  min-width: 70px;
  text-align: right;
`;

const ControlsCard = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1rem;
`;

const ControlsTitle = styled.h3`
  font-size: 1rem;
  color: #FF3366;
  margin: 0 0 0.8rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 0.5rem;
  }
`;

const SliderContainer = styled.div`
  margin-bottom: 0.8rem;
`;

const SliderLabel = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.3rem;
  font-size: 0.8rem;
  
  div {
    color: ${props => props.$color || 'rgba(255, 255, 255, 0.8)'};
    font-weight: 500;
  }
  
  span {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const SliderDescription = styled.div`
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 0.3rem;
`;

const Slider = styled.input`
  width: 100%;
  height: 5px;
  -webkit-appearance: none;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.1);
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF3366, #FF9500);
    cursor: pointer;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
  }
  
  &::-moz-range-thumb {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF3366, #FF9500);
    cursor: pointer;
    border: none;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
  }
`;

const ButtonsContainer = styled.div`
  display: flex;
  gap: 0.8rem;
  margin-top: 1.2rem;
  flex-direction: column;
`;

const ActionButton = styled.button`
  background: ${props => props.$secondary 
    ? 'rgba(255, 255, 255, 0.05)' 
    : 'linear-gradient(135deg, #FF3366, #FF9500)'};
  color: white;
  border: ${props => props.$secondary ? '1px solid rgba(255, 255, 255, 0.2)' : 'none'};
  padding: 0.6rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 10px rgba(${props => props.$secondary ? '0, 0, 0, 0.15' : '255, 51, 102, 0.3'});
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  svg {
    font-size: 1rem;
  }
`;

const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid #FFFFFF;
  border-radius: 50%;
  animation: ${css`${spinAnimation} 0.8s linear infinite`};
`;

const ResultsTabs = styled.div`
  display: flex;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const ResultsTab = styled.button`
  background: transparent;
  color: ${props => props.$active ? '#FF3366' : 'rgba(255, 255, 255, 0.7)'};
  border: none;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-weight: ${props => props.$active ? '600' : '400'};
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: ${props => props.$active ? '#FF3366' : 'transparent'};
    transition: all 0.2s ease;
  }
  
  &:hover {
    color: #FF3366;
    
    &:after {
      background: ${props => props.$active ? '#FF3366' : 'rgba(255, 51, 102, 0.5)'};
    }
  }
  
  svg {
    margin-right: 5px;
    vertical-align: middle;
  }
`;

const ResultsContainer = styled.div`
  margin-top: 1rem;
`;

const AudioWaveform = styled.div`
  height: 100px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  margin-bottom: 1rem;
  position: relative;
  overflow: hidden;
  
  &:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, 
      transparent 0%, 
      rgba(255, 51, 102, 0.05) 20%, 
      rgba(255, 51, 102, 0.05) 80%, 
      transparent 100%
    );
    pointer-events: none;
  }
`;

const CompareContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CompareCard = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  h4 {
    font-size: 0.9rem;
    margin: 0 0 0.8rem 0;
    color: ${props => props.$color || '#FFF'};
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: 0.5rem;
    display: flex;
    align-items: center;
    
    svg {
      margin-right: 0.5rem;
    }
  }
`;

const Badge = styled.span`
  display: inline-block;
  background: ${props => props.$type === 'success' 
    ? 'rgba(76, 175, 80, 0.2)' 
    : props.$type === 'warning' 
      ? 'rgba(255, 152, 0, 0.2)' 
      : 'rgba(255, 51, 102, 0.2)'};
  color: ${props => props.$type === 'success' 
    ? 'rgb(76, 175, 80)' 
    : props.$type === 'warning' 
      ? 'rgb(255, 152, 0)' 
      : 'rgb(255, 51, 102)'};
  padding: 0.2rem 0.5rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  margin-left: 0.5rem;
`;

const UpgradeMessage = styled.div`
  text-align: center;
  margin: 1rem 0;
  padding: 1.2rem;
  background: rgba(255, 51, 102, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(255, 51, 102, 0.3);
  font-size: 0.9rem;
  
  h3 {
    color: #FF3366;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }
  
  p {
    margin-bottom: 1rem;
  }
`;

// Format file size
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Format time (seconds) to MM:SS
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const AudioProcessingPage = () => {
  const navigate = useNavigate();
  const { subscription } = useSubscription();
  
  // File and audio state
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [originalAudioUrl, setOriginalAudioUrl] = useState(null);
  const [enhancedAudioUrl, setEnhancedAudioUrl] = useState(null);
  const [supportedFormats, setSupportedFormats] = useState([]);
  
  // Audio player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  
  // Processing state
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState('upload');
  const [resultsTab, setResultsTab] = useState('enhanced');
  
  // Results state
  const [showResults, setShowResults] = useState(false);
  const [emotionResults, setEmotionResults] = useState(null);
  
  // Processing parameters
  const [voiceThreshold, setVoiceThreshold] = useState(0.5);
  const [amplificationFactor, setAmplificationFactor] = useState(2.0);
  const [noiseReduction, setNoiseReduction] = useState(0.7);
  const [distantFocus, setDistantFocus] = useState(0.7);
  const [modelType, setModelType] = useState('advanced');
  
  // Access control
  const emotionRequiredPlan = "Ultimate";
  const processingRequiredPlan = "Pro";
  
  // Check if user has access to emotion analysis
  const hasEmotionAccess = 
    subscription && 
    ["Ultimate"].includes(subscription.plan);
  
  // Check if user has access to audio processing
  const hasProcessingAccess = 
    subscription && 
    ["Pro", "Ultimate"].includes(subscription.plan);
  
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
  
  // File dropzone handler
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'audio/*': supportedFormats.map(fmt => `.${fmt}`)
    },
    maxFiles: 1,
    onDrop: async (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setSelectedFile(acceptedFiles[0]);
        
        // Reset states
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setEnhancedAudioUrl(null);
        setEmotionResults(null);
        setShowResults(false);
        
        // Upload and create session
        try {
          setIsLoading(true);
          setLoadingStep('Uploading file...');
          
          const formData = new FormData();
          formData.append('file', acceptedFiles[0]);
          
          const response = await audioApi.uploadAudio(formData);
          
          if (response.session_id) {
            setSessionId(response.session_id);
            setOriginalAudioUrl(response.original_url);
          }
        } catch (error) {
          console.error('Error uploading file:', error);
        } finally {
          setIsLoading(false);
        }
      }
    },
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false)
  });
  
  // Handle audio player controls
  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  // Handle audio time update
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };
  
  // Handle audio metadata loaded
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };
  
  // Handle audio ended
  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };
  
  // Handle audio processing
  const handleProcessAudio = async () => {
    if (!sessionId) return;
    
    setIsLoading(true);
    setLoadingStep('Enhancing audio...');
    
    try {
      const response = await audioApi.processAudio(sessionId, {
        voice_threshold: voiceThreshold,
        amplification_factor: amplificationFactor,
        noise_reduction: noiseReduction,
        distant_focus: distantFocus,
        model_type: modelType
      });
      
      if (response.enhanced_url) {
        setEnhancedAudioUrl(response.enhanced_url);
        setShowResults(true);
        setActiveTab('results');
      }
    } catch (error) {
      console.error('Error processing audio:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Handle emotion analysis
  const handleAnalyzeEmotions = async () => {
    if (!sessionId) return;
    
    setIsAnalyzing(true);
    
    try {
      const response = await axios.post(API_ENDPOINTS.ANALYZE_EMOTION, {
        session_id: sessionId
      });
      
      if (response.data.success) {
        setEmotionResults(response.data.results);
        setShowResults(true);
        setActiveTab('results');
        setResultsTab('emotion');
      } else {
        console.error('Error analyzing emotions:', response.data.message);
      }
    } catch (error) {
      console.error('Error analyzing emotions:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  // Navigate to subscription page
  const handleUpgradeClick = () => {
    navigate('/subscription-plans');
  };
  
  // Calculate progress percentage
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  
  // Format list of supported formats for display
  const formatsString = supportedFormats.length > 0 
    ? supportedFormats.map(fmt => `.${fmt}`).join(', ')
    : 'Loading supported formats...';
  
  return (
    <PageContainer>
      <PageTitle>Audio Processing Suite</PageTitle>
      <PageSubtitle>
        Enhance voices and analyze emotions with our <FeatureHighlight>UNPRECEDENTED TECHNOLOGY</FeatureHighlight> for professional audio processing. Change with unrivalled precision.
      </PageSubtitle>
      
      <TabsContainer>
        <Tab 
          $active={activeTab === 'upload'}
          onClick={() => setActiveTab('upload')}
        >
          <FiUpload /> Upload
        </Tab>
        <Tab 
          $active={activeTab === 'process'}
          onClick={() => setActiveTab('process')}
          disabled={!selectedFile}
        >
          <FiCpu /> Processing
        </Tab>
        <Tab 
          $active={activeTab === 'results'}
          onClick={() => setActiveTab('results')}
          disabled={!showResults}
        >
          <FiBarChart2 /> Results
        </Tab>
      </TabsContainer>
      
      {activeTab === 'upload' && (
        <ContentSection>
          {!selectedFile ? (
            <DropzoneContainer {...getRootProps()} $isDragActive={isDragActive}>
              <input {...getInputProps()} />
              <UploadIcon $isDragActive={isDragActive} />
              <DropzoneText $isDragActive={isDragActive}>
                <strong>Drag & drop</strong> an audio file here, or <strong>click</strong> to select a file
              </DropzoneText>
              <DropzoneText $isDragActive={isDragActive} style={{ fontSize: '0.8rem' }}>
                Supported formats: {formatsString}
              </DropzoneText>
            </DropzoneContainer>
          ) : (
            <>
              <AudioPlayerCard>
                <FileInfo>
                  <FiPlayCircle />
                  <FileDetails>
                    <p>{selectedFile.name}</p>
                    <p>{formatFileSize(selectedFile.size)}</p>
                  </FileDetails>
                </FileInfo>
                
                <audio 
                  ref={audioRef}
                  src={originalAudioUrl}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={handleEnded}
                />
                
                <AudioControls>
                  <PlayButton onClick={togglePlayback}>
                    {isPlaying ? <FiPause /> : <FiPlay />}
                  </PlayButton>
                  
                  <ProgressContainer>
                    <Progress $progress={progressPercentage} />
                  </ProgressContainer>
                  
                  <TimeInfo>
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </TimeInfo>
                </AudioControls>
              </AudioPlayerCard>
              
              <ButtonsContainer>
                <ActionButton 
                  onClick={() => setActiveTab('process')}
                  disabled={isLoading}
                >
                  {isLoading ? <Spinner /> : <FiCpu />}
                  Continue to Processing
                </ActionButton>
                
                <ActionButton 
                  $secondary
                  onClick={() => {
                    setSelectedFile(null);
                    setSessionId(null);
                    setOriginalAudioUrl(null);
                  }}
                >
                  <FiX /> Clear and Upload Different File
                </ActionButton>
              </ButtonsContainer>
            </>
          )}
        </ContentSection>
      )}
      
      {activeTab === 'process' && (
        <ContentSection>
          <TwoColumnLayout>
            <ControlsCard>
              <ControlsTitle>
                <FiCpu /> Audio Enhancement
              </ControlsTitle>
              
              <AccessControl requiredPlan={processingRequiredPlan}>
                {({ hasAccess }) => (
                  <>
                    {hasAccess ? (
                      <>
                        <SliderContainer>
                          <SliderLabel $color="#FF3366">
                            <div>Voice Detection Sensitivity</div>
                            <span>{voiceThreshold.toFixed(2)}</span>
                          </SliderLabel>
                          <SliderDescription>
                            Higher values detect more subtle voices
                          </SliderDescription>
                          <Slider
                            type="range"
                            min="0.2"
                            max="0.9"
                            step="0.05"
                            value={voiceThreshold}
                            onChange={(e) => setVoiceThreshold(parseFloat(e.target.value))}
                          />
                        </SliderContainer>
                        
                        <SliderContainer>
                          <SliderLabel $color="#FF9500">
                            <div>Voice Amplification</div>
                            <span>{amplificationFactor.toFixed(1)}x</span>
                          </SliderLabel>
                          <SliderDescription>
                            How much to boost detected voices
                          </SliderDescription>
                          <Slider
                            type="range"
                            min="1"
                            max="5"
                            step="0.1"
                            value={amplificationFactor}
                            onChange={(e) => setAmplificationFactor(parseFloat(e.target.value))}
                          />
                        </SliderContainer>
                        
                        <SliderContainer>
                          <SliderLabel>
                            <div>Noise Reduction</div>
                            <span>{noiseReduction.toFixed(2)}</span>
                          </SliderLabel>
                          <SliderDescription>
                            Higher values remove more background noise
                          </SliderDescription>
                          <Slider
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={noiseReduction}
                            onChange={(e) => setNoiseReduction(parseFloat(e.target.value))}
                          />
                        </SliderContainer>
                        
                        <SliderContainer>
                          <SliderLabel>
                            <div>Distant Voice Focus</div>
                            <span>{distantFocus.toFixed(2)}</span>
                          </SliderLabel>
                          <SliderDescription>
                            Emphasizes voices that are far from the microphone
                          </SliderDescription>
                          <Slider
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={distantFocus}
                            onChange={(e) => setDistantFocus(parseFloat(e.target.value))}
                          />
                        </SliderContainer>
                        
                        <ButtonsContainer>
                          <ActionButton 
                            onClick={handleProcessAudio}
                            disabled={isLoading}
                          >
                            {isLoading ? <Spinner /> : <FiCpu />}
                            {isLoading ? 'Processing...' : 'Enhance Audio'}
                          </ActionButton>
                        </ButtonsContainer>
                      </>
                    ) : (
                      <UpgradeMessage>
                        <h3>Pro Plan Required</h3>
                        <p>
                          Audio enhancement features are available to our Pro and Ultimate plan subscribers.
                          Upgrade now to access professional-grade audio processing.
                        </p>
                        <ActionButton onClick={handleUpgradeClick}>
                          Upgrade to Pro
                        </ActionButton>
                      </UpgradeMessage>
                    )}
                  </>
                )}
              </AccessControl>
            </ControlsCard>
            
            <ControlsCard>
              <ControlsTitle>
                <FiBarChart2 /> Emotion Analysis
              </ControlsTitle>
              
              <AccessControl requiredPlan={emotionRequiredPlan}>
                {({ hasAccess }) => (
                  <>
                    {hasAccess ? (
                      <>
                        <p style={{ fontSize: '0.85rem', marginBottom: '1rem', color: 'rgba(255,255,255,0.7)' }}>
                          Our UNPRECEDENTED TECHNOLOGY can analyze the emotional content in your audio, identifying patterns of happiness, sadness, anger, fear, and more with professional precision.
                        </p>
                        
                        <ButtonsContainer>
                          <ActionButton 
                            onClick={handleAnalyzeEmotions}
                            disabled={isAnalyzing}
                          >
                            {isAnalyzing ? <Spinner /> : <FiBarChart2 />}
                            {isAnalyzing ? 'Analyzing...' : 'Analyze Emotions'}
                          </ActionButton>
                        </ButtonsContainer>
                      </>
                    ) : (
                      <UpgradeMessage>
                        <h3>Ultimate Plan Required</h3>
                        <p>
                          Emotion analysis is an advanced feature available exclusively to our Ultimate plan subscribers.
                          Upgrade now to unlock emotional intelligence capabilities.
                        </p>
                        <ActionButton onClick={handleUpgradeClick}>
                          Upgrade to Ultimate
                        </ActionButton>
                      </UpgradeMessage>
                    )}
                  </>
                )}
              </AccessControl>
            </ControlsCard>
          </TwoColumnLayout>
        </ContentSection>
      )}
      
      {activeTab === 'results' && showResults && (
        <ContentSection>
          <ResultsTabs>
            {enhancedAudioUrl && (
              <ResultsTab 
                $active={resultsTab === 'enhanced'}
                onClick={() => setResultsTab('enhanced')}
              >
                <FiHeadphones /> Enhanced Audio
              </ResultsTab>
            )}
            
            {emotionResults && (
              <ResultsTab 
                $active={resultsTab === 'emotion'}
                onClick={() => setResultsTab('emotion')}
              >
                <FiBarChart2 /> Emotion Analysis
              </ResultsTab>
            )}
          </ResultsTabs>
          
          <ResultsContainer>
            {resultsTab === 'enhanced' && enhancedAudioUrl && (
              <>
                <CompareContainer>
                  <CompareCard $color="#9e9e9e">
                    <h4><FiPlayCircle /> Original Audio</h4>
                    <audio 
                      controls 
                      style={{ width: '100%', height: '40px', marginBottom: '0.5rem' }}
                      src={originalAudioUrl}
                    />
                  </CompareCard>
                  
                  <CompareCard $color="#FF3366">
                    <h4><FiHeadphones /> Enhanced Audio</h4>
                    <audio 
                      controls 
                      style={{ width: '100%', height: '40px', marginBottom: '0.5rem' }}
                      src={enhancedAudioUrl}
                    />
                  </CompareCard>
                </CompareContainer>
                
                <ActionButton 
                  style={{ width: '100%' }}
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = enhancedAudioUrl;
                    link.download = 'enhanced_audio.wav';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  Download Enhanced Audio
                </ActionButton>
              </>
            )}
            
            {resultsTab === 'emotion' && emotionResults && (
              <>
                <EmotionTimeline 
                  emotionData={emotionResults.timeline} 
                  duration={emotionResults.duration}
                />
                
                <EmotionSummary 
                  summary={emotionResults.summary}
                  dominantEmotions={emotionResults.dominant_emotions}
                  confidence={emotionResults.confidence}
                />
              </>
            )}
          </ResultsContainer>
        </ContentSection>
      )}
    </PageContainer>
  );
};

export default AudioProcessingPage;