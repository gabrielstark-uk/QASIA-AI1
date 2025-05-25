import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styled, { keyframes, css } from 'styled-components';

// Import Icons
import { 
  FaMicrophone, 
  FaRandom, 
  FaFileAudio, 
  FaVolumeUp, 
  FaCube, 
  FaUserTag, 
  FaRadiation, 
  FaBroadcastTower, 
  FaWaveSquare, 
  FaRegFileAudio, 
  FaHeadphones,
  FaChevronDown,
  FaWindows,
  FaApple,
  FaLinux,
  FaDownload,
  FaMobile,
  FaDesktop,
  FaLaptop,
  FaChevronRight
} from 'react-icons/fa';

import { 
  BiSolidCategoryAlt, 
  BiAnalyse 
} from 'react-icons/bi';

import VoiceControlWidget from '../components/VoiceControlWidget';

const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(255, 51, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0);
  }
`;

const waveAnimation = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`;

const goldWaveAnimation = keyframes`
  0% {
    transform: translateX(-100%);
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    transform: translateX(100%);
    background-position: 0% 50%;
  }
`;

const sparkleAnimation = keyframes`
  0% {
    background-position: 0% 100%;
    opacity: 0.5;
  }
  50% {
    background-position: 100% 0%;
    opacity: 1;
  }
  100% {
    background-position: 0% 100%;
    opacity: 0.5;
  }
`;

const floatAnimation = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const HeroSection = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3.5rem 1.5rem 6.5rem; /* Increased bottom padding */
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  margin-bottom: 3rem;
  overflow: hidden;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 51, 0.3);
  border: 1px solid rgba(255, 51, 102, 0.3);
  animation: ${css`${floatAnimation} 8s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.1), transparent);
    animation: ${css`${waveAnimation} 3s infinite linear`};
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1e40af 30%, #64748b 70%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.4);
  font-weight: 900;
  letter-spacing: -2px;
  text-transform: uppercase;
  text-align: center;
  font-family: 'Arial Black', sans-serif;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Subtitle = styled.h2`
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`;

const HeroDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 2.5rem;
  max-width: 700px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
`;

const FeatureList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin: 0 auto 2rem;
  max-width: 700px;
  text-align: center;
`;

const FeatureTag = styled.span`
  color: #3b82f6;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 0.4rem 1rem;
  border: 1px solid rgba(59, 130, 246, 0.4);
  border-radius: 50px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(245, 158, 11, 0.05));
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(245, 158, 11, 0.1));
    border-color: rgba(245, 158, 11, 0.6);
    color: #f59e0b;
    transform: translateY(-2px);
  }
`;

const ActionButtonsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 2rem;
  justify-content: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }
`;

const ActionButton = styled(Link)`
  display: inline-block;
  padding: 1rem 2rem;
  background: ${props => props.$primary ? 
    'linear-gradient(90deg, #3b82f6, #1e40af, #f59e0b)' : 
    'linear-gradient(135deg, rgba(30, 64, 175, 0.2), rgba(100, 116, 139, 0.1))'};
  color: white;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: ${props => props.$primary ? 
    '1px solid rgba(59, 130, 246, 0.6)' : 
    '1px solid rgba(100, 116, 139, 0.3)'};
  box-shadow: ${props => props.$primary ? 
    '0 8px 20px rgba(59, 130, 246, 0.4)' : 
    '0 8px 20px rgba(0, 0, 0, 0.2)'};
  min-width: 240px;
  text-align: center;
  backdrop-filter: blur(10px);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: ${props => props.$primary ? 
      '0 12px 25px rgba(245, 158, 11, 0.5)' : 
      '0 12px 25px rgba(59, 130, 246, 0.3)'};
    background: ${props => props.$primary ? 
      'linear-gradient(90deg, #1e40af, #3b82f6, #fbbf24)' : 
      'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(245, 158, 11, 0.1))'};
  }
`;

const FeatureCard = styled.div`
  background: linear-gradient(135deg, rgba(30, 64, 175, 0.1), rgba(100, 116, 139, 0.05));
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 16px;
  padding: 2rem;
  backdrop-filter: blur(20px);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    border-color: rgba(245, 158, 11, 0.4);
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(245, 158, 11, 0.05));
    box-shadow: 0 12px 30px rgba(59, 130, 246, 0.2);
  }
`;

const FeatureCardTitle = styled.h3`
  color: #3b82f6;
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  letter-spacing: -0.5px;
`;

const FeatureCardDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const FeatureCardTech = styled.div`
  color: #f59e0b;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  z-index: 20;
  background-color: rgba(0, 0, 0, 0.4);
  padding: 8px 15px;
  border-radius: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  .icon {
    font-size: 1.5rem;
    color: rgba(255, 255, 255, 0.7);
    animation: ${css`${floatAnimation} 2s infinite ease-in-out`};
    margin-bottom: 3px;
  }
  
  span {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.7);
    margin-top: 0.5rem;
    white-space: nowrap;
  }

  &:hover {
    background-color: rgba(0, 0, 0, 0.6);
    transform: translateX(-50%) translateY(-2px);
  }
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin: 3rem 0 2rem;
  color: var(--primary-color);
  font-size: 2.2rem;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, #FF3B30, #FF2D55);
    border-radius: 3px;
  }
  
  /* Override the default styles for the MLA section */
  &#mla-title {
    &::after {
      bottom: -30px;
    }
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
  margin: 2.5rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.div`
  position: relative;
  background: var(--gradient-card);
  backdrop-filter: var(--blur-backdrop);
  border-radius: 16px;
  padding: 2rem;
  transition: var(--transition-medium);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.25);
    border-color: rgba(255, 51, 102, 0.5);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 59, 48, 0.03), transparent);
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 0;
    background: linear-gradient(to bottom, #FF3B30, #FF2D55);
    transition: height 0.3s ease;
  }
  
  &:hover::after {
    height: 100%;
  }

  &:nth-child(odd) {
    animation-delay: 0.2s;
  }
  
  &:nth-child(even) {
    animation-delay: 0.4s;
  }
`;

const FeatureIcon = styled.div`
  font-size: 2.5rem;
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  position: relative;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 51, 102, 0.15);
  transition: var(--transition-medium);
  filter: drop-shadow(0 0 8px rgba(255, 51, 102, 0.3));
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    padding: 3px;
    background: linear-gradient(135deg, #FF3B30, #FF2D55, transparent);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0.6;
    transition: opacity 0.3s ease;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    animation: ${css`${pulseAnimation} 2s infinite`};
  }
  
  ${FeatureCard}:hover & {
    transform: scale(1.1);
    background: rgba(255, 51, 102, 0.2);
    
    &::before {
      opacity: 1;
    }
  }
`;

const FeatureTitle = styled.h3`
  color: var(--primary-color);
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const FeatureDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 1.5rem;
  font-size: 1rem;
  line-height: 1.6;
`;

const FeatureButton = styled(Link)`
  display: inline-block;
  padding: 0.6rem 1.5rem;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  color: white;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 10px rgba(255, 0, 51, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(255, 0, 51, 0.4);
  }
`;

const TechnologiesSection = styled.div`
  position: relative;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(15, 15, 25, 0.8) 0%, rgba(40, 40, 60, 0.8) 100%);
  border-radius: 16px;
  margin: 3rem 0;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  border: 1px solid var(--border-color);
  animation: ${css`${floatAnimation} 7s infinite ease-in-out`};
  overflow: hidden; /* This constrains the wave animation inside */
}
`;

const TechGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const TechItem = styled.div`
  padding: 1.5rem;
  background: var(--gradient-card);
  border-radius: 12px;
  text-align: center;
  transition: var(--transition-medium);
  border: 1px solid var(--border-light);
  position: relative;
  overflow: hidden;
  backdrop-filter: var(--blur-backdrop);
  
  &:hover {
    background: linear-gradient(135deg, rgba(30, 30, 40, 0.8) 0%, rgba(50, 50, 70, 0.8) 100%);
    transform: translateY(-8px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 51, 102, 0.2);
    border-color: rgba(255, 51, 102, 0.4);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #FF3B30, #FF2D55);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }
  
  &:hover::before {
    transform: scaleX(1);
  }
  
  h4 {
    color: var(--primary-color);
    margin: 0.8rem 0;
    font-size: 1.2rem;
    position: relative;
    display: inline-block;
    
    &::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: -4px;
      left: 50%;
      background: linear-gradient(90deg, #FF3B30, #FF2D55);
      transition: all 0.3s ease;
    }
  }
  
  &:hover h4::after {
    width: 100%;
    left: 0;
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.95rem;
    line-height: 1.5;
  }
  
  &:nth-child(3n+1) {
    animation-delay: 0.1s;
  }
  
  &:nth-child(3n+2) {
    animation-delay: 0.3s;
  }
  
  &:nth-child(3n+3) {
    animation-delay: 0.5s;
  }
`;

const AdvancedTechSection = styled.div`
  position: relative;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, rgba(20, 20, 30, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 16px;
  margin: 4rem 0;
  backdrop-filter: blur(15px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(255, 0, 51, 0.2);
  border: 1px solid rgba(255, 51, 102, 0.2);
  overflow: hidden;
  animation: ${css`${floatAnimation} 9s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAwIDAgTDIwMCAxMDAgTDEwMCAyMDAgTDAgMTAwIFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDUxLCAxMDIsIDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==');
    opacity: 0.1;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.08), transparent);
    animation: ${css`${waveAnimation} 5s infinite linear`};
    z-index: 0;
  }
`;

const AdvancedTechContent = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AdvancedTechInfo = styled.div`
  h3 {
    font-size: 2rem;
    color: var(--primary-color);
    margin-bottom: 1.5rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 1.05rem;
    line-height: 1.7;
    margin-bottom: 1.5rem;
  }
`;

const AdvancedFeaturesList = styled.ul`
  list-style: none;
  padding: 0;
`;

const AdvancedFeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  margin-bottom: 2rem;
  transition: var(--transition-medium);
  padding: 0.8rem;
  border-radius: 8px;
  
  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 59, 48, 0.08);
  }
  
  .icon {
    font-size: 1.6rem;
    color: var(--primary-color);
    min-width: 40px;
    margin-right: 1rem;
    margin-top: 0.2rem;
    filter: drop-shadow(0 0 8px rgba(255, 59, 48, 0.3));
    transition: transform 0.3s ease;
  }
  
  &:hover .icon {
    transform: scale(1.2);
    animation: ${css`${pulseAnimation} 2s infinite`};
  }
  
  .content {
    h5 {
      font-size: 1.1rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 0.5rem;
      font-weight: 600;
      letter-spacing: 0.5px;
      position: relative;
      display: inline-block;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -3px;
        left: 0;
        width: 0;
        height: 2px;
        background: var(--gradient-primary);
        transition: width 0.3s ease;
      }
    }
    
    &:hover h5::after {
      width: 100%;
    }
    
    p {
      font-size: 0.95rem;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 0;
      line-height: 1.6;
    }
  }
`;

// Unified Feature Section Components
const UnifiedFeatureSection = styled.div`
  padding: 3rem 1.5rem;
  margin: 4rem 0;
  background: linear-gradient(135deg, rgba(15, 15, 25, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(255, 0, 51, 0.15);
  border: 1px solid rgba(255, 51, 102, 0.15);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.08), transparent);
    animation: ${css`${waveAnimation} 4s infinite linear`};
    z-index: 0;
  }
