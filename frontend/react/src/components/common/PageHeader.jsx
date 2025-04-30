import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  color: var(--color-text-light);
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  
  svg {
    color: var(--color-primary);
  }
`;

const Subtitle = styled.h2`
  color: var(--color-text-light-secondary);
  font-size: 1.2rem;
  font-weight: 400;
  margin: 0;
`;

const PageHeader = ({ title, subtitle, icon }) => {
  return (
    <HeaderContainer>
      <Title>
        {icon && icon}
        {title}
      </Title>
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
    </HeaderContainer>
  );
};

export default PageHeader;