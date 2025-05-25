import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import HomePage from './pages/HomePage';

// Electrified White-Gold Dust Animation (your beautiful animation)
const electrifiedDust = keyframes`
  0% {
    opacity: 0;
    transform: translateY(100vh) translateX(0px) scale(0);
  }
  10% {
    opacity: 1;
    transform: translateY(90vh) translateX(5px) scale(0.3);
  }
  50% {
    opacity: 0.8;
    transform: translateY(50vh) translateX(-10px) scale(1);
  }
  80% {
    opacity: 0.6;
    transform: translateY(20vh) translateX(8px) scale(0.7);
  }
  100% {
    opacity: 0;
    transform: translateY(-10vh) translateX(0px) scale(0);
  }
`;

const electricSpark = keyframes`
  0%, 100% {
    opacity: 0;
    transform: scale(0) rotate(0deg);
    filter: brightness(1);
  }
  50% {
    opacity: 1;
    transform: scale(1) rotate(180deg);
    filter: brightness(2);
  }
`;

// Deep black background with elegant animation
const AppContainer = styled.div`
  min-height: 100vh;
  background: #000000;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow-x: hidden;
  
  &::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
      radial-gradient(circle at 15% 85%, rgba(255, 215, 0, 0.02) 0%, transparent 60%),
      radial-gradient(circle at 85% 15%, rgba(255, 255, 255, 0.01) 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, rgba(255, 223, 77, 0.015) 0%, transparent 70%);
    pointer-events: none;
    z-index: -2;
  }
`;

const ElectrifiedDustContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
`;

const DustParticle = styled.div`
  position: absolute;
  width: 2px;
  height: 2px;
  background: radial-gradient(circle, 
    rgba(255, 255, 255, 0.9) 0%, 
    rgba(255, 223, 77, 0.7) 30%, 
    rgba(255, 215, 0, 0.5) 70%, 
    transparent 100%);
  border-radius: 50%;
  animation: ${electrifiedDust} ${props => props.$duration}s linear infinite;
  animation-delay: ${props => props.$delay}s;
  left: ${props => props.$left}%;
  filter: blur(0.5px);
  box-shadow: 
    0 0 2px rgba(255, 255, 255, 0.3),
    0 0 4px rgba(255, 223, 77, 0.2),
    0 0 6px rgba(255, 215, 0, 0.1);
  
  &::before {
    content: '';
    position: absolute;
    top: -1px;
    left: -1px;
    width: 4px;
    height: 4px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    animation: ${electricSpark} 3s ease-in-out infinite;
    animation-delay: ${props => props.$delay + 1}s;
  }
`;

const Header = styled.header`
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(20px);
  box-shadow: 0 4px 20px rgba(255, 215, 0, 0.2);
  border-bottom: 1px solid rgba(255, 215, 0, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 1rem 2rem;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  background: linear-gradient(45deg, #FFD700 0%, #FFFFFF 50%, #FFD700 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
`;

const WelcomeText = styled.div`
  color: #FFD700;
  text-align: center;
  padding: 4rem 2rem;
  font-size: 2rem;
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
  position: relative;
  z-index: 10;
`;

const SimpleApp = () => {
  // Your beautiful electrified dust animation
  const ElectrifiedDustAnimation = () => (
    <ElectrifiedDustContainer>
      {[...Array(40)].map((_, i) => (
        <DustParticle
          key={`dust-${i}`}
          $left={Math.random() * 100}
          $duration={12 + Math.random() * 8}
          $delay={Math.random() * 20}
        />
      ))}
    </ElectrifiedDustContainer>
  );

  return (
    <Router>
      <AppContainer>
        {/* Your stunning electrified dust animation */}
        <ElectrifiedDustAnimation />
        
        <Header>
          <Logo to="/">
            ⚡ Quantum Security Platform ⚡
          </Logo>
        </Header>

        <main>
          <Routes>
            <Route path="/" element={
              <div>
                <WelcomeText>
                  ✨ Your Electrified White-Gold Dust Animation is Working Perfectly! ✨
                </WelcomeText>
                <HomePage />
              </div>
            } />
          </Routes>
        </main>
      </AppContainer>
    </Router>
  );
};

export default SimpleApp;