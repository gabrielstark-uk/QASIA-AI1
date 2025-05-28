import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styled, { keyframes, css } from 'styled-components';

// Import Icons
import { 
  FaMicrophone, 
  FaRandom, 
  FaFileAudio, 
  FaVolumeUp, 
  FaCube, 
  FaUserTag, 
  FaRadiation, 
  FaBroadcastTower, 
  FaWaveSquare, 
  FaRegFileAudio, 
  FaHeadphones,
  FaChevronDown,
  FaDesktop,
  FaLaptop,
  FaShieldAlt,
  FaMusic,
  FaChartLine
} from 'react-icons/fa';

import { 
  BiSolidCategoryAlt, 
  BiAnalyse 
} from 'react-icons/bi';

const pulseAnimation = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7); }
  70% { box-shadow: 0 0 0 15px rgba(255, 51, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 51, 102, 0); }
`;

const waveAnimation = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const floatAnimation = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const HeroSection = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 4rem 2rem 6rem;
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  margin-bottom: 4rem;
  overflow: hidden;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 51, 0.3);
  border: 1px solid rgba(255, 51, 102, 0.3);
  animation: ${floatAnimation} 8s infinite ease-in-out;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.1), transparent);
    animation: ${waveAnimation} 3s infinite linear;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 900px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 4rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #f59e0b 50%, #ef4444 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.4);
  font-weight: 900;
  letter-spacing: -2px;
  text-transform: uppercase;
  text-align: center;
  font-family: 'Arial Black', sans-serif;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Subtitle = styled.h2`
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.8rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.1em;
  text-align: center;
`;

const HeroDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  line-height: 1.7;
  margin-bottom: 3rem;
  max-width: 800px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  z-index: 20;
  background-color: rgba(0, 0, 0, 0.4);
  padding: 10px 20px;
  border-radius: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  .icon {
    font-size: 1.5rem;
    color: rgba(255, 255, 255, 0.7);
    animation: ${floatAnimation} 2s infinite ease-in-out;
    margin-bottom: 5px;
  }
  
  span {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
    white-space: nowrap;
  }

  &:hover {
    background-color: rgba(0, 0, 0, 0.6);
    transform: translateX(-50%) translateY(-2px);
  }
`;

const CoreFieldsSection = styled.div`
  margin: 4rem 0;
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin: 0 0 3rem;
  color: #ffffff;
  font-size: 2.5rem;
  font-weight: 700;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 4px;
    background: linear-gradient(90deg, #3b82f6, #f59e0b, #ef4444);
    border-radius: 2px;
  }
`;

const CoreFieldsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const CoreFieldCard = styled.div`
  background: ${props => {
    if (props.$field === 'audio') return 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(30, 64, 175, 0.05))';
    if (props.$field === 'enhancement') return 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.05))';
    if (props.$field === 'security') return 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.05))';
    return 'linear-gradient(135deg, rgba(100, 116, 139, 0.1), rgba(71, 85, 105, 0.05))';
  }};
  border: 1px solid ${props => {
    if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.3)';
    if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.3)';
    if (props.$field === 'security') return 'rgba(239, 68, 68, 0.3)';
    return 'rgba(100, 116, 139, 0.3)';
  }};
  border-radius: 20px;
  padding: 2.5rem;
  backdrop-filter: blur(20px);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px);
    border-color: ${props => {
      if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.6)';
      if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.6)';
      if (props.$field === 'security') return 'rgba(239, 68, 68, 0.6)';
      return 'rgba(100, 116, 139, 0.6)';
    }};
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3), 0 0 30px ${props => {
      if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.2)';
      if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.2)';
      if (props.$field === 'security') return 'rgba(239, 68, 68, 0.2)';
      return 'rgba(100, 116, 139, 0.2)';
    }};
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: ${props => {
      if (props.$field === 'audio') return 'linear-gradient(90deg, #3b82f6, #1e40af)';
      if (props.$field === 'enhancement') return 'linear-gradient(90deg, #f59e0b, #d97706)';
      if (props.$field === 'security') return 'linear-gradient(90deg, #ef4444, #dc2626)';
      return 'linear-gradient(90deg, #64748b, #475569)';
    }};
  }
`;

