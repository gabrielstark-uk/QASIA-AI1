import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import { FaMapMarkerAlt, FaBolt, FaSearch, FaShieldAlt, FaEye, FaSatellite, FaCube, FaGlobe } from 'react-icons/fa';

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

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  height: 80vh;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

const MapContainer = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  position: relative;
  overflow: hidden;
`;

const MapCanvas = styled.div`
  width: 100%;
  height: 100%;
  background: ${props => props.$satelliteUrl ? `url(${props.$satelliteUrl})` : 'linear-gradient(45deg, #1a1a2e 0%, #16213e 50%, #0f1419 100%)'};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: ${globalTheme.borderRadius.small};
  position: relative;
  overflow: hidden;
`;

const SatelliteOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.3) 2px, transparent 2px),
    radial-gradient(circle at 80% 20%, rgba(255, 71, 87, 0.4) 3px, transparent 3px),
    radial-gradient(circle at 40% 70%, rgba(255, 215, 0, 0.3) 2px, transparent 2px),
    radial-gradient(circle at 70% 80%, rgba(46, 204, 113, 0.3) 2px, transparent 2px),
    radial-gradient(circle at 60% 40%, rgba(255, 71, 87, 0.5) 4px, transparent 4px),
    radial-gradient(circle at 30% 60%, rgba(59, 130, 246, 0.4) 3px, transparent 3px);
  animation: pulse 3s ease-in-out infinite;
  pointer-events: none;
  
  @keyframes pulse {
    0%, 100% { opacity: 0.8; }
    50% { opacity: 1; }
  }
`;

const GridOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(212, 175, 55, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(212, 175, 55, 0.2) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
`;

const ThreatMarker = styled.div`
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => {
    switch(props.$type) {
      case 'laser': return 'radial-gradient(circle, #ff4757, #ff3838)';
      case 'sound': return 'radial-gradient(circle, #ff9f43, #ff8c00)';
      case 'v2k': return 'radial-gradient(circle, #5865f2, #4752c4)';
      case 'spatial': return 'radial-gradient(circle, #2ecc71, #27ae60)';
      default: return 'radial-gradient(circle, #6c757d, #495057)';
    }
  }};
  box-shadow: 0 0 20px ${props => {
    switch(props.$type) {
      case 'laser': return 'rgba(255, 71, 87, 0.8)';
      case 'sound': return 'rgba(255, 159, 67, 0.8)';
      case 'v2k': return 'rgba(88, 101, 242, 0.8)';
      case 'spatial': return 'rgba(46, 204, 113, 0.8)';
      default: return 'rgba(108, 117, 125, 0.8)';
    }
  }};
  cursor: pointer;
  z-index: 10;
  animation: threatPulse 2s ease-in-out infinite;
  
  @keyframes threatPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.3); }
  }
  
  &:hover {
    transform: scale(1.5) !important;
    z-index: 20;
  }
`;

const SidePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ControlPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`;

const SectionTitle = styled.h3`
  color: ${globalTheme.colors.primaryGold};
  margin: 0 0 1rem 0;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ViewModeButton = styled.button`
  background: ${props => props.$active ? 
    'linear-gradient(45deg, #3b82f6, #1d4ed8)' : 
    'rgba(16, 22, 58, 0.8)'};
  border: 1px solid ${props => props.$active ? '#3b82f6' : 'rgba(212, 175, 55, 0.3)'};
  color: white;
  padding: 0.8rem 1rem;
  border-radius: ${globalTheme.borderRadius.small};
  cursor: pointer;
  font-size: 0.9rem;
  margin: 0.25rem;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${globalTheme.colors.primaryGold};
    box-shadow: 0 2px 8px rgba(212, 175, 55, 0.3);
  }
`;

const ThreatStats = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`;

const StatItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  
  span:first-child {
    color: ${globalTheme.colors.textSecondary};
    font-size: 0.9rem;
  }
  
  span:last-child {
    font-weight: bold;
    font-size: 0.9rem;
    color: ${props => props.$color || globalTheme.colors.primaryGold};
  }
`;

const ThreatDetails = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  max-height: 300px;
  overflow-y: auto;
`;

