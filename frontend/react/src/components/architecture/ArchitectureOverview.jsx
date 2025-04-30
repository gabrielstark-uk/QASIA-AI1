import React from 'react';
import styled from 'styled-components';
import { FaJava, FaPython, FaReact, FaApple, FaWindows, FaAndroid, FaCode } from 'react-icons/fa';
import { SiCplusplus, SiFlask, SiDjango, SiKotlin, SiSwift } from 'react-icons/si';
// Use FaCode as a fallback for SiCsharp to fix build issues
// import { SiCsharp } from 'react-icons/si/index.js';

const ArchitectureOverview = () => {
  return (
    <Container>
      <Title>Multi-Language Architecture Overview</Title>
      <Description>
        Our advanced audio enhancement platform leverages the strengths of multiple programming 
        languages to deliver military-grade voice detection and enhancement capabilities across 
        all major platforms.
      </Description>

      <LayersContainer>
        {/* Client Layer */}
        <Layer $type="client">
          <LayerTitle>Client Applications</LayerTitle>
          <ComponentsGrid>
            <Component $type="react">
              <ComponentIcon><FaReact size={24} /></ComponentIcon>
              <ComponentTitle>Web App</ComponentTitle>
              <ComponentDescription>React-based web interface for browser access</ComponentDescription>
            </Component>
            
            <Component $type="csharp">
              <ComponentIcon><FaWindows size={22} /><FaCode size={18} /></ComponentIcon>
              <ComponentTitle>Desktop App</ComponentTitle>
              <ComponentDescription>C# WPF application for Windows</ComponentDescription>
            </Component>
            
            <Component $type="swift">
              <ComponentIcon><FaApple size={22} /><SiSwift size={18} /></ComponentIcon>
              <ComponentTitle>iOS/macOS App</ComponentTitle>
              <ComponentDescription>Swift native application for Apple devices</ComponentDescription>
            </Component>
            
            <Component $type="kotlin">
              <ComponentIcon><FaAndroid size={22} /><SiKotlin size={18} /></ComponentIcon>
              <ComponentTitle>Android App</ComponentTitle>
              <ComponentDescription>Kotlin-based Android application</ComponentDescription>
            </Component>
          </ComponentsGrid>
        </Layer>

        {/* API Layer */}
        <Layer $type="api">
          <LayerTitle>API Layer</LayerTitle>
          <ComponentsGrid>
            <Component $type="django">
              <ComponentIcon><SiDjango size={24} /></ComponentIcon>
              <ComponentTitle>Django REST API</ComponentTitle>
              <ComponentDescription>Data persistence, user auth, admin interface</ComponentDescription>
            </Component>
            
            <Component $type="flask">
              <ComponentIcon><SiFlask size={24} /></ComponentIcon>
              <ComponentTitle>Flask API</ComponentTitle>
              <ComponentDescription>Lightweight real-time audio processing endpoints</ComponentDescription>
            </Component>
          </ComponentsGrid>
        </Layer>

        {/* Bridge Layer */}
        <Layer $type="bridge">
          <LayerTitle>Bridge Layer</LayerTitle>
          <Description>
            Standardized communication protocols connect all components via sockets, 
            REST APIs, and binary protocols, ensuring consistent data flow across languages.
          </Description>
        </Layer>

        {/* Core Layer */}
        <Layer $type="core">
          <LayerTitle>Java Core Layer</LayerTitle>
          <ComponentsGrid>
            <Component $type="java">
              <ComponentIcon><FaJava size={24} /></ComponentIcon>
              <ComponentTitle>Core Processing</ComponentTitle>
              <ComponentDescription>JVM-based audio analysis and signal processing</ComponentDescription>
            </Component>
          </ComponentsGrid>
        </Layer>

        {/* Native Layer */}
        <Layer $type="native">
          <LayerTitle>C++ Native Layer</LayerTitle>
          <ComponentsGrid>
            <Component $type="cpp">
              <ComponentIcon><SiCplusplus size={24} /></ComponentIcon>
              <ComponentTitle>High-Performance Processing</ComponentTitle>
              <ComponentDescription>
                SIMD-optimized FFT, DSP, and voice detection algorithms
              </ComponentDescription>
            </Component>
          </ComponentsGrid>
        </Layer>
      </LayersContainer>

      <Features>
        <FeatureTitle>Key Architecture Features</FeatureTitle>
        <FeatureList>
          <Feature>
            <FeatureHeading>Shared Data Models</FeatureHeading>
            <FeatureText>
              Consistent entity definitions across all languages ensure data integrity
              throughout the entire system.
            </FeatureText>
          </Feature>
          
          <Feature>
            <FeatureHeading>Multi-Language Optimization</FeatureHeading>
            <FeatureText>
              Each component uses the ideal language for its purpose: C++ for performance,
              Python for ML, Java for core logic, and platform-specific languages for native UIs.
            </FeatureText>
          </Feature>
          
          <Feature>
            <FeatureHeading>Cross-Platform Compatibility</FeatureHeading>
            <FeatureText>
              The same core functionality is available on all platforms with native
              user experiences optimized for each device type.
            </FeatureText>
          </Feature>
          
          <Feature>
            <FeatureHeading>Military-Grade Performance</FeatureHeading>
            <FeatureText>
              C++ components deliver ultra-high-performance DSP with SIMD optimizations
              for critical audio processing tasks.
            </FeatureText>
          </Feature>
        </FeatureList>
      </Features>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  color: #333;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  text-align: center;
  background: linear-gradient(45deg, #FF4B2B, #FF416C);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 700;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  text-align: center;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const LayersContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const Layer = styled.div`
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  background-color: ${props => {
    switch(props.$type) {
      case 'client': return 'linear-gradient(to right, #f6f9fc, #eef2f7)';
      case 'api': return 'linear-gradient(to right, #e6f4ff, #d1e9ff)';
      case 'bridge': return 'linear-gradient(to right, #fff6e6, #ffecd1)';
      case 'core': return 'linear-gradient(to right, #e7f5e8, #d6ecd9)';
      case 'native': return 'linear-gradient(to right, #f0e7f7, #e6d9ef)';
      default: return 'white';
    }
  }};
  background: ${props => {
    switch(props.$type) {
      case 'client': return 'linear-gradient(to right, #f6f9fc, #eef2f7)';
      case 'api': return 'linear-gradient(to right, #e6f4ff, #d1e9ff)';
      case 'bridge': return 'linear-gradient(to right, #fff6e6, #ffecd1)';
      case 'core': return 'linear-gradient(to right, #e7f5e8, #d6ecd9)';
      case 'native': return 'linear-gradient(to right, #f0e7f7, #e6d9ef)';
      default: return 'white';
    }
  }};
`;

const LayerTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  font-weight: 600;
`;

const ComponentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const Component = styled.div`
  background: white;
  padding: 1.2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 6px;
    height: 100%;
    background: ${props => {
      switch(props.$type) {
        case 'react': return '#61DAFB';
        case 'csharp': return '#9B4F96';
        case 'swift': return '#F05138';
        case 'kotlin': return '#7F52FF';
        case 'django': return '#092E20';
        case 'flask': return '#000000';
        case 'java': return '#007396';
        case 'cpp': return '#00599C';
        default: return '#888';
      }
    }};
  }
`;

const ComponentIcon = styled.div`
  margin-bottom: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ComponentTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const ComponentDescription = styled.p`
  font-size: 0.9rem;
  color: #666;
  line-height: 1.4;
`;

const Features = styled.div`
  margin-top: 3rem;
`;

const FeatureTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 600;
`;

const FeatureList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
`;

const Feature = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
`;

const FeatureHeading = styled.h3`
  font-size: 1.4rem;
  margin-bottom: 1rem;
  color: #333;
  font-weight: 600;
`;

const FeatureText = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #555;
`;

export default ArchitectureOverview;