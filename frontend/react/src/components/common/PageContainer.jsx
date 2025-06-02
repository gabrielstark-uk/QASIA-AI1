import React from 'react';
import styled from 'styled-components';
import { useDarkMode } from '../../contexts/DarkModeContext';
import AuthRequiredModal from './AuthRequiredModal';

const Container = styled.div`
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  padding: 2rem;
  min-height: calc(100vh - 60px); /* Accounting for header height */
  transition: background-color 0.3s ease, color 0.3s ease;
  
  @media (max-width: 1700px) {
    padding: 1.5rem;
  }
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const BackgroundGradient = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--gradient-main)' : 'linear-gradient(135deg, #f8f9fa, #e9ecef)'};
  z-index: -1;
  overflow: hidden;
`;

const GlowEffect = styled.div`
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--color-primary-transparent), transparent 70%);
  top: -300px;
  right: -300px;
  filter: blur(80px);
  opacity: 0.15;
`;

const GlowEffect2 = styled.div`
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--color-secondary-transparent), transparent 70%);
  bottom: -250px;
  left: -250px;
  filter: blur(80px);
  opacity: 0.15;
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
`;

const PageContainer = ({ children }) => {
  const { darkMode } = useDarkMode();
  
  return (
    <>
      <BackgroundGradient $$$isDarkMode={darkMode}>
        <GlowEffect />
        <GlowEffect2 />
      </BackgroundGradient>
      <Container>
        <ContentWrapper>{children}</ContentWrapper>
      </Container>
      <AuthRequiredModal />
    </>
  );
};

export default PageContainer;