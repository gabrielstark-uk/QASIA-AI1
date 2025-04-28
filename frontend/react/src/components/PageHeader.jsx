import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.div`
  margin-bottom: 40px;
  text-align: ${props => props.centered ? 'center' : 'left'};
`;

const Title = styled.h1`
  font-size: 2.4rem;
  font-weight: 800;
  margin-bottom: 0.8rem;
  background: ${props => {
    if (props.gradient === 'red') return 'linear-gradient(135deg, #FF3B30 0%, #FF2D55 100%)';
    if (props.gradient === 'royal') return 'var(--gradient-royal-blue)';
    if (props.gradient === 'gold') return 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)';
    return 'var(--gradient-main)';
  }};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
  max-width: ${props => props.centered ? '800px' : '100%'};
  margin: ${props => props.centered ? '0 auto' : '0'};

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const PageHeader = ({ title, subtitle, centered = false, gradient = 'main' }) => {
  return (
    <HeaderContainer centered={centered}>
      <Title gradient={gradient}>{title}</Title>
      {subtitle && <Subtitle centered={centered}>{subtitle}</Subtitle>}
    </HeaderContainer>
  );
};

export default PageHeader;