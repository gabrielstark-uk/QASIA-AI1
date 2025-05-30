import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  FaVolumeUp, 
  FaFileAlt, 
  FaUsers, 
  FaCogs,
  FaChevronRight
} from 'react-icons/fa';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const HeroSection = styled.section`
  text-align: center;
  padding: 4rem 0;
  background: radial-gradient(circle at center, rgba(0, 255, 255, 0.1) 0%, transparent 50%);
  border-radius: 20px;
  margin-bottom: 4rem;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  background: linear-gradient(90deg, #00FFFF, #0080FF, #00FFFF);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  animation: ${pulseGlow} 3s ease-in-out infinite;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 800px;
  margin: 0 auto 2rem auto;
  line-height: 1.6;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #00FFFF, #0080FF);
  color: #000;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  animation: ${float} 3s ease-in-out infinite;

  &:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.4);
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 255, 255, 0.5);
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.2);
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  color: #00FFFF;
  margin-bottom: 1rem;
  animation: ${float} 2s ease-in-out infinite;
`;

const FeatureTitle = styled.h3`
  font-size: 1.3rem;
  color: white;
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
`;

const StatsSection = styled.section`
  text-align: center;
  padding: 3rem 0;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 20px;
  border: 1px solid rgba(0, 255, 255, 0.1);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const StatItem = styled.div`
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(0, 255, 255, 0.2);
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 255, 255, 0.4);
    transform: translateY(-2px);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #00FFFF;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

// Main Component
const HomePage = () => {
  const [audioStats] = useState({
    filesProcessed: '10,000+',
    accuracy: '99.9%',
    formatsSupported: '50+',
    processingSpeed: 'Real-time'
  });

  return (
    <Container>
      <HeroSection>
        <Title>Audify AI - Advanced Audio Intelligence</Title>
        <Subtitle>
          Professional-grade AI-powered audio processing with unprecedented technology for 
          voice enhancement, transcription, speaker recognition, and spatial audio processing.
        </Subtitle>
        <CTAButton to="/audio-processing">
          <FaVolumeUp />
          Start Audio Processing
          <FaChevronRight />
        </CTAButton>
      </HeroSection>

      <FeaturesGrid>
        <FeatureCard>
          <FeatureIcon>
            <FaVolumeUp />
          </FeatureIcon>
          <FeatureTitle>Voice Enhancement</FeatureTitle>
          <FeatureDescription>
            Advanced AI-powered voice detection and amplification with unprecedented 
            technology for distant voice isolation and professional-grade enhancement.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>
            <FaFileAlt />
          </FeatureIcon>
          <FeatureTitle>AI Transcription</FeatureTitle>
          <FeatureDescription>
            State-of-the-art speech-to-text conversion with speaker identification,
            emotion detection, and intelligent summarization capabilities.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>
            <FaUsers />
          </FeatureIcon>
          <FeatureTitle>Speaker Recognition</FeatureTitle>
          <FeatureDescription>
            Identify and track multiple speakers in audio recordings with advanced
            biometric voice analysis and emotion detection algorithms.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>
            <FaCogs />
          </FeatureIcon>
          <FeatureTitle>Audio Processing Suite</FeatureTitle>
          <FeatureDescription>
            Comprehensive audio enhancement tools including noise reduction, 
            component separation, spatial audio, and professional restoration.
          </FeatureDescription>
        </FeatureCard>
      </FeaturesGrid>

      <StatsSection>
        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Platform Statistics</h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
          Real-time audio processing metrics and system performance data
        </p>
        
        <StatsGrid>
          <StatItem>
            <StatNumber>{audioStats.filesProcessed}</StatNumber>
            <StatLabel>Files Processed</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{audioStats.accuracy}</StatNumber>
            <StatLabel>Voice Detection Accuracy</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{audioStats.formatsSupported}</StatNumber>
            <StatLabel>Audio Formats Supported</StatLabel>
          </StatItem>
          
          <StatItem>
            <StatNumber>{audioStats.processingSpeed}</StatNumber>
            <StatLabel>Processing Speed</StatLabel>
          </StatItem>
        </StatsGrid>
      </StatsSection>
    </Container>
  );
};

export default HomePage;