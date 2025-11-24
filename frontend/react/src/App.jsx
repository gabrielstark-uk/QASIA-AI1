import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled, { keyframes, ThemeProvider } from 'styled-components';
import HomePage from './pages/HomePage';
import SecurityAnalyzer from './pages/SecurityAnalyzer';
import QuantumVisualization from './pages/QuantumVisualization';
import AuracastDefense from './pages/AuracastDefense';
import WirelessThreatDetection from './pages/WirelessThreatDetection';
import ThreatVisualization3D from './pages/ThreatVisualization3D';
import AdvancedVisualization from './pages/AdvancedVisualization';
import SecurityAuthentication from './pages/SecurityAuthentication';
import AudioMaster from './pages/AudioMaster';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import DroneDefenseControl from './pages/DroneDefenseControl';
import SatelliteTracking from './pages/SatelliteTracking';
import LiveStreetView from './pages/LiveStreetView';
import LaserWeaponDefense from './pages/LaserWeaponDefense';
import PhoneTracker from './pages/PhoneTracker';
import SecurityStatusDashboard from './pages/SecurityStatusDashboard';
import SentinelAI from './pages/SentinelAI';
import SecuritySettings from './pages/SecuritySettings';
import ErrorBoundary from './components/ErrorBoundary';
import ElectrifiedBackground from './components/ElectrifiedBackground';
import StartupAnimation from './components/StartupAnimation';
import AIAssistant from './components/AIAssistant';
import { globalTheme } from './styles/globalTheme';
import { FaChevronDown, FaCog, FaShieldAlt, FaBolt, FaRadiation, FaEye, FaBroadcastTower, FaSatellite, FaVideo, FaPhone, FaTachometerAlt, FaBrain } from 'react-icons/fa';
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
  background: transparent;
  color: ${props => props.theme.colors.textPrimary};
  font-family: ${props => props.theme.typography.fontFamily};
  position: relative;
  z-index: 1;
`;

const Header = styled.header`
  background: ${props => props.theme.colors.cardBackground};
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${props => props.theme.colors.border};
  padding: ${props => props.theme.spacing.md} 0;
  position: sticky;
  top: 0;
  z-index: ${props => props.theme.zIndex.sticky};
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
`;

const PlatformBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
  justify-content: center;
`;

const PlatformName = styled.h1`
  font-size: 2.2rem;
  font-weight: 700;
  color: #00ffff;
  text-shadow: 0 0 10px rgba(0, 255, 255, 0.6);
  margin: 0;
  letter-spacing: 2px;
`;

const PlatformSubtitle = styled.span`
  font-size: 0.9rem;
  color: #88cccc;
  opacity: 0.8;
  margin-left: 0.5rem;
`;

const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownButton = styled.button`
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  color: #00ffff;
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 255, 255, 0.2);
    box-shadow: 0 0 15px rgba(0, 255, 255, 0.4);
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: ${props => props.theme.colors.cardBackground};
  backdrop-filter: blur(15px);
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 12px;
  padding: 0.5rem 0;
  min-width: 250px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  z-index: 1000;
  margin-top: 0.5rem;
  opacity: ${props => props.$isOpen ? 1 : 0};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transform: translateY(${props => props.$isOpen ? '0' : '-10px'});
  transition: all 0.3s ease;
`;

const DropdownItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1.2rem;
  color: ${props => props.theme.colors.textPrimary};
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 255, 255, 0.1);
    color: #00ffff;
  }

  svg {
    font-size: 1.1rem;
  }
`;

const Content = styled.main`
  flex: 1;
`;

const Footer = styled.footer`
  background: ${props => props.theme.colors.cardBackground};
  border-top: 1px solid ${props => props.theme.colors.border};
  padding: 2rem 0;
  text-align: center;
`;

const FooterContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const FooterSection = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const FooterLink = styled(Link)`
  color: ${props => props.theme.colors.textSecondary};
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #00ffff;
  }
