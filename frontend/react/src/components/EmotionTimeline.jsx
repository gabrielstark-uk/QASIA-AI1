import React, { useRef, useEffect } from 'react';
import styled from 'styled-components';
import { Chart, registerables } from 'chart.js';

// Register all Chart.js components
Chart.register(...registerables);

const EmotionTimeline = ({ timeline, duration }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  
  // Define emotion colors for consistent visualization
  const emotionColors = {
    happy: 'rgba(255, 193, 7, 0.8)',      // Amber
    sad: 'rgba(41, 121, 255, 0.8)',       // Blue
    angry: 'rgba(244, 67, 54, 0.8)',      // Red
    fearful: 'rgba(156, 39, 176, 0.8)',   // Purple
    surprised: 'rgba(0, 188, 212, 0.8)',  // Cyan
    neutral: 'rgba(158, 158, 158, 0.8)',  // Grey
    stressed: 'rgba(255, 87, 34, 0.8)',   // Deep Orange
    confident: 'rgba(76, 175, 80, 0.8)'   // Green
  };
  
  // Fallback color for any emotions not in our predefined list
  const fallbackColor = 'rgba(189, 189, 189, 0.8)';
  
  useEffect(() => {
    if (!timeline || timeline.length === 0 || !chartRef.current) {
      return;
    }
    
    // Prepare data for the charts
    const timeLabels = timeline.map(entry => 
      `${formatTime(entry.start_time)} - ${formatTime(entry.end_time)}`
    );
    
    // Extract emotion data
    const emotionNames = Object.keys(timeline[0].emotion_scores || {});
    
    // Prepare datasets for each emotion
    const emotionDatasets = emotionNames.map(emotion => ({
      label: emotion.charAt(0).toUpperCase() + emotion.slice(1),
      data: timeline.map(entry => entry.emotion_scores[emotion] || 0),
      backgroundColor: emotionColors[emotion] || fallbackColor,
      borderColor: emotionColors[emotion] || fallbackColor,
      borderWidth: 1,
      tension: 0.4,
      fill: false
    }));
    
    // Prepare sentiment dataset
    const sentimentData = {
      label: 'Sentiment',
      data: timeline.map(entry => entry.sentiment_score || 0),
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderColor: 'rgba(255, 150, 150, 1)',
      borderWidth: 2,
      tension: 0.4,
      fill: true,
      yAxisID: 'sentiment'
    };
    
    // Clean up previous chart if it exists
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    
    // Create new chart
    const ctx = chartRef.current.getContext('2d');
    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: timeLabels,
        datasets: [...emotionDatasets, sentimentData]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              usePointStyle: true,
              color: 'rgba(255, 255, 255, 0.8)'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: 'rgba(255, 255, 255, 1)',
            bodyColor: 'rgba(255, 255, 255, 0.8)',
            padding: 12,
            cornerRadius: 8,
            callbacks: {
              label: function(context) {
                let label = context.dataset.label || '';
                if (context.dataset.yAxisID === 'sentiment') {
                  let sentimentValue = context.parsed.y;
                  let description = sentimentValue > 0.3 ? 'Very Positive' : 
                                  sentimentValue > 0 ? 'Positive' :
                                  sentimentValue > -0.3 ? 'Negative' : 'Very Negative';
                  return `${label}: ${sentimentValue.toFixed(2)} (${description})`;
                } else {
                  return `${label}: ${context.parsed.y.toFixed(2)}`;
                }
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.7)',
              maxRotation: 45,
              minRotation: 45
            }
          },
          y: {
            min: 0,
            max: 1,
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.7)'
            },
            title: {
              display: true,
              text: 'Emotion Intensity',
              color: 'rgba(255, 255, 255, 0.8)'
            }
          },
          sentiment: {
            position: 'right',
            min: -1,
            max: 1,
            grid: {
              display: false
            },
            ticks: {
              color: 'rgba(255, 150, 150, 0.8)'
            },
            title: {
              display: true,
              text: 'Sentiment (-1 to 1)',
              color: 'rgba(255, 150, 150, 0.8)'
            }
          }
        }
      }
    });
    
    // Clean up on unmount
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [timeline, duration]);
  
  // Helper to format time in MM:SS format
  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  // If no timeline data yet, show placeholder
  if (!timeline || timeline.length === 0) {
    return (
      <EmptyState>
        Timeline data will appear here after analysis.
      </EmptyState>
    );
  }
  
  return (
    <Container>
      <ChartContainer>
        <canvas ref={chartRef} />
      </ChartContainer>
      
      <TimelineInfo>
        <PrimaryEmotionTimeline>
          {timeline.map((segment, index) => (
            <TimeSegment 
              key={index}
              emotion={segment.primary_emotion}
              style={{
                width: `${(segment.end_time - segment.start_time) / duration * 100}%`,
                backgroundColor: emotionColors[segment.primary_emotion] || fallbackColor
              }}
              title={`${segment.primary_emotion} (${formatTime(segment.start_time)} - ${formatTime(segment.end_time)})`}
            />
          ))}
        </PrimaryEmotionTimeline>
        
        <TimeMarkers>
          <TimeMarker>00:00</TimeMarker>
          <TimeMarker>{formatTime(duration / 4)}</TimeMarker>
          <TimeMarker>{formatTime(duration / 2)}</TimeMarker>
          <TimeMarker>{formatTime(3 * duration / 4)}</TimeMarker>
          <TimeMarker>{formatTime(duration)}</TimeMarker>
        </TimeMarkers>
      </TimelineInfo>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  background: var(--chart-bg);
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 20px;
`;

const ChartContainer = styled.div`
  height: 350px;
  margin-bottom: 20px;
`;

const TimelineInfo = styled.div`
  margin-top: 20px;
`;

const PrimaryEmotionTimeline = styled.div`
  display: flex;
  width: 100%;
  height: 24px;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 8px;
`;

const TimeSegment = styled.div`
  height: 100%;
  position: relative;
  transition: opacity 0.2s ease;
  
  &:hover {
    opacity: 0.8;
  }
  
  &:after {
    content: attr(emotion);
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 10px;
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  
  &:hover:after {
    opacity: 1;
  }
`;

const TimeMarkers = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
`;

const TimeMarker = styled.div`
  font-size: 0.75rem;
  color: var(--text-secondary);
`;

const EmptyState = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  background: var(--chart-bg);
  border-radius: 10px;
  color: var(--text-secondary);
  font-style: italic;
`;

export default EmotionTimeline;