import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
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
import SecurityAnalyzer from './pages/SecurityAnalyzer';
import QuantumVisualization from './pages/QuantumVisualization';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import DatabaseManager from './pages/DatabaseManager';
import MergedAudioProcessor from './pages/MergedAudioProcessor';
import MergedMonitoringSystem from './pages/MergedMonitoringSystem';
import SubscriptionPlans from './pages/SubscriptionPlans';
import SubscriptionConfirmation from './pages/SubscriptionConfirmation';
import PaymentPage from './pages/PaymentPage';
import TedAIAssistant from './components/TedAIAssistant';
import JavaScriptAudioProcessor from './components/JavaScriptAudioProcessor';
import ErrorBoundary from './components/ErrorBoundary';
import QuantumAudioSecurityHub from './pages/QuantumAudioSecurityHub';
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
      <AppContainer className="app-container">
        <Header>
          <NavContainer>
            <Logo to="/">
              <img src="/logo.svg" alt="Quantum Audio & Security Intelligence AI Logo" style={{ width: '32px', height: '32px', marginRight: '8px' }} />
              Quantum Audio & Security Intelligence AI
            </Logo>

            <Nav>
              <NavLink to="/quantum-audio-security" style={{ color: "#00f5ff", fontWeight: "700" }}>QUANTUM AUDIO AI</NavLink>
              <NavLink to="/merged-audio-processor">AUDIO MASTER</NavLink>
              <NavLink to="/security-analyzer" style={{ color: "#FF9500" }}>SECURITY ANALYZER</NavLink>
              <NavLink to="/merged-monitoring-system">Monitoring System</NavLink>
              <NavLink to="/quantum-visualization" style={{ color: "#00FFFF" }}>QUANTUM MATRIX</NavLink>
              <NavLink to="/auracast-blocker" style={{ color: "#FF3B30" }}>AURACAST BLOCKER</NavLink>
            </Nav>

            <MobileMenuButton onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? '✕' : '☰'}
            </MobileMenuButton>
          </NavContainer>

          <MobileMenu $isOpen={isMobileMenuOpen}>
            <MobileNavLink to="/" onClick={closeMobileMenu}>Home</MobileNavLink>
            <MobileNavLink to="/quantum-audio-security" onClick={closeMobileMenu} style={{ color: "#00f5ff", fontWeight: "700" }}>QUANTUM AUDIO AI</MobileNavLink>
            <MobileNavLink to="/merged-audio-processor" onClick={closeMobileMenu}>AUDIO MASTER</MobileNavLink>
            <MobileNavLink to="/security-analyzer" onClick={closeMobileMenu} style={{ color: "#FF9500" }}>SECURITY ANALYZER</MobileNavLink>
            <MobileNavLink to="/merged-monitoring-system" onClick={closeMobileMenu}>Monitoring System</MobileNavLink>
            <MobileNavLink to="/quantum-visualization" onClick={closeMobileMenu} style={{ color: "#00FFFF" }}>QUANTUM MATRIX</MobileNavLink>
            <MobileNavLink to="/auracast-blocker" onClick={closeMobileMenu} style={{ color: "#FF3B30" }}>AURACAST BLOCKER</MobileNavLink>
          </MobileMenu>
        </Header>

        {/* Add Ted AI Assistant */}
        <TedAIAssistant />

        <main>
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
              <Route path="/security-analyzer" element={
                <ErrorBoundary>
                  <SecurityAnalyzer />
                </ErrorBoundary>
              } />
              <Route path="/quantum-audio-security" element={
                <ErrorBoundary>
                  <QuantumAudioSecurityHub />
                </ErrorBoundary>
              } />
              <Route path="/quantum-visualization" element={
                <ErrorBoundary>
                  <QuantumVisualization />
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
                <div className="architecture-container">
                  <React.Suspense fallback={<div>Loading architecture details...</div>}>
                    {React.createElement(React.lazy(() => import('./pages/ArchitecturePage')))}
                  </React.Suspense>
                </div>
              } />
              <Route path="/comprehensive-analysis/:sessionId" element={
                <ErrorBoundary>
                  <ComprehensiveAnalysis />
                </ErrorBoundary>
              } />

              {/* JavaScript Audio Processing */}
              <Route path="/javascript-processor" element={
                <ErrorBoundary>
                  <div style={{ maxWidth: "1600px", margin: "2rem auto", padding: "0 1rem" }}>
                    <JavaScriptAudioProcessor />
                  </div>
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
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/database" element={<DatabaseManager />} />
            </Routes>
          </ErrorBoundary>
        </main>

        <Footer>
          <FooterContent>
            <FooterLogo to="/">
              <img src="/logo.svg" alt="Quantum Audio & Security Intelligence AI Logo" style={{ width: '24px', height: '24px', marginRight: '8px', verticalAlign: 'middle' }} />
              Quantum Audio & Security Intelligence AI
            </FooterLogo>

            <FooterLinks>
              <Link to="/merged-audio-processor">AUDIO MASTER</Link>
              <Link to="/audio-processing">Audio Processing</Link>
              <Link to="/audio-splitter">A S D</Link>
              <Link to="/environmental-sound-removal">E S R</Link>
              <Link to="/merged-monitoring-system">Monitoring System</Link>
              <Link to="/auracast-blocker" style={{ color: "#FF3B30" }}>AURACAST BLOCKER</Link>
              <Link to="/subscription-plans" style={{ color: "#FFD700" }}>Pro Plans</Link>
              <Link to="/admin/login" style={{ opacity: 0.6 }}>Admin</Link>
            </FooterLinks>

            <Copyright>© {new Date().getFullYear()} Quantum Audio & Security Intelligence AI</Copyright>
          </FooterContent>
        </Footer>
      </AppContainer>
    </Router>
  );
};

export default App;