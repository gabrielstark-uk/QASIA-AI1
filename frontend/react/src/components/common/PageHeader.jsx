import React from 'react';
import styled from 'styled-components';

const PageHeader = ({ title, description, icon }) => {
  return (
    <HeaderContainer>
      {icon && <IconWrapper>{icon}</IconWrapper>}
      <div>
        <Title>{title}</Title>
        {description && <Description>{description}</Description>}
      </div>
    </HeaderContainer>
  );
};

const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const IconWrapper = styled.div`
  font-size: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  width: 64px;
  height: 64px;
  border-radius: 12px;
  
  @media (max-width: 576px) {
    display: none;
  }
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  color: var(--light-text);
  background: linear-gradient(90deg, #FFFFFF, #CCCCCC);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Description = styled.p`
  font-size: 1rem;
  color: var(--text-secondary);
  margin: 0;
  max-width: 800px;
  line-height: 1.5;
`;

export default PageHeader;