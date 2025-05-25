import React, { useEffect, useState } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register the components we need from Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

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

// Styled Components
const TimelineContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  animation: ${css`${fadeIn} 0.5s ease-out`};
`;

const TimelineHeader = styled.div`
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

const ChartContainer = styled.div`
  position: relative;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  max-width: 100%;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
      radial-gradient(circle at 10% 10%, rgba(255, 51, 102, 0.05) 0%, transparent 30%),
      radial-gradient(circle at 90% 90%, rgba(255, 149, 0, 0.05) 0%, transparent 30%);
    pointer-events: none;
  }
`;

const EmotionLegend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
  justify-content: center;
`;

const EmotionLegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 20px;
  font-size: 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    background: rgba(0, 0, 0, 0.5);
  }
`;

const EmotionColor = styled.div`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: ${props => props.$color};
`;

const EmotionText = styled.span`
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
`;

// Define chart colors for emotions
const emotionColors = {
  happiness: 'rgba(255, 193, 7, 0.8)',
  sadness: 'rgba(3, 169, 244, 0.8)',
  anger: 'rgba(244, 67, 54, 0.8)',
  fear: 'rgba(156, 39, 176, 0.8)',
  surprise: 'rgba(0, 230, 118, 0.8)',
  neutral: 'rgba(158, 158, 158, 0.8)',
  disgust: 'rgba(121, 85, 72, 0.8)',
  contempt: 'rgba(96, 125, 139, 0.8)',
  confusion: 'rgba(255, 87, 34, 0.8)',
};

// Format time for chart labels (seconds to MM:SS)
const formatTimeLabel = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const EmotionTimeline = ({ emotionData, duration }) => {
  const [chartData, setChartData] = useState(null);
  
  useEffect(() => {
    if (!emotionData || !duration) return;
    
    // Generate time labels based on duration and data points
    const timePoints = emotionData.length;
    const interval = duration / (timePoints - 1);
    
    const labels = Array.from({ length: timePoints }, (_, i) => 
      formatTimeLabel(i * interval)
    );
    
    // Prepare datasets for each emotion
    const datasets = [];
    const emotionsPresent = {};
    
    // First, identify which emotions are present in the data
    emotionData.forEach(dataPoint => {
      Object.keys(dataPoint).forEach(emotion => {
        if (emotion !== 'time') {
          emotionsPresent[emotion] = true;
        }
      });
    });
    
    // Then create a dataset for each emotion
    Object.keys(emotionsPresent).forEach(emotion => {
      const color = emotionColors[emotion] || `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.8)`;
      
      const data = emotionData.map(dataPoint => dataPoint[emotion] || 0);
      
      datasets.push({
        label: emotion.charAt(0).toUpperCase() + emotion.slice(1),
        data,
        borderColor: color,
        backgroundColor: color.replace('0.8', '0.1'),
        borderWidth: 2,
        pointBackgroundColor: color,
        pointBorderColor: '#fff',
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
        fill: true,
      });
    });
    
    setChartData({
      labels,
      datasets,
    });
  }, [emotionData, duration]);
  
  // Chart options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'rgba(255, 255, 255, 0.9)',
        bodyColor: 'rgba(255, 255, 255, 0.9)',
        bodyFont: {
          size: 14,
        },
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 1,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
        },
        title: {
          display: true,
          text: 'Emotion Intensity',
          color: 'rgba(255, 255, 255, 0.7)',
        },
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
        },
        title: {
          display: true,
          text: 'Time',
          color: 'rgba(255, 255, 255, 0.7)',
        },
      },
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    animation: {
      duration: 1000,
    },
  };
  
  return (
    <TimelineContainer>
      <TimelineHeader>
        <h2>Emotion Timeline</h2>
      </TimelineHeader>
      
      <ChartContainer>
        {chartData ? (
          <div style={{ height: '350px' }}>
            <Line data={chartData} options={options} />
          </div>
        ) : (
          <div style={{ height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p>No timeline data available</p>
          </div>
        )}
      </ChartContainer>
      
      {chartData && (
        <EmotionLegend>
          {chartData.datasets.map((dataset, index) => (
            <EmotionLegendItem key={index}>
              <EmotionColor $color={dataset.borderColor} />
              <EmotionText>{dataset.label}</EmotionText>
            </EmotionLegendItem>
          ))}
        </EmotionLegend>
      )}
    </TimelineContainer>
  );
};

export default EmotionTimeline;