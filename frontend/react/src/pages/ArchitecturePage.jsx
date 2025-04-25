import React, { useState } from 'react';
import styled from 'styled-components';
import ArchitectureOverview from '../components/architecture/ArchitectureOverview';
import ProcessingPipeline from '../components/architecture/ProcessingPipeline';

const ArchitecturePage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <Container>
      <Header>
        <HeaderTitle>Multi-Language Architecture</HeaderTitle>
        <HeaderSubtitle>
          The foundation of our military-grade audio processing capabilities
        </HeaderSubtitle>
      </Header>
      
      <TabsContainer>
        <TabButton 
          $active={activeTab === 'overview'} 
          onClick={() => setActiveTab('overview')}
        >
          Architecture Overview
        </TabButton>
        <TabButton 
          $active={activeTab === 'pipeline'} 
          onClick={() => setActiveTab('pipeline')}
        >
          Processing Pipeline
        </TabButton>
        <TabButton 
          $active={activeTab === 'platforms'} 
          onClick={() => setActiveTab('platforms')}
        >
          Platform Integration
        </TabButton>
      </TabsContainer>
      
      <ContentContainer>
        {activeTab === 'overview' && (
          <ArchitectureOverview />
        )}
        
        {activeTab === 'pipeline' && (
          <ProcessingPipeline />
        )}
        
        {activeTab === 'platforms' && (
          <PlatformsContent>
            <Title>Cross-Platform Integration</Title>
            <Description>
              Our multi-language architecture enables seamless operation across all major platforms,
              with native applications tailored to each environment while maintaining consistent
              processing capabilities and data models.
            </Description>
            
            <PlatformsGrid>
              <PlatformCard $type="web">
                <PlatformTitle>Web Platform</PlatformTitle>
                <PlatformTech>
                  <TechBadge>React</TechBadge>
                  <TechBadge>Django REST</TechBadge>
                  <TechBadge>WebSockets</TechBadge>
                </PlatformTech>
                <PlatformDescription>
                  Browser-based access with responsive design and real-time capabilities.
                  Communicates with backend services via REST APIs and WebSockets.
                </PlatformDescription>
                <PlatformFeatures>
                  <FeatureItem>Cross-browser compatibility</FeatureItem>
                  <FeatureItem>Progressive Web App support</FeatureItem>
                  <FeatureItem>Real-time audio visualization</FeatureItem>
                  <FeatureItem>Cloud-based processing</FeatureItem>
                </PlatformFeatures>
              </PlatformCard>
              
              <PlatformCard $type="desktop">
                <PlatformTitle>Desktop Applications</PlatformTitle>
                <PlatformTech>
                  <TechBadge>C# / WPF</TechBadge>
                  <TechBadge>JavaFX</TechBadge>
                  <TechBadge>Socket API</TechBadge>
                </PlatformTech>
                <PlatformDescription>
                  High-performance native desktop applications for professional audio processing.
                  Direct integration with Java core via socket communication.
                </PlatformDescription>
                <PlatformFeatures>
                  <FeatureItem>Professional audio workstation</FeatureItem>
                  <FeatureItem>Advanced visualization tools</FeatureItem>
                  <FeatureItem>Batch processing capabilities</FeatureItem>
                  <FeatureItem>Hardware acceleration</FeatureItem>
                </PlatformFeatures>
              </PlatformCard>
              
              <PlatformCard $type="ios">
                <PlatformTitle>iOS/macOS Applications</PlatformTitle>
                <PlatformTech>
                  <TechBadge>Swift</TechBadge>
                  <TechBadge>SwiftUI</TechBadge>
                  <TechBadge>Core Audio</TechBadge>
                </PlatformTech>
                <PlatformDescription>
                  Native Apple platform applications with seamless integration and 
                  Apple-specific audio optimizations.
                </PlatformDescription>
                <PlatformFeatures>
                  <FeatureItem>Native Apple Silicon support</FeatureItem>
                  <FeatureItem>AirPlay integration</FeatureItem>
                  <FeatureItem>iCloud data synchronization</FeatureItem>
                  <FeatureItem>Handoff between Apple devices</FeatureItem>
                </PlatformFeatures>
              </PlatformCard>
              
              <PlatformCard $type="android">
                <PlatformTitle>Android Applications</PlatformTitle>
                <PlatformTech>
                  <TechBadge>Kotlin</TechBadge>
                  <TechBadge>Jetpack Compose</TechBadge>
                  <TechBadge>AudioTrack API</TechBadge>
                </PlatformTech>
                <PlatformDescription>
                  Modern Android applications built with Kotlin and Jetpack Compose,
                  optimized for the Android ecosystem.
                </PlatformDescription>
                <PlatformFeatures>
                  <FeatureItem>Background audio processing</FeatureItem>
                  <FeatureItem>Integration with Android audio ecosystem</FeatureItem>
                  <FeatureItem>Material Design 3 interface</FeatureItem>
                  <FeatureItem>On-device ML capabilities</FeatureItem>
                </PlatformFeatures>
              </PlatformCard>
            </PlatformsGrid>
            
            <IntegrationSection>
              <Title>Shared Communication Protocols</Title>
              <Description>
                All platforms communicate with the core processing layers using standardized protocols,
                ensuring consistent behavior and data exchange regardless of client platform.
              </Description>
              
              <ProtocolList>
                <Protocol>
                  <ProtocolName>REST API</ProtocolName>
                  <ProtocolDescription>
                    HTTP/HTTPS-based communication with JSON request/response bodies.
                    Used for stateless operations and client-server interactions.
                  </ProtocolDescription>
                </Protocol>
                
                <Protocol>
                  <ProtocolName>Socket Communication</ProtocolName>
                  <ProtocolDescription>
                    TCP socket connections for high-performance, low-latency data exchange.
                    Used for real-time processing and streaming audio data.
                  </ProtocolDescription>
                </Protocol>
                
                <Protocol>
                  <ProtocolName>WebSockets</ProtocolName>
                  <ProtocolDescription>
                    Bidirectional communication channel for web clients, enabling
                    real-time updates and streaming capabilities.
                  </ProtocolDescription>
                </Protocol>
                
                <Protocol>
                  <ProtocolName>JNI/NDK Integration</ProtocolName>
                  <ProtocolDescription>
                    Direct native code integration for Java/Kotlin platforms to
                    access C++ performance-critical components.
                  </ProtocolDescription>
                </Protocol>
              </ProtocolList>
            </IntegrationSection>
          </PlatformsContent>
        )}
      </ContentContainer>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  padding: 2rem;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 3rem;
