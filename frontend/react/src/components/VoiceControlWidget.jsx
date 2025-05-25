import React, { useState } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { 
  FaMicrophone, 
  FaVolumeUp, 
  FaShieldAlt, 
  FaEdit,
  FaRobot,
  FaArrowRight,
  FaPlay
} from 'react-icons/fa';
import '../styles/royalBlueTheme.css';

const voicePulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.8);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 25px rgba(59, 130, 246, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

const WidgetContainer = styled.div`
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  padding: 2rem;
  margin: 2rem 0;
  box-shadow: var(--glass-shadow);
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 25px 50px rgba(0, 51, 102, 0.4), 0 0 40px rgba(59, 130, 246, 0.3);
    border-color: var(--royal-blue-accent);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
    animation: ${css`${shimmer} 8s ease-in-out infinite`};
    z-index: 0;
  }
`;

const WidgetHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 2;
  
  .header-left {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .icon-container {
    width: 60px;
    height: 60px;
    border-radius: 15px;
    background: var(--gradient-royal-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    color: white;
    animation: ${css`${voicePulse} 3s infinite`};
    filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.6));
  }
  
  .title-section {
    h3 {
      color: var(--royal-blue-light);
      font-size: 1.5rem;
      margin: 0 0 0.3rem 0;
      font-weight: 700;
    }
    
    p {
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
      font-size: 0.9rem;
    }
  }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin: 1.5rem 0;
  position: relative;
  z-index: 2;
`;

const FeatureCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(59, 130, 246, 0.1);
    border-color: var(--royal-blue-accent);
    transform: translateY(-4px);
  }
  
  .feature-icon {
    font-size: 1.5rem;
    color: var(--royal-blue-accent);
    margin-bottom: 0.8rem;
    filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.4));
  }
  
  .feature-title {
    color: white;
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .feature-description {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.85rem;
    line-height: 1.4;
  }
`;

const ActionSection = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  position: relative;
  z-index: 2;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ActionButton = styled.button`
  flex: 1;
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 12px;
  background: ${props => props.primary ? 'var(--gradient-royal-primary)' : 'rgba(0,0,0,0.4)'};
  color: white;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 2px solid ${props => props.primary ? 'var(--royal-blue-accent)' : 'rgba(255,255,255,0.2)'};
  
  &:hover {
    background: ${props => props.primary ? 'var(--gradient-royal-secondary)' : 'var(--gradient-royal-primary)'};
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
    border-color: var(--royal-blue-accent);
  }
  
  .icon {
    font-size: 1rem;
  }
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1rem;
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(16, 185, 129, 0.4);
  border-radius: 10px;
  margin-top: 1rem;
  position: relative;
  z-index: 2;
  
  .status-icon {
    color: #10B981;
    font-size: 0.9rem;
  }
  
  .status-text {
    color: #10B981;
    font-size: 0.85rem;
    font-weight: 500;
  }
`;

const VoiceControlWidget = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const handleNavigateToVoiceControl = () => {
    navigate('/voice-control');
  };

  const handleQuickCommand = () => {
    // Quick demonstration of voice command capability
    alert('Voice Control activated! Navigate to the full Voice Control Center for complete functionality.');
  };

  return (
    <WidgetContainer 
      className="royal-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <WidgetHeader>
        <div className="header-left">
          <div className="icon-container">
            <FaRobot />
          </div>
          <div className="title-section">
            <h3>Voice Control Center</h3>
            <p>AI-powered voice commands and journaling</p>
          </div>
        </div>
      </WidgetHeader>

      <FeatureGrid>
        <FeatureCard>
          <div className="feature-icon">
            <FaShieldAlt />
          </div>
          <div className="feature-title">Security Commands</div>
          <div className="feature-description">
            Control quantum shields, stealth mode, and threat detection with natural voice commands
          </div>
        </FeatureCard>

        <FeatureCard>
          <div className="feature-icon">
            <FaEdit />
          </div>
          <div className="feature-title">Voice Journal</div>
          <div className="feature-description">
            Record thoughts with gender-aware transcription and timestamped entries
          </div>
        </FeatureCard>

        <FeatureCard>
          <div className="feature-icon">
            <FaMicrophone />
          </div>
          <div className="feature-title">Real-time Recognition</div>
          <div className="feature-description">
            Advanced AI processes commands instantly with high accuracy voice recognition
          </div>
        </FeatureCard>

        <FeatureCard>
          <div className="feature-icon">
            <FaVolumeUp />
          </div>
          <div className="feature-title">Audio Processing</div>
          <div className="feature-description">
            High-quality WAV recording with professional transcription capabilities
          </div>
        </FeatureCard>
      </FeatureGrid>

      <ActionSection>
        <ActionButton primary onClick={handleNavigateToVoiceControl}>
          <FaArrowRight className="icon" />
          Open Voice Control Center
        </ActionButton>
        
        <ActionButton onClick={handleQuickCommand}>
          <FaPlay className="icon" />
          Quick Demo
        </ActionButton>
      </ActionSection>

      <StatusIndicator>
        <FaRobot className="status-icon" />
        <span className="status-text">Voice AI System Ready • Unrivaled Tech Active</span>
      </StatusIndicator>
    </WidgetContainer>
  );
};

export default VoiceControlWidget;