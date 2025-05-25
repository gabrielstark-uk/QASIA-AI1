import React from 'react';
import styled, { keyframes, css  } from 'styled-components';

// Animations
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

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(255, 51, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0);
  }
`;

// Styled Components
const SummaryContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  animation: ${css`${fadeIn} 0.5s ease-out`};
`;

const SummaryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  
  h2 {
    font-size: 1.5rem;
    background: linear-gradient(90deg, #FF3366, #FF9500);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0;
  }
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryText = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  
  h3 {
    margin-top: 0;
    font-size: 1.2rem;
    color: #FF3366;
    margin-bottom: 1rem;
  }
  
  p {
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.9);
    margin: 0;
  }
`;

const EmotionChartContainer = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  h3 {
    margin-top: 0;
    font-size: 1.2rem;
    color: #FF3366;
    margin-bottom: 0.5rem;
  }
`;

const DominantEmotions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const EmotionBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const EmotionLabel = styled.div`
  display: flex;
  justify-content: space-between;
  
  span:first-child {
    font-weight: 600;
    color: rgba(255, 255, 255, 0.9);
  }
  
  span:last-child {
    color: rgba(255, 255, 255, 0.7);
  }
`;

const EmotionBarOuter = styled.div`
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
`;

const EmotionBarInner = styled.div`
  height: 100%;
  background: ${props => props.$color};
  width: ${props => props.$value * 100}%;
  border-radius: 4px;
  transition: width 1s ease;
`;

const ConfidenceScore = styled.div`
  background: ${props => {
    if (props.$score >= 0.7) return 'rgba(0, 230, 118, 0.2)';
    if (props.$score >= 0.4) return 'rgba(255, 193, 7, 0.2)';
    return 'rgba(244, 67, 54, 0.2)';
  }};
  border: 1px solid ${props => {
    if (props.$score >= 0.7) return 'rgba(0, 230, 118, 0.5)';
    if (props.$score >= 0.4) return 'rgba(255, 193, 7, 0.5)';
    return 'rgba(244, 67, 54, 0.5)';
  }};
  border-radius: 8px;
  padding: 0.8rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
`;

const ConfidenceIndicator = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.9rem;
  background: ${props => {
    if (props.$score >= 0.7) return 'rgba(0, 230, 118, 1)';
    if (props.$score >= 0.4) return 'rgba(255, 193, 7, 1)';
    return 'rgba(244, 67, 54, 1)';
  }};
  color: white;
  box-shadow: 0 0 0 0 ${props => {
    if (props.$score >= 0.7) return 'rgba(0, 230, 118, 0.4)';
    if (props.$score >= 0.4) return 'rgba(255, 193, 7, 0.4)';
    return 'rgba(244, 67, 54, 0.4)';
  }};
  animation: ${css`${pulse} 2s infinite`};
`;

const ConfidenceText = styled.div`
  flex: 1;
  
  span {
    font-weight: 600;
    color: ${props => {
      if (props.$score >= 0.7) return 'rgba(0, 230, 118, 1)';
      if (props.$score >= 0.4) return 'rgba(255, 193, 7, 1)';
      return 'rgba(244, 67, 54, 1)';
    }};
  }
  
  p {
    margin: 0;
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.9rem;
  }
`;

// Define chart colors for emotions
const emotionColors = {
  happiness: 'linear-gradient(90deg, rgba(255, 193, 7, 0.8), rgba(255, 193, 7, 0.6))',
  sadness: 'linear-gradient(90deg, rgba(3, 169, 244, 0.8), rgba(3, 169, 244, 0.6))',
  anger: 'linear-gradient(90deg, rgba(244, 67, 54, 0.8), rgba(244, 67, 54, 0.6))',
  fear: 'linear-gradient(90deg, rgba(156, 39, 176, 0.8), rgba(156, 39, 176, 0.6))',
  surprise: 'linear-gradient(90deg, rgba(0, 230, 118, 0.8), rgba(0, 230, 118, 0.6))',
  neutral: 'linear-gradient(90deg, rgba(158, 158, 158, 0.8), rgba(158, 158, 158, 0.6))',
  disgust: 'linear-gradient(90deg, rgba(121, 85, 72, 0.8), rgba(121, 85, 72, 0.6))',
  contempt: 'linear-gradient(90deg, rgba(96, 125, 139, 0.8), rgba(96, 125, 139, 0.6))',
  confusion: 'linear-gradient(90deg, rgba(255, 87, 34, 0.8), rgba(255, 87, 34, 0.6))',
};

// Format confidence score
const getConfidenceLabel = (score) => {
  if (score >= 0.8) return 'Very High';
  if (score >= 0.6) return 'High';
  if (score >= 0.4) return 'Moderate';
  if (score >= 0.2) return 'Low';
  return 'Very Low';
};

const EmotionSummary = ({ summary, dominantEmotions, confidence }) => {
  // Format the confidence value as a percentage
  const confidencePercent = Math.round(confidence * 100);
  
  return (
    <SummaryContainer>
      <SummaryHeader>
        <h2>Emotion Analysis Summary</h2>
      </SummaryHeader>
      
      <SummaryGrid>
        <SummaryText>
          <h3>Summary</h3>
          <p>{summary}</p>
          
          <ConfidenceScore $score={confidence}>
            <ConfidenceIndicator $score={confidence}>
              {confidencePercent}%
            </ConfidenceIndicator>
            <ConfidenceText $score={confidence}>
              <span>{getConfidenceLabel(confidence)} Confidence</span>
              <p>The AI's confidence level in the emotion analysis results</p>
            </ConfidenceText>
          </ConfidenceScore>
        </SummaryText>
        
        <EmotionChartContainer>
          <h3>Dominant Emotions</h3>
          <DominantEmotions>
            {dominantEmotions && dominantEmotions.map((emotion, index) => (
              <EmotionBar key={index}>
                <EmotionLabel>
                  <span>{emotion.name.charAt(0).toUpperCase() + emotion.name.slice(1)}</span>
                  <span>{Math.round(emotion.value * 100)}%</span>
                </EmotionLabel>
                <EmotionBarOuter>
                  <EmotionBarInner
                    $color={emotionColors[emotion.name.toLowerCase()] || emotionColors.neutral}
                    $value={emotion.value}
                  />
                </EmotionBarOuter>
              </EmotionBar>
            ))}
          </DominantEmotions>
        </EmotionChartContainer>
      </SummaryGrid>
    </SummaryContainer>
  );
};

export default EmotionSummary;