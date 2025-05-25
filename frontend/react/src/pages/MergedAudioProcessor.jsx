import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { audioApi } from '../api/audioApi';
import AudioWaveform from '../components/AudioWaveform';
import PresetManager from '../components/PresetManager';
import AudioRestorationSuite from '../components/AudioRestorationSuite';
import { FaFileAudio, FaVolumeUp, FaCube, FaMicrophone, FaRandom, FaUserTag, FaMagic } from 'react-icons/fa';

// Import animations
const floatAnimation = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const waveAnimation = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`;

const pulseAnimation = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.3;
  }
  100% {
    transform: scale(1);
    opacity: 0.6;
  }
`;

const glowAnimation = keyframes`
  0% {
    box-shadow: 0 0 10px rgba(255, 59, 48, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 59, 48, 0.5);
  }
  100% {
    box-shadow: 0 0 10px rgba(255, 59, 48, 0.3);
  }
`;

// Styled components
const Container = styled.div`
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const PageHeader = styled.div`
  text-align: center;
  padding: 3rem 2rem 2.5rem;
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.95) 0%, rgba(30, 30, 45, 0.95) 100%);
  border-radius: var(--border-radius-lg);
  margin-bottom: 2.5rem;
  backdrop-filter: var(--blur-backdrop);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 51, 0.3);
  border: 1px solid rgba(255, 51, 102, 0.3);
  position: relative;
  overflow: hidden;
  animation: ${css`${floatAnimation} 5s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.1), transparent);
    animation: ${css`${waveAnimation} 3s infinite linear`};
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #FF3B30, #FF2D55);
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1.2rem;
  background: linear-gradient(90deg, #FF3B30, #FF2D55);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0px 2px 15px rgba(255, 45, 85, 0.5);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  position: relative;
  z-index: 2;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.h2`
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 1.5rem;
  font-size: 1.15rem;
  text-transform: uppercase;
  letter-spacing: 3px;
  position: relative;
  z-index: 2;
  
  @media (max-width: 768px) {
    font-size: 1rem;
    letter-spacing: 2px;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1.5rem;
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: linear-gradient(135deg, rgba(20, 20, 30, 0.8) 0%, rgba(40, 40, 60, 0.8) 100%);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 1.8rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 0, 51, 0.3);
    border-color: rgba(255, 51, 102, 0.3);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #FF3B30, #FF2D55);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::before {
    opacity: 1;
  }
`;

const UploadZone = styled.div`
  border: 2px dashed ${props => props.$isDragActive ? '#FF3B30' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 16px;
  padding: 1.8rem;
  min-height: 320px; /* Fixed height to match other elements */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: all 0.4s ease;
  background: ${props => props.$isDragActive ? 'rgba(255, 59, 48, 0.08)' : 'linear-gradient(135deg, rgba(20, 20, 30, 0.8) 0%, rgba(40, 40, 60, 0.8) 100%)'};
  margin-bottom: 1.5rem;
  position: relative;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  animation: ${props => props.$isDragActive ? glowAnimation : floatAnimation ? css`${glowAnimation} 5s infinite ease-in-out` : 'none'};
  backdrop-filter: blur(10px);
  
  &:hover {
    border-color: #FF3B30;
    background: rgba(255, 59, 48, 0.08);
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.3);
  }
  
  input {
    display: none;
  }
  
  &::before {
    content: 'UPLOAD AUDIO';
    position: absolute;
    top: -14px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--background);
    padding: 0 15px;
    font-size: 0.9rem;
    color: #FF3B30;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #FF3B30, transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::after {
    opacity: 1;
  }
  
  .drop-icon {
    font-size: 3.5rem;
    color: ${props => props.$isDragActive ? '#FF3B30' : 'rgba(255, 255, 255, 0.5)'};
    margin-bottom: 1.5rem;
    animation: ${css`${pulseAnimation} 2s infinite`};
  }
  
  .formats {
    margin-top: 1.2rem;
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.9rem;
    background: rgba(0, 0, 0, 0.2);
    padding: 0.4rem 1rem;
    border-radius: 20px;
    backdrop-filter: blur(5px);
  }
