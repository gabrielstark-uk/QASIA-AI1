import React from 'react';
import styled, { keyframes } from 'styled-components';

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
  width: ${props => props.size}px;
  height: ${props => props.size}px;
`;

const SpinnerCircle = styled.div`
  box-sizing: border-box;
  display: block;
  width: ${props => props.size}px;
  height: ${props => props.size}px;
  border: ${props => Math.max(2, props.size / 8)}px solid;
  border-radius: 50%;
  border-color: currentColor transparent currentColor transparent;
  animation: ${rotate} 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
`;

const LoadingSpinner = ({ size = 24, color = 'currentColor' }) => {
  return (
    <SpinnerContainer size={size}>
      <SpinnerCircle size={size} style={{ color }} />
    </SpinnerContainer>
  );
};

export default LoadingSpinner;