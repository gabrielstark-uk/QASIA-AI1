import React from 'react';
import styled from 'styled-components';
import { useDarkMode } from '../../contexts/DarkModeContext';

const HeaderContainer = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 0.75rem;
    color: var(--color-primary);
  }
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Divider = styled.div`
  height: 3px;
  width: 100px;
  background: linear-gradient(90deg, var(--color-primary), transparent);
  margin-top: 1rem;
`;

const PageHeader = ({ title, subtitle, icon }) => {
  const { darkMode } = useDarkMode();
  
  return (
    <HeaderContainer>
      <Title $$$isDarkMode={darkMode}>
        {icon && icon}
        {title}
      </Title>
      {subtitle && <Subtitle $$$isDarkMode={darkMode}>{subtitle}</Subtitle>}
      <Divider />
    </HeaderContainer>
  );
};

export default PageHeader;