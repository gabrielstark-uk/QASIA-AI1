import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styled, { keyframes, css } from 'styled-components';

// Import app version and latest features
import { APP_VERSION, LATEST_FEATURES } from '../App';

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
  FaLaptop
} from 'react-icons/fa';

import { 
  BiSolidCategoryAlt, 
  BiAnalyse 
} from 'react-icons/bi';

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
  padding: 3.5rem 1.5rem;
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
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(255, 45, 85, 0.5);
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;
  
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
  color: var(--primary-color);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  padding: 0.3rem 0.8rem;
  border: 1px solid rgba(255, 59, 48, 0.3);
  border-radius: 50px;
  background: rgba(255, 59, 48, 0.08);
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
    'linear-gradient(90deg, #FF3B30, #FF2D55)' : 
    'rgba(255, 255, 255, 0.1)'};
  color: white;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: ${props => props.$primary ? 'none' : '1px solid rgba(255, 255, 255, 0.3)'};
  box-shadow: ${props => props.$primary ? 
    '0 8px 20px rgba(255, 0, 51, 0.4)' : 
    '0 8px 20px rgba(0, 0, 0, 0.2)'};
  min-width: 240px;
  text-align: center;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: ${props => props.$primary ? 
      '0 12px 25px rgba(255, 0, 51, 0.5)' : 
      '0 12px 25px rgba(0, 0, 0, 0.3)'};
  }
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  z-index: 10;
  background: rgba(0, 0, 0, 0.5);
  padding: 10px 15px;
  border-radius: 20px;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  .icon {
    font-size: 1.5rem;
    color: rgba(255, 255, 255, 0.9);
    animation: ${css`${floatAnimation} 2s infinite ease-in-out`};
  }
  
  span {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.9);
    margin-top: 0.5rem;
    font-weight: 500;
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

const ProfessionalToolsSection = styled.div`
  position: relative;
  margin: 2.5rem 0 4rem;
  padding: 2.5rem 2rem;
  background: linear-gradient(135deg, rgba(15, 15, 25, 0.7) 0%, rgba(30, 30, 45, 0.7) 100%);
  border-radius: 24px;
  overflow: hidden;
  backdrop-filter: blur(10px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 0, 51, 0.15);
  border: 1px solid rgba(255, 51, 102, 0.2);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.08), transparent);
    animation: ${css`${waveAnimation} 6s infinite linear`};
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUwIDAgTDMwMCAxNTAgTDE1MCAzMDAgTDAgMTUwIFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDUxLCAxMDIsIDAuMDgpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=');
    background-size: 150px 150px;
    opacity: 0.5;
    z-index: 0;
  }
`;

const ToolsContainer = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const ToolsRow = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ToolCard = styled.div`
  flex: 1;
  min-width: 280px;
  max-width: 450px;
  background: rgba(20, 20, 30, 0.5);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s ease;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 51, 0.3);
    border-color: rgba(255, 51, 102, 0.3);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #FF3B30, #FF2D55);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
  }
  
  &:hover::before {
    transform: scaleX(1);
  }
`;

const ToolHeader = styled.div`
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const ToolIconWrapper = styled.div`
  font-size: 2rem;
  color: var(--primary-color);
  position: relative;
  width: 56px;
  height: 56px;
  min-width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 51, 102, 0.15);
  transition: all 0.3s ease;
  filter: drop-shadow(0 0 8px rgba(255, 51, 102, 0.3));
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    padding: 2px;
    background: linear-gradient(135deg, #FF3B30, #FF2D55, transparent);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0.7;
    transition: opacity 0.3s ease;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    animation: ${css`${pulseAnimation} 2.5s infinite`};
  }
  
  ${ToolCard}:hover & {
    transform: scale(1.1);
    background: rgba(255, 51, 102, 0.25);
    
    &::before {
      opacity: 1;
    }
  }
`;

const ToolInfo = styled.div`
  flex: 1;
  
  h3 {
    color: var(--primary-color);
    margin-bottom: 0.5rem;
    font-size: 1.4rem;
    transition: color 0.3s ease;
  }
  
  ${ToolCard}:hover & h3 {
    color: #FF2D55;
  }
`;

const ToolContent = styled.div`
  padding: 1.5rem;
  
  p {
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 1.8rem;
    font-size: 0.95rem;
    line-height: 1.6;
  }
