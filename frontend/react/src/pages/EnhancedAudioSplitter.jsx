import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { v4 as uuidv4 } from 'uuid';
import { audioApi } from '../api/audioApi';
import { 
  FaWaveSquare, 
  FaFileAudio, 
  FaUpload, 
  FaMusic, 
  FaVolumeUp, 
  FaMicrophone, 
  FaDownload,
  FaRegFileAudio,
  FaCog,
  FaRandom,
  FaExclamationTriangle
} from 'react-icons/fa';
import { BiAnalyse, BiCategoryAlt } from 'react-icons/bi';
import { AnimatedAudioVisualizer, useAudio } from '../components/AudioEffects';

// Animation keyframes
const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 59, 48, 0.7);
    transform: scale(1);
  }
  50% {
    box-shadow: 0 0 0 12px rgba(255, 59, 48, 0.2);
    transform: scale(1.05);
  }
  70% {
    box-shadow: 0 0 0 18px rgba(255, 59, 48, 0);
    transform: scale(1.02);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 59, 48, 0);
    transform: scale(1);
  }
`;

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

const progressAnimation = keyframes`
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

const waveAnimation = keyframes`
  0% {
    transform: translateX(-100%) scaleY(1);
    opacity: 0.7;
  }
  50% {
    transform: translateX(0%) scaleY(1.1);
    opacity: 1;
  }
  100% {
    transform: translateX(100%) scaleY(1);
    opacity: 0.7;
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

// Styled Components
const Container = styled.div`
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: var(--container-padding);
`;

const PageHeader = styled.div`
  text-align: center;
  padding: 3rem 2rem 2.5rem;
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.95) 0%, rgba(30, 30, 45, 0.95) 100%);
  border-radius: var(--border-radius-lg);
  margin-bottom: 2.5rem;
  backdrop-filter: var(--blur-backdrop);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 0, 51, 0.3);
  border: 1px solid rgba(255, 51, 102, 0.3);
  position: relative;
  overflow: hidden;
  animation: ${css`${floatAnimation} 5s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.1), transparent);
    animation: ${css`${waveAnimation} 3s infinite linear`};
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #FF3B30, #FF2D55);
  }
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 0.8rem;
  background: var(--gradient-secondary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: var(--shadow-text);
  font-weight: 800;
  
  @media (max-width: 768px) {
    font-size: 2.4rem;
  }
`;

const Subtitle = styled.h2`
  font-weight: 500;
  color: var(--medium-text);
  margin-bottom: 1rem;
  font-size: 1.4rem;
`;

const TechBadge = styled.div`
  display: inline-block;
  background: rgba(255, 59, 48, 0.15);
  color: var(--dark-text);
  padding: 0.5rem 1.2rem;
  border-radius: var(--border-radius-pill);
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 0.5rem;
  border: 1px solid rgba(255, 59, 48, 0.3);
  box-shadow: 0 4px 12px rgba(255, 59, 48, 0.15);
  animation: ${css`${pulseAnimation} 3s infinite`};
`;

const SectionTitle = styled.h2`
  margin: 2rem 0 1.5rem;
  font-size: 1.8rem;
  color: var(--primary-color);
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 60%;
    height: 3px;
    background: var(--gradient-primary);
    border-radius: 3px;
  }
`;

const Card = styled.div`
  background: var(--gradient-card);
  backdrop-filter: var(--blur-backdrop);
  border-radius: var(--border-radius-lg);
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  transition: var(--transition-medium);
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 20px rgba(0, 0, 0, 0.2), 0 0 15px rgba(255, 0, 51, 0.2);
    border-color: rgba(255, 51, 102, 0.5);
  }
  
  &::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 59, 48, 0.03), transparent);
    top: 0;
    left: 0;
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
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

const MethodCard = styled.div`
  background: ${props => props.$selected ? 'linear-gradient(135deg, rgba(255,59,48,0.15) 0%, rgba(255,45,85,0.15) 100%)' : 'var(--card-bg)'};
  border-radius: var(--border-radius-md);
  padding: 1.5rem;
  box-shadow: ${props => props.$selected ? 'var(--shadow-md), 0 0 15px rgba(255, 59, 48, 0.3)' : 'var(--shadow-sm)'};
  transition: var(--transition-medium);
  cursor: pointer;
  border: 1px solid ${props => props.$selected ? 'var(--primary-color)' : 'var(--border-light)'};
  ${props => props.$selected ? css`animation: ${css`${pulseAnimation} 2.5s infinite`};` : css`animation: ${css`${fadeIn} 0.3s ease-out`};`}
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-md);
    border-color: ${props => props.$selected ? 'var(--primary-color)' : 'rgba(255, 59, 48, 0.3)'};
  }
  
  ${props => props.$selected && `
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: var(--gradient-primary);
    }
    
    &::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.08), transparent);
      ${css`animation: ${css`${waveMovement} 3s infinite linear`};`}
      z-index: 0;
    }
  `}
