import React from 'react';
import styled from 'styled-components';
import { Helmet } from 'react-helmet';
import { useDarkMode } from '../contexts/DarkModeContext';
import PageContainer from '../components/common/PageContainer';
import PageHeader from '../components/common/PageHeader';
import AudioRestorationSuite from '../components/AudioRestorationSuite';
import { FiSettings } from 'react-icons/fi';

const PageDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 800px;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
`;

const FeaturesList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0 0 2rem 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  
  &::before {
    content: '✓';
    margin-right: 0.75rem;
    color: var(--color-primary);
    font-weight: bold;
  }
`;

const AudioRestorationPage = () => {
  const { darkMode } = useDarkMode();
  
  return (
    <PageContainer>
      <Helmet>
        <title>Audio Restoration Suite | Audify AI</title>
        <meta name="description" content="Professional-grade audio restoration suite with unrivaled tech for repairing and enhancing damaged audio recordings." />
      </Helmet>
      
      <PageHeader 
        title="Audio Restoration Suite" 
        subtitle="Professional-grade audio restoration with unrivaled tech"
        icon={<FiSettings />}
      />
      
      <PageDescription $$$isDarkMode={darkMode}>
        Restore damaged audio to pristine quality with our advanced audio restoration suite.
        Our AI-powered tools can remove noise, clicks, pops, hiss, and other common audio artifacts,
        repair missing frequencies, and optimize dynamic range for professional-quality results.
      </PageDescription>
      
      <FeaturesList>
        <FeatureItem $$$isDarkMode={darkMode}>Advanced Noise Reduction</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Click & Pop Removal</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Hiss Reduction</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Crackle Removal</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Hum Removal (50/60Hz)</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Bandwidth Extension</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Dynamic Range Optimization</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Spectral Repair</FeatureItem>
        <FeatureItem $$$isDarkMode={darkMode}>Phase Correction</FeatureItem>
      </FeaturesList>
      
      <AudioRestorationSuite />
    </PageContainer>
  );
};

export default AudioRestorationPage;