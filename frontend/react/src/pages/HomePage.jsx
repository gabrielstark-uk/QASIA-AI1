import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Hero = styled.div`
  text-align: center;
  padding: 3rem 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(245,245,247,0.8) 100%);
  border-radius: 16px;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.h2`
  font-weight: 400;
  color: #86868b;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const Badge = styled.div`
  display: inline-block;
  padding: 0.5rem 1.5rem;
  background: linear-gradient(90deg, #FF3B30, #FF9500);
  color: white;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 500;
`;

const AboutCard = styled.div`
  background: rgba(255,255,255,0.8);
  border-radius: 12px;
  padding: 1.5rem;
  border-left: 4px solid #FF3B30;
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const FeatureCard = styled.div`
  background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    color: #FF3B30;
    margin-bottom: 1rem;
  }

  p {
    color: #494949;
    margin-bottom: 1rem;
  }
`;

const FeatureButton = styled(Link)`
  display: inline-block;
  padding: 0.4rem 1rem;
  background: linear-gradient(90deg, #FF3B30, #FF9500);
  color: white;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  text-decoration: none;
  transition: opacity 0.3s ease;
  
  &:hover {
    opacity: 0.9;
  }
`;

const HomePage = () => {
  return (
    <Container>
      <Hero>
        <Title>AI Voice Enhancer Pro</Title>
        <Subtitle>Military-Grade Voice Detection & Enhancement</Subtitle>
        <Badge>Logic Pro + Final Cut Pro Power</Badge>
      </Hero>

      <AboutCard>
        <h2 style={{ marginBottom: '1rem' }}>About Voice Enhancer Pro</h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          This professional-grade audio tool combines the advanced capabilities of Logic Pro and 
          Final Cut Pro with military-grade AI algorithms to:
        </p>
        <ul style={{ marginLeft: '1.5rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            Detect and isolate human voices even from significant distances
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            Precisely enhance and amplify voice frequencies while preserving natural tone
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            Dramatically reduce background noise to near-zero levels
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            Process and transcribe distant voice segments with high accuracy
          </li>
          <li>
            Separate different sounds using AI for individual control
          </li>
        </ul>
      </AboutCard>

      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Select a Feature</h2>
      
      <FeatureGrid>
        <FeatureCard as={Link} to="/voice-enhancement" style={{ textDecoration: 'none' }}>
          <h3>Voice Enhancement</h3>
          <p>
            Detect and amplify distant voices with military-grade precision
          </p>
          <FeatureButton to="/voice-enhancement">Open Feature</FeatureButton>
        </FeatureCard>
        
        <FeatureCard as={Link} to="/audio-splitter" style={{ textDecoration: 'none' }}>
          <h3>Audio Splitter</h3>
          <p>
            Professional-grade audio splitting with multiple methods
          </p>
          <FeatureButton to="/audio-splitter">Open Feature</FeatureButton>
        </FeatureCard>
        
        <FeatureCard as={Link} to="/transcription" style={{ textDecoration: 'none' }}>
          <h3>Transcription</h3>
          <p>
            Transcribe audio with high accuracy, even for distant voices
          </p>
          <FeatureButton to="/transcription">Open Feature</FeatureButton>
        </FeatureCard>
        
        <FeatureCard as={Link} to="/ai-noise-separator" style={{ textDecoration: 'none' }}>
          <h3>AI Noise Separator</h3>
          <p>
            Separate and control individual sound components with AI
          </p>
          <FeatureButton to="/ai-noise-separator">Open Feature</FeatureButton>
        </FeatureCard>
      </FeatureGrid>
    </Container>
  );
};

export default HomePage;