`;

const UnifiedFeatureHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  z-index: 1;
`;

const UnifiedFeatureTitle = styled.h2`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  font-weight: 800;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const UnifiedFeatureSubtitle = styled.h3`
  font-size: 1.4rem;
  color: #FF9500;
  margin-bottom: 1.2rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const UnifiedFeatureDescription = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.85);
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.7;
`;

const UnifiedFeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 2rem;
  position: relative;
  z-index: 1;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const UnifiedFeatureCard = styled.div`
  background: rgba(30, 30, 40, 0.6);
  border-radius: 16px;
  padding: 1.8rem;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  height: 100%;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px);
    background: rgba(40, 40, 60, 0.8);
    box-shadow: 0 12px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.2);
    border-color: rgba(255, 51, 102, 0.2);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 0;
    background: linear-gradient(to bottom, #FF3B30, #FF2D55);
    transition: height 0.4s ease;
  }
  
  &:hover::before {
    height: 100%;
  }
`;

const UnifiedFeatureContent = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: auto;
  flex: 1;
`;

const UnifiedFeatureIcon = styled.div`
  font-size: 2rem;
  color: #FF3B30;
  min-width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 59, 48, 0.08);
  border-radius: 10px;
  transition: all 0.3s ease;
  
  ${UnifiedFeatureCard}:hover & {
    background: rgba(255, 59, 48, 0.15);
    transform: scale(1.1);
  }
`;

const UnifiedFeatureCardTitle = styled.h4`
  font-size: 1.3rem;
  color: white;
  margin-bottom: 0.7rem;
  font-weight: 600;
`;

const UnifiedFeatureCardDescription = styled.p`
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1.2rem;
  line-height: 1.5;
`;

const UnifiedTechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const TechTag = styled.span`
  display: inline-block;
  font-size: 0.75rem;
  padding: 0.2rem 0.6rem;
  background: rgba(255, 51, 102, 0.1);
  color: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  border: 1px solid rgba(255, 51, 102, 0.2);
  transition: all 0.3s ease;
  
  ${UnifiedFeatureCard}:hover & {
    background: rgba(255, 51, 102, 0.2);
    transform: translateY(-2px);
  }
`;

const UnifiedFeatureCardButton = styled(Link)`
  align-self: flex-start;
  margin-top: auto;
  display: inline-block;
  padding: 0.6rem 1.2rem;
  background: linear-gradient(90deg, #FF3B30, #FF2D55);
  color: white;
  border-radius: 8px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.3s ease;
  text-align: center;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(255, 0, 51, 0.3);
  }
`;

