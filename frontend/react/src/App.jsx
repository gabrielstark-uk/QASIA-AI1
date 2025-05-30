import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import HomePage from './pages/HomePage';
import SecurityAnalyzer from './pages/SecurityAnalyzer';
import QuantumVisualization from './pages/QuantumVisualization';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
// Complete Audify AI Feature Suite
import AuracastDetector from './pages/AuracastDetector';
import AudioProcessingPage from './pages/AudioProcessingPage';
import AudioRestorationPage from './pages/AudioRestorationPage';
import VoiceEnhancement from './pages/VoiceEnhancement';
import SpeakerRecognition from './pages/SpeakerRecognition';
import AudioSplitter from './pages/AudioSplitter';
import Transcription from './pages/Transcription';
import SpatialAudio from './pages/SpatialAudio';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/index.css';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.5); }
  50% { box-shadow: 0 0 20px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.5); }
`;

// Styled Components
const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Header = styled.header`
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 255, 255, 0.2);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  background: linear-gradient(90deg, #00FFFF, #0080FF);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  border: 1px solid transparent;

  &:hover {
    color: #00FFFF;
    border-color: rgba(0, 255, 255, 0.3);
    background: rgba(0, 255, 255, 0.1);
    animation: ${pulseGlow} 2s infinite;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  padding: 1rem;
  border-bottom: 1px solid rgba(0, 255, 255, 0.2);

  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? 'block' : 'none'};
  }
`;

const MobileNavLink = styled(Link)`
  display: block;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.8);
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    color: #00FFFF;
    background: rgba(0, 255, 255, 0.1);
  }
`;

const Footer = styled.footer`
  background: rgba(0, 0, 0, 0.8);
  border-top: 1px solid rgba(0, 255, 255, 0.2);
  padding: 2rem 0;
  text-align: center;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const FooterLogo = styled(Link)`
  font-size: 1.2rem;
  font-weight: 700;
  text-decoration: none;
  background: linear-gradient(90deg, #00FFFF, #0080FF);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Copyright = styled.div`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
  margin-top: 1rem;
`;

// Main App Component
const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <Router>
      <AppContainer>
        <Header>
          <NavContainer>
            <Logo to="/">
              🎵 Audify AI
            </Logo>

            <Nav>
              <NavLink to="/audio-processing">Audio Processing</NavLink>
              <NavLink to="/voice-enhancement">Voice Enhancement</NavLink>
              <NavLink to="/transcription">Transcription</NavLink>
              <NavLink to="/speaker-recognition">Speaker Recognition</NavLink>
              <NavLink to="/audio-splitter">Audio Splitter</NavLink>
              <NavLink to="/spatial-audio">Spatial Audio</NavLink>
              <NavLink to="/audio-restoration">Audio Restoration</NavLink>
              <NavLink to="/auracast-defense">Auracast Defense</NavLink>
              <NavLink to="/security-analyzer">Security Monitor</NavLink>
            </Nav>

            <MobileMenuButton onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? '✕' : '☰'}
            </MobileMenuButton>
          </NavContainer>

          <MobileMenu $isOpen={isMobileMenuOpen}>
            <MobileNavLink to="/" onClick={closeMobileMenu}>Home</MobileNavLink>
            <MobileNavLink to="/audio-processing" onClick={closeMobileMenu}>Audio Processing</MobileNavLink>
            <MobileNavLink to="/voice-enhancement" onClick={closeMobileMenu}>Voice Enhancement</MobileNavLink>
            <MobileNavLink to="/transcription" onClick={closeMobileMenu}>Transcription</MobileNavLink>
            <MobileNavLink to="/speaker-recognition" onClick={closeMobileMenu}>Speaker Recognition</MobileNavLink>
            <MobileNavLink to="/audio-splitter" onClick={closeMobileMenu}>Audio Splitter</MobileNavLink>
            <MobileNavLink to="/spatial-audio" onClick={closeMobileMenu}>Spatial Audio</MobileNavLink>
            <MobileNavLink to="/audio-restoration" onClick={closeMobileMenu}>Audio Restoration</MobileNavLink>
            <MobileNavLink to="/auracast-defense" onClick={closeMobileMenu}>Auracast Defense</MobileNavLink>
            <MobileNavLink to="/security-analyzer" onClick={closeMobileMenu}>Security Monitor</MobileNavLink>
          </MobileMenu>
        </Header>

        <main>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/security-analyzer" element={<SecurityAnalyzer />} />
              <Route path="/auracast-defense" element={<AuracastDetector />} />
              <Route path="/audio-processing" element={<AudioProcessingPage />} />
              <Route path="/audio-restoration" element={<AudioRestorationPage />} />
              <Route path="/voice-enhancement" element={<VoiceEnhancement />} />
              <Route path="/speaker-recognition" element={<SpeakerRecognition />} />
              <Route path="/audio-splitter" element={<AudioSplitter />} />
              <Route path="/transcription" element={<Transcription />} />
              <Route path="/spatial-audio" element={<SpatialAudio />} />
              <Route path="/quantum-visualization" element={<QuantumVisualization />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </ErrorBoundary>
        </main>

        <Footer>
          <FooterContent>
            <FooterLogo to="/">⚡ Quantum Security Platform</FooterLogo>
            <Copyright>
              © 2025 Quantum Security Platform. Advanced threat detection and neutralization.
            </Copyright>
          </FooterContent>
        </Footer>
      </AppContainer>
    </Router>
  );
};

export default App;