`;

const ToolButton = styled(Link)`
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
    background: linear-gradient(90deg, #FF2D55, #FF3B30);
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

const ProPlansBanner = styled.div`
  position: relative;
  text-align: center;
  padding: 2rem;
  margin: 0 0 3rem;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 180, 0, 0.15) 100%);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 180, 0, 0.2);
  border: 1px solid rgba(255, 215, 0, 0.3);
  animation: ${css`${floatAnimation} 8s infinite ease-in-out`};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.1), transparent);
    animation: ${css`${goldWaveAnimation} 6s infinite linear`};
    z-index: 0;
    background-size: 200% 200%;
  }
`;

const ProPlansTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  color: #FFD700;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const ProPlansDescription = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  max-width: 700px;
  margin: 0 auto 1.5rem;
  line-height: 1.6;
  position: relative;
  z-index: 1;
`;

const PricingTiersContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  width: 100%;
  max-width: 900px;
  position: relative;
  z-index: 1;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const PricingTier = styled.div`
  background: rgba(30, 30, 40, 0.8);
  border-radius: 12px;
  padding: 1.5rem;
  width: 100%;
  max-width: 280px;
  text-align: center;
  border: 1px solid ${props => props.$popular ? 'rgba(255, 215, 0, 0.5)' : 'rgba(255, 255, 255, 0.1)'};
  box-shadow: ${props => props.$popular ? '0 8px 20px rgba(0, 0, 0, 0.25), 0 0 15px rgba(255, 215, 0, 0.2)' : '0 8px 20px rgba(0, 0, 0, 0.2)'};
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.$popular ? '0 12px 25px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 215, 0, 0.3)' : '0 12px 25px rgba(0, 0, 0, 0.25)'};
  }
  
  ${props => props.$popular && `
    &::before {
      content: 'MOST POPULAR';
      position: absolute;
      top: -12px;
      left: 50%;
      transform: translateX(-50%);
      background: #FFD700;
      color: #000;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.3rem 1rem;
      border-radius: 20px;
      white-space: nowrap;
    }
  `}
`;

const PricingTierName = styled.h3`
  color: ${props => props.$popular ? '#FFD700' : 'white'};
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
`;

const PricingTierPrice = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.$popular ? '#FFD700' : 'rgba(255, 255, 255, 0.9)'};
  margin-bottom: 1rem;
  
  span {
    font-size: 1rem;
    opacity: 0.7;
  }
`;

const PricingTierFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 1.5rem;
  text-align: left;
  
  li {
    padding: 0.4rem 0;
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    
    &::before {
      content: '✓';
      color: ${props => props.$popular ? '#FFD700' : 'var(--primary-color)'};
      margin-right: 0.5rem;
      font-weight: bold;
    }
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
  background: ${props => props.$disabled ? 
    'linear-gradient(90deg, #888, #666)' : 
    'linear-gradient(90deg, #F5CC7F, #FFD700)'};
  color: ${props => props.$disabled ? '#DDD' : '#222'};
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: ${props => props.$disabled ? 
    '0 4px 10px rgba(100, 100, 100, 0.2)' : 
    '0 4px 15px rgba(255, 215, 0, 0.3)'};
  cursor: ${props => props.$disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.$disabled ? 0.7 : 1};
  
  &:hover {
    transform: ${props => props.$disabled ? 'none' : 'translateY(-3px)'};
    box-shadow: ${props => props.$disabled ? 
      '0 4px 10px rgba(100, 100, 100, 0.2)' : 
      '0 6px 20px rgba(255, 215, 0, 0.4)'};
    background: ${props => props.$disabled ? 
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
          <Subtitle>Cutting-Edge Audio Intelligence Platform</Subtitle>
          <HeroDescription>
            Advanced audio processing platform with professional-grade capabilities for
            audio enhancement, analysis, and transformation.
          </HeroDescription>
          <div style={{ marginBottom: '2rem', width: '100%', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <ActionButton to="/merged-audio-processor" $primary style={{ width: '280px' }}>
                AUDIO MASTER
              </ActionButton>
              <ActionButton to="/merged-monitoring-system" $primary style={{ width: '280px' }}>
                MONITORING SYSTEM
              </ActionButton>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <ActionButton to="/enhanced-audio-splitter" style={{ width: '380px' }}>
                AUDIO SPECTRUM DECOMPOSITION
              </ActionButton>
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
      
      {/* Unified Technology and Professional Tools Section */}
      <div id="features-section" style={{ marginTop: '3rem' }}>
        <ProfessionalToolsSection>
          {/* MLA Section with gold wave */}
          <div style={{ 
            position: 'relative', 
            overflow: 'hidden', 
            marginBottom: '2.5rem',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.7) 0%, rgba(40, 40, 60, 0.7) 100%)',
            padding: '2.5rem 1.5rem 2rem',
            boxShadow: '0 12px 25px rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(255, 215, 0, 0.3)'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.15), transparent)',
              zIndex: 0,
              animation: `${css`${goldWaveAnimation} 8s infinite linear`}`,
              backgroundSize: '200% 200%'
            }}></div>
            
            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
              <h2 style={{ 
                fontSize: '2.5rem', 
                letterSpacing: '0.3em', 
                marginBottom: '0.8rem',
                background: 'linear-gradient(90deg, #E6C87A 0%, #FFD700 30%, #FFF2CC 50%, #FFD700 70%, #E6C87A 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))'
              }}>M L A</h2>
              
              <div style={{ 
                fontSize: '1.1rem', 
                textTransform: 'uppercase', 
                letterSpacing: '1.5px', 
                color: 'rgba(255, 255, 255, 0.95)', 
                textAlign: 'center', 
                marginBottom: '1.5rem',
                fontWeight: '600',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
              }}>
                Multi-Language Architecture
              </div>
              
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.9)', 
                maxWidth: '800px', 
                margin: '0 auto 1.5rem', 
                lineHeight: '1.6',
                fontSize: '1.05rem'
              }}>
                Audify AI incorporates cutting-edge audio processing technology through our sophisticated 
                multi-language architecture, combining specialized programming languages to deliver 
                unparalleled performance across all professional-grade audio tools.
              </p>
            </div>
            
            <TechGrid style={{ marginTop: '2rem' }}>
              <TechItem>
                <h4>Python Backend</h4>
                <p>Flask/Django API layer with ML integration for audio processing</p>
              </TechItem>
              
              <TechItem>
                <h4>C++ Core Processing</h4>
                <p>SIMD-optimized DSP algorithms for performance-critical operations</p>
              </TechItem>
              
              <TechItem>
                <h4>JavaScript</h4>
                <p>Client-side audio processing with Web Audio API and real-time capabilities</p>
              </TechItem>
              
              <TechItem>
                <h4>Java Foundation</h4>
                <p>Enterprise-grade core services with cross-platform compatibility</p>
              </TechItem>
              
              <TechItem>
                <h4>Julia</h4>
                <p>High-performance numerical computing and mathematical audio algorithms</p>
              </TechItem>
              
              <TechItem>
                <h4>R</h4>
                <p>Advanced statistical analysis and data visualization for audio patterns</p>
              </TechItem>
              
              <TechItem>
                <h4>MATLAB</h4>
                <p>Advanced signal processing and algorithm prototyping for audio enhancement</p>
              </TechItem>
              
              <TechItem>
                <h4>Chuck & Faust</h4>
                <p>Real-time audio synthesis and digital signal processing for sound manipulation</p>
              </TechItem>
              
              <TechItem>
                <h4>Kotlin</h4>
                <p>Modern mobile application development with enhanced audio capabilities</p>
              </TechItem>

              <TechItem>
                <h4>Swift</h4>
                <p>High-performance iOS & macOS native audio applications with CoreAudio</p>
              </TechItem>
              
              <TechItem>
                <h4>Rust</h4>
                <p>Memory-safe, high-performance systems programming for audio processing</p>
              </TechItem>
              
              <TechItem>
                <h4>Go</h4>
                <p>Concurrent backend services for scalable audio processing operations</p>
              </TechItem>

              <TechItem>
                <h4>Erlang</h4>
                <p>Fault-tolerant distributed systems for reliable audio processing clusters</p>
              </TechItem>
              
              <TechItem>
                <h4>D</h4>
                <p>Systems programming with high-level abstractions for efficient audio algorithms</p>
              </TechItem>
              
              <TechItem>
                <h4>Haskell</h4>
                <p>Functional programming for advanced audio pattern detection and analysis</p>
              </TechItem>
              
              <TechItem>
                <h4>Hack/HHVM</h4>
                <p>Highly optimized server-side processing for web-based audio applications</p>
              </TechItem>

              <TechItem>
                <h4>Cg/HLSL Shaders</h4>
                <p>GPU-accelerated audio visualization and real-time frequency analysis</p>
              </TechItem>
              
              <TechItem>
                <h4>Electron Desktop</h4>
                <p>Cross-platform desktop application with native performance</p>
              </TechItem>
            </TechGrid>
          </div>
          
          <h2 style={{ 
            fontSize: '2.2rem', 
            color: 'var(--primary-color)', 
            textAlign: 'center', 
            margin: '2rem 0',
            position: 'relative',
            zIndex: 1
          }}>
            Professional Audio Tools
          </h2>
          
          <ToolsContainer>
            <ToolsRow>
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaMicrophone />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>High-Precision Voice Detection</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Detect and amplify distant human voices with exceptional accuracy using 
                    proprietary algorithms optimized for challenging scenarios. Capable of isolating 
                    voices through walls and in high-noise environments.
                  </p>
                  <ToolButton to="/merged-audio-processor">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
              
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <BiSolidCategoryAlt />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>AI Component Separation</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Automatically separate and categorize distinct sound components with 
                    advanced spectrum decomposition. Individually control each isolated sound 
                    for unprecedented audio clarity.
                  </p>
                  <ToolButton to="/merged-audio-processor">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
            </ToolsRow>
            
            <ToolsRow>
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaUserTag />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>Speaker Recognition & Identification</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Identify and tag different speakers in recordings with AI-powered 
                    voice fingerprinting. Create speaker profiles for future identification 
                    and cataloging.
                  </p>
                  <ToolButton to="/merged-audio-processor">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
              
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaRadiation />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>AuraCast Detection Technology</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Proprietary algorithms for detecting and monitoring audio transmitters 
                    with precision location tracking and advanced spectrum analysis for 
                    specialized applications.
                  </p>
                  <ToolButton to="/merged-monitoring-system">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
            </ToolsRow>
            
            <ToolsRow>
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaCube />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>Dolby Atmos Spatial Audio</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Transform regular audio into immersive spatial representations with 
                    professional-grade Dolby Atmos encoding. Create 3D audio experiences 
                    with precise positional sound.
                  </p>
                  <ToolButton to="/merged-audio-processor">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
              
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaRegFileAudio />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>Enhanced Transcription</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Convert distant and unclear speech to text with advanced transcription 
                    algorithms. Supports multiple languages and speaker differentiation 
                    for comprehensive documentation.
                  </p>
                  <ToolButton to="/merged-audio-processor">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
            </ToolsRow>
            
            <h3 style={{ 
              fontSize: '1.8rem', 
              color: 'var(--primary-color)', 
              margin: '3rem 0 1.5rem',
              textAlign: 'center',
              position: 'relative',
              zIndex: 1
            }}>Advanced Processing Capabilities</h3>
            
            <ToolsRow>
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaWaveSquare />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>Spectrum Decomposition</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Precision algorithms that separate audio into distinct component 
                    categories with maximum resolution. Our state-of-the-art technology 
                    allows for unprecedented control over individual sound elements.
                  </p>
                  <ToolButton to="/audio-splitter">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
              
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <BiAnalyse />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>Adaptive Noise Filtering</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Dynamic noise reduction that preserves natural voice characteristics 
                    in challenging conditions. Our adaptive algorithms automatically adjust 
                    based on environmental conditions and audio quality.
                  </p>
                  <ToolButton to="/environmental-sound-removal">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
            </ToolsRow>
            
            <ToolsRow>
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaBroadcastTower />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>Transmitter Triangulation</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    High-precision location detection for AuraCast transmitters with multi-point 
                    analysis. Identify the exact position of audio sources with advanced 
                    spatial algorithm processing.
                  </p>
                  <ToolButton to="/auracast-detector">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
              
              <ToolCard>
                <ToolHeader>
                  <ToolIconWrapper>
                    <FaHeadphones />
                  </ToolIconWrapper>
                  <ToolInfo>
                    <h3>Distant Voice Isolation</h3>
                  </ToolInfo>
                </ToolHeader>
                <ToolContent>
                  <p>
                    Extract clear speech from long-range recordings with cutting-edge enhancement 
                    technology. Specialized algorithms target and amplify distant voices while 
                    preserving natural sound quality.
                  </p>
                  <ToolButton to="/audio-processing">Try Now</ToolButton>
                </ToolContent>
              </ToolCard>
            </ToolsRow>
          </ToolsContainer>
        </ProfessionalToolsSection>
      </div>
      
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
                <DownloadButton href="#" $disabled>
                  <FaDownload className="icon" /> Loading...
                </DownloadButton>
              ) : isDownloadAvailable('windows') ? (
                <DownloadButton href={getDownloadUrl('windows')}>
                  <FaDownload className="icon" /> Download for Windows
                </DownloadButton>
              ) : (
                <DownloadButton href="#" $disabled title={getBuildMessage('windows')}>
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
                <DownloadButton href="#" $disabled>
                  <FaDownload className="icon" /> Loading...
                </DownloadButton>
              ) : isDownloadAvailable('mac') ? (
                <DownloadButton href={getDownloadUrl('mac')}>
                  <FaDownload className="icon" /> Download for macOS
                </DownloadButton>
              ) : (
                <DownloadButton href="#" $disabled title={getBuildMessage('mac')}>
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
                <DownloadButton href="#" $disabled>
                  <FaDownload className="icon" /> Loading...
                </DownloadButton>
              ) : isDownloadAvailable('linux') ? (
                <DownloadButton href={getDownloadUrl('linux')}>
                  <FaDownload className="icon" /> Download for Linux
                </DownloadButton>
              ) : (
                <DownloadButton href="#" $disabled title={getBuildMessage('linux')}>
                  <FaDownload className="icon" /> Coming Soon
                </DownloadButton>
              )}
            </PlatformCard>
          </PlatformGrid>
        </DownloadContent>
      </DownloadSection>
      
      {/* Pro Plans Banner at the bottom */}
      <ProPlansBanner style={{ margin: '3rem 0' }}>
        <ProPlansTitle>UNLOCK PREMIUM FEATURES</ProPlansTitle>
        <ProPlansDescription>
          Choose the plan that suits your needs and unlock the full potential of Audify AI's professional audio tools
        </ProPlansDescription>
        
        <PricingTiersContainer>
          <PricingTier>
            <PricingTierName>Basic</PricingTierName>
            <PricingTierPrice>£9.99 <span>/ month</span></PricingTierPrice>
            <PricingTierFeatures>
              <li>Voice Enhancement</li>
              <li>Basic Audio Processing</li>
              <li>Simple Transcription</li>
              <li>3-Day Free Trial</li>
            </PricingTierFeatures>
            <ActionButton to="/subscription-plans" style={{ width: '100%' }}>
              Get Started
            </ActionButton>
          </PricingTier>

          <PricingTier $popular>
            <PricingTierName $popular>Pro</PricingTierName>
            <PricingTierPrice $popular>£19.99 <span>/ month</span></PricingTierPrice>
            <PricingTierFeatures $popular>
              <li>All Basic Features</li>
              <li>Advanced Audio Processing</li>
              <li>Spatial Audio</li>
              <li>Speaker Recognition</li>
              <li>AuraCast Detection</li>
              <li>3-Day Free Trial</li>
            </PricingTierFeatures>
            <ActionButton to="/subscription-plans" $primary style={{ width: '100%' }}>
              Select Pro
            </ActionButton>
          </PricingTier>

          <PricingTier>
            <PricingTierName>Ultimate</PricingTierName>
            <PricingTierPrice>£29.99 <span>/ month</span></PricingTierPrice>
            <PricingTierFeatures>
              <li>All Pro Features</li>
              <li>AuraCast Blocker</li>
              <li>Audio Restoration Suite</li>
              <li>Environmental Sound Removal</li>
              <li>Unlimited Processing</li>
              <li>3-Day Free Trial</li>
            </PricingTierFeatures>
            <ActionButton to="/subscription-plans" style={{ width: '100%' }}>
              Go Ultimate
            </ActionButton>
          </PricingTier>
        </PricingTiersContainer>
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