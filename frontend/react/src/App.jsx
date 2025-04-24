import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import styled from 'styled-components';

// Import pages
import HomePage from './pages/HomePage';
import VoiceEnhancement from './pages/VoiceEnhancement';
import AudioSplitter from './pages/AudioSplitter';
import Transcription from './pages/Transcription';
import AINoiseSeperator from './pages/AINoiseSeperator';

// Styled components
const Header = styled.header`
  background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(245,245,247,0.8) 100%);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;

  a {
    text-decoration: none;
    color: inherit;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1.5rem;

  a {
    text-decoration: none;
    color: var(--text-color);
    font-weight: 500;
    transition: color 0.3s ease;
    position: relative;

    &:hover {
      color: var(--primary-color);
    }

    &.active {
      color: var(--primary-color);

      &:after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 100%;
        height: 2px;
        background: var(--gradient);
        border-radius: 2px;
      }
    }
  }
`;

const Main = styled.main`
  min-height: calc(100vh - 70px);
`;

const Footer = styled.footer`
  text-align: center;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  color: var(--light-text);
  font-size: 0.9rem;
`;

function App() {
  return (
    <>
      <Header>
        <Nav>
          <Logo>
            <Link to="/" className="gradient-text">Voice Enhancer Pro</Link>
          </Logo>
          <NavLinks>
            <Link to="/" className={window.location.pathname === '/' ? 'active' : ''}>Home</Link>
            <Link to="/voice-enhancement" className={window.location.pathname === '/voice-enhancement' ? 'active' : ''}>Voice Enhancement</Link>
            <Link to="/audio-splitter" className={window.location.pathname === '/audio-splitter' ? 'active' : ''}>Audio Splitter</Link>
            <Link to="/transcription" className={window.location.pathname === '/transcription' ? 'active' : ''}>Transcription</Link>
            <Link to="/ai-noise-separator" className={window.location.pathname === '/ai-noise-separator' ? 'active' : ''}>AI Noise Separator</Link>
          </NavLinks>
        </Nav>
      </Header>
      
      <Main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/voice-enhancement" element={<VoiceEnhancement />} />
          <Route path="/audio-splitter" element={<AudioSplitter />} />
          <Route path="/transcription" element={<Transcription />} />
          <Route path="/ai-noise-separator" element={<AINoiseSeperator />} />
        </Routes>
      </Main>
      
      <Footer>
        <p>Voice Enhancer Pro &copy; {new Date().getFullYear()} | Military-Grade Audio Processing</p>
      </Footer>
    </>
  );
}

export default App;