`;

const MethodIcon = styled.div`
  font-size: 2rem;
  color: ${props => props.$selected ? 'var(--primary-color)' : 'var(--medium-text)'};
  margin-bottom: 1rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.$selected ? 'rgba(255, 59, 48, 0.1)' : 'rgba(255, 255, 255, 0.05)'};
  border-radius: 50%;
  transition: var(--transition-medium);
  z-index: 1;
  position: relative;
  
  ${props => props.$selected && `
    animation: ${css`${pulseAnimation} 2s infinite`};
  `}
`;

const MethodTitle = styled.h3`
  margin-bottom: 0.8rem;
  color: ${props => props.$selected ? 'var(--primary-color)' : 'var(--dark-text)'};
  font-size: 1.3rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 0.95rem;
  position: relative;
  z-index: 1;
`;

const MethodDescription = styled.p`
  color: var(--medium-text);
  font-size: 0.95rem;
  line-height: 1.5;
`;

const UploadArea = styled.div`
  border: 2px dashed ${props => props.$isDragOver ? 'var(--primary-color)' : 'var(--border-color)'};
  border-radius: var(--border-radius-lg);
  padding: 3rem 2rem;
  text-align: center;
  margin-bottom: 2rem;
  transition: var(--transition-medium);
  background: ${props => props.$isDragOver ? 'rgba(255, 59, 48, 0.05)' : 'transparent'};
  position: relative;
  overflow: hidden;
  animation: ${css`${floatAnimation} 6s infinite ease-in-out`};
  
  &:hover {
    border-color: var(--primary-color);
    background: rgba(255, 59, 48, 0.05);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2), 0 0 15px rgba(255, 0, 51, 0.2);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.05), transparent);
    animation: ${css`${waveAnimation} 3s infinite linear`};
    z-index: 0;
  }
`;

const UploadIcon = styled.div`
  font-size: 3rem;
  color: var(--medium-text);
  margin-bottom: 1.5rem;
  transition: var(--transition-medium);
  
  ${UploadArea}:hover & {
    color: var(--primary-color);
    transform: scale(1.1);
  }
`;

const UploadText = styled.div`
  margin-bottom: 1.5rem;
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: var(--dark-text);
  }
  
  p {
    color: var(--medium-text);
    font-size: 1rem;
  }
`;

const Button = styled.button`
  background: ${props => props.$secondary ? 'transparent' : 'var(--gradient-primary)'};
  color: ${props => props.$secondary ? 'var(--primary-color)' : 'white'};
  border: ${props => props.$secondary ? '1px solid var(--primary-color)' : 'none'};
  border-radius: var(--border-radius-pill);
  padding: 0.8rem 1.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition-medium);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: ${props => props.$secondary ? '0 0 10px rgba(255, 59, 48, 0.1)' : 'var(--shadow-sm)'};
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: ${props => props.$secondary ? '0 0 15px rgba(255, 59, 48, 0.2)' : 'var(--shadow-md)'};
  }
  
  &:active {
    transform: translateY(-1px);
  }
  
  &:disabled {
    background: ${props => props.$secondary ? 'transparent' : '#6c6c6c'};
    border-color: #6c6c6c;
    color: ${props => props.$secondary ? '#6c6c6c' : 'rgba(255, 255, 255, 0.7)'};
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  svg {
    font-size: 1.1rem;
  }
`;

const ProcessingContainer = styled.div`
  margin: 2rem 0;
  animation: ${css`${fadeIn} 0.5s ease-out`};
`;

const ProgressBarContainer = styled.div`
  margin: 1.5rem 0;
`;

const ProgressBar = styled.div`
  height: 8px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2) inset;
  margin-bottom: 0.5rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: ${props => props.$progress === 100
    ? 'var(--gradient-primary)'
    : 'linear-gradient(90deg, var(--primary-color), var(--accent-color), var(--primary-color))'};
  width: ${props => props.$progress}%;
  transition: width 0.3s ease;
  background-size: 200% 100%;
  animation: ${props => props.$progress < 100 ? progressAnimation : 'none' ? css`${progressAnimation} 2s linear infinite` : 'none'};
`;

const ProgressText = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: var(--medium-text);
`;

const SettingsPanel = styled.div`
  margin: 2rem 0;
  background: rgba(20, 20, 30, 0.6);
  padding: 1.5rem;
  border-radius: var(--border-radius-md);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  animation: ${css`${fadeIn} 0.3s ease-out`};
  
  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.3rem;
    margin-bottom: 1.5rem;
    color: var(--dark-text);
    
    svg {
      color: var(--primary-color);
    }
  }
`;

const SettingRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.2rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SettingLabel = styled.label`
  min-width: 180px;
  color: var(--dark-text);
  font-weight: 500;
`;

const Slider = styled.input`
  flex: 1;
  margin: 0 1rem;
  -webkit-appearance: none;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  outline: none;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2) inset;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--primary-color);
    border: 2px solid rgba(255, 255, 255, 0.8);
    cursor: pointer;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  }
  
  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--primary-color);
    border: 2px solid rgba(255, 255, 255, 0.8);
    cursor: pointer;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  }
`;

const SliderValue = styled.span`
  min-width: 50px;
  text-align: right;
  font-weight: 600;
  color: var(--primary-color);
`;

const ComponentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const ComponentCard = styled.div`
  background: var(--gradient-card);
  border-radius: var(--border-radius-md);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  transition: var(--transition-medium);
  border: 1px solid var(--border-light);
  animation: ${css`${fadeIn} 0.5s ease-out`};
  position: relative;
  overflow: hidden;
  backdrop-filter: var(--blur-backdrop);
  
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
  
  h4 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    color: var(--dark-text);
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 0.95rem;
    font-weight: 600;
    position: relative;
    z-index: 1;
    
    svg {
      color: var(--primary-color);
      transition: transform 0.3s ease;
      filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.2));
    }
  }
  
  &:hover h4 svg {
    transform: scale(1.2);
    animation: ${css`${pulseAnimation} 2s infinite`};
  }
  
  &:nth-child(odd) {
    animation-delay: 0.2s;
  }
  
  &:nth-child(even) {
    animation-delay: 0.4s;
  }
`;

const ComponentCategory = styled.div`
  display: inline-block;
  background: rgba(255, 59, 48, 0.1);
  color: var(--primary-color);
  padding: 0.3rem 0.8rem;
  border-radius: var(--border-radius-pill);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const AudioPlayer = styled.audio`
  width: 100%;
  margin: 0.5rem 0;
  
  &::-webkit-media-controls-panel {
    background: rgba(20, 20, 30, 0.8);
  }
  
  &::-webkit-media-controls-play-button {
    background-color: var(--primary-color);
    border-radius: 50%;
  }
  
  &::-webkit-media-controls-current-time-display,
  &::-webkit-media-controls-time-remaining-display {
    color: var(--dark-text);
  }
`;

const waveMovement = keyframes`
  0% {
    transform: translateX(0) scaleY(1);
    opacity: 0.8;
  }
  50% {
    transform: translateX(-50px) scaleY(1.2);
    opacity: 1;
  }
  100% {
    transform: translateX(-100px) scaleY(1);
    opacity: 0.8;
  }
`;

const pulseWave = keyframes`
  0% {
    transform: scaleY(1);
    opacity: 0.7;
  }
  50% {
    transform: scaleY(1.3);
    opacity: 1;
  }
  100% {
    transform: scaleY(1);
    opacity: 0.7;
  }
`;

const WaveformVisualization = styled.div`
  height: 60px;
  background: linear-gradient(180deg, rgba(255, 59, 48, 0.2) 0%, rgba(255, 45, 85, 0.05) 100%);
  border-radius: var(--border-radius-sm);
  margin: 0.5rem 0 1rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 200%;
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,30 Q5,40 10,25 T20,30 T30,20 T40,30 T50,15 T60,30 T70,25 T80,30 T90,20 T100,30' stroke='rgba(255,59,48,0.6)' fill='none' stroke-width='2.5'/%3E%3C/svg%3E");
    background-repeat: repeat-x;
    background-size: 100px 100%;
    animation: ${css`${waveMovement} 8s linear infinite`};
    transform-origin: center;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 33%;
    width: 200%;
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,30 Q10,15 20,30 T40,20 T60,30 T80,20 T100,30' stroke='rgba(255,59,48,0.4)' fill='none' stroke-width='1.8'/%3E%3C/svg%3E");
    background-repeat: repeat-x;
    background-size: 120px 100%;
    animation: ${css`${waveMovement} 12s linear infinite`};
    opacity: 0.7;
    mix-blend-mode: overlay;
    transform-origin: center;
    filter: drop-shadow(0 0 3px rgba(255, 59, 48, 0.5));
  }
  
  ${ComponentCard}:hover & {
    &::before {
      animation: ${css`${waveMovement} 5s linear infinite, ${pulseWave} 2s ease-in-out infinite`};
    }
    
    &::after {
      animation: ${css`${waveMovement} 7s linear infinite reverse, ${pulseWave} 3s ease-in-out infinite`};
    }
  }
`;

const DownloadButton = styled(Button)`
  width: 100%;
  margin-top: 0.5rem;
  justify-content: center;
