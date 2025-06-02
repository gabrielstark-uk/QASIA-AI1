import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import { FaMapMarkerAlt, FaBolt, FaSearch, FaShieldAlt, FaEye, FaSatellite, FaCube, FaGlobe, FaThermometerHalf, FaMobile, FaCamera, FaLayerGroup, FaLink } from 'react-icons/fa';

const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Subtitle = styled.h2`
  position: relative;
  z-index: 1;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`;

const VisualizationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const VisualizationCard = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  height: 400px;
  position: relative;
  overflow: hidden;
`;

const SectionTitle = styled.h3`
  color: ${globalTheme.colors.primaryGold};
  margin: 0 0 1.5rem 0;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InteractiveMap = styled.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(45deg, #1a1a2e 0%, #16213e 50%, #0f1419 100%);
  border-radius: ${globalTheme.borderRadius.small};
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(212, 175, 55, 0.3);
`;

const MapOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.6) 4px, transparent 4px),
    radial-gradient(circle at 75% 30%, rgba(255, 71, 87, 0.8) 6px, transparent 6px),
    radial-gradient(circle at 40% 70%, rgba(255, 215, 0, 0.6) 4px, transparent 4px),
    radial-gradient(circle at 80% 80%, rgba(46, 204, 113, 0.6) 5px, transparent 5px),
    radial-gradient(circle at 60% 40%, rgba(255, 71, 87, 0.9) 7px, transparent 7px),
    radial-gradient(circle at 20% 60%, rgba(59, 130, 246, 0.7) 5px, transparent 5px);
  animation: threatMovement 4s ease-in-out infinite;
  
  @keyframes threatMovement {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(2px, -2px); }
  }
`;

const HeatMapOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(ellipse at 30% 40%, rgba(255, 71, 87, 0.3) 0%, transparent 50%),
    radial-gradient(ellipse at 70% 60%, rgba(255, 159, 67, 0.2) 0%, transparent 40%),
    radial-gradient(ellipse at 50% 20%, rgba(59, 130, 246, 0.2) 0%, transparent 45%);
  animation: heatPulse 3s ease-in-out infinite alternate;
  
  @keyframes heatPulse {
    0% { opacity: 0.6; }
    100% { opacity: 0.9; }
  }
`;

const ThermalOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    linear-gradient(45deg, 
      rgba(255, 0, 0, 0.3) 0%, 
      rgba(255, 165, 0, 0.2) 25%, 
      rgba(255, 255, 0, 0.1) 50%, 
      rgba(0, 255, 0, 0.1) 75%, 
      rgba(0, 0, 255, 0.2) 100%);
  mix-blend-mode: overlay;
  animation: thermalShift 5s ease-in-out infinite;
  
  @keyframes thermalShift {
    0%, 100% { filter: hue-rotate(0deg); }
    50% { filter: hue-rotate(30deg); }
  }
`;

const ARViewport = styled.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  border-radius: ${globalTheme.borderRadius.small};
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(212, 175, 55, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ARThreatMarker = styled.div`
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${props => props.$color || '#ff4757'};
  box-shadow: 0 0 20px ${props => props.$color || '#ff4757'};
  animation: arPulse 2s ease-in-out infinite;
  
  @keyframes arPulse {
    0%, 100% { transform: scale(1); opacity: 0.8; }
    50% { transform: scale(1.2); opacity: 1; }
  }
`;

const AROverlay = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #00ff00;
  font-family: 'Courier New', monospace;
  text-align: center;
  font-size: 0.9rem;
  border: 1px solid #00ff00;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 4px;
`;

const SatelliteDisplay = styled.div`
  width: 100%;
  height: 300px;
  background: radial-gradient(circle at center, #0f1419 0%, #1a1a2e 100%);
  border-radius: ${globalTheme.borderRadius.small};
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(212, 175, 55, 0.3);
`;

const SatelliteGrid = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.2) 1px, transparent 1px);
  background-size: 30px 30px;
`;

const SatelliteBeam = styled.div`
  position: absolute;
  width: 2px;
  height: 50px;
  background: linear-gradient(to bottom, transparent, #00ffff, transparent);
  animation: satelliteScan 3s linear infinite;
  
  @keyframes satelliteScan {
    0% { transform: translateX(0) rotate(45deg); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateX(400px) rotate(45deg); opacity: 0; }
  }
`;

const ControlPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  margin-bottom: 2rem;
`;

const ControlGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const ControlButton = styled.button`
  background: ${props => props.$active ? 
    'linear-gradient(45deg, #3b82f6, #1d4ed8)' : 
    'rgba(16, 22, 58, 0.8)'};
  border: 1px solid ${props => props.$active ? '#3b82f6' : 'rgba(212, 175, 55, 0.3)'};
  color: white;
  padding: 1rem;
  border-radius: ${globalTheme.borderRadius.small};
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    border-color: ${globalTheme.colors.primaryGold};
    box-shadow: 0 2px 8px rgba(212, 175, 55, 0.3);
  }
`;

const StatsPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const StatCard = styled.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${globalTheme.borderRadius.small};
  padding: 1rem;
  text-align: center;
  
  h4 {
    color: ${globalTheme.colors.primaryGold};
    margin: 0 0 0.5rem 0;
    font-size: 0.9rem;
  }
  
  .value {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0.5rem 0;
  }
  
  .label {
    color: ${globalTheme.colors.textSecondary};
    font-size: 0.8rem;
  }
`;

const AdvancedVisualization = () => {
  const [activeVisualization, setActiveVisualization] = useState('3d');
  const [showThermal, setShowThermal] = useState(false);
  const [showHeatMap, setShowHeatMap] = useState(true);
  const [arMode, setArMode] = useState(false);
  const [satelliteConnected, setSatelliteConnected] = useState(true);

  const visualizationModes = [
    { id: '3d', name: '3D Threat Map', icon: FaCube },
    { id: 'heatmap', name: 'Heat Map Analytics', icon: FaThermometerHalf },
    { id: 'ar', name: 'AR Overlay', icon: FaMobile },
    { id: 'satellite', name: 'Satellite View', icon: FaSatellite }
  ];

  const stats = {
    threatsDetected: 187,
    highRiskZones: 8,
    satelliteAccuracy: 99.7,
    thermalSignatures: 34,
    arTargets: 12,
    mapPrecision: 0.3
  };

  return (
    <Container>
      <Header>
        <Title>🌐 Advanced Visualization & Mapping</Title>
        <Subtitle>
          Comprehensive spatial analysis with real-time satellite integration and augmented reality
        </Subtitle>
      </Header>

      <ControlPanel>
        <SectionTitle>
          <FaLayerGroup />
          Visualization Controls
        </SectionTitle>
        
        <ControlGrid>
          {visualizationModes.map(mode => {
            const IconComponent = mode.icon;
            return (
              <ControlButton
                key={mode.id}
                $active={activeVisualization === mode.id}
                onClick={() => setActiveVisualization(mode.id)}
              >
                <IconComponent />
                {mode.name}
              </ControlButton>
            );
          })}
          
          <ControlButton
            $active={showThermal}
            onClick={() => setShowThermal(!showThermal)}
          >
            <FaThermometerHalf />
            Thermal Overlay
          </ControlButton>
          
          <ControlButton
            $active={showHeatMap}
            onClick={() => setShowHeatMap(!showHeatMap)}
          >
            <FaBolt />
            Heat Map
          </ControlButton>
          
          <ControlButton
            $active={arMode}
            onClick={() => setArMode(!arMode)}
          >
            <FaCamera />
            AR Mode
          </ControlButton>
          
          <ControlButton
            $active={satelliteConnected}
            onClick={() => setSatelliteConnected(!satelliteConnected)}
          >
            <FaSatellite />
            Satellite Link
          </ControlButton>
        </ControlGrid>
      </ControlPanel>

      <VisualizationGrid>
        <VisualizationCard>
          <SectionTitle>
            <FaCube />
            3D Threat Visualization
          </SectionTitle>
          <InteractiveMap>
            <MapOverlay />
            {showHeatMap && <HeatMapOverlay />}
            {showThermal && <ThermalOverlay />}
          </InteractiveMap>
        </VisualizationCard>

        <VisualizationCard>
          <SectionTitle>
            <FaThermometerHalf />
            Heat Map Analytics
          </SectionTitle>
          <InteractiveMap>
            <HeatMapOverlay />
            {showThermal && <ThermalOverlay />}
          </InteractiveMap>
        </VisualizationCard>

        <VisualizationCard>
          <SectionTitle>
            <FaMobile />
            Augmented Reality Overlay
          </SectionTitle>
          <ARViewport>
            <ARThreatMarker $color="#ff4757" style={{ top: '20%', left: '30%' }} />
            <ARThreatMarker $color="#ff9f43" style={{ top: '60%', left: '70%' }} />
            <ARThreatMarker $color="#5865f2" style={{ top: '40%', left: '50%' }} />
            
            <AROverlay>
              AR MODE: ACTIVE<br />
              TARGETS: {stats.arTargets}<br />
              RANGE: 1KM
            </AROverlay>
          </ARViewport>
        </VisualizationCard>

        <VisualizationCard>
          <SectionTitle>
            <FaSatellite />
            Satellite Integration
          </SectionTitle>
          <SatelliteDisplay>
            <SatelliteGrid />
            <SatelliteBeam />
            <div style={{ 
              position: 'absolute', 
              top: '10px', 
              right: '10px', 
              color: '#00ffff', 
              fontSize: '0.8rem',
              fontFamily: 'Courier New'
            }}>
              SAT LINK: {satelliteConnected ? 'ACTIVE' : 'OFFLINE'}<br />
              PRECISION: {stats.satelliteAccuracy}%<br />
              UPDATE: 0.2s
            </div>
          </SatelliteDisplay>
        </VisualizationCard>
      </VisualizationGrid>

      <StatsPanel>
        <SectionTitle>
          <FaSearch />
          Advanced Analytics Dashboard
        </SectionTitle>
        
        <StatGrid>
          <StatCard>
            <h4>Total Threats</h4>
            <div className="value">{stats.threatsDetected}</div>
            <div className="label">Detected</div>
          </StatCard>
          
          <StatCard>
            <h4>High-Risk Zones</h4>
            <div className="value" style={{color: '#ff4757'}}>{stats.highRiskZones}</div>
            <div className="label">Critical Areas</div>
          </StatCard>
          
          <StatCard>
            <h4>Satellite Accuracy</h4>
            <div className="value" style={{color: '#2ecc71'}}>{stats.satelliteAccuracy}%</div>
            <div className="label">GPS Precision</div>
          </StatCard>
          
          <StatCard>
            <h4>Thermal Signatures</h4>
            <div className="value" style={{color: '#ff9f43'}}>{stats.thermalSignatures}</div>
            <div className="label">Heat Sources</div>
          </StatCard>
          
          <StatCard>
            <h4>AR Targets</h4>
            <div className="value" style={{color: '#5865f2'}}>{stats.arTargets}</div>
            <div className="label">Mobile View</div>
          </StatCard>
          
          <StatCard>
            <h4>Map Precision</h4>
            <div className="value" style={{color: '#ffd700'}}>{stats.mapPrecision}m</div>
            <div className="label">Resolution</div>
          </StatCard>
        </StatGrid>
      </StatsPanel>
    </Container>
  );
};

export default AdvancedVisualization;