// MLA special card
const UnifiedMLACard = styled(UnifiedFeatureCard)`
  grid-column: 1 / -1;
  background: linear-gradient(135deg, rgba(30, 30, 50, 0.8) 0%, rgba(50, 50, 80, 0.8) 100%);
  border: 1px solid rgba(255, 149, 0, 0.2);
  
  &:hover {
    background: linear-gradient(135deg, rgba(40, 40, 60, 0.8) 0%, rgba(60, 60, 90, 0.8) 100%);
    border-color: rgba(255, 149, 0, 0.4);
  }
  
  &::before {
    background: linear-gradient(to bottom, #FF9500, #FFD700);
  }
`;

const UnifiedMLAContent = styled.div`
  width: 100%;
`;

const UnifiedMLABadge = styled.span`
  display: inline-block;
  padding: 0.5rem 1rem;
  background: linear-gradient(90deg, #FFD700, #FF9500);
  color: #111;
  font-weight: 700;
  font-size: 0.9rem;
  border-radius: 50px;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const UnifiedMLATitle = styled.h4`
  font-size: 1.8rem;
  color: #FFD700;
  margin-bottom: 1rem;
`;

const UnifiedMLADescription = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  max-width: 800px;
  line-height: 1.6;
`;

const UnifiedMLAGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const UnifiedMLAItem = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  padding: 1.2rem;
  border: 1px solid rgba(255, 215, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 215, 0, 0.08);
    border-color: rgba(255, 215, 0, 0.3);
  }
`;

const UnifiedMLAItemTitle = styled.h5`
  font-size: 1.1rem;
  color: #FFD700;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const UnifiedMLAItemDescription = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
`;

// Pro Plans Banner components
const ProPlansBanner = styled.div`
  position: relative;
  text-align: center;
  padding: 2.5rem 2rem;
  margin: 3rem 0;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.15) 0%, rgba(255, 165, 0, 0.15) 100%);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 215, 0, 0.25);
  border: 1px solid rgba(255, 215, 0, 0.3);
  animation: ${css`${floatAnimation} 8s infinite ease-in-out`};
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.1), transparent);
    animation: ${css`${goldWaveAnimation} 5s infinite linear`};
    z-index: 0;
  }
`;

const ProPlansContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
`;

const ProPlansBadge = styled.div`
  display: inline-block;
  padding: 0.5rem 1rem;
  background: linear-gradient(90deg, #FFD700, #FFA500);
  color: #111;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 10px rgba(255, 215, 0, 0.3);
`;

const ProPlansTitle = styled.h2`
  font-size: 2.2rem;
  color: #FFD700;
  margin-bottom: 1rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const ProPlansDescription = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto 1.5rem;
  line-height: 1.6;
`;

const ProPlansButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.8rem 1.8rem;
  background: linear-gradient(90deg, #FFD700, #FFA500);
  color: #111;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 10px rgba(255, 215, 0, 0.3);
  
  .icon {
    margin-right: 0.5rem;
    font-size: 0.9rem;
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(255, 215, 0, 0.4);
  }
`;

const CTASection = styled.div`
  position: relative;
  text-align: center;
  padding: 3rem 2rem;
  margin: 4rem 0 2rem;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255, 59, 48, 0.15) 0%, rgba(255, 45, 85, 0.15) 100%);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.2);
  border: 1px solid rgba(255, 51, 102, 0.2);
  animation: ${css`${floatAnimation} 10s infinite ease-in-out`};
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.1), transparent);
    animation: ${css`${waveAnimation} 6s infinite linear`};
    z-index: 0;
  }
`;

const CTATitle = styled.h2`
  font-size: 2.2rem;
  color: white;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 1;
`;

const CTADescription = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  max-width: 700px;
  margin: 0 auto 2rem;
  line-height: 1.7;
  position: relative;
  z-index: 1;
`;

// Downloadable Client section
const DownloadSection = styled.div`
  position: relative;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, rgba(25, 25, 35, 0.9) 0%, rgba(45, 45, 65, 0.9) 100%);
  border-radius: 16px;
  margin: 4rem 0;
  backdrop-filter: blur(15px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(255, 149, 0, 0.2);
  border: 1px solid rgba(255, 149, 0, 0.2);
  overflow: hidden;
  animation: ${css`${floatAnimation} 6s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.15), transparent);
    animation: ${css`${goldWaveAnimation} 6s infinite linear`};
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, rgba(255, 215, 0, 0.1) 5%, transparent 15%, rgba(255, 215, 0, 0.05) 20%);
    background-size: 200% 200%;
    animation: ${css`${sparkleAnimation} 8s infinite linear`};
    z-index: 0;
  }
`;

const DownloadContent = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;
`;

const DownloadTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #F5CC7F 0%, #FFC857 50%, #FFD700 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
  font-weight: 800;
  letter-spacing: -1px;
`;

const DownloadDescription = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  max-width: 800px;
  margin: 0 auto 2.5rem;
  line-height: 1.7;
`;

const PlatformGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const PlatformCard = styled.div`
  position: relative;
  padding: 2rem 1.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 16px;
  border: 1px solid rgba(255, 215, 0, 0.2);
  transition: all 0.3s ease;
  animation: ${css`${floatAnimation} 5s infinite ease-in-out`};
  animation-delay: ${props => props.$delay || '0s'};
  
  &:hover {
    transform: translateY(-10px);
    background: rgba(255, 215, 0, 0.1);
    border-color: rgba(255, 215, 0, 0.4);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 215, 0, 0.3);
  }
  
  .icon {
    font-size: 3rem;
    color: #FFD700;
    margin-bottom: 1.2rem;
  }
  
  h3 {
    font-size: 1.5rem;
    color: white;
    margin-bottom: 0.8rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
  }
`;

const DownloadButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  background: ${props => props.disabled ? 
    'linear-gradient(90deg, #888, #666)' : 
    'linear-gradient(90deg, #F5CC7F, #FFD700)'};
  color: ${props => props.disabled ? '#DDD' : '#222'};
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: ${props => props.disabled ? 
    '0 4px 10px rgba(100, 100, 100, 0.2)' : 
    '0 4px 15px rgba(255, 215, 0, 0.3)'};
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.7 : 1};
  
  &:hover {
    transform: ${props => props.disabled ? 'none' : 'translateY(-3px)'};
    box-shadow: ${props => props.disabled ? 
      '0 4px 10px rgba(100, 100, 100, 0.2)' : 
      '0 6px 20px rgba(255, 215, 0, 0.4)'};
    background: ${props => props.disabled ? 
      'linear-gradient(90deg, #888, #666)' : 
      'linear-gradient(90deg, #FFD700, #FFA500)'};
  }
  
  .icon {
    font-size: 1rem;
  }
