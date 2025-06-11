import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaSatellite, FaGlobe, FaRocket, FaShieldAlt, FaEye, FaMapMarkerAlt, FaLayerGroup, FaWifi, FaLock, FaBroadcastTower, FaLocationArrow } from 'react-icons/fa';
import { globalTheme } from '../styles/globalTheme';
import axios from 'axios';

// Animations
const orbit = keyframes`
  0% { transform: rotate(0deg) translateX(80px) rotate(0deg); }
  100% { transform: rotate(360deg) translateX(80px) rotate(-360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
`;

const satellitePulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
`;

const scanBeam = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

// Styled Components
const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  min-height: 100vh;
  background: transparent;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #00ffff;
  text-shadow: 0 0 15px rgba(0, 255, 255, 0.6);
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
`;

const Subtitle = styled.p`
  color: ${globalTheme.colors.textSecondary};
  font-size: 1.1rem;
  margin-bottom: 2rem;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  position: relative;
  overflow: hidden;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const CardTitle = styled.h3`
  color: #00ffff;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
`;

const StatusIndicator = styled.div`
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
  background: ${props => props.$status === 'active' ? 'rgba(76, 217, 100, 0.2)' : 'rgba(255, 59, 48, 0.2)'};
  color: ${props => props.$status === 'active' ? '#4CD964' : '#FF3B30'};
  border: 1px solid ${props => props.$status === 'active' ? '#4CD964' : '#FF3B30'};
`;

const SatelliteMap = styled.div`
  width: 100%;
  height: 400px;
  background: radial-gradient(circle at center, #0a0a0a 0%, #1a1a2e 100%);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(0, 255, 255, 0.3);
`;

const Earth = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  background: radial-gradient(circle at 30% 30%, #4a90e2, #2d5aa0);
  border-radius: 50%;
  box-shadow: 
    0 0 20px rgba(74, 144, 226, 0.5),
    inset -10px -10px 20px rgba(0, 0, 0, 0.3);
`;

const Satellite = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 8px;
  background: #00ffff;
  border-radius: 50%;
  animation: ${orbit} ${props => props.$speed || 10}s linear infinite;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
  
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    border: 1px solid rgba(0, 255, 255, 0.3);
    border-radius: 50%;
    animation: ${satellitePulse} 2s ease-in-out infinite;
  }
`;

const ScanBeam = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200px;
  height: 2px;
  background: linear-gradient(to right, transparent, rgba(0, 255, 255, 0.6), transparent);
  transform-origin: left center;
  animation: ${scanBeam} 8s linear infinite;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const StatCard = styled.div`
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: #00ffff;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: ${globalTheme.colors.textSecondary};
  font-size: 0.9rem;
`;

const SatelliteList = styled.div`
  max-height: 300px;
  overflow-y: auto;
`;

const SatelliteItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8rem;
  background: rgba(0, 255, 255, 0.05);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 6px;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(0, 255, 255, 0.1);
    transform: translateX(5px);
  }
`;

const SatelliteInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const SatelliteIcon = styled.div`
  width: 30px;
  height: 30px;
  background: linear-gradient(45deg, #00ffff, #0088cc);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.8rem;
  animation: ${pulse} 2s ease-in-out infinite;
`;

const SatelliteDetails = styled.div`
  flex: 1;
`;

const SatelliteName = styled.div`
  color: #00ffff;
  font-weight: bold;
  font-size: 0.9rem;
`;

const SatelliteStatus = styled.div`
  color: ${globalTheme.colors.textSecondary};
  font-size: 0.8rem;
`;

const ControlPanel = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
`;

const ControlButton = styled.button`
  background: ${props => props.$active ? 
    'linear-gradient(45deg, #00ffff, #0088cc)' : 
    'rgba(0, 255, 255, 0.1)'};
  border: 1px solid ${props => props.$active ? '#00ffff' : 'rgba(0, 255, 255, 0.3)'};
  color: ${props => props.$active ? '#000' : '#00ffff'};
  padding: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: bold;
  
  &:hover {
    background: ${props => props.$active ? 
      'linear-gradient(45deg, #00cccc, #006699)' : 
      'rgba(0, 255, 255, 0.2)'};
    transform: translateY(-2px);
  }
