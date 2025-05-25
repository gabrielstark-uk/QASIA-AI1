import React, { useState } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { BsUpload, BsSliders, BsGraphUp, BsPlayFill, BsDownload } from 'react-icons/bs';
import { FaLeaf, FaCity, FaCar, FaTools, FaPeopleArrows, FaWind, FaRunning, FaDog } from 'react-icons/fa';
import audioApi from '../api/audioApi';
import { hasFeatureAccess } from '../api/apiConfig';
import AuthRequiredModal from './common/AuthRequiredModal';

const EnvironmentalSoundRemoval = () => {
  const [file, setFile] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [removalIntensity, setRemovalIntensity] = useState(75);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState('upload'); // upload, analyze, process
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [processedAudioUrl, setProcessedAudioUrl] = useState(null);
  const [error, setError] = useState(null);
  
  // Initial sound categories with their icons and descriptions
  const [soundCategories, setSoundCategories] = useState([
    { id: 'traffic', name: 'Traffic Noise', icon: <FaCar />, detected: false, confidence: 0, color: '#FF3B30', description: 'Cars, trucks, motorcycles and general traffic sounds' },
    { id: 'construction', name: 'Construction', icon: <FaTools />, detected: false, confidence: 0, color: '#FF9500', description: 'Drilling, hammering, saws and construction machinery' },
    { id: 'crowd', name: 'Crowd Noise', icon: <FaPeopleArrows />, detected: false, confidence: 0, color: '#5856D6', description: 'People talking, crowd murmur and background conversations' },
    { id: 'wind', name: 'Wind/Weather', icon: <FaWind />, detected: false, confidence: 0, color: '#34C759', description: 'Wind noise, rain, storms and weather interference' },
    { id: 'footsteps', name: 'Footsteps', icon: <FaRunning />, detected: false, confidence: 0, color: '#007AFF', description: 'Walking, running, and movement sounds' },
    { id: 'animals', name: 'Animals', icon: <FaDog />, detected: false, confidence: 0, color: '#AF52DE', description: 'Dogs barking, birds, and other animal sounds' },
    { id: 'urban', name: 'Urban Environment', icon: <FaCity />, detected: false, confidence: 0, color: '#FF2D55', description: 'City ambience, sirens, and urban background noise' },
    { id: 'nature', name: 'Nature Sounds', icon: <FaLeaf />, detected: false, confidence: 0, color: '#30D158', description: 'Birds, insects, water, rustling leaves, and nature ambience' }
  ]);
  
  // Handle file upload
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStep('analyze');
      setError(null); // Clear any previous errors
    }
  };
  
  // Check if user has access to environmental sound removal
  const checkAccess = () => {
    const hasAccess = hasFeatureAccess('environmental_sound_removal');
    if (!hasAccess) {
      setShowAuthModal(true);
      return false;
    }
    return true;
  };
  
  // Analyze environmental sounds in the uploaded audio
  const analyzeAudio = async () => {
    if (!file) return;
    if (!checkAccess()) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Create form data for API request
      const formData = new FormData();
      formData.append('file', file);
      
      // Call API to analyze audio
      const response = await audioApi.analyzeEnvironmentalSounds(formData);
      
      if (response && response.success) {
        // Map API response to our UI categories
        const detectedSounds = response.detectedSounds || [];
        
        // Update categories with detected information
        const updatedCategories = soundCategories.map(category => {
          const detectedSound = detectedSounds.find(sound => sound.category === category.id);
          
          if (detectedSound) {
            return {
              ...category,
              detected: true,
              confidence: detectedSound.confidence,
              description: detectedSound.description || category.description
            };
          }
          
          return {
            ...category,
            detected: false,
            confidence: 0
          };
        });
        
        setSoundCategories(updatedCategories);
        
        // Set high confidence categories as selected by default
        const highConfidenceCategories = detectedSounds
          .filter(sound => sound.confidence > 0.7)
          .map(sound => sound.category);
        
        setSelectedCategories(highConfidenceCategories);
        setStep('process');
      } else {
        throw new Error(response?.error || 'Failed to analyze audio');
      }
    } catch (err) {
      console.error('Error analyzing audio:', err);
      setError(err.message || 'Error analyzing audio. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Toggle category selection
  const toggleCategory = (categoryId) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };
  
  // Handle intensity change
  const handleIntensityChange = (e) => {
    setRemovalIntensity(parseInt(e.target.value, 10));
  };
  
  // Process audio to remove selected environmental sounds
  const processAudio = async () => {
    if (selectedCategories.length === 0) return;
    if (!checkAccess()) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Create form data for API request
      const formData = new FormData();
      formData.append('file', file);
      formData.append('categories', JSON.stringify(selectedCategories));
      formData.append('intensity', removalIntensity);
      
      // Call API to process audio
      const response = await audioApi.removeEnvironmentalSounds(formData);
      
      if (response && response.success) {
        setProcessedAudioUrl(response.processedAudio);
        setStep('download');
      } else {
        throw new Error(response?.error || 'Failed to process audio');
      }
    } catch (err) {
      console.error('Error processing audio:', err);
      setError(err.message || 'Error processing audio. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Container>
      <FeatureSection>
        <UploadContainer>
          <UploadLabel htmlFor="audio-file">
            <BsUpload size={24} />
            {file ? file.name : 'Upload Audio File'}
          </UploadLabel>
          <FileInput 
            id="audio-file" 
            type="file" 
            onChange={handleFileChange}
            accept="audio/*"
          />
        </UploadContainer>
        
        {step === 'analyze' && file && (
          <ActionButton 
            onClick={analyzeAudio} 
            disabled={isLoading}
            $accent="blue"
          >
            <BsGraphUp size={20} />
            {isLoading ? 'Analyzing...' : 'Analyze Environmental Sounds'}
          </ActionButton>
        )}
        
        {step === 'process' && (
          <>
            <SectionTitle>Select Sounds to Remove</SectionTitle>
            <CategoriesGrid>
              {soundCategories.map(category => (
                <CategoryCard 
                  key={category.id}
                  $active={category.detected}
                  $selected={selectedCategories.includes(category.id)}
                  $color={category.color}
                  onClick={() => toggleCategory(category.id)}
                >
                  <CategoryIcon $color={category.color}>
                    {category.icon}
                  </CategoryIcon>
                  <CategoryName>{category.name}</CategoryName>
                  {category.detected && (
                    <ConfidenceBar $value={category.confidence * 100} $color={category.color} />
                  )}
                </CategoryCard>
              ))}
            </CategoriesGrid>
            
            <ControlSection>
              <SectionTitle>Removal Intensity</SectionTitle>
              <SliderContainer>
                <BsSliders size={20} />
                <Slider 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={removalIntensity} 
                  onChange={handleIntensityChange}
                />
                <SliderValue>{removalIntensity}%</SliderValue>
              </SliderContainer>
              
              <ActionButton 
                onClick={processAudio} 
                disabled={isLoading || selectedCategories.length === 0}
                $accent="orange"
              >
                {isLoading ? 'Processing...' : 'Remove Selected Sounds'}
              </ActionButton>
            </ControlSection>
          </>
        )}
        
        {step === 'download' && (
          <ResultSection>
            <SuccessMessage>
              <CheckmarkIcon>✓</CheckmarkIcon>
              Processing Complete!
            </SuccessMessage>
            
            <ActionButton 
              onClick={() => {}} 
              $accent="green"
            >
              <BsDownload size={20} />
              Download Processed Audio
            </ActionButton>
            
            <ComparisonInfo>
              <InfoIcon>ℹ</InfoIcon>
              Selected environmental sounds have been removed using AI-powered spectral filtering.
            </ComparisonInfo>
          </ResultSection>
        )}
      </FeatureSection>
      
      <InfoSection>
        <InfoCard>
          <InfoCardTitle>About Environmental Sound Removal</InfoCardTitle>
          <InfoCardContent>
            This professional feature uses UNPRECEDENTED TECHNOLOGY to identify and remove unwanted environmental 
            sounds from your audio recordings with unrivalled precision.
            
            <InfoList>
              <InfoListItem>AI-powered spectral analysis identifies sound types</InfoListItem>
              <InfoListItem>Adaptive filtering removes only selected sounds</InfoListItem>
              <InfoListItem>Preserves voice clarity and other wanted sounds</InfoListItem>
              <InfoListItem>Professional-grade results with simple controls</InfoListItem>
            </InfoList>
          </InfoCardContent>
        </InfoCard>
      </InfoSection>
    </Container>
  );
};

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

// Styled Components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  
  @media (min-width: 992px) {
    flex-direction: row;
  }
`;

const FeatureSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InfoSection = styled.div`
  width: 100%;
  
  @media (min-width: 992px) {
    width: 300px;
  }
`;

const UploadContainer = styled.div`
  margin-bottom: 1rem;
`;

const FileInput = styled.input`
  display: none;
`;

const UploadLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.1);
  padding: 12px 20px;
  border-radius: 8px;
  border: 1px dashed rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 1rem;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(1px);
  }
`;

const SectionTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  color: var(--light-text);
`;

const WaveformContainer = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  position: relative;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &::before {
    content: 'Waveform visualization would appear here';
    color: rgba(255, 255, 255, 0.5);
    font-style: italic;
  }
`;

const PlayButton = styled.button`
  position: absolute;
  left: 10px;
  top: 10px;
  background: rgba(0, 0, 0, 0.5);
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  
  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: ${props => props.$accent === 'blue' 
    ? 'linear-gradient(135deg, #007AFF, #5856D6)' 
    : props.$accent === 'orange' 
      ? 'linear-gradient(135deg, #FF9500, #FF3B30)' 
      : 'linear-gradient(135deg, #34C759, #30D158)'};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
  
  &:active:not(:disabled) {
    transform: translateY(1px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const CategoryCard = styled.div`
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)'};
  border-radius: 10px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  cursor: ${props => props.$active ? 'pointer' : 'default'};
  transition: all 0.2s ease;
  position: relative;
  border: 1px solid ${props => props.$selected 
    ? props.$color || 'rgba(255, 255, 255, 0.2)' 
    : 'transparent'};
  opacity: ${props => props.$active ? 1 : 0.5};
  
  &:hover {
    transform: ${props => props.$active ? 'translateY(-2px)' : 'none'};
    background: ${props => props.$active ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)'};
  }
