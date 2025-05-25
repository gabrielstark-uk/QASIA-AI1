import React from 'react';
import styled, { keyframes, css  } from 'styled-components';

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const SpinnerContainer = styled.div`
  display: inline-block;
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
`;

const Spinner = styled.div`
  width: 100%;
  height: 100%;
  border: ${({ borderWidth }) => borderWidth || 2}px solid rgba(255, 255, 255, 0.2);
  border-top-color: ${({ color }) => color || 'var(--color-primary)'};
  border-radius: 50%;
  animation: ${css`${rotate} 0.8s linear infinite`};
`;

const LoadingSpinner = ({ size = 24, color, borderWidth }) => {
  return (
    <SpinnerContainer size={size}>
      <Spinner color={color} borderWidth={borderWidth} />
    </SpinnerContainer>
  );
};

export default LoadingSpinner;