`;

const AudioFileInfo = styled.div`
  background: rgba(20, 20, 30, 0.4);
  padding: 1rem;
  border-radius: var(--border-radius-md);
  margin: 1.5rem 0;
  border: 1px solid var(--border-light);
  
  h4 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.1rem;
    margin-bottom: 1rem;
    color: var(--dark-text);
    
    svg {
      color: var(--primary-color);
    }
  }
  
  ul {
    list-style: none;
    padding: 0;
    
    li {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      
      span:first-child {
        color: var(--medium-text);
      }
      
      span:last-child {
        color: var(--dark-text);
        font-weight: 500;
      }
    }
  }
`;

const TabGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--border-light);
  padding-bottom: 1px;
`;

const Tab = styled.button`
  padding: 0.8rem 1.5rem;
  background: ${props => props.$active ? 'var(--gradient-primary)' : 'rgba(255, 255, 255, 0.05)'};
  color: ${props => props.$active ? 'white' : 'var(--medium-text)'};
  border: none;
  cursor: pointer;
  border-radius: 8px 8px 0 0;
  font-weight: ${props => props.$active ? '600' : '400'};
  transition: var(--transition-medium);
  
  &:hover {
    background: ${props => props.$active ? 'var(--gradient-primary)' : 'rgba(255, 255, 255, 0.1)'};
    color: ${props => props.$active ? 'white' : 'var(--dark-text)'};
  }
`;

