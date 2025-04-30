import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';

// Define application version and latest features
export const APP_VERSION = "1.5.0";
export const LATEST_FEATURES = [
  {
    id: "audio-restoration",
    title: "Audio Restoration Suite",
    description: "Professional-grade audio restoration tools for repairing damaged recordings",
    icon: "FaTools",
    route: "/audio-restoration"
  },
  {
    id: "spatial-remix",
    title: "Spatial Audio Remix",
    description: "Create immersive spatial audio remixes with advanced positioning controls",
    icon: "FaCube",
    route: "/spatial-remix"
  },
  {
    id: "voice-clone-detection",
    title: "Voice Cloning Detection",
    description: "Advanced AI algorithms to detect synthetic or cloned voices in recordings",
    icon: "FaUserShield",
    route: "/voice-clone-detection"
  },
  {
    id: "mobile-companion",
    title: "Mobile Companion App",
    description: "Control and monitor your audio processing from your mobile device",
    icon: "FaMobile",
    route: "/mobile-companion"
  },
  {
    id: "hardware-integration",
    title: "Hardware Integration",
    description: "Connect with external audio hardware for enhanced processing capabilities",
    icon: "FaMicrochip",
    route: "/hardware-integration"
  },
  {
    id: "audio-routing",
    title: "Audio Routing App",
    description: "Route audio between applications with precision control",
    icon: "FaRoute",
    route: "/audio-routing"
  }
];
import HomePage from './pages/HomePage';
import VoiceEnhancement from './pages/VoiceEnhancement';
import AudioSplitter from './pages/AudioSplitter';
import EnhancedAudioSplitter from './pages/EnhancedAudioSplitter';
import Transcription from './pages/Transcription';
import AINoiseSeperator from './pages/AINoiseSeperator';
import RealTimeMonitoring from './pages/RealTimeMonitoring';
import SpatialAudio from './pages/SpatialAudio';
import SpeakerRecognition from './pages/SpeakerRecognition';
import ComprehensiveAnalysis from './pages/ComprehensiveAnalysis';
import AuracastDetector from './pages/AuracastDetector';
import AuracastBlockerPage from './pages/AuracastBlockerPage';
import EmotionAnalysisPage from './pages/EmotionAnalysisPage';
import AudioProcessingPage from './pages/AudioProcessingPage';
import EnvironmentalSoundRemovalPage from './pages/EnvironmentalSoundRemovalPage';
import AudioRestorationPage from './pages/AudioRestorationPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import MergedAudioProcessor from './pages/MergedAudioProcessor';
import MergedMonitoringSystem from './pages/MergedMonitoringSystem';
import SubscriptionPlans from './pages/SubscriptionPlans';
import SubscriptionConfirmation from './pages/SubscriptionConfirmation';
import PaymentPage from './pages/PaymentPage';
import TedAIAssistant from './components/TedAIAssistant';
import JavaScriptAudioProcessor from './components/JavaScriptAudioProcessor';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/index.css';

// Styled Components
const AppContainer = styled.div`
  min-height: 100vh;
  background: var(--gradient-main);
  background-attachment: fixed;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(15px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2), 0 0 10px rgba(255, 0, 51, 0.3);
  border-bottom: 1px solid rgba(255, 51, 102, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const NavContainer = styled.div`
  max-width: 1600px;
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
  background: linear-gradient(90deg, #FF0033, #FF3366);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-shadow: 0 0 10px rgba(255, 0, 51, 0.5);
`;

const LogoIcon = styled.div`
  width: 28px;
  height: 28px;
  background: linear-gradient(45deg, #FF0033, #FF3366);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  box-shadow: 0 0 10px rgba(255, 0, 51, 0.7);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    background: white;
    border-radius: 4px;
    transform: rotate(45deg) scale(0.8);
  }
  
  svg {
    position: relative;
    z-index: 2;
  }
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
  color: var(--light-text);
  font-weight: 500;
  font-size: 0.9rem;
  padding: 0.5rem 0;
  position: relative;
  text-transform: uppercase;
  letter-spacing: 1px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #FF0033, #FF3366);
    transition: width 0.3s ease, box-shadow 0.3s ease;
  }
  
  &:hover {
    color: #ffffff;
    text-shadow: 0 0 5px rgba(255, 0, 51, 0.5);
  }
  
  &:hover:after {
    width: 100%;
    box-shadow: 0 0 8px rgba(255, 0, 51, 0.8);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  color: var(--light-text);
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(15px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.3);
  border-bottom: 1px solid rgba(255, 51, 102, 0.3);
  padding: 1rem;
  display: ${props => props.$isOpen ? 'flex' : 'none'};
  flex-direction: column;
  gap: 1rem;
  z-index: 99;
`;

const MobileNavLink = styled(Link)`
  text-decoration: none;
  color: var(--light-text);
  font-weight: 500;
  padding: 0.8rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  
  &:hover {
    background: rgba(255, 0, 51, 0.2);
    transform: translateX(5px);
    color: #ffffff;
    text-shadow: 0 0 5px rgba(255, 0, 51, 0.5);
  }
`;

const Footer = styled.footer`
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(15px);
  padding: 2rem 0;
  margin-top: auto;
  box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.2), 0 0 10px rgba(255, 0, 51, 0.2);
  border-top: 1px solid rgba(255, 51, 102, 0.2);