`;

const HomePage = () => {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [downloadInfo, setDownloadInfo] = useState({
    windows: [],
    mac: [],
    linux: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // Fetch download information from the backend
    const fetchDownloadInfo = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get('/api/downloads/info');
        if (response.data.success) {
          setDownloadInfo(response.data.downloads);
        } else {
          setError("Failed to load download information");
        }
      } catch (err) {
        console.error("Error fetching download info:", err);
        setError("Error connecting to download server");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDownloadInfo();
  }, []);
  
  const getDownloadUrl = (platform) => {
    const downloads = downloadInfo[platform];
    if (downloads && downloads.length > 0 && downloads[0].available) {
      return downloads[0].url;
    }
    return "#";
  };
  
  const isDownloadAvailable = (platform) => {
    const downloads = downloadInfo[platform];
    return downloads && downloads.length > 0 && downloads[0].available;
  };
  
  const getBuildMessage = (platform) => {
    const downloads = downloadInfo[platform];
    if (downloads && downloads.length > 0 && !downloads[0].available) {
      return downloads[0].message || `Build for ${platform} not available yet`;
    }
    return `${platform.charAt(0).toUpperCase() + platform.slice(1)} build in progress...`;
  };
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <Container>
      <HeroSection>
        <HeroContent>
          <Title>AUDIFY AI</Title>
          <Subtitle>Quantum-Powered Security & Audio Intelligence Platform</Subtitle>
          <HeroDescription>
            Revolutionary multi-language defense system combining Counter-Dazzler Protection, 
            Auracast Blocking, and advanced audio processing with ADA formal verification, 
            Julia high-performance computing, R statistical analysis, and C++ real-time processing.
          </HeroDescription>
          
          <FeatureList>
            <FeatureTag>Counter-Dazzler Protection</FeatureTag>
            <FeatureTag>Auracast Blocker</FeatureTag>
            <FeatureTag>ADA Formal Verification</FeatureTag>
            <FeatureTag>Julia Computing</FeatureTag>
            <FeatureTag>R Analytics</FeatureTag>
            <FeatureTag>C++ Real-Time</FeatureTag>
          </FeatureList>
          
          <div style={{ marginBottom: '4rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Primary Defense Systems */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              <ActionButton to="/security-analyzer" $primary>
                QUANTUM SECURITY ANALYZER
              </ActionButton>
              <ActionButton to="/auracast-blocker" $primary>
                AURACAST DEFENSE SYSTEM
              </ActionButton>
            </div>
            
            {/* Secondary Systems */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <ActionButton to="/merged-audio-processor">
                AUDIO MASTER
              </ActionButton>
              <ActionButton to="/merged-monitoring-system">
                MONITORING SYSTEM
              </ActionButton>
              <ActionButton to="/enhanced-audio-splitter">
                SPECTRUM ANALYSIS
              </ActionButton>
            </div>
            
            {/* Features Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
              <FeatureCard>
                <FeatureCardTitle>Counter-Dazzler Protection</FeatureCardTitle>
                <FeatureCardDescription>
                  Advanced laser threat detection and neutralization within 2km radius using ADA formal verification and Julia high-performance computing.
                </FeatureCardDescription>
                <FeatureCardTech>ADA • Julia • C++</FeatureCardTech>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Auracast Defense Matrix</FeatureCardTitle>
                <FeatureCardDescription>
                  Real-time sound cannon detection and jamming capabilities with multi-frequency analysis and automated countermeasures.
                </FeatureCardDescription>
                <FeatureCardTech>Python • R Analytics • DSP</FeatureCardTech>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Quantum Encryption Layer</FeatureCardTitle>
                <FeatureCardDescription>
                  Post-quantum cryptographic protocols ensuring data integrity and secure communications across all defense systems.
                </FeatureCardDescription>
                <FeatureCardTech>Quantum-Safe • AES-256</FeatureCardTech>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Multi-Language Architecture</FeatureCardTitle>
                <FeatureCardDescription>
                  Safety-critical processing using ADA, high-performance Julia computing, statistical R analysis, and real-time C++ operations.
                </FeatureCardDescription>
                <FeatureCardTech>ADA • Julia • R • C++</FeatureCardTech>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Threat Intelligence Engine</FeatureCardTitle>
                <FeatureCardDescription>
                  Machine learning powered threat analysis with predictive modeling and automated response protocols for enhanced security.
                </FeatureCardDescription>
                <FeatureCardTech>ML • AI • Pattern Recognition</FeatureCardTech>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Adaptive Runtime System</FeatureCardTitle>
                <FeatureCardDescription>
                  Dynamic optimization and self-healing capabilities that adapt to changing threat landscapes and system requirements.
                </FeatureCardDescription>
                <FeatureCardTech>Adaptive • Self-Healing • Optimization</FeatureCardTech>
              </FeatureCard>
            </div>
          </div>
        </HeroContent>
        
        {showScrollIndicator && (
          <ScrollIndicator onClick={scrollToFeatures}>
            <FaChevronDown className="icon" />
            <span>Explore Features</span>
          </ScrollIndicator>
        )}
      </HeroSection>
      
      {/* Unified Technology & Features Section */}
      <UnifiedFeatureSection id="features-section">
        <UnifiedFeatureHeader>
          <UnifiedFeatureTitle>
            Quantum Security & Audio Intelligence Platform
          </UnifiedFeatureTitle>
          <UnifiedFeatureSubtitle>
            Revolutionary multi-language defense system with comprehensive threat neutralization
          </UnifiedFeatureSubtitle>
          <UnifiedFeatureDescription>
            Our quantum-powered platform combines Counter-Dazzler Protection, Auracast Blocking, and advanced 
            audio processing through a sophisticated multi-language architecture featuring ADA formal verification, 
            Julia high-performance computing, R statistical analysis, and C++ real-time processing.
          </UnifiedFeatureDescription>
        </UnifiedFeatureHeader>
        
        <UnifiedFeatureGrid>
          {/* Quantum Security Feature */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaRadiation />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Counter-Dazzler Protection System</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  2km radius electromagnetic threat detection and neutralization with 99.7% accuracy using 
                  ADA formal verification and Julia high-performance computing.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>ADA Verification</TechTag>
                  <TechTag>Julia HPC</TechTag>
                  <TechTag>C++ Real-Time</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/security-analyzer">Activate Defense</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>
          
          {/* Auracast Blocker Feature */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaBroadcastTower />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Auracast Defense System</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Royal Blue & Gold Auracast transmitter detection and blocking with R statistical analysis 
                  for unauthorized broadcast neutralization within 2km coverage.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>R Analytics</TechTag>
                  <TechTag>Python ML</TechTag>
                  <TechTag>Royal Blue Protocol</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/auracast-blocker">Block Threats</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>
          
          {/* Voice Detection Feature */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaMicrophone />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>High-Precision Voice Detection</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Detect and amplify distant human voices with exceptional accuracy in challenging environments 
                  using multi-language processing optimization.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>Python ML</TechTag>
                  <TechTag>C++ DSP</TechTag>
                  <TechTag>Julia</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/merged-audio-processor">Process Audio</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>
          
          {/* Spectrum Analysis Feature */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <BiSolidCategoryAlt />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Quantum Spectrum Analysis</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Separate audio into distinct component categories with AI-powered source separation 
                  and comprehensive threat signature identification.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>Multi-Language</TechTag>
                  <TechTag>Python</TechTag>
                  <TechTag>C++ SIMD</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/enhanced-audio-splitter">Try Now</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>
          
          {/* Feature 3 */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaUserTag />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Speaker Recognition</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Identify and tag different speakers with AI voice fingerprinting and customizable profiles.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>Python ML</TechTag>
                  <TechTag>JavaScript</TechTag>
                  <TechTag>R Analytics</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/merged-audio-processor">Try Now</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>
          
          {/* Feature 4 */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaRadiation />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>AuraCast Detection & Blocking</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Proprietary algorithms for detecting, triangulating, and blocking audio transmitters.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>C++</TechTag>
                  <TechTag>Python</TechTag>
                  <TechTag>Haskell</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/merged-monitoring-system">Try Now</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>
          
          {/* Feature 5 */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaCube />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Spatial Audio Processing</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Transform audio into immersive 3D representations with Dolby Atmos encoding.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>C++ AVX2</TechTag>
                  <TechTag>HLSL</TechTag>
                  <TechTag>Faust</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/merged-audio-processor">Try Now</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>
          
          {/* Feature 6 */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaRegFileAudio />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Advanced Transcription</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Convert audio to text with multi-language support and speaker differentiation.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>Python</TechTag>
                  <TechTag>Whisper ML</TechTag>
                  <TechTag>Julia</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/merged-audio-processor">Try Now</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>

          {/* Feature 7 */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <BiAnalyse />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Adaptive Noise Filtering</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Dynamic noise reduction that preserves natural voice characteristics in challenging conditions.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>DSP</TechTag>
                  <TechTag>C++</TechTag>
                  <TechTag>Python ML</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/merged-audio-processor">Try Now</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>

          {/* Feature 8 */}
          <UnifiedFeatureCard>
            <UnifiedFeatureContent>
              <UnifiedFeatureIcon>
                <FaWaveSquare />
              </UnifiedFeatureIcon>
              <div>
                <UnifiedFeatureCardTitle>Audio Restoration Suite</UnifiedFeatureCardTitle>
                <UnifiedFeatureCardDescription>
                  Repair and enhance damaged recordings with AI-powered restoration algorithms.
                </UnifiedFeatureCardDescription>
                <UnifiedTechTags>
                  <TechTag>Python</TechTag>
                  <TechTag>MATLAB</TechTag>
                  <TechTag>C++</TechTag>
                </UnifiedTechTags>
              </div>
            </UnifiedFeatureContent>
            <UnifiedFeatureCardButton to="/audio-restoration">Try Now</UnifiedFeatureCardButton>
          </UnifiedFeatureCard>

          {/* Feature 9 - Advanced MLA Showcase */}
          <UnifiedMLACard>
            <UnifiedMLAContent>
              <UnifiedMLABadge>Multi-Language Architecture</UnifiedMLABadge>
              <UnifiedMLATitle>Technology Stack</UnifiedMLATitle>
              <UnifiedMLADescription>
                Audify AI combines specialized programming languages to deliver unparalleled performance across all audio processing functions:
              </UnifiedMLADescription>
              
              <UnifiedMLAGrid>
                <UnifiedMLAItem>
                  <UnifiedMLAItemTitle>Python + PyTorch</UnifiedMLAItemTitle>
                  <UnifiedMLAItemDescription>Machine learning & API layer</UnifiedMLAItemDescription>
                </UnifiedMLAItem>
                <UnifiedMLAItem>
                  <UnifiedMLAItemTitle>C++ & SIMD</UnifiedMLAItemTitle>
                  <UnifiedMLAItemDescription>Performance-critical DSP operations</UnifiedMLAItemDescription>
                </UnifiedMLAItem>
                <UnifiedMLAItem>
                  <UnifiedMLAItemTitle>JavaScript</UnifiedMLAItemTitle>
                  <UnifiedMLAItemDescription>Web Audio API & React UI</UnifiedMLAItemDescription>
                </UnifiedMLAItem>
                <UnifiedMLAItem>
                  <UnifiedMLAItemTitle>Julia & R</UnifiedMLAItemTitle>
                  <UnifiedMLAItemDescription>Scientific computing & statistics</UnifiedMLAItemDescription>
                </UnifiedMLAItem>
                <UnifiedMLAItem>
                  <UnifiedMLAItemTitle>HLSL & GPU</UnifiedMLAItemTitle>
                  <UnifiedMLAItemDescription>Real-time audio visualization</UnifiedMLAItemDescription>
                </UnifiedMLAItem>
                <UnifiedMLAItem>
                  <UnifiedMLAItemTitle>Electron & Java</UnifiedMLAItemTitle>
                  <UnifiedMLAItemDescription>Cross-platform desktop app</UnifiedMLAItemDescription>
                </UnifiedMLAItem>
              </UnifiedMLAGrid>
            </UnifiedMLAContent>
          </UnifiedMLACard>
        </UnifiedFeatureGrid>

        {/* Voice Control Widget Section */}
        <VoiceControlWidget />
        
      </UnifiedFeatureSection>
      
      {/* Desktop Download Section with Gold Wave Effects */}
      <DownloadSection>
        <DownloadContent>
          <DownloadTitle>Download Audify AI for Desktop</DownloadTitle>
          <DownloadDescription>
            Experience the full power of Audify AI with our desktop applications. 
            Get enhanced processing capabilities, offline support, and additional features 
            not available in the web version.
          </DownloadDescription>
          
          <PlatformGrid>
            <PlatformCard>
              <div className="icon">
                <FaWindows />
              </div>
              <h3>Windows</h3>
              <p>
                Optimized for Windows 10/11 with full GPU acceleration 
                for real-time processing and visualization
              </p>
              {isLoading ? (
                <DownloadButton href="#" disabled>
                  <FaDownload className="icon" /> Loading...
                </DownloadButton>
              ) : isDownloadAvailable('windows') ? (
                <DownloadButton href={getDownloadUrl('windows')}>
                  <FaDownload className="icon" /> Download for Windows
                </DownloadButton>
              ) : (
                <DownloadButton href="#" disabled title={getBuildMessage('windows')}>
                  <FaDownload className="icon" /> Coming Soon
                </DownloadButton>
              )}
            </PlatformCard>
            
            <PlatformCard $delay="0.2s">
              <div className="icon">
                <FaApple />
              </div>
              <h3>macOS</h3>
              <p>
                Native Apple Silicon support with optimizations for M-series chips 
                and enhanced Apple audio format handling
              </p>
              {isLoading ? (
                <DownloadButton href="#" disabled>
                  <FaDownload className="icon" /> Loading...
                </DownloadButton>
              ) : isDownloadAvailable('mac') ? (
                <DownloadButton href={getDownloadUrl('mac')}>
                  <FaDownload className="icon" /> Download for macOS
                </DownloadButton>
              ) : (
                <DownloadButton href="#" disabled title={getBuildMessage('mac')}>
                  <FaDownload className="icon" /> Coming Soon
                </DownloadButton>
              )}
            </PlatformCard>
            
            <PlatformCard $delay="0.4s">
              <div className="icon">
                <FaLinux />
              </div>
              <h3>Linux</h3>
              <p>
                Compatible with major distributions including Ubuntu, Fedora, and Debian 
                with access to advanced audio processing APIs
              </p>
              {isLoading ? (
                <DownloadButton href="#" disabled>
                  <FaDownload className="icon" /> Loading...
                </DownloadButton>
              ) : isDownloadAvailable('linux') ? (
                <DownloadButton href={getDownloadUrl('linux')}>
                  <FaDownload className="icon" /> Download for Linux
                </DownloadButton>
              ) : (
                <DownloadButton href="#" disabled title={getBuildMessage('linux')}>
                  <FaDownload className="icon" /> Coming Soon
                </DownloadButton>
              )}
            </PlatformCard>
          </PlatformGrid>
        </DownloadContent>
      </DownloadSection>
      
      {/* Pro Plans Banner Section */}
      <ProPlansBanner>
        <ProPlansContent>
          <ProPlansBadge>Premium Access</ProPlansBadge>
          <ProPlansTitle>Upgrade to Audify AI Pro Plans</ProPlansTitle>
          <ProPlansDescription>
            Unlock the full power of Audify AI with our premium subscription plans.
            Enhanced capabilities, priority processing, and exclusive features.
          </ProPlansDescription>
          <ProPlansButton to="/subscription-plans">
            <FaChevronRight className="icon" /> Explore Pro Plans
          </ProPlansButton>
        </ProPlansContent>
      </ProPlansBanner>
      
      <CTASection>
        <CTATitle>Ready to Transform Your Audio Experience?</CTATitle>
        <CTADescription>
          Access the comprehensive suite of professional audio tools in our AUDIO MASTER, 
          explore the real-time monitoring capabilities, dive deep with Audio Spectrum Decomposition,
          or try our JavaScript-based client-side audio processing with Web Audio API.
        </CTADescription>
        <ActionButtonsContainer style={{ justifyContent: 'center', margin: 0, gap: '1rem', position: 'relative', zIndex: 1 }}>
          <ActionButton to="/merged-audio-processor" $primary>
            Get Started Now
          </ActionButton>
          <ActionButton to="/javascript-processor">
            Try JS Audio Processing
          </ActionButton>
        </ActionButtonsContainer>
      </CTASection>
    </Container>
  );
};

export default HomePage;