const FieldIcon = styled.div`
  font-size: 3rem;
  color: ${props => {
    if (props.$field === 'audio') return '#3b82f6';
    if (props.$field === 'enhancement') return '#f59e0b';
    if (props.$field === 'security') return '#ef4444';
    return '#64748b';
  }};
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${props => {
    if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.1)';
    if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.1)';
    if (props.$field === 'security') return 'rgba(239, 68, 68, 0.1)';
    return 'rgba(100, 116, 139, 0.1)';
  }};
  transition: all 0.3s ease;
  
  ${CoreFieldCard}:hover & {
    transform: scale(1.1);
    animation: ${pulseAnimation} 2s infinite;
  }
`;

const FieldTitle = styled.h3`
  color: ${props => {
    if (props.$field === 'audio') return '#3b82f6';
    if (props.$field === 'enhancement') return '#f59e0b';
    if (props.$field === 'security') return '#ef4444';
    return '#64748b';
  }};
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const FieldSubtitle = styled.h4`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  opacity: 0.9;
`;

const FieldDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const FeatureList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const FeatureItem = styled(Link)`
  display: flex;
  align-items: center;
  padding: 0.8rem 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  font-size: 0.9rem;
  
  &:hover {
    background: ${props => {
      if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.1)';
      if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.1)';
      if (props.$field === 'security') return 'rgba(239, 68, 68, 0.1)';
      return 'rgba(255, 255, 255, 0.1)';
    }};
    color: white;
    transform: translateX(5px);
    border-color: ${props => {
      if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.3)';
      if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.3)';
      if (props.$field === 'security') return 'rgba(239, 68, 68, 0.3)';
      return 'rgba(255, 255, 255, 0.3)';
    }};
  }
  
  .icon {
    margin-right: 0.5rem;
    font-size: 1rem;
    color: ${props => {
      if (props.$field === 'audio') return '#3b82f6';
      if (props.$field === 'enhancement') return '#f59e0b';
      if (props.$field === 'security') return '#ef4444';
      return '#64748b';
    }};
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-block;
  padding: 1rem 2.5rem;
  background: ${props => {
    if (props.$field === 'audio') return 'linear-gradient(90deg, #3b82f6, #1e40af)';
    if (props.$field === 'enhancement') return 'linear-gradient(90deg, #f59e0b, #d97706)';
    if (props.$field === 'security') return 'linear-gradient(90deg, #ef4444, #dc2626)';
    return 'linear-gradient(90deg, #64748b, #475569)';
  }};
  color: white;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: 1px solid ${props => {
    if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.6)';
    if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.6)';
    if (props.$field === 'security') return 'rgba(239, 68, 68, 0.6)';
    return 'rgba(100, 116, 139, 0.6)';
  }};
  box-shadow: 0 8px 20px ${props => {
    if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.3)';
    if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.3)';
    if (props.$field === 'security') return 'rgba(239, 68, 68, 0.3)';
    return 'rgba(100, 116, 139, 0.3)';
  }};
  text-align: center;
  backdrop-filter: blur(10px);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px ${props => {
      if (props.$field === 'audio') return 'rgba(59, 130, 246, 0.4)';
      if (props.$field === 'enhancement') return 'rgba(245, 158, 11, 0.4)';
      if (props.$field === 'security') return 'rgba(239, 68, 68, 0.4)';
      return 'rgba(100, 116, 139, 0.4)';
    }};
  }