`;

const CategoryIcon = styled.div`
  font-size: 1.8rem;
  color: ${props => props.$color || 'white'};
  animation: ${css`${fadeIn} 0.5s ease-out`};
`;

const CategoryName = styled.div`
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
  color: var(--light-text);
`;

const ConfidenceBar = styled.div`
  width: 100%;
  height: 3px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  margin-top: 0.5rem;
  overflow: hidden;
  
  &::after {
    content: '';
    display: block;
    width: ${props => props.$value || 0}%;
    height: 100%;
    background: ${props => props.$color || '#34C759'};
  }
`;

const ControlSection = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  padding: 1.5rem;
  margin: 1rem 0;
  animation: ${css`${fadeIn} 0.3s ease-out`};
`;

const SliderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Slider = styled.input`
  flex: 1;
  -webkit-appearance: none;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #FF9500;
    cursor: pointer;
    border: 2px solid rgba(0, 0, 0, 0.2);
    transition: all 0.2s ease;
  }
  
  &::-webkit-slider-thumb:hover {
    transform: scale(1.2);
  }
`;

const SliderValue = styled.div`
  font-weight: 600;
  min-width: 40px;
  color: var(--light-text);
`;

const ResultSection = styled.div`
  animation: ${css`${fadeIn} 0.5s ease-out`};
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: #34C759;
  font-size: 1.2rem;
  animation: ${css`${pulse} 1s ease-out`};
`;

const CheckmarkIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: #34C759;
  color: black;
  border-radius: 50%;
  font-weight: bold;
`;

const ComparisonInfo = styled.div`
  display: flex;
  gap: 10px;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.5;
`;

const InfoIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 50%;
  font-weight: bold;
  font-size: 0.8rem;
`;

const InfoCard = styled.div`
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.3), rgba(30, 30, 40, 0.3));
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const InfoCardTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  color: var(--light-text);
`;

const InfoCardContent = styled.div`
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
`;

const InfoList = styled.ul`
  margin: 1rem 0 0 0;
  padding-left: 1.5rem;
`;

const InfoListItem = styled.li`
  margin-bottom: 0.5rem;
`;

export default EnvironmentalSoundRemoval;