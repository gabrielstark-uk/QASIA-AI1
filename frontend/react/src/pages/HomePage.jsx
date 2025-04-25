import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

// Import Icons
import { FaMicrophone, FaRandom, FaFileAudio, FaVolumeUp, FaCube, FaUserTag } from 'react-icons/fa';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Hero = styled.div`
  text-align: center;
  padding: 2.5rem 0;
  background: linear-gradient(135deg, rgba(15, 15, 25, 0.8) 0%, rgba(40, 40, 50, 0.8) 100%);
  border-radius: 16px;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.2);
  border: 1px solid var(--border-color);
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  
  @media (max-width: 768px) {
    font-size: 2.4rem;
  }
`;

const Subtitle = styled.h2`
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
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
  background: var(--card-bg);
  backdrop-filter: var(--blur-backdrop);
  border-radius: 12px;
  padding: 1.5rem;
  border-left: 4px solid var(--primary-color);
  margin-bottom: 2rem;
  box-shadow: var(--shadow);
  color: var(--dark-text);
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
  margin-top: 2rem;
`;

const FeatureCard = styled.div`
  background: var(--card-bg);
  backdrop-filter: var(--blur-backdrop);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.3);
    border-color: var(--primary-color);
  }

  h3 {
    color: var(--primary-color);
    margin-bottom: 1rem;
    font-size: 1.4rem;
  }

  p {
    color: var(--medium-text);
    margin-bottom: 1rem;
    font-size: 0.95rem;
  }
`;

const FeatureButton = styled(Link)`
  display: inline-block;
  padding: 0.5rem 1.2rem;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  color: white;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 10px rgba(255, 0, 51, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(255, 0, 51, 0.4);
  }
`;

const HomePage = () => {
  return (
    <Container>
      <Hero>
        <Title>Audify AI</Title>
        <Subtitle>Military-Grade Voice Detection & Enhancement</Subtitle>
        <Badge>Professional Audio Processing</Badge>
      </Hero>

      <AboutCard>
        <h2 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Multi-Language Architecture for Cross-Platform Audio Excellence</h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
          This professional-grade audio tool harnesses a comprehensive multi-language architecture 
          with C++ DSP algorithms and proprietary audio processing techniques:
        </p>
        <ul style={{ marginLeft: '1.5rem', color: 'var(--dark-text)' }}>
          <li style={{ marginBottom: '0.7rem' }}>
            <span style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Military-Grade Voice Detection</span>: Identify human voices at extreme distances with exceptional accuracy
          </li>
          <li style={{ marginBottom: '0.7rem' }}>
            <span style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Advanced AI Noise Separation</span>: Isolate and individually control every sound component
          </li>
          <li style={{ marginBottom: '0.7rem' }}>
            <span style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Dolby Atmos Spatial Audio</span>: Enhanced spatial representation with industry-leading encoding
          </li>
          <li style={{ marginBottom: '0.7rem' }}>
            <span style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Speaker Recognition & Identification</span>: Tag and identify different speakers with AI
          </li>
          <li style={{ marginBottom: '0.7rem' }}>
            <span style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Multi-Platform Compatibility</span>: Seamless operation across macOS, Windows, iOS, Android and Web
          </li>
          <li>
            <span style={{ color: 'var(--primary-color)', fontWeight: '500' }}>AuraCast Technology</span>: Proprietary algorithms for detecting and analyzing audio transmitters
          </li>
        </ul>
      </AboutCard>

      <h2 style={{ textAlign: 'center', margin: '1.75rem 0 1.25rem', color: 'var(--primary-color)' }}>Advanced Features</h2>
      
      <FeatureGrid>
        <FeatureCard onClick={() => window.location.href = '/voice-enhancement'} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '2.2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <FaMicrophone />
          </div>
          <h3>Voice Enhancement</h3>
          <p>
            Detect and amplify distant voices with military-grade precision, using C++ optimized DSP algorithms
          </p>
          <div className="button-wrapper">
            <FeatureButton to="/voice-enhancement">Enhance Voices</FeatureButton>
          </div>
        </FeatureCard>
        
        <FeatureCard onClick={() => window.location.href = '/audio-splitter'} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '2.2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <FaRandom />
          </div>
          <h3>Audio Splitter</h3>
          <p>
            Split audio into components: voice, background, harmonics, and individual stems with professional tools
          </p>
          <div className="button-wrapper">
            <FeatureButton to="/audio-splitter">Split Audio</FeatureButton>
          </div>
        </FeatureCard>
        
        <FeatureCard onClick={() => window.location.href = '/transcription'} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '2.2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <FaFileAudio />
          </div>
          <h3>AI Transcription</h3>
          <p>
            Transcribe distant voices with high accuracy using advanced acoustic modeling and speaker identification
          </p>
          <div className="button-wrapper">
            <FeatureButton to="/transcription">Transcribe Audio</FeatureButton>
          </div>
        </FeatureCard>
        
        <FeatureCard onClick={() => window.location.href = '/ai-noise-separator'} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '2.2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <FaVolumeUp />
          </div>
          <h3>AI Noise Separator</h3>
          <p>
            Advanced noise component isolation with individual controls for each detected sound source in the audio
          </p>
          <div className="button-wrapper">
            <FeatureButton to="/ai-noise-separator">Separate Noise</FeatureButton>
          </div>
        </FeatureCard>
        
        <FeatureCard onClick={() => window.location.href = '/spatial-audio'} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '2.2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <FaCube />
          </div>
          <h3>Dolby Atmos Encoder</h3>
          <p>
            Create immersive spatial audio with Dolby Atmos encoding for enhanced 3D sound representation
          </p>
          <div className="button-wrapper">
            <FeatureButton to="/spatial-audio">Create Spatial Audio</FeatureButton>
          </div>
        </FeatureCard>
        
        <FeatureCard onClick={() => window.location.href = '/speaker-recognition'} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '2.2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
            <FaUserTag />
          </div>
          <h3>Speaker Recognition</h3>
          <p>
            Identify and tag different speakers in recordings with AI-powered voice profile recognition
          </p>
          <div className="button-wrapper">
            <FeatureButton to="/speaker-recognition">Identify Speakers</FeatureButton>
          </div>
        </FeatureCard>
      </FeatureGrid>
    </Container>
  );
};

export default HomePage;