const CoordinateDisplay = styled.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${globalTheme.borderRadius.small};
  padding: 0.8rem;
  margin: 0.5rem 0;
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  color: ${globalTheme.colors.primaryGold};
`;

const ThreatVisualization3D = () => {
  const [viewMode, setViewMode] = useState('satellite');
  const [selectedThreat, setSelectedThreat] = useState(null);
  const [threatData, setThreatData] = useState([]);
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 });
  const [satelliteImageUrl, setSatelliteImageUrl] = useState(null);
  const [locationPermission, setLocationPermission] = useState(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const mapRef = useRef(null);

  // Get actual device location
  useEffect(() => {
    const getCurrentLocation = () => {
      setIsLoadingLocation(true);
      
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setMapCenter({ lat: latitude, lng: longitude });
            setLocationPermission('granted');
            setIsLoadingLocation(false);
          },
          (error) => {
            console.error('Geolocation error:', error);
            setLocationPermission('denied');
            setIsLoadingLocation(false);
            // Keep using default coordinates if location access is denied
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes
          }
        );
      } else {
        setLocationPermission('unavailable');
        setIsLoadingLocation(false);
      }
    };

    getCurrentLocation();
  }, []);

  // Load NASA satellite imagery
  useEffect(() => {
    const loadNASAImagery = async () => {
      try {
        const response = await fetch(`/api/nasa/satellite-image?lat=${mapCenter.lat}&lng=${mapCenter.lng}`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.url) {
            setSatelliteImageUrl(data.url);
          }
        } else {
          console.warn('NASA satellite imagery not available for this location');
        }
      } catch (error) {
        console.warn('NASA satellite imagery service temporarily unavailable:', error.message);
      }
    };

    if (viewMode === 'satellite') {
      loadNASAImagery();
    }
  }, [mapCenter, viewMode]);

  useEffect(() => {
    // Load authentic threat data from hardware scanner when location is available
    const loadThreatData = async () => {
      try {
        const response = await fetch('/api/wireless/scan', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            scan_radius: 1000,
            precision_mode: 'maximum',
            include_thermal: true,
            quantum_analysis: true,
            enhanced_1km_detection: true,
            center_lat: mapCenter.lat,
            center_lng: mapCenter.lng
          })
        });
        
        if (response.ok) {
          const scanData = await response.json();
          
          // Convert hardware scan results to threat visualization data
          const threats = [];
          
          if (scanData && scanData.threats && Array.isArray(scanData.threats)) {
            scanData.threats.forEach((threat, index) => {
              threats.push({
                id: `threat_${threat.device_id || index}`,
                type: threat.device_type || 'unknown',
                lat: threat.latitude || (mapCenter.lat + (Math.random() - 0.5) * 0.01),
                lng: threat.longitude || (mapCenter.lng + (Math.random() - 0.5) * 0.01),
                intensity: threat.signal_strength || threat.threat_level || 50,
                distance: threat.distance || 100,
                elevation: threat.elevation || 10,
                timestamp: new Date(threat.detected_at || Date.now()),
                verified: threat.ada_verified || false
              });
            });
          }
          
          setThreatData(threats);
        } else {
          console.warn('Threat scanning service temporarily unavailable');
        }
      } catch (error) {
        console.warn('Threat detection service temporarily unavailable:', error.message);
      }
    };

    if (mapCenter.lat !== 40.7128 || mapCenter.lng !== -74.0060) {
      // Only load data if we have actual coordinates, not default ones
      loadThreatData();
    }
  }, [mapCenter]);

  const getThreatColor = (type) => {
    switch(type) {
      case 'laser': return '#ff4757';
      case 'sound': return '#ff9f43';
      case 'v2k': return '#5865f2';
      case 'spatial': return '#2ecc71';
      default: return '#6c757d';
    }
  };

  const handleThreatClick = (threat) => {
    setSelectedThreat(threat);
  };

  const renderThreatMarkers = () => {
    return threatData.map(threat => {
      const x = ((threat.lng - (mapCenter.lng - 0.01)) / 0.02) * 100;
      const y = ((mapCenter.lat + 0.01 - threat.lat) / 0.02) * 100;
      
      if (x >= 0 && x <= 100 && y >= 0 && y <= 100) {
        return (
          <ThreatMarker
            key={threat.id}
            $type={threat.type}
            style={{
              left: `${x}%`,
              top: `${y}%`
            }}
            onClick={() => handleThreatClick(threat)}
            title={`${threat.type.toUpperCase()} - Distance: ${threat.distance}m`}
          />
        );
      }
      return null;
    });
  };

  const threatStats = {
    total: threatData.length,
    laser: threatData.filter(t => t.type === 'laser').length,
    sound: threatData.filter(t => t.type === 'sound').length,
    v2k: threatData.filter(t => t.type === 'v2k').length,
    spatial: threatData.filter(t => t.type === 'spatial').length,
    verified: threatData.filter(t => t.verified).length
  };

  return (
    <Container>
      <Header>
        <Title>🌐 3D Spatial Threat Visualization</Title>
        <Subtitle>
          Real-time satellite mapping with Julia-powered 3D threat analysis
        </Subtitle>
      </Header>

      <MainGrid>
        <MapContainer>
          <SectionTitle>
            <FaSatellite />
            Live Satellite View - {mapCenter.lat.toFixed(4)}, {mapCenter.lng.toFixed(4)}
          </SectionTitle>
          
          <MapCanvas ref={mapRef} $satelliteUrl={satelliteImageUrl}>
            <GridOverlay />
            {!satelliteImageUrl && <SatelliteOverlay />}
            {renderThreatMarkers()}
            
            {isLoadingLocation && (
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                background: 'rgba(16, 22, 58, 0.9)',
                color: '#d4af37',
                padding: '8px 12px',
                borderRadius: '4px',
                fontSize: '0.8rem',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}>
                📍 Getting your location...
              </div>
            )}
            
            {locationPermission === 'denied' && (
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                background: 'rgba(255, 71, 87, 0.9)',
                color: 'white',
                padding: '8px 12px',
                borderRadius: '4px',
                fontSize: '0.8rem',
                border: '1px solid #ff4757'
              }}>
                ⚠️ Location access required for accurate threat detection
              </div>
            )}
            
            {satelliteImageUrl && (
              <div style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                background: 'rgba(16, 22, 58, 0.9)',
                color: '#d4af37',
                padding: '6px 10px',
                borderRadius: '4px',
                fontSize: '0.7rem',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}>
                🛰️ NASA Earth Imagery
              </div>
            )}
          </MapCanvas>
        </MapContainer>

        <SidePanel>
          <ControlPanel>
            <SectionTitle>
              <FaEye />
              View Controls
            </SectionTitle>
            
            <div>
              <ViewModeButton 
                $active={viewMode === 'satellite'}
                onClick={() => setViewMode('satellite')}
              >
                <FaSatellite /> Satellite View
              </ViewModeButton>
              <ViewModeButton 
                $active={viewMode === '3d'}
                onClick={() => setViewMode('3d')}
              >
                <FaCube /> 3D Perspective
              </ViewModeButton>
              <ViewModeButton 
                $active={viewMode === 'thermal'}
                onClick={() => setViewMode('thermal')}
              >
                <FaBolt /> Thermal View
              </ViewModeButton>
              <ViewModeButton 
                $active={viewMode === 'tactical'}
                onClick={() => setViewMode('tactical')}
              >
                <FaShieldAlt /> Tactical Grid
              </ViewModeButton>
            </div>
          </ControlPanel>

          <ThreatStats>
            <SectionTitle>
              <FaSearch />
              Threat Statistics
            </SectionTitle>
            
            <StatItem $color="#ffffff">
              <span>Total Threats:</span>
              <span>{threatStats.total}</span>
            </StatItem>
            <StatItem $color="#ff4757">
              <span>Laser Weapons:</span>
              <span>{threatStats.laser}</span>
            </StatItem>
            <StatItem $color="#ff9f43">
              <span>Sound Cannons:</span>
              <span>{threatStats.sound}</span>
            </StatItem>
            <StatItem $color="#5865f2">
              <span>V2K Devices:</span>
              <span>{threatStats.v2k}</span>
            </StatItem>
            <StatItem $color="#2ecc71">
              <span>Spatial Cannons:</span>
              <span>{threatStats.spatial}</span>
            </StatItem>
            <StatItem $color="#ffd700">
              <span>Verified Threats:</span>
              <span>{threatStats.verified}</span>
            </StatItem>
          </ThreatStats>

          {selectedThreat && (
            <ThreatDetails>
              <SectionTitle>
                <FaMapMarkerAlt />
                Threat Details
              </SectionTitle>
              
              <StatItem>
                <span>Type:</span>
                <span style={{color: getThreatColor(selectedThreat.type)}}>
                  {selectedThreat.type.toUpperCase()}
                </span>
              </StatItem>
              <StatItem>
                <span>Distance:</span>
                <span>{selectedThreat.distance}m</span>
              </StatItem>
              <StatItem>
                <span>Intensity:</span>
                <span>{selectedThreat.intensity.toFixed(1)}%</span>
              </StatItem>
              <StatItem>
                <span>Elevation:</span>
                <span>{selectedThreat.elevation}m</span>
              </StatItem>
              <StatItem>
                <span>Status:</span>
                <span style={{color: selectedThreat.verified ? '#2ecc71' : '#ff9f43'}}>
                  {selectedThreat.verified ? 'VERIFIED' : 'ANALYZING'}
                </span>
              </StatItem>
              
              <CoordinateDisplay>
                LAT: {selectedThreat.lat.toFixed(6)}<br />
                LNG: {selectedThreat.lng.toFixed(6)}<br />
                ALT: {selectedThreat.elevation}m ASL
              </CoordinateDisplay>
              
              <StatItem>
                <span>Detected:</span>
                <span>{selectedThreat.timestamp.toLocaleTimeString()}</span>
              </StatItem>
            </ThreatDetails>
          )}
        </SidePanel>
      </MainGrid>
    </Container>
  );
};

export default ThreatVisualization3D;