const AdvancedTechSection = styled.div`
  padding: 2.5rem;
  background: linear-gradient(135deg, rgba(20, 20, 30, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: var(--border-radius-lg);
  margin: 3rem 0 2rem;
  box-shadow: var(--shadow-md);
  border: 1px solid rgba(255, 59, 48, 0.2);
  position: relative;
  overflow: hidden;
  animation: ${css`${floatAnimation} 5s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.12), transparent);
    animation: ${css`${waveAnimation} 5s infinite linear`};
    z-index: 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: var(--gradient-primary);
    z-index: 1;
    animation: ${css`${pulseAnimation} 3s infinite`};
  }
  
  h3 {
    color: var(--primary-color);
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    position: relative;
    z-index: 2;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-size: 1.4rem;
    text-shadow: 0 0 10px rgba(255, 59, 48, 0.5);
  }
  
  p {
    color: var(--medium-text);
    line-height: 1.6;
    font-size: 1.05rem;
    margin-bottom: 1.5rem;
    position: relative;
    z-index: 2;
  }
  
  ul {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
    position: relative;
    z-index: 2;
    
    li {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      transition: var(--transition-medium);
      
      &:hover {
        transform: translateY(-5px);
      }
      
      .icon {
        font-size: 1.3rem;
        color: var(--primary-color);
        min-width: 24px;
        margin-top: 0.2rem;
        animation: ${css`${pulseAnimation} 3s infinite`};
      }
      
      .content {
        h5 {
          font-size: 1.1rem;
          color: var(--dark-text);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.9rem;
        }
        
        p {
          font-size: 0.95rem;
          color: var(--medium-text);
          margin-bottom: 0;
        }
      }
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  
  svg {
    font-size: 3rem;
    color: var(--medium-text);
    margin-bottom: 1.5rem;
  }
  
  h3 {
    font-size: 1.5rem;
    color: var(--dark-text);
    margin-bottom: 1rem;
  }
  
  p {
    color: var(--medium-text);
    max-width: 500px;
    margin: 0 auto 1.5rem;
    line-height: 1.6;
  }
`;

// Main Component
const EnhancedAudioSplitter = () => {
  // State
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadedFileDetails, setUploadedFileDetails] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [methodSettings, setMethodSettings] = useState({});
  const [components, setComponents] = useState([]);
  const [activeTab, setActiveTab] = useState('basic');
  const [isDragOver, setIsDragOver] = useState(false);
  
  const fileInputRef = useRef(null);
  
  // Effect to simulate progress
  useEffect(() => {
    let progressInterval;
    
    if (isProcessing) {
      progressInterval = setInterval(() => {
        setProgress(prevProgress => {
          const newProgress = prevProgress + (Math.random() * 5);
          if (newProgress >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return newProgress;
        });
      }, 300);
    }
    
    return () => {
      if (progressInterval) clearInterval(progressInterval);
    };
  }, [isProcessing]);
  
  // Reset settings when method changes
  useEffect(() => {
    // Default settings for each method
    if (selectedMethod) {
      switch(selectedMethod) {
        case 'stereo':
          setMethodSettings({});
          break;
        case 'frequency':
          setMethodSettings({ bands: 3 });
          break;
        case 'voice_background':
          setMethodSettings({});
          break;
        case 'stems':
          setMethodSettings({});
          break;
        case 'ai_noise':
          setMethodSettings({ 
            sensitivity: 0.7,
            num_components: 3 
          });
          break;
        case 'military_grade':
          setMethodSettings({
            max_components: 12,
            sensitivity: 0.95,
            detection_mode: "enhanced"
          });
          break;
        case 'distant_voice':
          setMethodSettings({
            enhancement_level: 3
          });
          break;
        case 'harmonic_percussive':
          setMethodSettings({ 
            margin: 1.0,
            power: 2.0 
          });
          break;
        case 'beat_detection':
          setMethodSettings({ 
            tempo_min: 60,
            tempo_max: 180 
          });
          break;
        case 'vocal_isolation':
          setMethodSettings({ margin: 3.0 });
          break;
        default:
          setMethodSettings({});
      }
    }
  }, [selectedMethod]);
  
  // Methods definitions
  const methodsBasic = [
    {
      id: 'stereo',
      title: 'Stereo to Mono',
      description: 'Split stereo audio into left and right channels.',
      icon: <FaRandom />
    },
    {
      id: 'frequency',
      title: 'Frequency Bands',
      description: 'Separate audio into low, mid, and high frequency bands.',
      icon: <FaWaveSquare />
    },
    {
      id: 'voice_background',
      title: 'Voice & Background',
      description: 'Isolate voice from background sounds using advanced detection.',
      icon: <FaMicrophone />
    },
    {
      id: 'stems',
      title: 'Audio Stems',
      description: 'Split audio into stems (voice, bass, drums, other).',
      icon: <FaMusic />
    },
    {
      id: 'ai_noise',
      title: 'AI Noise Separator',
      description: 'Use AI to identify and separate different sound components.',
      icon: <BiAnalyse />
    }
  ];
  
  const methodsMilitary = [
    {
      id: 'military_grade',
      title: 'Advanced Processing Decomposition',
      description: 'Unprecedented spectrum decomposition into 12+ categorized components with maximum clarity.',
      icon: <BiCategoryAlt />
    },
    {
      id: 'distant_voice',
      title: 'Distant Voice Isolation',
      description: 'Extract and enhance extremely distant voices using state-of-the-art algorithms.',
      icon: <FaMicrophone />
    }
  ];
  
  const methodsAdvanced = [
    {
      id: 'harmonic_percussive',
      title: 'Harmonic-Percussive',
      description: 'Separate harmonic content (tonal sounds) from percussive elements.',
      icon: <FaMusic />
    },
    {
      id: 'beat_detection',
      title: 'Beat Detection',
      description: 'Detect beats and split audio into beat-aligned segments.',
      icon: <FaWaveSquare />
    },
    {
      id: 'vocal_isolation',
      title: 'Vocal Isolation',
      description: 'Extract vocals from a mix using advanced spectral filtering.',
      icon: <FaMicrophone />
    }
  ];
  
  // Handlers
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      
      // Get and set file details
      setUploadedFileDetails({
        name: file.name,
        size: formatFileSize(file.size),
        type: file.type,
        lastModified: new Date(file.lastModified).toLocaleString()
      });
      
      // Generate a new session ID
      const newSessionId = uuidv4();
      setSessionId(newSessionId);
    }
  };
  
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  
  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setUploadedFile(file);
      
      // Get and set file details
      setUploadedFileDetails({
        name: file.name,
        size: formatFileSize(file.size),
        type: file.type,
        lastModified: new Date(file.lastModified).toLocaleString()
      });
      
      // Generate a new session ID
      const newSessionId = uuidv4();
      setSessionId(newSessionId);
    }
  };
  
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };
  
  const handleSettingChange = (key, value) => {
    setMethodSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };
  
  const uploadFile = async () => {
    if (!uploadedFile || !sessionId) return;
    
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', uploadedFile);
    formData.append('session_id', sessionId);
    
    try {
      // Upload the file
      await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      
      setIsUploading(false);
      return true;
    } catch (error) {
      console.error('Error uploading file:', error);
      setIsUploading(false);
      return false;
    }
  };
  
  const processAudio = async () => {
    if (!selectedMethod || !uploadedFile) return;
    
    setIsProcessing(true);
    setProgress(0);
    
    try {
      // First upload the file
      const uploadSuccess = await uploadFile();
      if (!uploadSuccess) {
        throw new Error("Failed to upload file");
      }
      
      // Then process the audio based on the selected method
      let result;
      
      // Call the appropriate API endpoint based on the method
      if (selectedMethod === 'military_grade') {
        const formData = new FormData();
        formData.append('file', uploadedFile);
        formData.append('max_components', methodSettings.max_components);
        formData.append('sensitivity', methodSettings.sensitivity);
        formData.append('detection_mode', methodSettings.detection_mode);
        
        const response = await fetch('/api/audio/military-grade-decomposition', {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}`);
        }
        
        result = await response.json();
        
        // Process components and categories
        const processedComponents = [];
        
        for (const [name, path] of Object.entries(result.components)) {
          processedComponents.push({
            id: name,
            name: name.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
            url: path,
            category: result.categories[name] || 'UNDEFINED'
          });
        }
        
        setComponents(processedComponents);
      } 
      else if (selectedMethod === 'distant_voice') {
        const formData = new FormData();
        formData.append('file', uploadedFile);
        formData.append('enhancement_level', methodSettings.enhancement_level);
        
        const response = await fetch('/api/audio/distant-voice-isolation', {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}`);
        }
        
        result = await response.json();
        
        // Create a component for the isolated voice
        setComponents([{
          id: 'isolated_voice',
          name: 'Isolated Voice',
          url: result.isolated_voice_file,
          category: 'VOICE'
        }]);
      }
      else {
        // Regular audio splitting (for demo)
        result = await audioApi.splitAudio({
          session_id: sessionId,
          method: selectedMethod,
          ...methodSettings
        });
        
        // Convert API response to component format
        setComponents(result.components.map(component => ({
          id: component,
          name: component.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
          url: audioApi.getSplitComponentUrl(sessionId, component),
          category: 'STANDARD'
        })));
      }
      
      // Complete progress
      setProgress(100);
      
      // Finish processing after a delay
      setTimeout(() => {
        setIsProcessing(false);
      }, 500);
      
    } catch (error) {
      console.error('Error processing audio:', error);
      setIsProcessing(false);
      setProgress(0);
    }
  };
  
  // Render settings based on selected method
  const renderSettings = () => {
    if (!selectedMethod) return null;
    
    switch(selectedMethod) {
      case 'military_grade':
        return (
          <SettingsPanel>
            <h3><FaCog /> Advanced Processing Settings</h3>
            <SettingRow>
              <SettingLabel>Max Components:</SettingLabel>
              <Slider 
                type="range" 
                min="6" 
                max="18" 
                step="1" 
                value={methodSettings.max_components} 
                onChange={e => handleSettingChange('max_components', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.max_components}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Sensitivity:</SettingLabel>
              <Slider 
                type="range" 
                min="0.7" 
                max="1.0" 
                step="0.01" 
                value={methodSettings.sensitivity} 
                onChange={e => handleSettingChange('sensitivity', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.sensitivity.toFixed(2)}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Detection Mode:</SettingLabel>
              <select 
                value={methodSettings.detection_mode}
                onChange={e => handleSettingChange('detection_mode', e.target.value)}
                style={{ 
                  flex: 1, 
                  margin: '0 1rem',
                  padding: '0.5rem',
                  background: 'rgba(20, 20, 30, 0.6)',
                  color: 'var(--dark-text)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--border-radius-sm)'
                }}
              >
                <option value="standard">Standard</option>
                <option value="enhanced">Enhanced</option>
                <option value="maximum">Maximum</option>
                <option value="ultra">Ultra (Experimental)</option>
              </select>
              <div style={{ minWidth: '50px' }}></div>
            </SettingRow>
          </SettingsPanel>
        );
      
      case 'distant_voice':
        return (
          <SettingsPanel>
            <h3><FaCog /> Distant Voice Isolation Settings</h3>
            <SettingRow>
              <SettingLabel>Enhancement Level:</SettingLabel>
              <Slider 
                type="range" 
                min="1" 
                max="5" 
                step="1" 
                value={methodSettings.enhancement_level} 
                onChange={e => handleSettingChange('enhancement_level', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.enhancement_level}</SliderValue>
            </SettingRow>
            <div style={{ 
              background: 'rgba(255, 59, 48, 0.1)', 
              padding: '1rem', 
              borderRadius: 'var(--border-radius-sm)',
              marginTop: '1rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.8rem'
            }}>
              <FaExclamationTriangle style={{ color: 'var(--primary-color)', marginTop: '0.2rem' }} />
              <p style={{ color: 'var(--medium-text)', margin: 0, fontSize: '0.9rem', lineHeight: '1.5' }}>
                Higher enhancement levels may introduce artifacts but can extract extremely distant 
                or faint voices that would otherwise be inaudible.
              </p>
            </div>
          </SettingsPanel>
        );
        
      case 'ai_noise':
        return (
          <SettingsPanel>
            <h3><FaCog /> AI Noise Separator Settings</h3>
            <SettingRow>
              <SettingLabel>Sensitivity:</SettingLabel>
              <Slider 
                type="range" 
                min="0.1" 
                max="1.0" 
                step="0.1" 
                value={methodSettings.sensitivity} 
                onChange={e => handleSettingChange('sensitivity', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.sensitivity.toFixed(1)}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Components:</SettingLabel>
              <Slider 
                type="range" 
                min="2" 
                max="5" 
                step="1" 
                value={methodSettings.num_components} 
                onChange={e => handleSettingChange('num_components', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.num_components}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      case 'harmonic_percussive':
        return (
          <SettingsPanel>
            <h3><FaCog /> Harmonic-Percussive Separation Settings</h3>
            <SettingRow>
              <SettingLabel>Separation Margin:</SettingLabel>
              <Slider 
                type="range" 
                min="0.5" 
                max="3.0" 
                step="0.1" 
                value={methodSettings.margin} 
                onChange={e => handleSettingChange('margin', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.margin.toFixed(1)}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Power Factor:</SettingLabel>
              <Slider 
                type="range" 
                min="1.0" 
                max="3.0" 
                step="0.1" 
                value={methodSettings.power} 
                onChange={e => handleSettingChange('power', parseFloat(e.target.value))}
              />
              <SliderValue>{methodSettings.power.toFixed(1)}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      case 'beat_detection':
        return (
          <SettingsPanel>
            <h3><FaCog /> Beat Detection Settings</h3>
            <SettingRow>
              <SettingLabel>Min Tempo (BPM):</SettingLabel>
              <Slider 
                type="range" 
                min="40" 
                max="120" 
                step="1" 
                value={methodSettings.tempo_min} 
                onChange={e => handleSettingChange('tempo_min', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.tempo_min}</SliderValue>
            </SettingRow>
            <SettingRow>
              <SettingLabel>Max Tempo (BPM):</SettingLabel>
              <Slider 
                type="range" 
                min="121" 
                max="240" 
                step="1" 
                value={methodSettings.tempo_max} 
                onChange={e => handleSettingChange('tempo_max', parseInt(e.target.value))}
              />
              <SliderValue>{methodSettings.tempo_max}</SliderValue>
            </SettingRow>
          </SettingsPanel>
        );
        
      default:
        return null;
    }
  };
  
  // Render UI
  return (
    <Container>
      <PageHeader>
        <Title>Audio Spectrum Decomposition</Title>
        <Subtitle>Separate audio into distinct components with unprecedented technology for voice enhancement, audio splitting, transcription and spatial audio</Subtitle>
        <TechBadge>Unprecedented Technology</TechBadge>
      </PageHeader>
      
      <Card>
        <SectionTitle>Upload Audio</SectionTitle>
        <UploadArea 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          $isDragOver={isDragOver}
        >
          <UploadIcon>
            <FaFileAudio />
          </UploadIcon>
          <UploadText>
            <h3>Upload Audio File</h3>
            <p>Drag & drop your audio file here or click to browse</p>
          </UploadText>
          <Button onClick={handleUploadClick}>
            <FaUpload /> Browse Files
          </Button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange}
            accept="audio/*,video/*"
            style={{ display: 'none' }}
          />
        </UploadArea>
        
        {uploadedFileDetails && (
          <AudioFileInfo>
            <h4><FaRegFileAudio /> File Information</h4>
            <ul>
              <li>
                <span>Name:</span>
                <span>{uploadedFileDetails.name}</span>
              </li>
              <li>
                <span>Size:</span>
                <span>{uploadedFileDetails.size}</span>
              </li>
              <li>
                <span>Type:</span>
                <span>{uploadedFileDetails.type}</span>
              </li>
              <li>
                <span>Last Modified:</span>
                <span>{uploadedFileDetails.lastModified}</span>
              </li>
            </ul>
          </AudioFileInfo>
        )}
      </Card>
      
      <Card>
        <SectionTitle>Select Splitting Method</SectionTitle>
        
        <TabGroup>
          <Tab 
            $active={activeTab === 'military'} 
            onClick={() => setActiveTab('military')}
          >
            Advanced Processing
          </Tab>
          <Tab 
            $active={activeTab === 'basic'} 
            onClick={() => setActiveTab('basic')}
          >
            Basic Methods
          </Tab>
          <Tab 
            $active={activeTab === 'advanced'} 
            onClick={() => setActiveTab('advanced')}
          >
            Advanced Methods
          </Tab>
        </TabGroup>
        
        {activeTab === 'military' && (
          <Grid>
            {methodsMilitary.map(method => (
              <MethodCard 
                key={method.id}
                $selected={selectedMethod === method.id}
                onClick={() => setSelectedMethod(method.id)}
              >
                <MethodIcon $selected={selectedMethod === method.id}>
                  {method.icon}
                </MethodIcon>
                <MethodTitle $selected={selectedMethod === method.id}>
                  {method.title}
                </MethodTitle>
                <MethodDescription>
                  {method.description}
                </MethodDescription>
              </MethodCard>
            ))}
          </Grid>
        )}
        
        {activeTab === 'basic' && (
          <Grid>
            {methodsBasic.map(method => (
              <MethodCard 
                key={method.id}
                $selected={selectedMethod === method.id}
                onClick={() => setSelectedMethod(method.id)}
              >
                <MethodIcon $selected={selectedMethod === method.id}>
                  {method.icon}
                </MethodIcon>
                <MethodTitle $selected={selectedMethod === method.id}>
                  {method.title}
                </MethodTitle>
                <MethodDescription>
                  {method.description}
                </MethodDescription>
              </MethodCard>
            ))}
          </Grid>
        )}
        
        {activeTab === 'advanced' && (
          <Grid>
            {methodsAdvanced.map(method => (
              <MethodCard 
                key={method.id}
                $selected={selectedMethod === method.id}
                onClick={() => setSelectedMethod(method.id)}
              >
                <MethodIcon $selected={selectedMethod === method.id}>
                  {method.icon}
                </MethodIcon>
                <MethodTitle $selected={selectedMethod === method.id}>
                  {method.title}
                </MethodTitle>
                <MethodDescription>
                  {method.description}
                </MethodDescription>
              </MethodCard>
            ))}
          </Grid>
        )}
        
        {renderSettings()}
        
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Button 
            onClick={processAudio}
            disabled={!selectedMethod || !uploadedFile || isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Process Audio'}
          </Button>
        </div>
        
        {isProcessing && (
          <ProcessingContainer>
            <h3 style={{ marginBottom: '1rem', color: 'var(--dark-text)' }}>Processing Audio</h3>
            <ProgressBarContainer>
              <ProgressBar>
                <ProgressFill $progress={progress} />
              </ProgressBar>
              <ProgressText>
                <span>{progress.toFixed(0)}% Complete</span>
                <span>{selectedMethod === 'military_grade' ? 'Advanced Sound Decomposition' : 'Processing Audio'}</span>
              </ProgressText>
            </ProgressBarContainer>
          </ProcessingContainer>
        )}
      </Card>
      
      {components.length > 0 && (
        <Card>
          <SectionTitle>Audio Components</SectionTitle>
          <p style={{ marginBottom: '1.5rem', color: 'var(--medium-text)' }}>
            The audio has been successfully split into {components.length} components. 
            You can listen to each component individually and download them.
          </p>
          
          <ComponentsGrid>
            {components.map(component => (
              <ComponentCard key={component.id}>
                <ComponentCategory>{component.category}</ComponentCategory>
                <h4>
                  {component.category === 'VOICE' ? <FaMicrophone /> : 
                   component.category === 'MUSIC' ? <FaMusic /> :
                   <FaWaveSquare />} {component.name}
                </h4>
                
                {/* Add AnimatedAudioVisualizer instead of static waveform */}
                <AnimatedAudioVisualizer 
                  bars={20}
                  intensity={component.category === 'VOICE' ? 0.8 : 0.5}
                  activeColor={component.category === 'VOICE' ? '#FF3B30' : 
                              component.category === 'MUSIC' ? '#FF9500' : 
                              '#1DB954'}
                  showControls={false}
                />
                
                <AudioPlayer controls src={component.url} />
                <DownloadButton $secondary>
                  <FaDownload /> Download Component
                </DownloadButton>
              </ComponentCard>
            ))}
          </ComponentsGrid>
        </Card>
      )}
      
      {!components.length && !isProcessing && (
        <AdvancedTechSection>
          <h3><BiCategoryAlt /> Advanced Technology Audio Spectrum Decomposition</h3>
          <p>
            Our advanced spectrum decomposition algorithm uses cutting-edge signal processing techniques
            to separate audio into distinct component categories with unprecedented clarity.
          </p>
          <p>
            This proprietary technology was designed for intelligence operations where
            the ability to isolate and analyze specific sound components is mission-critical.
          </p>
          <ul>
            <li>
              <div className="icon"><BiCategoryAlt /></div>
              <div className="content">
                <h5>Component Classification</h5>
                <p>Automatically categorizes sound components (Voice, Ambient, Mechanical, Electronic, etc.)</p>
              </div>
            </li>
            <li>
              <div className="icon"><FaMicrophone /></div>
              <div className="content">
                <h5>Distant Voice Extraction</h5>
                <p>Extracts intelligible speech from recordings where the human ear cannot detect voices</p>
              </div>
            </li>
            <li>
              <div className="icon"><FaWaveSquare /></div>
              <div className="content">
                <h5>High-Resolution Separation</h5>
                <p>Isolates up to 18 distinct sound components with individual control</p>
              </div>
            </li>
            <li>
              <div className="icon"><BiAnalyse /></div>
              <div className="content">
                <h5>Adaptive Noise Processing</h5>
                <p>Proprietary algorithms that adapt to different acoustic environments</p>
              </div>
            </li>
          </ul>
        </AdvancedTechSection>
      )}
    </Container>
  );
};

export default EnhancedAudioSplitter;