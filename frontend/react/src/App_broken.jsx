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
import ErrorBoundary from './components/ErrorBoundary';
import ElectrifiedBackground from './components/ElectrifiedBackground';
import StartupAnimation from './components/StartupAnimation';
import { globalTheme } from './styles/globalTheme';
import { FaChevronDown, FaCog, FaShieldAlt, FaBolt } from 'react-icons/fa';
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
  opacity: ${props => props.isOpen ? 1 : 0};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transform: translateY(${props => props.isOpen ? '0' : '-10px'});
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
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);

  React.useEffect(() => {
    // Check if user has already been authenticated
    const authStatus = localStorage.getItem('qasia_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuthenticated = () => {
    localStorage.setItem('qasia_authenticated', 'true');
    setIsAuthenticated(true);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('qasia_authenticated');
    localStorage.removeItem('qasia_security_configured');
    setIsAuthenticated(false);
    setIsMobileMenuOpen(false);
  };

  // Show security authentication screen if not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={globalTheme}>
        <ElectrifiedBackground />
        <SecurityAuthentication onAuthenticated={handleAuthenticated} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={globalTheme}>
      <Router>
        <ElectrifiedBackground />
        <AppContainer>
        <Header>
          <NavContainer>
            <Logo to="/">
              Q A S I A
            </Logo>

            <Nav>
              <NavLink to="/audio-master">Audio Master</NavLink>
              <NavLink to="/security-analyzer">Security Analyzer</NavLink>
              <NavLink to="/auracast-defense">Auracast Defense</NavLink>
              <NavLink to="/wireless-threat-detection">Wireless Detection</NavLink>
              <NavLink to="/3d-visualization">3D Visualization</NavLink>
              <NavLink to="/advanced-visualization">Advanced Mapping</NavLink>
              <NavLink to="/drone-defense">Drone Defense</NavLink>
            </Nav>

            <MobileMenuButton onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? 'X' : 'MENU'}
            </MobileMenuButton>
          </NavContainer>

          <MobileMenu $isOpen={isMobileMenuOpen}>
            <MobileNavLink to="/" onClick={closeMobileMenu}>Home</MobileNavLink>
            <MobileNavLink to="/audio-master" onClick={closeMobileMenu}>Audio Master</MobileNavLink>
            <MobileNavLink to="/security-analyzer" onClick={closeMobileMenu}>Security Analyzer</MobileNavLink>
            <MobileNavLink to="/auracast-defense" onClick={closeMobileMenu}>Auracast Defense</MobileNavLink>
            <MobileNavLink to="/wireless-threat-detection" onClick={closeMobileMenu}>Wireless Detection</MobileNavLink>
            <MobileNavLink to="/3d-visualization" onClick={closeMobileMenu}>3D Visualization</MobileNavLink>
            <MobileNavLink to="/advanced-visualization" onClick={closeMobileMenu}>Advanced Mapping</MobileNavLink>
            <MobileNavLink to="/drone-defense" onClick={closeMobileMenu}>Drone Defense</MobileNavLink>
          </MobileMenu>
        </Header>

        <main>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/audio-master" element={<AudioMaster />} />
              <Route path="/security-analyzer" element={<SecurityAnalyzer />} />
              <Route path="/auracast-defense" element={<AuracastDefense />} />
              <Route path="/wireless-threat-detection" element={<WirelessThreatDetection />} />
              <Route path="/3d-visualization" element={<ThreatVisualization3D />} />
              <Route path="/advanced-visualization" element={<AdvancedVisualization />} />
              <Route path="/drone-defense" element={<DroneDefenseControl />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </ErrorBoundary>
        </main>

        <Footer>
          <FooterContent>
            <FooterLogo to="/">Q A S I A Platform</FooterLogo>
            <Copyright>
              © 2025 Quantum Security Platform. Advanced threat detection and neutralization.
              <br />
              <div style={{ marginTop: '1rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
                <Link to="/admin" style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', fontSize: '0.8rem' }}>
                  Administrator
                </Link>
                <span 
                  onClick={handleLogout} 
                  style={{ color: 'rgba(255, 255, 255, 0.6)', cursor: 'pointer', fontSize: '0.8rem' }}
                >
                  Security Reset
                </span>
              </div>
            </Copyright>
          </FooterContent>
        </Footer>
        </AppContainer>
      </Router>
    </ThemeProvider>
  );
};

export default App;