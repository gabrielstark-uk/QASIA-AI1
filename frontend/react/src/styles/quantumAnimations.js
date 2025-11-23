import { keyframes } from 'styled-components';

export const quantumPulse = keyframes`
  0% {
    transform: scale(1) rotate(0deg);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.5) rotate(180deg);
    opacity: 1;
  }
  100% {
    transform: scale(1) rotate(360deg);
    opacity: 0.8;
  }
`;

export const threatWave = keyframes`
  0% {
    transform: translateX(-100%) scale(0.8);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateX(100%) scale(1.2);
    opacity: 0;
  }
`;

export const particleFloat = keyframes`
  0% {
    transform: translateY(0px) translateX(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) translateX(10px) rotate(120deg);
  }
  66% {
    transform: translateY(-10px) translateX(-15px) rotate(240deg);
  }
  100% {
    transform: translateY(0px) translateX(0px) rotate(360deg);
  }
`;

export const energyBeam = keyframes`
  0% {
    transform: scaleX(0) scaleY(1);
    opacity: 0;
  }
  50% {
    transform: scaleX(1) scaleY(1.2);
    opacity: 1;
  }
  100% {
    transform: scaleX(0) scaleY(1);
    opacity: 0;
  }
`;