`;

const HomePage = () => {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('core-fields-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Three core fields of Audify AI
  const coreFields = [
    {
      id: 'audio-intelligence',
      field: 'audio',
      title: 'Audio Intelligence',
      subtitle: 'Advanced Audio Processing & Analysis',
      icon: FaMusic,
      description: 'Professional-grade audio processing with AI-powered transcription, speaker recognition, and voice enhancement using cutting-edge machine learning.',
      features: [
        { name: 'AI Transcription', path: '/transcription', icon: FaFileAudio },
        { name: 'Voice Enhancement', path: '/voice-enhancement', icon: FaMicrophone },
        { name: 'Speaker Recognition', path: '/speaker-recognition', icon: FaUserTag },
        { name: 'Audio Restoration', path: '/audio-restoration', icon: FaRegFileAudio },
        { name: 'Spatial Audio', path: '/spatial-audio', icon: FaCube },
        { name: 'Emotion Analysis', path: '/emotion-analysis', icon: BiAnalyse }
      ],
      primaryAction: { name: 'Explore Audio Intelligence', path: '/audio-processing' }
    },
    {
      id: 'sound-enhancement',
      field: 'enhancement',
      title: 'Sound Enhancement',
      subtitle: 'Professional Audio Engineering',
      icon: FaHeadphones,
      description: 'Studio-quality sound processing with noise separation, Dolby Atmos encoding, and environmental sound removal for pristine audio quality.',
      features: [
        { name: 'Audio Splitter', path: '/audio-splitter', icon: FaRandom },
        { name: 'Noise Separator', path: '/ai-noise-separator', icon: FaWaveSquare },
        { name: 'Environmental Removal', path: '/environmental-sound-removal', icon: FaVolumeUp },
        { name: 'Dolby Atmos Encoding', path: '/merged-audio-processor', icon: FaHeadphones },
        { name: 'Real-time Monitoring', path: '/real-time-monitoring', icon: FaBroadcastTower },
        { name: 'Audio Processing', path: '/merged-audio-processor', icon: BiSolidCategoryAlt }
      ],
      primaryAction: { name: 'Try Sound Enhancement', path: '/merged-audio-processor' }
    },
    {
      id: 'security-analysis',
      field: 'security',
      title: 'Security Analysis',
      subtitle: 'Advanced Threat Detection & Defense',
      icon: FaShieldAlt,
      description: 'Multi-language security engine with ADA, Julia, R, and C++ processing for comprehensive threat detection and real-time neutralization.',
      features: [
        { name: 'Security Analyzer', path: '/security-analyzer', icon: FaRadiation },
        { name: 'Auracast Blocker', path: '/auracast-blocker', icon: FaBroadcastTower },
        { name: 'Threat Detection', path: '/auracast-detector', icon: FaWaveSquare },
        { name: 'System Monitoring', path: '/merged-monitoring-system', icon: FaDesktop },
        { name: 'Hardware Detection', path: '/real-time-monitoring', icon: FaLaptop },
        { name: 'Defense Engine', path: '/comprehensive-analysis/live', icon: FaChartLine }
      ],
      primaryAction: { name: 'Access Security Suite', path: '/security-analyzer' }
    }
  ];

  return (
    <Container>
      <HeroSection>
        <HeroContent>
          <Title>AUDIFY AI</Title>
          <Subtitle>Comprehensive Audio Intelligence Platform</Subtitle>
          <HeroDescription>
            Revolutionary three-field audio intelligence platform combining advanced audio processing, 
            professional sound enhancement, and cutting-edge security analysis with multi-language 
            engine support for enterprise-grade performance.
          </HeroDescription>
        </HeroContent>
        
        {showScrollIndicator && (
          <ScrollIndicator onClick={scrollToFeatures}>
            <FaChevronDown className="icon" />
            <span>Explore Core Fields</span>
          </ScrollIndicator>
        )}
      </HeroSection>

      <CoreFieldsSection id="core-fields-section">
        <SectionTitle>Three Core Fields of Audify AI</SectionTitle>
        
        <CoreFieldsGrid>
          {coreFields.map((field) => (
            <CoreFieldCard key={field.id} $field={field.field}>
              <FieldIcon $field={field.field}>
                <field.icon />
              </FieldIcon>
              
              <FieldTitle $field={field.field}>{field.title}</FieldTitle>
              <FieldSubtitle>{field.subtitle}</FieldSubtitle>
              <FieldDescription>{field.description}</FieldDescription>
              
              <FeatureList>
                {field.features.map((feature, index) => (
                  <FeatureItem 
                    key={index} 
                    to={feature.path} 
                    $field={field.field}
                  >
                    <feature.icon className="icon" />
                    {feature.name}
                  </FeatureItem>
                ))}
              </FeatureList>
              
              <PrimaryButton 
                to={field.primaryAction.path} 
                $field={field.field}
              >
                {field.primaryAction.name}
              </PrimaryButton>
            </CoreFieldCard>
          ))}
        </CoreFieldsGrid>
      </CoreFieldsSection>
    </Container>
  );
};

export default HomePage;