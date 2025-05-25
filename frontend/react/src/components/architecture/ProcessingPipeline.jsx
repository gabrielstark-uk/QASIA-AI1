import React, { useState } from 'react';
import styled, { keyframes, css } from 'styled-components';

const ProcessingPipeline = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  
  const steps = [
    {
      id: 'upload',
      title: 'Audio Upload',
      description: 'Upload an audio file through any client platform',
      language: 'Platform-specific',
      component: 'Audio Input Component',
      details: 'Handles file selection, validation, and initial processing before sending to the backend'
    },
    {
      id: 'conversion',
      title: 'Format Conversion',
      description: 'Convert audio to standardized format for processing',
      language: 'Python',
      component: 'AudioConverter',
      details: 'Uses Python libraries to convert various input formats including Apple formats to standard WAV for processing'
    },
    {
      id: 'voice-detection',
      title: 'Voice Detection',
      description: 'Detect voice segments in audio using high-performance algorithms',
      language: 'C++',
      component: 'VoiceDetector (Native)',
      details: 'SIMD-optimized C++ code identifies voice frequencies and patterns with military-grade accuracy'
    },
    {
      id: 'speaker-recognition',
      title: 'Speaker Recognition',
      description: 'Identify and tag different speakers in the audio',
      language: 'Java + Python',
      component: 'SpeakerRecognizer',
      details: 'Hybrid approach combining Java audio processing with Python ML models for speaker identification'
    },
    {
      id: 'audio-processing',
      title: 'Audio Enhancement',
      description: 'Apply sophisticated processing to enhance voice quality',
      language: 'C++ + Java',
      component: 'AudioProcessor',
      details: 'High-performance C++ DSP algorithms with Java orchestration for comprehensive voice enhancement'
    },
    {
      id: 'noise-separation',
      title: 'Noise Separation',
      description: 'Separate and identify different noise components',
      language: 'C++ + Python',
      component: 'AudioSplitter',
      details: 'Uses C++ for frequency analysis and Python for ML-based noise categorization'
    },
    {
      id: 'spatial-encoding',
      title: 'Spatial Audio Encoding',
      description: 'Encode audio with Dolby Atmos spatial information',
      language: 'C++ + Java',
      component: 'DolbyAtmosEncoder',
      details: 'High-performance C++ spatial audio algorithms with Java-based channel management'
    },
    {
      id: 'delivery',
      title: 'Results Delivery',
      description: 'Return processed audio to client application',
      language: 'Platform-specific',
      component: 'API Response Handler',
      details: 'Format and deliver results through Django/Flask APIs to the appropriate client platform'
    }
  ];
  
  const startAnimation = () => {
    setIsRunning(true);
    setActiveStep(0);
    
    const intervalId = setInterval(() => {
      setActiveStep(prev => {
        const next = prev + 1;
        if (next >= steps.length) {
          clearInterval(intervalId);
          setTimeout(() => setIsRunning(false), 1000);
          return prev;
        }
        return next;
      });
    }, 2000);
    
    return () => clearInterval(intervalId);
  };
  
  return (
    <Container>
      <Title>Military-Grade Audio Processing Pipeline</Title>
      <Description>
        Our multi-language architecture enables a sophisticated processing pipeline
        that leverages the strengths of each programming language for optimal performance.
      </Description>
      
      <ControlPanel>
        <Button 
          $primary 
          onClick={startAnimation} 
          disabled={isRunning}
        >
          {isRunning ? 'Processing...' : 'Simulate Processing Pipeline'}
        </Button>
      </ControlPanel>
      
      <Timeline>
        {steps.map((step, index) => (
          <TimelineStep 
            key={step.id}
            $active={activeStep >= index}
            $current={activeStep === index}
            $completed={activeStep > index}
            onClick={() => !isRunning && setActiveStep(index)}
          >
            <StepIndicator $active={activeStep >= index} $completed={activeStep > index}>
              {activeStep > index ? '✓' : index + 1}
            </StepIndicator>
            
            <StepContent>
              <StepTitle>{step.title}</StepTitle>
              <StepInfo>
                <StepLanguage $language={step.language.toLowerCase().split(' ')[0]}>
                  {step.language}
                </StepLanguage>
                <StepComponent>{step.component}</StepComponent>
              </StepInfo>
              <StepDescription>{step.description}</StepDescription>
              {activeStep === index && (
                <StepDetails>{step.details}</StepDetails>
              )}
            </StepContent>
            
            {index < steps.length - 1 && (
              <StepConnector $active={activeStep > index} />
            )}
          </TimelineStep>
        ))}
      </Timeline>
      
      <LanguageLegend>
        <LegendTitle>Language Distribution</LegendTitle>
        <LegendItems>
          <LegendItem $language="c++">
            <LegendColor $language="c++" />
            <LegendText>C++: High-performance DSP and audio processing</LegendText>
          </LegendItem>
          <LegendItem $language="java">
            <LegendColor $language="java" />
            <LegendText>Java: Core orchestration and business logic</LegendText>
          </LegendItem>
          <LegendItem $language="python">
            <LegendColor $language="python" />
            <LegendText>Python: ML models and format conversion</LegendText>
          </LegendItem>
          <LegendItem $language="platform">
            <LegendColor $language="platform" />
            <LegendText>Platform-specific: Native client interactions</LegendText>
          </LegendItem>
        </LegendItems>
      </LanguageLegend>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  padding: 2rem;
  max-width: 1600px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  text-align: center;
  background: linear-gradient(45deg, #1a2a6c, #b21f1f, #fdbb2d);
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

const ControlPanel = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
`;

const Button = styled.button`
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  border-radius: 8px;
  border: none;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  font-weight: 600;
  background: ${props => props.$primary ? 'linear-gradient(45deg, #1a2a6c, #b21f1f)' : '#f0f0f0'};
  color: ${props => props.$primary ? 'white' : '#333'};
  opacity: ${props => props.disabled ? 0.7 : 1};
  
  &:hover {
    transform: ${props => props.disabled ? 'none' : 'translateY(-2px)'};
    box-shadow: ${props => props.disabled ? 'none' : '0 5px 15px rgba(0, 0, 0, 0.1)'};
  }
`;

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 3rem;
`;

const TimelineStep = styled.div`
  display: flex;
  cursor: ${props => props.$current || !props.$active ? 'pointer' : 'default'};
  position: relative;
  padding: 1rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  background-color: ${props => props.$current ? '#f8f9fa' : 'transparent'};
  box-shadow: ${props => props.$current ? '0 4px 12px rgba(0, 0, 0, 0.05)' : 'none'};
  
  &:hover {
    background-color: ${props => !props.$active || props.$current ? '#f8f9fa' : 'transparent'};
  }
`;

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(26, 42, 108, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(26, 42, 108, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(26, 42, 108, 0);
  }
`;

const StepIndicator = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  margin-right: 1rem;
  flex-shrink: 0;
  background-color: ${props => {
    if (props.$completed) return '#4CAF50';
    if (props.$active) return '#1a2a6c';
    return '#e0e0e0';
  }};
  color: ${props => props.$active ? 'white' : '#757575'};
  transition: all 0.3s ease;
  animation: ${props => props.$active && !props.$completed ? css`${pulse} 2s infinite` : 'none'};
`;

const StepConnector = styled.div`
  position: absolute;
  top: 36px;
  left: 18px;
  width: 2px;
  height: calc(100% - 18px);
  background-color: ${props => props.$active ? '#4CAF50' : '#e0e0e0'};
  transition: background-color 0.5s ease;
`;

const StepContent = styled.div`
  flex: 1;
`;

const StepTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const StepInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
`;

const getLanguageColor = (language) => {
  switch(language) {
    case 'c++': return '#00599C';
    case 'java': return '#007396';
    case 'python': return '#3776AB';
    case 'platform': return '#6c757d';
    default: return '#6c757d';
  }
};

const StepLanguage = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  background-color: ${props => getLanguageColor(props.$language)};
  color: white;
`;

const StepComponent = styled.span`
  font-size: 0.9rem;
  color: #6c757d;
  font-family: monospace;
`;

const StepDescription = styled.p`
  font-size: 1rem;
  margin-bottom: 0.5rem;
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const StepDetails = styled.p`
  font-size: 0.9rem;
  color: #666;
  line-height: 1.4;
  background-color: #f8f9fa;
  padding: 0.75rem;
  border-radius: 6px;
  margin-top: 0.5rem;
  animation: ${css`${fadeIn} 0.3s ease-out`};
`;

const LanguageLegend = styled.div`
  margin-top: 2rem;
`;

const LegendTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const LegendItems = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LegendColor = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background-color: ${props => getLanguageColor(props.$language)};
`;

const LegendText = styled.span`
  font-size: 0.9rem;
`;

export default ProcessingPipeline;