`;

const Button = styled.button`
  background: linear-gradient(90deg, #FF3B30, #FF2D55);
  color: white;
  border: none;
  border-radius: 50px;
  padding: 0.75rem 2rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
  box-shadow: 0 4px 12px rgba(255, 0, 51, 0.3);
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.2), transparent);
    transform: translateX(-100%);
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(255, 0, 51, 0.4);
    
    &::before {
      transform: translateX(100%);
      transition: transform 0.8s ease;
    }
  }
  
  &:disabled {
    background: #333;
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const SliderContainer = styled.div`
  margin-bottom: 1.5rem;
`;

const SliderLabel = styled.label`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  
  span {
    font-weight: 500;
    color: var(--primary-color);
  }
`;

const Slider = styled.input`
  -webkit-appearance: none;
  width: 100%;
  height: 8px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.1);
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--primary-color);
    cursor: pointer;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  }
  
  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--primary-color);
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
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
  color: white;
  
  h3 {
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    margin: 0;
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.8);
  }
`;

const ProgressContainer = styled.div`
  width: 80%;
  max-width: 400px;
  margin-top: 1rem;
`;

const ProgressBar = styled.div`
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  width: ${props => props.$progress}%;
  transition: width 0.3s ease;
`;

const ResultsContainer = styled.div`
  margin-top: 2rem;
  
  h2 {
    text-align: center;
    margin-bottom: 1.5rem;
    color: var(--primary-color);
  }
`;

const DownloadButton = styled.a`
  display: inline-block;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  color: white;
  text-decoration: none;
  border-radius: 50px;
  padding: 0.6rem 1.5rem;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  margin-top: 1rem;
  box-shadow: 0 4px 10px rgba(255, 0, 51, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(255, 0, 51, 0.4);
  }
`;

const TabsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(20, 20, 30, 0.5);
  border-radius: 8px 8px 0 0;
  padding: 0 0.5rem;
`;

const Tab = styled.button`
  position: relative;
  background: ${props => props.$active ? 'rgba(255, 59, 48, 0.1)' : 'transparent'};
  color: ${props => props.$active ? '#FF3B30' : 'rgba(255, 255, 255, 0.7)'};
  border: none;
  padding: 1rem 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: ${props => props.$active ? '600' : '400'};
  border-bottom: 3px solid ${props => props.$active ? '#FF3B30' : 'transparent'};
  box-shadow: none;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  overflow: hidden;
  
  &:hover {
    background: ${props => !props.$active && 'rgba(255, 59, 48, 0.05)'};
    color: ${props => !props.$active && 'rgba(255, 255, 255, 0.9)'};
  }
  
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: ${props => props.$active ? '0' : '3px'};
    background: linear-gradient(90deg, transparent, rgba(255, 59, 48, 0.3), transparent);
    transform: translateX(-100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::before {
    opacity: 1;
    animation: ${css`${waveAnimation} 1.5s infinite`};
  }
  
  .icon {
    font-size: 1.1rem;
    color: ${props => props.$active ? '#FF3B30' : 'rgba(255, 255, 255, 0.6)'};
  }
`;

const TabContent = styled.div`
  display: ${props => props.$active ? 'block' : 'none'};
`;

const SpeakerProfile = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem;
  background: rgba(255, 0, 51, 0.1);
  border-radius: var(--border-radius);
  margin-bottom: 1rem;
  
  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--primary-color);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    margin-right: 1rem;
  }
  
  .info {
    flex: 1;
    
    .name {
      font-weight: 600;
      margin-bottom: 0.2rem;
    }
    
    .stats {
      display: flex;
      font-size: 0.8rem;
      color: var(--light-text);
      
      span {
        margin-right: 1rem;
      }
    }
  }
  
  .confidence {
    background: var(--primary-color);
    color: white;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 600;
  }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1rem;
`;

const FeatureCard = styled.div`
  padding: 1.2rem;
  background: rgba(255, 0, 51, 0.05);
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    border-color: var(--primary-color);
  }
  
  h4 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
    color: var(--primary-color);
  }
`;

const StepIndicator = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 2rem 0;
  position: relative;
  
  &:before {
    content: '';
    position: absolute;
    top: 15px;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--border-color);
    z-index: 1;
  }
`;

const Step = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  
  .step-number {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: ${props => props.$active || props.$completed ? 'var(--primary-color)' : 'var(--card-bg)'};
    color: ${props => props.$active || props.$completed ? 'white' : 'var(--light-text)'};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;
    font-weight: bold;
    border: 2px solid ${props => props.$active || props.$completed ? 'var(--primary-color)' : 'var(--border-color)'};
  }
  
  .step-name {
    font-size: 0.8rem;
    color: ${props => props.$active ? 'var(--primary-color)' : 'var(--light-text)'};
    font-weight: ${props => props.$active ? '600' : '400'};
  }
`;

// Main component
const MergedAudioProcessor = () => {
  const navigate = useNavigate();
  const [supportedFormats, setSupportedFormats] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [originalAudioUrl, setOriginalAudioUrl] = useState(null);
  const [processedAudioUrls, setProcessedAudioUrls] = useState({
    enhanced: null,
    voice: null,
    background: null,
    spatial: null
  });
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState('enhance');
  const [currentStep, setCurrentStep] = useState(1);
  
  // Processing parameters
  // Voice Enhancement
  const [voiceThreshold, setVoiceThreshold] = useState(0.5);
  const [amplificationFactor, setAmplificationFactor] = useState(2.0);
  const [noiseReduction, setNoiseReduction] = useState(0.7);
  const [distantFocus, setDistantFocus] = useState(0.7);
  const [modelType, setModelType] = useState('advanced');
  
  // Audio Splitter
  const [splitStemCount, setSplitStemCount] = useState(4);
  const [separationStrength, setSeparationStrength] = useState(0.8);
  const [preserveTransients, setPreserveTransients] = useState(true);
  
  // Transcription
  const [transcriptionLanguage, setTranscriptionLanguage] = useState('en');
  const [speakerDiarization, setSpeakerDiarization] = useState(true);
  const [timeAlignment, setTimeAlignment] = useState(true);
  const [showConfidence, setShowConfidence] = useState(true);
  
  // Spatial Audio
  const [spatialDepth, setSpatialDepth] = useState(0.7);
  const [reverbAmount, setReverbAmount] = useState(0.4);
  const [surroundAngle, setSurroundAngle] = useState(180);
  const [heightEffect, setHeightEffect] = useState(0.5);
  
  // Mock transcription data (would come from API)
  const [transcription, setTranscription] = useState([
    { speaker: 'Speaker 1', text: 'This is an example of transcribed audio with speaker identification.', start: 0, end: 5, confidence: 0.92 },
    { speaker: 'Speaker 2', text: 'The AI can detect different speakers even from a distance.', start: 6, end: 10, confidence: 0.89 },
    { speaker: 'Speaker 1', text: 'State-of-the-art voice detection ensures accurate transcription even in challenging environments.', start: 11, end: 17, confidence: 0.85 }
  ]);
  
  // Mock speaker profiles (would come from API)
  const [speakers, setSpeakers] = useState([
    { id: 1, name: 'Speaker 1', gender: 'Male', duration: '00:52', confidence: 0.92, color: '#FF3B30' },
    { id: 2, name: 'Speaker 2', gender: 'Female', duration: '00:38', confidence: 0.89, color: '#5AC8FA' }
  ]);
  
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
  
  // Format list of supported formats for display
  const formatsString = supportedFormats.length > 0 
    ? supportedFormats.map(fmt => `.${fmt}`).join(', ')
    : 'Loading supported formats...';
  
  // Handle drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };
  
  const handleDragLeave = () => {
    setIsDragActive(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };
  
  // Handle file selection
  const handleFileSelection = (file) => {
    // Check if file format is supported
    const fileExtension = file.name.split('.').pop().toLowerCase();
    if (supportedFormats.includes(fileExtension)) {
      setSelectedFile(file);
      setShowResults(false);
      setProcessedAudioUrls({
        enhanced: null,
        voice: null,
        background: null,
        spatial: null
      });
      setCurrentStep(1);
    } else {
      alert(`Unsupported file format. Please select one of: ${formatsString}`);
    }
  };
  
  // Handle file upload
  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setIsLoading(true);
    setLoadingStep('Uploading and converting file...');
    setProgress(10);
    
    try {
      // Upload file
      const result = await audioApi.uploadFile(selectedFile);
      setSessionId(result.session_id);
      
      setLoadingStep('Processing audio...');
      setProgress(40);
      
      // Get preview URL
      const previewUrl = audioApi.getPreviewUrl(result.session_id);
      setOriginalAudioUrl(previewUrl);
      
      setProgress(70);
      setIsLoading(false);
      setCurrentStep(2);
    } catch (error) {
      console.error('Error uploading file:', error);
      setIsLoading(false);
      alert('Error uploading file. Please try again.');
    }
  };
  
  // Handle audio processing based on active tab
  const handleProcessAudio = async () => {
    if (!sessionId) return;
    
    setIsLoading(true);
    setProgress(20);
    
    try {
      switch (activeTab) {
        case 'enhance':
          setLoadingStep('Enhancing audio with AI algorithms...');
          await processVoiceEnhancement();
          break;
        case 'split':
          setLoadingStep('Splitting audio into components...');
          await processAudioSplitter();
          break;
        case 'transcribe':
          setLoadingStep('Transcribing audio with speaker identification...');
          await processTranscription();
          break;
        case 'spatial':
          setLoadingStep('Generating Dolby Atmos spatial audio...');
          await processSpatialAudio();
          break;
        case 'restore':
          setLoadingStep('Applying audio restoration with unrivaled tech...');
          // Audio Restoration Suite handles its own processing
          setProgress(100);
          break;
        default:
          break;
      }
      
      setCurrentStep(3);
      setProgress(100);
      setLoadingStep('Processing complete!');
      setShowResults(true);
      
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error processing audio:', error);
      setIsLoading(false);
      alert('Error processing audio. Please try again.');
    }
  };
  
  // Process voice enhancement
  const processVoiceEnhancement = async () => {
    const params = {
      session_id: sessionId,
      voice_threshold: voiceThreshold,
      amplification_factor: amplificationFactor,
      noise_reduction: noiseReduction,
      distant_focus: distantFocus,
      model_type: modelType
    };
    
    await simulateProgress(70);
    
    // Mock API call
    const result = await audioApi.enhanceAudio(params);
    
    const enhancedUrl = audioApi.getEnhancedUrl(sessionId);
    setProcessedAudioUrls(prev => ({
      ...prev,
      enhanced: enhancedUrl
    }));
  };
  
  // Process audio splitter
  const processAudioSplitter = async () => {
    const params = {
      session_id: sessionId,
      stem_count: splitStemCount,
      separation_strength: separationStrength,
      preserve_transients: preserveTransients
    };
    
    await simulateProgress(70);
    
    // Mock API call
    // const result = await audioApi.splitAudio(params);
    
    setProcessedAudioUrls(prev => ({
      ...prev,
      voice: `${window.location.origin}/api/audio/${sessionId}/voice`,
      background: `${window.location.origin}/api/audio/${sessionId}/background`
    }));
  };
  
  // Process transcription
  const processTranscription = async () => {
    const params = {
      session_id: sessionId,
      language: transcriptionLanguage,
      diarization: speakerDiarization,
      time_alignment: timeAlignment
    };
    
    await simulateProgress(70);
    
    // Mock API call
    // const result = await audioApi.transcribeAudio(params);
    
    // In a real implementation, we would set the transcription data here
    // setTranscription(result.transcription);
    // setSpeakers(result.speakers);
  };
  
  // Process spatial audio
  const processSpatialAudio = async () => {
    const params = {
      session_id: sessionId,
      spatial_depth: spatialDepth,
      reverb_amount: reverbAmount,
      surround_angle: surroundAngle,
      height_effect: heightEffect
    };
    
    await simulateProgress(70);
    
    // Mock API call
    // const result = await audioApi.createSpatialAudio(params);
    
    setProcessedAudioUrls(prev => ({
      ...prev,
      spatial: `${window.location.origin}/api/audio/${sessionId}/spatial`
    }));
  };
  
  // Simulate progress for better UX
  const simulateProgress = async (targetProgress) => {
    let currentProgress = progress;
    const step = (targetProgress - currentProgress) / 10;
    
    return new Promise(resolve => {
      const interval = setInterval(() => {
        setProgress(prev => {
          currentProgress = prev + step;
          if (currentProgress >= targetProgress) {
            clearInterval(interval);
            return targetProgress;
          }
          return currentProgress;
        });
      }, 300);
      
      setTimeout(() => {
        clearInterval(interval);
        setProgress(targetProgress);
        resolve();
      }, 3000);
    });
  };
  
  // Current settings object for preset handling
  const getCurrentSettings = () => {
    switch (activeTab) {
      case 'enhance':
        return {
          voice_threshold: voiceThreshold,
          amplification_factor: amplificationFactor,
          noise_reduction: noiseReduction,
          distant_focus: distantFocus,
          model_type: modelType
        };
      case 'split':
        return {
          stem_count: splitStemCount,
          separation_strength: separationStrength,
          preserve_transients: preserveTransients
        };
      case 'transcribe':
        return {
          language: transcriptionLanguage,
          speaker_diarization: speakerDiarization,
          time_alignment: timeAlignment,
          show_confidence: showConfidence
        };
      case 'spatial':
        return {
          spatial_depth: spatialDepth,
          reverb_amount: reverbAmount,
          surround_angle: surroundAngle,
          height_effect: heightEffect
        };
      case 'restore':
        return {
          // Audio Restoration Suite manages its own settings
        };
      default:
        return {};
    }
  };
  
  // Handle loading a preset
  const handlePresetLoad = (settings) => {
    if (!settings) return;
    
    // Apply settings from the preset based on the active tab
    switch (activeTab) {
      case 'enhance':
        if (settings.voice_threshold !== undefined) setVoiceThreshold(settings.voice_threshold);
        if (settings.amplification_factor !== undefined) setAmplificationFactor(settings.amplification_factor);
        if (settings.noise_reduction !== undefined) setNoiseReduction(settings.noise_reduction);
        if (settings.distant_focus !== undefined) setDistantFocus(settings.distant_focus);
        if (settings.model_type !== undefined) setModelType(settings.model_type);
        break;
      case 'split':
        if (settings.stem_count !== undefined) setSplitStemCount(settings.stem_count);
        if (settings.separation_strength !== undefined) setSeparationStrength(settings.separation_strength);
        if (settings.preserve_transients !== undefined) setPreserveTransients(settings.preserve_transients);
        break;
      case 'transcribe':
        if (settings.language !== undefined) setTranscriptionLanguage(settings.language);
        if (settings.speaker_diarization !== undefined) setSpeakerDiarization(settings.speaker_diarization);
        if (settings.time_alignment !== undefined) setTimeAlignment(settings.time_alignment);
        if (settings.show_confidence !== undefined) setShowConfidence(settings.show_confidence);
        break;
      case 'spatial':
        if (settings.spatial_depth !== undefined) setSpatialDepth(settings.spatial_depth);
        if (settings.reverb_amount !== undefined) setReverbAmount(settings.reverb_amount);
        if (settings.surround_angle !== undefined) setSurroundAngle(settings.surround_angle);
        if (settings.height_effect !== undefined) setHeightEffect(settings.height_effect);
        break;
      case 'restore':
        // Audio Restoration Suite manages its own presets
        break;
      default:
        break;
    }
  };

  // Render tab content based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'enhance':
        return renderEnhanceTab();
      case 'split':
        return renderSplitTab();
      case 'transcribe':
        return renderTranscribeTab();
      case 'spatial':
        return renderSpatialTab();
      case 'restore':
        return <AudioRestorationSuite sessionId={sessionId} />;
      default:
        return null;
    }
  };
  
  // Render voice enhancement tab
  const renderEnhanceTab = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Voice Enhancement</h3>
      <p style={{ marginBottom: '1.5rem' }}>
        Detect and amplify distant human voices with unprecedented precision
      </p>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Voice Detection Model</div>
          <span>{modelType}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>ML Model Type</div>
          <div>Choose the AI model to detect voices</div>
        </SliderLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
          <select 
            value={modelType}
            onChange={(e) => setModelType(e.target.value)}
            disabled={!sessionId}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              background: 'var(--card-bg)',
              color: 'var(--dark-text)',
              fontSize: '0.9rem'
            }}
          >
            <option value="basic">Basic (Statistical)</option>
            <option value="cnn">CNN (Deep Learning)</option>
            <option value="transformer">Transformer (Advanced Technology)</option>
            <option value="advanced">Advanced Hybrid (Default)</option>
            <option value="ensemble">Ensemble (Most Accurate)</option>
          </select>
        </div>
      </div>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Voice Detection</div>
          <span>{voiceThreshold.toFixed(2)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Sensitivity</div>
          <div>Higher values detect more sounds as voices</div>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={voiceThreshold}
          onChange={(e) => setVoiceThreshold(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Distant Voice Enhancement</div>
          <span>{distantFocus.toFixed(2)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Focus</div>
          <div>Higher values focus more on distant voices</div>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={distantFocus}
          onChange={(e) => setDistantFocus(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Voice Amplification</div>
          <span>{amplificationFactor.toFixed(1)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Strength</div>
          <div>Boost the volume of detected voices</div>
        </SliderLabel>
        <Slider
          type="range"
          min="1"
          max="4"
          step="0.1"
          value={amplificationFactor}
          onChange={(e) => setAmplificationFactor(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Noise Reduction</div>
          <span>{noiseReduction.toFixed(2)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Amount</div>
          <div>Reduce background noise while preserving voice clarity</div>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={noiseReduction}
          onChange={(e) => setNoiseReduction(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
    </div>
  );
  
  // Render audio splitting tab
  const renderSplitTab = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Audio Splitter</h3>
      <p style={{ marginBottom: '1.5rem' }}>
        Split audio into voice, background, and other component stems
      </p>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Component Count</div>
          <span>{splitStemCount}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Stems</div>
          <div>Number of separate audio components to extract</div>
        </SliderLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
          <select 
            value={splitStemCount}
            onChange={(e) => setSplitStemCount(parseInt(e.target.value))}
            disabled={!sessionId}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              background: 'var(--card-bg)',
              color: 'var(--dark-text)',
              fontSize: '0.9rem'
            }}
          >
            <option value={2}>2 (Voice + Background)</option>
            <option value={3}>3 (Voice + Bass + Accompaniment)</option>
            <option value={4}>4 (Voice + Drums + Bass + Other)</option>
            <option value={5}>5 (Voice + Drums + Bass + Piano + Other)</option>
          </select>
        </div>
      </div>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Separation Strength</div>
          <span>{separationStrength.toFixed(2)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Algorithm Intensity</div>
          <div>Higher values create more distinct separation</div>
        </SliderLabel>
        <Slider
          type="range"
          min="0.1"
          max="1"
          step="0.05"
          value={separationStrength}
          onChange={(e) => setSeparationStrength(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
      
      <div style={{ display: 'flex', alignItems: 'center', marginTop: '1.5rem' }}>
        <input
          type="checkbox"
          id="preserveTransients"
          checked={preserveTransients}
          onChange={(e) => setPreserveTransients(e.target.checked)}
          disabled={!sessionId}
        />
        <label htmlFor="preserveTransients" style={{ marginLeft: '0.5rem' }}>
          Preserve Transients (better for percussion)
        </label>
      </div>
    </div>
  );
  
  // Render transcription tab
  const renderTranscribeTab = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>AI Transcription</h3>
      <p style={{ marginBottom: '1.5rem' }}>
        Transcribe audio with speaker identification and time alignment
      </p>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Language</div>
          <span>{transcriptionLanguage}</span>
        </SliderLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
          <select 
            value={transcriptionLanguage}
            onChange={(e) => setTranscriptionLanguage(e.target.value)}
            disabled={!sessionId}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              background: 'var(--card-bg)',
              color: 'var(--dark-text)',
              fontSize: '0.9rem'
            }}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="ru">Russian</option>
            <option value="zh">Chinese (Mandarin)</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>
            <option value="ar">Arabic</option>
          </select>
        </div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <input
            type="checkbox"
            id="speakerDiarization"
            checked={speakerDiarization}
            onChange={(e) => setSpeakerDiarization(e.target.checked)}
            disabled={!sessionId}
          />
          <label htmlFor="speakerDiarization" style={{ marginLeft: '0.5rem' }}>
            Enable Speaker Identification
          </label>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <input
            type="checkbox"
            id="timeAlignment"
            checked={timeAlignment}
            onChange={(e) => setTimeAlignment(e.target.checked)}
            disabled={!sessionId}
          />
          <label htmlFor="timeAlignment" style={{ marginLeft: '0.5rem' }}>
            Enable Time Alignment
          </label>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <input
            type="checkbox"
            id="showConfidence"
            checked={showConfidence}
            onChange={(e) => setShowConfidence(e.target.checked)}
            disabled={!sessionId}
          />
          <label htmlFor="showConfidence" style={{ marginLeft: '0.5rem' }}>
            Show Confidence Scores
          </label>
        </div>
      </div>
    </div>
  );
  
  // Render spatial audio tab
  const renderSpatialTab = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Dolby Atmos Spatial Audio</h3>
      <p style={{ marginBottom: '1.5rem' }}>
        Transform audio into immersive 3D spatial representation
      </p>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Spatial Depth</div>
          <span>{spatialDepth.toFixed(2)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>3D Effect</div>
          <div>Controls the perceived depth of the audio space</div>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={spatialDepth}
          onChange={(e) => setSpatialDepth(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Reverb Amount</div>
          <span>{reverbAmount.toFixed(2)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Room Effect</div>
          <div>Adds spatial room reflections</div>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={reverbAmount}
          onChange={(e) => setReverbAmount(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Surround Angle</div>
          <span>{surroundAngle}°</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Width</div>
          <div>Controls the width of the spatial audio field</div>
        </SliderLabel>
        <Slider
          type="range"
          min="90"
          max="360"
          step="10"
          value={surroundAngle}
          onChange={(e) => setSurroundAngle(parseInt(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
      
      <SliderContainer>
        <SliderLabel>
          <div style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Height Effect</div>
          <span>{heightEffect.toFixed(2)}</span>
        </SliderLabel>
        <SliderLabel style={{ fontSize: '0.8rem', marginTop: '-0.4rem', marginBottom: '0.5rem' }}>
          <div>Vertical Dimension</div>
          <div>Adds vertical dimension to the audio</div>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={heightEffect}
          onChange={(e) => setHeightEffect(parseFloat(e.target.value))}
          disabled={!sessionId}
        />
      </SliderContainer>
    </div>
  );
  
  // Render results based on active tab
  const renderResults = () => {
    switch (activeTab) {
      case 'enhance':
        return renderEnhanceResults();
      case 'split':
        return renderSplitResults();
      case 'transcribe':
        return renderTranscribeResults();
      case 'spatial':
        return renderSpatialResults();
      case 'restore':
        return (
          <div>
            <h3>Audio Restoration Results</h3>
            <p>Your audio has been processed with our advanced restoration algorithms.</p>
            <AudioRestorationSuite mode="results" />
          </div>
        );
      default:
        return null;
    }
  };
  
  // Render voice enhancement results
  const renderEnhanceResults = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Enhanced Audio</h3>
      {processedAudioUrls.enhanced && (
        <AudioWaveform 
          audioUrl={processedAudioUrls.enhanced} 
          waveColor="var(--primary-color)"
          progressColor="var(--accent-color)"
        />
      )}
      
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <DownloadButton href={processedAudioUrls.enhanced} download="enhanced_audio.wav">
          Download Enhanced Audio
        </DownloadButton>
      </div>
      
      <FeatureGrid>
        <FeatureCard>
          <h4><FaMicrophone /> Voice Detection</h4>
          <p>Advanced voice detection technology isolated human voices from background noise</p>
        </FeatureCard>
        <FeatureCard>
          <h4><FaVolumeUp /> Noise Reduction</h4>
          <p>{(noiseReduction * 100).toFixed(0)}% of background noise removed while preserving voice clarity</p>
        </FeatureCard>
      </FeatureGrid>
    </div>
  );
  
  // Render audio splitting results
  const renderSplitResults = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Split Audio Components</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ marginBottom: '0.5rem' }}>Voice Only</h4>
        {processedAudioUrls.voice && (
          <AudioWaveform 
            audioUrl={processedAudioUrls.voice} 
            waveColor="#5AC8FA"
            progressColor="#007AFF"
          />
        )}
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <DownloadButton href={processedAudioUrls.voice} download="voice_only.wav" style={{ background: 'linear-gradient(90deg, #007AFF, #5AC8FA)' }}>
            Download Voice Track
          </DownloadButton>
        </div>
      </div>
      
      <div>
        <h4 style={{ marginBottom: '0.5rem' }}>Background Only</h4>
        {processedAudioUrls.background && (
          <AudioWaveform 
            audioUrl={processedAudioUrls.background} 
            waveColor="#FF9500"
            progressColor="#FF3B30"
          />
        )}
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <DownloadButton href={processedAudioUrls.background} download="background.wav" style={{ background: 'linear-gradient(90deg, #FF9500, #FF3B30)' }}>
            Download Background Track
          </DownloadButton>
        </div>
      </div>
      
      <FeatureGrid style={{ marginTop: '2rem' }}>
        <FeatureCard>
          <h4><FaRandom /> AI Separation</h4>
          <p>Advanced neural network used to separate audio into {splitStemCount} distinct components</p>
        </FeatureCard>
        <FeatureCard>
          <h4><FaVolumeUp /> Clean Isolation</h4>
          <p>{(separationStrength * 100).toFixed(0)}% separation strength applied for maximum component isolation</p>
        </FeatureCard>
      </FeatureGrid>
    </div>
  );
  
  // Render transcription results
  const renderTranscribeResults = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Transcription Results</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ marginBottom: '1rem' }}>Speaker Profiles</h4>
        {speakers.map(speaker => (
          <SpeakerProfile key={speaker.id}>
            <div className="avatar" style={{ backgroundColor: speaker.color }}>
              {speaker.name.charAt(0)}
            </div>
            <div className="info">
              <div className="name">{speaker.name}</div>
              <div className="stats">
                <span>Gender: {speaker.gender}</span>
                <span>Duration: {speaker.duration}</span>
              </div>
            </div>
            <div className="confidence">
              {(speaker.confidence * 100).toFixed(0)}%
            </div>
          </SpeakerProfile>
        ))}
      </div>
      
      <div>
        <h4 style={{ marginBottom: '1rem' }}>Transcript</h4>
        <div style={{ maxHeight: '300px', overflowY: 'auto', padding: '1rem', background: 'rgba(0, 0, 0, 0.2)', borderRadius: 'var(--border-radius)' }}>
          {transcription.map((segment, index) => (
            <div key={index} style={{ marginBottom: '1rem', padding: '0.8rem', background: 'rgba(255, 0, 51, 0.05)', borderRadius: 'var(--border-radius)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 'bold', color: speakers.find(s => s.name === segment.speaker)?.color || 'var(--primary-color)' }}>
                  {segment.speaker}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--light-text)' }}>
                  {segment.start}s - {segment.end}s
                  {showConfidence && ` (${(segment.confidence * 100).toFixed(0)}% confidence)`}
                </span>
              </div>
              <p style={{ margin: 0 }}>{segment.text}</p>
            </div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <DownloadButton href="#" download="transcript.txt">
            Download Transcript
          </DownloadButton>
        </div>
      </div>
    </div>
  );
  
  // Render spatial audio results
  const renderSpatialResults = () => (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Dolby Atmos Spatial Audio</h3>
      {processedAudioUrls.spatial && (
        <AudioWaveform 
          audioUrl={processedAudioUrls.spatial} 
          waveColor="#64D2FF"
          progressColor="#0A84FF"
        />
      )}
      
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <DownloadButton href={processedAudioUrls.spatial} download="spatial_audio.wav">
          Download Dolby Atmos Audio
        </DownloadButton>
      </div>
      
      <FeatureGrid style={{ marginTop: '2rem' }}>
        <FeatureCard>
          <h4><FaCube /> 3D Audio Space</h4>
          <p>Created immersive 3D audio environment with {surroundAngle}° surround field</p>
        </FeatureCard>
        <FeatureCard>
          <h4><FaVolumeUp /> Height Dimension</h4>
          <p>Added vertical dimension with {(heightEffect * 100).toFixed(0)}% height effect and {(reverbAmount * 100).toFixed(0)}% spatial reverb</p>
        </FeatureCard>
      </FeatureGrid>
    </div>
  );

  return (
    <Container>
      <PageHeader>
        <Title>AUDIO MASTER</Title>
        <Subtitle>Unprecedented Voice Enhancement, Audio Splitting, Transcription & Spatial Audio</Subtitle>
      </PageHeader>
      
      {/* Step Indicator */}
      <StepIndicator>
        <Step $active={currentStep === 1} $completed={currentStep > 1}>
          <div className="step-number">1</div>
          <div className="step-name">Upload Audio</div>
        </Step>
        <Step $active={currentStep === 2} $completed={currentStep > 2}>
          <div className="step-number">2</div>
          <div className="step-name">Configure Processing</div>
        </Step>
        <Step $active={currentStep === 3}>
          <div className="step-number">3</div>
          <div className="step-name">Results</div>
        </Step>
      </StepIndicator>
      
      {/* Preset Manager */}
      {sessionId && !showResults && (
        <PresetManager 
          presetType={`${activeTab}_preset`}
          currentSettings={getCurrentSettings()}
          onPresetLoad={handlePresetLoad}
        />
      )}
      
      <ContentGrid>
        <div>
          {currentStep === 1 && (
            <Card>
              <h3 style={{ 
                color: '#FF3B30', 
                marginBottom: '1.2rem', 
                fontSize: '1.5rem', 
                fontWeight: '700', 
                letterSpacing: '1px',
                position: 'relative',
                display: 'inline-block',
                paddingBottom: '0.5rem'
              }}>
                Upload Audio
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '50%',
                  height: '3px',
                  background: 'linear-gradient(90deg, #FF3B30, transparent)'
                }}></div>
              </h3>
              <p style={{ marginBottom: '1.2rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.5' }}>
                Upload your audio or video file to begin processing with advanced AI algorithms
              </p>
              
              <UploadZone
                $isDragActive={isDragActive}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('fileInput').click()}
              >
                <input
                  id="fileInput"
                  type="file"
                  accept={supportedFormats.map(fmt => `.${fmt}`).join(',')}
                  onChange={(e) => handleFileSelection(e.target.files[0])}
                />
                
                <div className="drop-icon">
                  <FaFileAudio />
                </div>
                
                {selectedFile ? (
                  <div>
                    <p style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                      Selected File: <span style={{ color: '#FF3B30' }}>{selectedFile.name}</span>
                    </p>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.7)', marginBottom: '0.5rem' }}>
                      Ready for processing with advanced AI algorithms
                    </p>
                  </div>
                ) : (
                  <div>
                    <p style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                      Drag & Drop Audio File
                    </p>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.7)', marginBottom: '0.5rem' }}>
                      or click to browse your files
                    </p>
                    <div className="formats">
                      Supported formats: {formatsString}
                    </div>
                  </div>
                )}
              </UploadZone>
              
              <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <Button 
                  onClick={handleUpload}
                  disabled={!selectedFile}
                >
                  Process Audio
                </Button>
              </div>
            </Card>
          )}
          
          {currentStep > 1 && (
            <Card>
              <h3 style={{ 
                color: '#FF3B30', 
                marginBottom: '1.2rem', 
                fontSize: '1.5rem', 
                fontWeight: '700', 
                letterSpacing: '1px',
                position: 'relative',
                display: 'inline-block',
                paddingBottom: '0.5rem'
              }}>
                Original Audio
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '50%',
                  height: '3px',
                  background: 'linear-gradient(90deg, #FF3B30, transparent)'
                }}></div>
              </h3>
              {originalAudioUrl && (
                <AudioWaveform 
                  audioUrl={originalAudioUrl} 
                  waveColor="var(--primary-color)"
                  progressColor="var(--accent-color)"
                />
              )}
              {currentStep === 3 && (
                <div style={{ marginTop: '1rem' }}>
                  <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Process Another Feature</h4>
                  <Button 
                    onClick={() => {
                      setShowResults(false);
                      setCurrentStep(2);
                    }}
                  >
                    Return to Processing Options
                  </Button>
                </div>
              )}
            </Card>
          )}
        </div>
        
        <div>
          {currentStep === 2 && (
            <Card>
              <TabsContainer>
                <Tab 
                  $active={activeTab === 'enhance'} 
                  onClick={() => setActiveTab('enhance')}
                >
                  <FaMicrophone />
                  Voice Enhancement
                </Tab>
                <Tab 
                  $active={activeTab === 'split'} 
                  onClick={() => setActiveTab('split')}
                >
                  <FaRandom />
                  Audio Splitting
                </Tab>
                <Tab 
                  $active={activeTab === 'transcribe'} 
                  onClick={() => setActiveTab('transcribe')}
                >
                  <FaFileAudio />
                  Transcription
                </Tab>
                <Tab 
                  $active={activeTab === 'spatial'} 
                  onClick={() => setActiveTab('spatial')}
                >
                  <FaCube />
                  Spatial Audio
                </Tab>
                <Tab 
                  $active={activeTab === 'restore'} 
                  onClick={() => setActiveTab('restore')}
                >
                  <FaMagic />
                  Audio Restoration
                </Tab>
              </TabsContainer>
              
              <TabContent $active={activeTab === 'enhance'}>
                {renderEnhanceTab()}
              </TabContent>
              
              <TabContent $active={activeTab === 'split'}>
                {renderSplitTab()}
              </TabContent>
              
              <TabContent $active={activeTab === 'transcribe'}>
                {renderTranscribeTab()}
              </TabContent>
              
              <TabContent $active={activeTab === 'spatial'}>
                {renderSpatialTab()}
              </TabContent>
              
              <TabContent $active={activeTab === 'restore'}>
                <AudioRestorationSuite />
              </TabContent>
              
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <Button 
                  onClick={handleProcessAudio}
                  disabled={!sessionId}
                >
                  Process Audio
                </Button>
              </div>
            </Card>
          )}
          
          {currentStep === 3 && showResults && (
            <Card>
              <TabsContainer>
                <Tab 
                  $active={activeTab === 'enhance'} 
                  onClick={() => setActiveTab('enhance')}
                >
                  <FaMicrophone />
                  Enhancement
                </Tab>
                <Tab 
                  $active={activeTab === 'split'} 
                  onClick={() => setActiveTab('split')}
                >
                  <FaRandom />
                  Splitting
                </Tab>
                <Tab 
                  $active={activeTab === 'transcribe'} 
                  onClick={() => setActiveTab('transcribe')}
                >
                  <FaFileAudio />
                  Transcription
                </Tab>
                <Tab 
                  $active={activeTab === 'spatial'} 
                  onClick={() => setActiveTab('spatial')}
                >
                  <FaCube />
                  Spatial
                </Tab>
                <Tab 
                  $active={activeTab === 'restore'} 
                  onClick={() => setActiveTab('restore')}
                >
                  <FaMagic />
                  Restoration
                </Tab>
              </TabsContainer>
              
              {renderResults()}
            </Card>
          )}
        </div>
      </ContentGrid>
      
      {/* Loading Overlay */}
      {isLoading && (
        <LoadingOverlay>
          <div className="loader"></div>
          <h3>{loadingStep}</h3>
          <ProgressContainer>
            <ProgressBar>
              <ProgressFill $progress={progress} />
            </ProgressBar>
            <p>{progress}% complete</p>
          </ProgressContainer>
        </LoadingOverlay>
      )}
    </Container>
  );
};

export default MergedAudioProcessor;