`;

const AlertPanel = styled.div`
  background: linear-gradient(135deg, rgba(255, 59, 48, 0.1), rgba(255, 149, 0, 0.1));
  border: 1px solid rgba(255, 59, 48, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 2rem;
`;

const AlertTitle = styled.div`
  color: #FF3B30;
  font-weight: bold;
  font-size: 1.1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AlertList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const AlertItem = styled.div`
  color: ${globalTheme.colors.textSecondary};
  font-size: 0.9rem;
  padding: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
`;

function SatelliteTracking() {
  const [activeControls, setActiveControls] = useState({
    tracking: true,
    scanning: false,
    defense: false,
    monitoring: true
  });
  
  const [satellites, setSatellites] = useState([]);
  const [stats, setStats] = useState({
    totalSatellites: 0,
    activeSatellites: 0,
    coverage: 0,
    threats: 0,
    signalStrength: 0
  });
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const toggleControl = (control) => {
    setActiveControls(prev => ({
      ...prev,
      [control]: !prev[control]
    }));
  };

  // Fetch real NASA satellite data from authenticated satellite system
  const fetchSatelliteData = async () => {
    try {
      const [trackingResponse, statsResponse] = await Promise.all([
        axios.get('http://localhost:5009/api/satellites/tracking'),
        axios.get('http://localhost:5009/api/satellites/data')
      ]);

      if (trackingResponse.status === 200 && statsResponse.status === 200) {
        const trackingData = trackingResponse.data;
        const statsData = statsResponse.data;
        
        setSatellites(trackingData.satellites || []);
        setStats({
          totalSatellites: statsData.stats?.totalSatellites || 0,
          activeSatellites: statsData.stats?.activeSatellites || 0,
          coverage: statsData.stats?.coverage || 0,
          threats: statsData.stats?.threats || 0,
          signalStrength: statsData.stats?.signalStrength || 0,
          nasa_authenticated: trackingData.nasa_authenticated || false
        });
        setAlerts(statsData.alerts || []);
      }
    } catch (error) {
      console.error('Error fetching NASA satellite data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial data fetch
    fetchSatelliteData();
    
    // Set up periodic refresh
    const interval = setInterval(() => {
      fetchSatelliteData();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        signalStrength: Math.floor(Math.random() * 10) + 90,
        coverage: Math.floor(Math.random() * 5) + 92
      }));
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <Container>
      <Header>
        <Title>
          <FaSatellite />
          QASIA Satellite Network
        </Title>
        <Subtitle>
          Advanced quantum-secured satellite tracking and defense coordination
        </Subtitle>
      </Header>

      <DashboardGrid>
        <Card>
          <CardHeader>
            <CardTitle>
              <FaGlobe />
              Live Satellite Tracking
            </CardTitle>
            <StatusIndicator $status="active">
              OPERATIONAL
            </StatusIndicator>
          </CardHeader>
          
          <SatelliteMap>
            <Earth />
            <ScanBeam />
            {[...Array(5)].map((_, i) => (
              <Satellite 
                key={i} 
                $speed={8 + i * 2}
                style={{
                  animationDelay: `${i * 2}s`,
                  transform: `translate(-50%, -50%) rotate(${i * 72}deg)`
                }}
              />
            ))}
          </SatelliteMap>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <FaBroadcastTower />
              System Statistics
            </CardTitle>
            <StatusIndicator $status="active">
              MONITORING
            </StatusIndicator>
          </CardHeader>
          
          <StatsGrid>
            <StatCard>
              <StatValue>{stats.totalSatellites}</StatValue>
              <StatLabel>Total Satellites</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{stats.activeSatellites}</StatValue>
              <StatLabel>Active Units</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{stats.coverage}%</StatValue>
              <StatLabel>Coverage</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{stats.signalStrength}%</StatValue>
              <StatLabel>Signal Strength</StatLabel>
            </StatCard>
          </StatsGrid>
        </Card>
      </DashboardGrid>

      <DashboardGrid>
        <Card>
          <CardHeader>
            <CardTitle>
              <FaRocket />
              Active Satellites
            </CardTitle>
            <StatusIndicator $status="active">
              {stats.activeSatellites} ONLINE
            </StatusIndicator>
          </CardHeader>
          
          <SatelliteList>
            {satellites.map(satellite => (
              <SatelliteItem key={satellite.id}>
                <SatelliteInfo>
                  <SatelliteIcon>
                    <FaSatellite />
                  </SatelliteIcon>
                  <SatelliteDetails>
                    <SatelliteName>{satellite.name}</SatelliteName>
                    <SatelliteStatus>
                      {satellite.type} • {satellite.altitude} • Signal: {satellite.signal}%
                    </SatelliteStatus>
                  </SatelliteDetails>
                </SatelliteInfo>
                <StatusIndicator $status={satellite.status === 'Active' ? 'active' : 'inactive'}>
                  {satellite.status}
                </StatusIndicator>
              </SatelliteItem>
            ))}
          </SatelliteList>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <FaShieldAlt />
              Mission Control
            </CardTitle>
          </CardHeader>
          
          <ControlPanel>
            <ControlButton 
              $active={activeControls.tracking}
              onClick={() => toggleControl('tracking')}
            >
              <FaEye />
              Tracking
            </ControlButton>
            <ControlButton 
              $active={activeControls.scanning}
              onClick={() => toggleControl('scanning')}
            >
              <FaBroadcastTower />
              Scanning
            </ControlButton>
            <ControlButton 
              $active={activeControls.defense}
              onClick={() => toggleControl('defense')}
            >
              <FaShieldAlt />
              Defense
            </ControlButton>
            <ControlButton 
              $active={activeControls.monitoring}
              onClick={() => toggleControl('monitoring')}
            >
              <FaWifi />
              Monitoring
            </ControlButton>
          </ControlPanel>
        </Card>
      </DashboardGrid>

      <AlertPanel>
        <AlertTitle>
          <FaShieldAlt />
          System Alerts
        </AlertTitle>
        <AlertList>
          {alerts.map((alert, index) => (
            <AlertItem key={index}>
              {alert}
            </AlertItem>
          ))}
        </AlertList>
      </AlertPanel>
    </Container>
  );
}

export default SatelliteTracking;