`;

const FooterContent = styled.div`
  max-width: 1600px;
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
  background: linear-gradient(90deg, #FF0033, #FF3366);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  
  a {
    text-decoration: none;
    color: var(--light-text);
    font-size: 0.9rem;
    transition: all 0.3s ease;
    
    &:hover {
      color: #ffffff;
      text-shadow: 0 0 5px rgba(255, 0, 51, 0.7);
      transform: translateY(-2px);
    }
  }
`;

const Copyright = styled.div`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
`;

// Main App Component
// Import Context Providers 
import { DarkModeProvider } from './contexts/DarkModeContext';
import { AuthProvider } from './contexts/AuthContext';

// App version and latest features are defined at the top of the file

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
      <DarkModeProvider>
        <AuthProvider>
          <AppContainer className="app-container">
        <Header>
          <NavContainer>
            <Logo to="/">
              <img src="/logo.svg" alt="Audify AI Logo" style={{ width: '32px', height: '32px', marginRight: '8px' }} />
              Audify AI
            </Logo>
            
            <Nav>
              <NavLink to="/audio-processing">AUDIO PROCESSING</NavLink>
              <NavLink to="/audio-splitter">Audio Spectrum Decomposition</NavLink>
              <NavLink to="/environmental-sound-removal">Environmental Sound Removal</NavLink>
              <NavLink to="/audio-restoration">Audio Restoration Suite</NavLink>
              <NavLink to="/merged-monitoring-system">Monitoring System</NavLink>
              <NavLink to="/auracast-blocker" style={{ color: "#FF3B30" }}>AURACAST BLOCKER</NavLink>
              <NavLink to="/subscription-plans" style={{ color: "#FFD700" }}>Pro Plans</NavLink>
            </Nav>
            
            <MobileMenuButton onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? '✕' : '☰'}
            </MobileMenuButton>
          </NavContainer>
          
          <MobileMenu $isOpen={isMobileMenuOpen}>
            <MobileNavLink to="/" onClick={closeMobileMenu}>Home</MobileNavLink>
            <MobileNavLink to="/audio-processing" onClick={closeMobileMenu}>AUDIO PROCESSING</MobileNavLink>
            <MobileNavLink to="/audio-splitter" onClick={closeMobileMenu}>Audio Spectrum Decomposition</MobileNavLink>
            <MobileNavLink to="/environmental-sound-removal" onClick={closeMobileMenu}>Environmental Sound Removal</MobileNavLink>
            <MobileNavLink to="/audio-restoration" onClick={closeMobileMenu}>Audio Restoration Suite</MobileNavLink>
            <MobileNavLink to="/merged-monitoring-system" onClick={closeMobileMenu}>Monitoring System</MobileNavLink>
            <MobileNavLink to="/auracast-blocker" onClick={closeMobileMenu} style={{ color: "#FF3B30" }}>AURACAST BLOCKER</MobileNavLink>
            <MobileNavLink to="/subscription-plans" onClick={closeMobileMenu} style={{ color: "#FFD700" }}>Pro Plans</MobileNavLink>
          </MobileMenu>
        </Header>
        
        {/* Add Ted AI Assistant */}
        <TedAIAssistant />
        
        <main style={{ width: '100%' }}>
          <div style={{ 
            maxWidth: "1600px", 
            margin: "0 auto", 
            padding: "0 1rem",
            width: "100%",
            boxSizing: "border-box"
          }}>
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/voice-enhancement" element={<VoiceEnhancement />} />
                <Route path="/audio-splitter" element={<EnhancedAudioSplitter />} />
                <Route path="/transcription" element={<Transcription />} />
                <Route path="/ai-noise-separator" element={<AINoiseSeperator />} />
                <Route path="/spatial-audio" element={<SpatialAudio />} />
                <Route path="/real-time-monitoring" element={<RealTimeMonitoring />} />
                <Route path="/speaker-recognition" element={<SpeakerRecognition />} />
                <Route path="/auracast-detector" element={<AuracastDetector />} />
                <Route path="/auracast-blocker" element={<AuracastBlockerPage />} />
                <Route path="/audio-processing" element={
                  <ErrorBoundary>
                    <AudioProcessingPage />
                  </ErrorBoundary>
                } />
                <Route path="/emotion-analysis" element={
                  <ErrorBoundary>
                    <EmotionAnalysisPage />
                  </ErrorBoundary>
                } />
                <Route path="/environmental-sound-removal" element={
                  <ErrorBoundary>
                    <EnvironmentalSoundRemovalPage />
                  </ErrorBoundary>
                } />
                <Route path="/audio-restoration" element={
                  <ErrorBoundary>
                    <AudioRestorationPage />
                  </ErrorBoundary>
                } />
                <Route path="/merged-audio-processor" element={
                  <ErrorBoundary>
                    <MergedAudioProcessor />
                  </ErrorBoundary>
                } />
                <Route path="/merged-monitoring-system" element={
                  <ErrorBoundary>
                    <MergedMonitoringSystem />
                  </ErrorBoundary>
                } />
                <Route path="/architecture" element={
                  <React.Suspense fallback={<div>Loading architecture details...</div>}>
                    {React.createElement(React.lazy(() => import('./pages/ArchitecturePage')))}
                  </React.Suspense>
                } />
                <Route path="/comprehensive-analysis/:sessionId" element={
                  <ErrorBoundary>
                    <ComprehensiveAnalysis />
                  </ErrorBoundary>
                } />
                
                {/* JavaScript Audio Processing */}
                <Route path="/javascript-processor" element={
                  <ErrorBoundary>
                    <JavaScriptAudioProcessor />
                  </ErrorBoundary>
                } />
                
                {/* Subscription Routes */}
                <Route path="/subscription-plans" element={
                  <ErrorBoundary>
                    <SubscriptionPlans />
                  </ErrorBoundary>
                } />
                <Route path="/subscription-confirmation" element={
                  <ErrorBoundary>
                    <SubscriptionConfirmation />
                  </ErrorBoundary>
                } />
                <Route path="/payment" element={
                  <ErrorBoundary>
                    <PaymentPage />
                  </ErrorBoundary>
                } />
                
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Routes>
            </ErrorBoundary>
          </div>
        </main>
        
        <Footer>
          <FooterContent>
            <FooterLogo to="/">
              <img src="/logo.svg" alt="Audify AI Logo" style={{ width: '24px', height: '24px', marginRight: '8px', verticalAlign: 'middle' }} />
              Audify AI
            </FooterLogo>
            
            <FooterLinks>
              <Link to="/audio-processing">AUDIO PROCESSING</Link>
              <Link to="/audio-splitter">Audio Spectrum Decomposition</Link>
              <Link to="/environmental-sound-removal">Environmental Sound Removal</Link>
              <Link to="/audio-restoration">Audio Restoration Suite</Link>
              <Link to="/merged-monitoring-system">Monitoring System</Link>
              <Link to="/auracast-blocker" style={{ color: "#FF3B30" }}>AURACAST BLOCKER</Link>
              <Link to="/subscription-plans" style={{ color: "#FFD700" }}>Pro Plans</Link>
              <Link to="/admin/login" style={{ opacity: 0.6 }}>Admin</Link>
            </FooterLinks>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <Copyright>© {new Date().getFullYear()} Audify AI</Copyright>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.25rem' }}>
                Version {APP_VERSION}
              </div>
            </div>
          </FooterContent>
        </Footer>
          </AppContainer>
        </AuthProvider>
      </DarkModeProvider>
    </Router>
  );
};

export default App;