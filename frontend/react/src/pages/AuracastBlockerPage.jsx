import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import AuracastBlockerControl from '../components/AuracastBlockerControl';
import PageContainer from '../components/PageContainer';
import PageHeader from '../components/PageHeader';
import AccessControl from '../components/AccessControl';
import '../styles/royalBlueTheme.css';
import { 
  FaShieldAlt, 
  FaWaveSquare, 
  FaVolumeOff, 
  FaRadiation,
  FaBroadcastTower,
  FaEyeSlash,
  FaLock,
  FaPlay,
  FaStop,
  FaCog,
  FaMapMarkerAlt,
  FaAtom,
  FaBolt
} from 'react-icons/fa';

// Royal Blue Animations
const quantumPulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.8);
    transform: scale(1);
  }
  70% {
    box-shadow: 0 0 0 20px rgba(59, 130, 246, 0);
    transform: scale(1.05);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
    transform: scale(1);
  }
`;

const royalWave = keyframes`
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateX(100%);
    opacity: 0;
  }
`;

const BlockerPageContainer = styled(PageContainer)`
  padding-bottom: 60px;
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(25px);
  border-radius: 24px;
  margin: 2rem 0;
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
    animation: ${royalWave} 6s infinite linear;
    z-index: 0;
  }
`;

const Heading = styled.h1`
  font-size: 3rem;
  margin-bottom: 0.5rem;
  background: var(--gradient-royal-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
  margin-top: 0;
  font-weight: 800;
  text-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
  position: relative;
  z-index: 2;
`;

const SubHeading = styled.p`
  font-size: 1.3rem;
  line-height: 1.6;
  text-align: center;
  max-width: 900px;
  margin: 0 auto 40px;
  color: var(--royal-blue-light);
  font-weight: 500;
  position: relative;
  z-index: 2;
`;

const DefenseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
  position: relative;
  z-index: 2;
`;

const DefenseCard = styled.div`
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--glass-shadow);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 51, 102, 0.5), 0 0 30px rgba(59, 130, 246, 0.3);
    border-color: var(--royal-blue-accent);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 0;
    background: var(--gradient-royal-primary);
    transition: height 0.4s ease;
  }
  
  &:hover::before {
    height: 100%;
  }
`;

const DefenseIcon = styled.div`
  font-size: 2.5rem;
  color: var(--royal-blue-accent);
  margin-bottom: 1.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  animation: ${quantumPulse} 3s infinite;
  filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.5));
  
  &:hover {
    color: var(--gold-primary);
    filter: drop-shadow(0 0 15px rgba(255, 215, 0, 0.6));
    transform: scale(1.1);
  }
`;

const DefenseTitle = styled.h3`
  font-size: 1.4rem;
  color: white;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const DefenseDescription = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const StatusPanel = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  border-left: 4px solid var(--royal-blue-accent);
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: ${props => props.$status === 'active' ? var(--royal-blue-accent) : 
                   props.$status === 'blocking' ? '#10B981' : 
                   'rgba(255, 255, 255, 0.6)'};
  margin-bottom: 0.5rem;
  
  .icon {
    animation: ${props => props.$status === 'blocking' ? css`${quantumPulse} 2s infinite` : 'none'};
  }
`;

const ControlPanel = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const AuracastBlockerPage = () => {
  return (
    <AccessControl requiredPlan="basic" featureName="Auracast Blocker" description="The Auracast Blocker provides comprehensive protection against unauthorized transmitters and sound cannons.">
      <BlockerPageContainer>

        <PageHeader
          title="AURACAST BLOCKER & SOUND CANNON DISABLER"
          subtitle="Block unwanted Auracast transmissions and disable sound cannons with adaptive shielding."
          centered
          gradient="red"
        />

        <Heading>UNPRECEDENTED PROTECTION</Heading>
        <SubHeading>
          Change with unrivalled precision how your devices interact with Auracast and sound cannon technology. 
          Our advanced blocker uses AI-powered algorithms to detect, analyze, and block unwanted transmissions
          at their source, providing complete protection against unauthorized sound transmitters.
        </SubHeading>

        <AuracastBlockerControl />
      </BlockerPageContainer>
    </AccessControl>
  );
};

export default AuracastBlockerPage;