`;

function App() {
  const [showStartup, setShowStartup] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleStartupComplete = () => {
    setShowStartup(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  if (showStartup) {
    return <StartupAnimation onComplete={handleStartupComplete} />;
  }

  return (
    <ThemeProvider theme={globalTheme}>
      <Router>
        <ErrorBoundary>
          <AppContainer>
            <ElectrifiedBackground />
            
            <Header>
              <NavContainer>
                <div style={{ width: '100px' }}></div>
                
                <PlatformBrand>
                  <PlatformName>Q A S I A</PlatformName>
                  <PlatformSubtitle>QUANTUM AUDIO & SECURITY INTELLIGENCE AI</PlatformSubtitle>
                </PlatformBrand>
                
                <DropdownContainer>
                  <DropdownButton onClick={toggleDropdown}>
                    <FaCog />
                    Menu
                    <FaChevronDown />
                  </DropdownButton>
                  <DropdownMenu $isOpen={dropdownOpen}>
                    <DropdownItem to="/" onClick={() => setDropdownOpen(false)}>
                      <FaShieldAlt />
                      Home
                    </DropdownItem>
                    <DropdownItem to="/sentinel-ai" onClick={() => setDropdownOpen(false)}>
                      <FaBrain />
                      Sentinel AI Platform
                    </DropdownItem>
                    <DropdownItem to="/security-analyzer" onClick={() => setDropdownOpen(false)}>
                      <FaBolt />
                      Security Analyzer
                    </DropdownItem>
                    <DropdownItem to="/quantum-visualization" onClick={() => setDropdownOpen(false)}>
                      <FaRadiation />
                      Quantum Matrix
                    </DropdownItem>
                    <DropdownItem to="/drone-defense" onClick={() => setDropdownOpen(false)}>
                      <FaEye />
                      Drone Defense
                    </DropdownItem>
                    <DropdownItem to="/wireless-threat-detection" onClick={() => setDropdownOpen(false)}>
                      <FaBroadcastTower />
                      Wireless Detection
                    </DropdownItem>
                    <DropdownItem to="/satellite-tracking" onClick={() => setDropdownOpen(false)}>
                      <FaSatellite />
                      Satellite Network
                    </DropdownItem>
                    <DropdownItem to="/live-street-view" onClick={() => setDropdownOpen(false)}>
                      <FaVideo />
                      Live Street View
                    </DropdownItem>
                    <DropdownItem to="/laser-weapon-defense" onClick={() => setDropdownOpen(false)}>
                      <FaBolt />
                      Laser Weapon Defense
                    </DropdownItem>
                    <DropdownItem to="/phone-tracker" onClick={() => setDropdownOpen(false)}>
                      <FaPhone />
                      UK Phone Tracker
                    </DropdownItem>
                    <DropdownItem to="/auracast-defense" onClick={() => setDropdownOpen(false)}>
                      <FaShieldAlt />
                      Auracast Defense
                    </DropdownItem>
                    <DropdownItem to="/audio-master" onClick={() => setDropdownOpen(false)}>
                      <FaCog />
                      Audio Master
                    </DropdownItem>
                    <DropdownItem to="/security-settings" onClick={() => setDropdownOpen(false)}>
                      <FaShieldAlt />
                      Security Settings
                    </DropdownItem>
                  </DropdownMenu>
                </DropdownContainer>
              </NavContainer>
            </Header>

            <Content>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/sentinel-ai" element={<SentinelAI />} />
                <Route path="/security-analyzer" element={<SecurityAnalyzer />} />
                <Route path="/quantum-visualization" element={<QuantumVisualization />} />
                <Route path="/auracast-defense" element={<AuracastDefense />} />
                <Route path="/wireless-threat-detection" element={<WirelessThreatDetection />} />
                <Route path="/3d-visualization" element={<ThreatVisualization3D />} />
                <Route path="/advanced-visualization" element={<AdvancedVisualization />} />
                <Route path="/security-authentication" element={<SecurityAuthentication />} />
                <Route path="/audio-master" element={<AudioMaster />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/drone-defense" element={<DroneDefenseControl />} />
                <Route path="/satellite-tracking" element={<SatelliteTracking />} />
                <Route path="/live-street-view" element={<LiveStreetView />} />
                <Route path="/laser-weapon-defense" element={<LaserWeaponDefense />} />
                <Route path="/phone-tracker" element={<PhoneTracker />} />
                <Route path="/security-dashboard" element={<SecurityStatusDashboard />} />
                <Route path="/security-settings" element={<SecuritySettings />} />
              </Routes>
            </Content>

            <Footer>
              <FooterContainer>
                <FooterSection>
                  <FooterLink to="/security-reset">Security Reset</FooterLink>
                  <FooterLink to="/admin-login">Administrator</FooterLink>
                </FooterSection>
                <div>
                  <span style={{ color: '#88cccc', fontSize: '0.9rem' }}>
                    QASIA v2.0 - Quantum Security Platform
                  </span>
                </div>
              </FooterContainer>
            </Footer>

            <AIAssistant />
          </AppContainer>
        </ErrorBoundary>
      </Router>
    </ThemeProvider>
  );
}

export default App;