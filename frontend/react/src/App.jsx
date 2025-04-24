import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled from 'styled-components';
import HomePage from './pages/HomePage';
import VoiceEnhancement from './pages/VoiceEnhancement';
import AudioSplitter from './pages/AudioSplitter';
import Transcription from './pages/Transcription';
import AINoiseSeperator from './pages/AINoiseSeperator';
import './styles/index.css';

// Styled Components
const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f5f7 0%, #ffffff 100%);
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
`;

const Logo = styled(Link)`
  font-size: 1.3rem;
  font-weight: 700;
  text-decoration: none;
  background: linear-gradient(90deg, #FF3B30 0%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LogoIcon = styled.div`
  width: 24px;
  height: 24px;
  background: linear-gradient(90deg, #FF3B30 0%, #FF9500 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #1d1d1f;
  font-weight: 500;
  font-size: 0.9rem;
  padding: 0.5rem 0;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #FF3B30 0%, #FF9500 100%);
    transition: width 0.3s ease;
  }
  
  &:hover:after {
    width: 100%;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  display: ${props => props.isOpen ? 'flex' : 'none'};
  flex-direction: column;
  gap: 1rem;
  z-index: 99;
`;

const MobileNavLink = styled(Link)`
  text-decoration: none;
  color: #1d1d1f;
  font-weight: 500;
  padding: 0.8rem;
  border-radius: 8px;
  transition: background 0.3s ease;
  
  &:hover {
    background: rgba(255, 59, 48, 0.1);
  }
`;

const Footer = styled.footer`
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  padding: 2rem 0;
  margin-top: auto;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const FooterLogo = styled(Link)`
  font-size: 1.2rem;
  font-weight: 700;
  text-decoration: none;
  background: linear-gradient(90deg, #FF3B30 0%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  
  a {
    text-decoration: none;
    color: #86868b;
    font-size: 0.9rem;
    transition: color 0.3s ease;
    
    &:hover {
      color: #FF3B30;
    }
  }
`;

const Copyright = styled.div`
  color: #86868b;
  font-size: 0.8rem;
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
              <LogoIcon>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v18m-9-9l18 0" />
                </svg>
              </LogoIcon>
              Voice Enhancer Pro
            </Logo>
            
            <Nav>
              <NavLink to="/voice-enhancement">Voice Enhancement</NavLink>
              <NavLink to="/audio-splitter">Audio Splitter</NavLink>
              <NavLink to="/transcription">Transcription</NavLink>
              <NavLink to="/ai-noise-separator">AI Noise Separator</NavLink>
            </Nav>
            
            <MobileMenuButton onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? '✕' : '☰'}
            </MobileMenuButton>
          </NavContainer>
          
          <MobileMenu isOpen={isMobileMenuOpen}>
            <MobileNavLink to="/" onClick={closeMobileMenu}>Home</MobileNavLink>
            <MobileNavLink to="/voice-enhancement" onClick={closeMobileMenu}>Voice Enhancement</MobileNavLink>
            <MobileNavLink to="/audio-splitter" onClick={closeMobileMenu}>Audio Splitter</MobileNavLink>
            <MobileNavLink to="/transcription" onClick={closeMobileMenu}>Transcription</MobileNavLink>
            <MobileNavLink to="/ai-noise-separator" onClick={closeMobileMenu}>AI Noise Separator</MobileNavLink>
          </MobileMenu>
        </Header>
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/voice-enhancement" element={<VoiceEnhancement />} />
            <Route path="/audio-splitter" element={<AudioSplitter />} />
            <Route path="/transcription" element={<Transcription />} />
            <Route path="/ai-noise-separator" element={<AINoiseSeperator />} />
          </Routes>
        </main>
        
        <Footer>
          <FooterContent>
            <FooterLogo to="/">Voice Enhancer Pro</FooterLogo>
            
            <FooterLinks>
              <Link to="/voice-enhancement">Voice Enhancement</Link>
              <Link to="/audio-splitter">Audio Splitter</Link>
              <Link to="/transcription">Transcription</Link>
              <Link to="/ai-noise-separator">AI Noise Separator</Link>
            </FooterLinks>
            
            <Copyright>© {new Date().getFullYear()} Voice Enhancer Pro</Copyright>
          </FooterContent>
        </Footer>
      </AppContainer>
    </Router>
  );
};

export default App;