`;

const HeaderTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #1a2a6c, #b21f1f, #fdbb2d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 700;
`;

const HeaderSubtitle = styled.p`
  font-size: 1.2rem;
  color: #555;
  max-width: 700px;
  margin: 0 auto;
`;

const TabsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const TabButton = styled.button`
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background-color: ${props => props.$active ? '#1a2a6c' : '#f0f0f0'};
  color: ${props => props.$active ? 'white' : '#333'};
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
  
  &:hover {
    background-color: ${props => props.$active ? '#1a2a6c' : '#e0e0e0'};
    transform: translateY(-2px);
  }
`;

const ContentContainer = styled.div`
  padding: 1rem;
`;

const PlatformsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 2.2rem;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 600;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  text-align: center;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const PlatformsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(500px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const PlatformCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  border-top: 6px solid ${props => {
    switch(props.$type) {
      case 'web': return '#61DAFB';
      case 'desktop': return '#9B4F96';
      case 'ios': return '#F05138';
      case 'android': return '#7F52FF';
      default: return '#888';
    }
  }};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
  }
`;

const PlatformTitle = styled.h3`
  font-size: 1.6rem;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const PlatformTech = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const TechBadge = styled.span`
  font-size: 0.85rem;
  padding: 0.3rem 0.6rem;
  background-color: #f0f0f0;
  border-radius: 4px;
  font-weight: 600;
`;

const PlatformDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  color: #555;
`;

const PlatformFeatures = styled.ul`
  list-style-type: none;
  padding: 0;
`;

const FeatureItem = styled.li`
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
  
  &::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #4CAF50;
    font-weight: bold;
  }
`;

const IntegrationSection = styled.div`
  background: linear-gradient(to right, #f6f9fc, #eef2f7);
  padding: 3rem;
  border-radius: 12px;
  margin-top: 3rem;
`;

const ProtocolList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const Protocol = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
`;

const ProtocolName = styled.h4`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #333;
  font-weight: 600;
`;

const ProtocolDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #555;
`;

export default ArchitecturePage;