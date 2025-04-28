import React from 'react';
import styled from 'styled-components';
import { FaSmile, FaSadTear, FaAngry, FaGrinStars, FaMeh, FaFrownOpen, FaBolt, FaUsers } from 'react-icons/fa';

const EmotionSummary = ({ dominantEmotions, averageSentiment, confidence, transcript }) => {
  // Map emotions to icons
  const emotionIcons = {
    happy: <FaSmile />,
    sad: <FaSadTear />,
    angry: <FaAngry />,
    fearful: <FaFrownOpen />,
    surprised: <FaGrinStars />,
    neutral: <FaMeh />,
    stressed: <FaBolt />,
    confident: <FaUsers />
  };
  
  // Get sentimentDescription and color based on the sentiment score
  const getSentimentDetails = (score) => {
    if (score >= 0.6) return { description: 'Very Positive', color: 'var(--green)' };
    if (score >= 0.2) return { description: 'Positive', color: 'var(--green-muted)' };
    if (score >= -0.2) return { description: 'Neutral', color: 'var(--yellow)' };
    if (score >= -0.6) return { description: 'Negative', color: 'var(--orange)' };
    return { description: 'Very Negative', color: 'var(--red)' };
  };
  
  const sentimentDetails = getSentimentDetails(averageSentiment);
  
  // Format the confidence as a percentage
  const confidencePercentage = Math.round(confidence * 100);
  
  return (
    <Container>
      <MainGrid>
        <DominantEmotionsSection>
          <SectionTitle>Dominant Emotions</SectionTitle>
          <EmotionList>
            {dominantEmotions && dominantEmotions.length > 0 ? (
              dominantEmotions.slice(0, 3).map((emotion, index) => (
                <EmotionItem key={index}>
                  <EmotionIcon>
                    {emotionIcons[emotion.emotion] || <FaMeh />}
                  </EmotionIcon>
                  <EmotionDetails>
                    <EmotionName>{emotion.emotion.charAt(0).toUpperCase() + emotion.emotion.slice(1)}</EmotionName>
                    <EmotionScore>
                      <EmotionScoreBar style={{ width: `${emotion.score * 100}%` }} />
                      <EmotionScoreLabel>{Math.round(emotion.score * 100)}%</EmotionScoreLabel>
                    </EmotionScore>
                    <EmotionDescription>{emotion.description}</EmotionDescription>
                  </EmotionDetails>
                </EmotionItem>
              ))
            ) : (
              <NoEmotionsMessage>No dominant emotions detected</NoEmotionsMessage>
            )}
          </EmotionList>
        </DominantEmotionsSection>
        
        <OverallMetricsSection>
          <SectionTitle>Overall Metrics</SectionTitle>
          
          <MetricsGrid>
            <MetricCard>
              <MetricTitle>Average Sentiment</MetricTitle>
              <MetricValueWithColor color={sentimentDetails.color}>
                {averageSentiment.toFixed(2)}
              </MetricValueWithColor>
              <MetricDescription>{sentimentDetails.description}</MetricDescription>
            </MetricCard>
            
            <MetricCard>
              <MetricTitle>Analysis Confidence</MetricTitle>
              <ConfidenceBar>
                <ConfidenceFill confidence={confidencePercentage} />
                <ConfidenceLabel>{confidencePercentage}%</ConfidenceLabel>
              </ConfidenceBar>
              <MetricDescription>
                {confidencePercentage >= 80 ? 'High confidence' : 
                 confidencePercentage >= 60 ? 'Good confidence' :
                 confidencePercentage >= 40 ? 'Moderate confidence' : 'Low confidence'}
              </MetricDescription>
            </MetricCard>
          </MetricsGrid>
        </OverallMetricsSection>
      </MainGrid>
      
      {transcript && (
        <TranscriptSection>
          <SectionTitle>Transcript</SectionTitle>
          <TranscriptText>{transcript}</TranscriptText>
        </TranscriptSection>
      )}
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SectionTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  margin-top: 0;
  margin-bottom: 16px;
  color: var(--text-color);
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
`;

const DominantEmotionsSection = styled.section``;

const EmotionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const EmotionItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: var(--card-bg);
  border-radius: 8px;
  padding: 12px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const EmotionIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: var(--primary);
  color: #fff;
  border-radius: 50%;
  font-size: 1.2rem;
`;

const EmotionDetails = styled.div`
  flex: 1;
`;

const EmotionName = styled.div`
  font-weight: 600;
  margin-bottom: 6px;
`;

const EmotionScore = styled.div`
  position: relative;
  height: 8px;
  background: var(--progress-bg);
  border-radius: 4px;
  margin-bottom: 8px;
  overflow: hidden;
`;

const EmotionScoreBar = styled.div`
  height: 100%;
  background: var(--primary);
  border-radius: 4px;
`;

const EmotionScoreLabel = styled.span`
  position: absolute;
  right: 0;
  top: -18px;
  font-size: 0.8rem;
  color: var(--text-secondary);
`;

const EmotionDescription = styled.div`
  font-size: 0.85rem;
  color: var(--text-secondary);
`;

const NoEmotionsMessage = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
  background: var(--card-bg);
  border-radius: 8px;
  color: var(--text-secondary);
  font-style: italic;
`;

const OverallMetricsSection = styled.section``;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
`;

const MetricCard = styled.div`
  background: var(--card-bg);
  border-radius: 8px;
  padding: 16px;
`;

const MetricTitle = styled.div`
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 10px;
`;

const MetricValueWithColor = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: ${props => props.color || 'var(--text-color)'};
`;

const MetricDescription = styled.div`
  font-size: 0.85rem;
  color: var(--text-secondary);
`;

const ConfidenceBar = styled.div`
  position: relative;
  height: 12px;
  background: var(--progress-bg);
  border-radius: 6px;
  margin: 10px 0;
  overflow: hidden;
`;

const ConfidenceFill = styled.div`
  height: 100%;
  width: ${props => props.confidence}%;
  background: ${props => {
    if (props.confidence >= 80) return 'var(--green)';
    if (props.confidence >= 60) return 'var(--green-muted)';
    if (props.confidence >= 40) return 'var(--yellow)';
    return 'var(--orange)';
  }};
  border-radius: 6px;
`;

const ConfidenceLabel = styled.span`
  position: absolute;
  right: 8px;
  top: -3px;
  font-size: 0.8rem;
  color: var(--text-secondary);
`;

const TranscriptSection = styled.section`
  margin-top: 8px;
`;

const TranscriptText = styled.div`
  background: var(--card-bg);
  border-radius: 8px;
  padding: 16px;
  font-size: 0.9rem;
  line-height: 1.6;
  max-height: 200px;
  overflow-y: auto;
  white-space: pre-wrap;
  
  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: var(--scrollbar-track);
    border-radius: 8px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: 8px;
  }
`;

export default EmotionSummary;