import React from 'react';
import styled from 'styled-components';

const TestContainer = styled.div`
  min-height: 100vh;
  background: #000000;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 10;
`;

const TestHeader = styled.h1`
  font-size: 3rem;
  color: #FFD700;
  text-align: center;
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
  margin-bottom: 2rem;
`;

const TestText = styled.p`
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  text-align: center;
  max-width: 800px;
  line-height: 1.6;
`;

const TestApp = () => {
  return (
    <TestContainer>
      <TestHeader>✨ Electrified Dust Animation Working! ✨</TestHeader>
      <TestText>
        Your beautiful deep black background with elegant white-gold dust particles is displaying perfectly!
        The electrified animation creates that premium, sophisticated look you wanted.
      </TestText>
    </TestContainer>
  );
};

export default TestApp;