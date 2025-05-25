import React, { useState } from 'react';
import styled from 'styled-components';
import PageContainer from '../components/common/PageContainer';
import PageHeader from '../components/PageHeader';
import AccessControl from '../components/AccessControl';
import VoiceCommandCenter from '../components/VoiceCommandCenter';
import VoiceJournal from '../components/VoiceJournal';
import '../styles/royalBlueTheme.css';

const VoicePageContainer = styled(PageContainer)`
  padding-bottom: 60px;
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(25px);
  border-radius: 24px;
  margin: 2rem 0;
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
`;

const TabNavigation = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
  
  .tab-button {
    padding: 1rem 2rem;
    border: none;
    border-radius: 12px;
    background: rgba(0,0,0,0.3);
    color: rgba(255,255,255,0.7);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid transparent;
    
    &.active {
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      color: white;
      border: 2px solid #60a5fa;
      box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
    }
    
    &:hover {
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
    }
  }
`;

const ContentSection = styled.div`
  opacity: ${props => props.visible ? 1 : 0};
  transform: translateY(${props => props.visible ? '0' : '20px'});
  transition: all 0.3s ease;
  display: ${props => props.visible ? 'block' : 'none'};
`;

const VoiceControlCenter = () => {
  const [activeTab, setActiveTab] = useState('commands');

  const handleSecurityCommand = (command) => {
    console.log('Security command executed:', command);
    // Here you would integrate with the actual security system
  };

  const handleAuracastCommand = (command) => {
    console.log('Auracast command executed:', command);
    // Here you would integrate with the actual Auracast system
  };

  return (
    <AccessControl 
      requiredPlan="pro" 
      featureName="Voice Control Center" 
      description="Advanced voice-activated security commands and voice journaling with unrivaled tech capabilities."
    >
      <VoicePageContainer>
        <PageHeader
          title="VOICE CONTROL CENTER"
          subtitle="Advanced voice-activated security commands and intelligent journaling"
          centered
          gradient="royal"
        />

        <TabNavigation>
          <button 
            className={`tab-button ${activeTab === 'commands' ? 'active' : ''}`}
            onClick={() => setActiveTab('commands')}
          >
            🎤 Voice Commands
          </button>
          <button 
            className={`tab-button ${activeTab === 'journal' ? 'active' : ''}`}
            onClick={() => setActiveTab('journal')}
          >
            📝 Voice Journal
          </button>
        </TabNavigation>

        <ContentSection visible={activeTab === 'commands'}>
          <VoiceCommandCenter 
            onSecurityCommand={handleSecurityCommand}
            onAuracastCommand={handleAuracastCommand}
          />
        </ContentSection>

        <ContentSection visible={activeTab === 'journal'}>
          <VoiceJournal />
        </ContentSection>

      </VoicePageContainer>
    </AccessControl>
  );
};

export default VoiceControlCenter;