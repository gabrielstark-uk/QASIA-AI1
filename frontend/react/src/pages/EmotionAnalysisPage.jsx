import React, { useState, useEffect } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_ENDPOINTS } from '../api/apiConfig';
import EmotionAnalysisPanel from '../components/EmotionAnalysisPanel';
import EmotionTimeline from '../components/EmotionTimeline';
import EmotionSummary from '../components/EmotionSummary';
import AccessControl from '../components/AccessControl';
import { useSubscription } from '../contexts/SubscriptionContext';

// Styled Components
const PageContainer = styled.div`
  max-width: 1600px;
  margin: 2rem auto;
  padding: 0 1rem;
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

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #FF0033, #FF3366, #FF9500);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${css`${gradientText} 3s ease infinite`};
  text-align: center;
  text-shadow: 0 0 10px rgba(255, 0, 51, 0.3);
`;

const PageSubtitle = styled.p`
  font-size: 1.1rem;
  color: var(--light-text);
  text-align: center;
  margin-bottom: 2rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const FeatureHighlight = styled.span`
  color: #FF3366;
  font-weight: 600;
`;

const ContentSection = styled.section`
  margin-bottom: 3rem;
  background: rgba(16, 18, 27, 0.4);
  border-radius: 12px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 51, 102, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.5), transparent);
  }
`;

const UpgradeMessage = styled.div`
  text-align: center;
  margin: 2rem 0;
  padding: 1.5rem;
  background: rgba(255, 51, 102, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(255, 51, 102, 0.3);
  
  h3 {
    color: #FF3366;
    margin-bottom: 0.5rem;
  }
  
  p {
    margin-bottom: 1rem;
  }
  
  button {
    background: linear-gradient(135deg, #FF0033, #FF3366);
    color: white;
    border: none;
    padding: 0.5rem 1.5rem;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 8px rgba(255, 0, 51, 0.3);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(255, 0, 51, 0.4);
    }
  }
`;

const EmotionAnalysisPage = () => {
  const [audioFile, setAudioFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [emotionResults, setEmotionResults] = useState(null);
  const navigate = useNavigate();
  const { subscription } = useSubscription();
  
  // Required plan for this feature
  const requiredPlan = "Ultimate";
  
  // Handle file upload
  const handleFileUpload = (file) => {
    setAudioFile(file);
    setEmotionResults(null);
  };
  
  // Handle analysis
  const handleAnalyze = async () => {
    if (!audioFile) return;
    
    setAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append('audio', audioFile);
      
      const response = await axios.post(API_ENDPOINTS.ANALYZE_EMOTION, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      if (response.data.success) {
        setEmotionResults(response.data.results);
      } else {
        console.error('Error analyzing emotions:', response.data.message);
      }
    } catch (error) {
      console.error('Error analyzing emotions:', error);
    } finally {
      setAnalyzing(false);
    }
  };
  
  // Navigate to subscription page when upgrading
  const handleUpgradeClick = () => {
    navigate('/subscription-plans');
  };
  
  return (
    <PageContainer>
      <PageTitle>Emotion Analysis</PageTitle>
      <PageSubtitle>
        Unlock the emotional dimensions of your audio with our <FeatureHighlight>UNPRECEDENTED TECHNOLOGY</FeatureHighlight> for emotion detection and analysis. Discover the sentiment patterns and emotional nuances within any speech recording.
      </PageSubtitle>
      
      <AccessControl requiredPlan={requiredPlan}>
        {({ hasAccess }) => (
          <>
            {hasAccess ? (
              <>
                <ContentSection>
                  <EmotionAnalysisPanel 
                    onFileUpload={handleFileUpload}
                    onAnalyze={handleAnalyze}
                    analyzing={analyzing}
                    audioFile={audioFile}
                  />
                </ContentSection>
                
                {emotionResults && (
                  <>
                    <ContentSection>
                      <EmotionTimeline 
                        emotionData={emotionResults.timeline} 
                        duration={emotionResults.duration}
                      />
                    </ContentSection>
                    
                    <ContentSection>
                      <EmotionSummary 
                        summary={emotionResults.summary}
                        dominantEmotions={emotionResults.dominant_emotions}
                        confidence={emotionResults.confidence}
                      />
                    </ContentSection>
                  </>
                )}
              </>
            ) : (
              <ContentSection>
                <UpgradeMessage>
                  <h3>Ultimate Plan Required</h3>
                  <p>
                    Emotion Analysis is an advanced feature available exclusively to our Ultimate plan subscribers. 
                    Upgrade now to unlock emotional intelligence capabilities and gain deeper insights into your audio content.
                  </p>
                  <button onClick={handleUpgradeClick}>
                    Upgrade to Ultimate
                  </button>
                </UpgradeMessage>
              </ContentSection>
            )}
          </>
        )}
      </AccessControl>
    </PageContainer>
  );
};

export default EmotionAnalysisPage;