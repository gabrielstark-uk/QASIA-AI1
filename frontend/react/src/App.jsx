import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import HomePage from './pages/HomePage';
import QuantumSecurityDashboard from './components/QuantumSecurityDashboard';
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
import './styles/index.css';
import './styles/royalBlueTheme.css';

// Royal Blue Floating Wave Animation
const floatingWaves = keyframes`
  0%, 100% {
    transform: translateX(0px) translateY(0px) rotate(0deg) scale(1);
    border-radius: 50%;
  }
  25% {
    transform: translateX(30px) translateY(-20px) rotate(90deg) scale(1.1);
    border-radius: 60% 40% 60% 40%;
  }
  50% {
    transform: translateX(60px) translateY(-40px) rotate(180deg) scale(0.9);
    border-radius: 40% 60% 40% 60%;
  }
  75% {
    transform: translateX(30px) translateY(-20px) rotate(270deg) scale(1.05);
    border-radius: 55% 45% 55% 45%;
  }
`;

const shimmerText = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

// Styled Components
const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 25%, #003366 50%, #1e40af 75%, #0f172a 100%);
  background-attachment: fixed;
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
      radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(30, 58, 138, 0.08) 0%, transparent 50%);
    pointer-events: none;
    z-index: -2;
  }
  
  &::after {
    content: '';
    position: fixed;
    top: -100px;
    left: -50%;
    width: 200%;
    height: 200px;
    background: linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(30, 58, 138, 0.05), rgba(255, 215, 0, 0.05));
    border-radius: 50%;
    animation: ${floatingWaves} 20s ease-in-out infinite;
    pointer-events: none;
    z-index: -1;
  }
`;

const Header = styled.header`
  background: rgba(30, 58, 138, 0.1);
  backdrop-filter: blur(20px);
  box-shadow: 0 4px 20px rgba(0, 51, 102, 0.3), 0 0 15px rgba(59, 130, 246, 0.4);
  border-bottom: 1px solid rgba(59, 130, 246, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
  border-radius: 0 0 20px 20px;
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
  background: linear-gradient(45deg, #003366 0%, #1E3A8A 25%, #3B82F6 50%, #FFD700 75%, #FFFFFF 100%);
  background-size: 400% 400%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${shimmerText} 3s ease-in-out infinite;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-shadow: 0 0 15px rgba(59, 130, 246, 0.6);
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

  // Floating Waves Component
  const FloatingWaves = () => (
    <div className="royal-waves-container">
      <div className="royal-wave"></div>
      <div className="royal-wave"></div>
      <div className="royal-wave"></div>
    </div>
  );

  // Floating Particles Component
  const FloatingParticles = () => (
    <div className="royal-particles">
      {[...Array(20)].map((_, i) => (
        <div 
          key={i} 
          className="royal-particle" 
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }}
        />
      ))}
    </div>
  );

  return (
    <Router>
      <AppContainer className="app-container">
        {/* Add floating animations */}
        <FloatingWaves />
        <FloatingParticles />
        
        <Header>
          <NavContainer>
            <Logo to="/">
              <img src="/logo.svg" alt="Audify AI Logo" style={{ width: '32px', height: '32px', marginRight: '8px' }} />
              Audify AI
            </Logo>

            <Nav>
              <NavLink to="/merged-audio-processor">AUDIO MASTER</NavLink>
              <NavLink to="/audio-processing">Audio Processing</NavLink>
              <NavLink to="/audio-splitter">A S D</NavLink>
              <NavLink to="/environmental-sound-removal">E S R</NavLink>
              <NavLink to="/merged-monitoring-system">Monitoring System</NavLink>
              <NavLink to="/security-analyzer" style={{ color: "#FF9500" }}>SECURITY ANALYZER</NavLink>
              <NavLink to="/auracast-blocker" style={{ color: "#FF3B30" }}>AURACAST BLOCKER</NavLink>
            </Nav>

            <MobileMenuButton onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? '✕' : '☰'}
            </MobileMenuButton>
          </NavContainer>

          <MobileMenu $isOpen={isMobileMenuOpen}>
            <MobileNavLink to="/" onClick={closeMobileMenu}>Home</MobileNavLink>
            <MobileNavLink to="/merged-audio-processor" onClick={closeMobileMenu}>AUDIO MASTER</MobileNavLink>
            <MobileNavLink to="/audio-processing" onClick={closeMobileMenu}>Audio Processing</MobileNavLink>
            <MobileNavLink to="/audio-splitter" onClick={closeMobileMenu}>A S D</MobileNavLink>
            <MobileNavLink to="/environmental-sound-removal" onClick={closeMobileMenu}>E S R</MobileNavLink>
            <MobileNavLink to="/merged-monitoring-system" onClick={closeMobileMenu}>Monitoring System</MobileNavLink>
            <MobileNavLink to="/security-analyzer" onClick={closeMobileMenu} style={{ color: "#FF9500" }}>SECURITY ANALYZER</MobileNavLink>
            <MobileNavLink to="/auracast-blocker" onClick={closeMobileMenu} style={{ color: "#FF3B30" }}>AURACAST BLOCKER</MobileNavLink>
          </MobileMenu>
        </Header>

        {/* Add Ted AI Assistant */}
        <TedAIAssistant />

        <main>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/quantum-security" element={<QuantumSecurityDashboard />} />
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
              <img src="/logo.svg" alt="Audify AI Logo" style={{ width: '24px', height: '24px', marginRight: '8px', verticalAlign: 'middle' }} />
              Audify AI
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

            <Copyright>© {new Date().getFullYear()} Audify AI</Copyright>
          </FooterContent>
        </Footer>
      </AppContainer>
    </Router>
  );
};

export default App;