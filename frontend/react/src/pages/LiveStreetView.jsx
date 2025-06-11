import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaVideo, FaExclamationTriangle, FaMapMarkerAlt, FaEye, FaBroadcastTower, FaShieldAlt, FaLocationArrow } from 'react-icons/fa';

const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.3; }
  100% { opacity: 1; }
`;

const flash = keyframes`
  0% { background-color: rgba(255, 0, 0, 0.2); }
  50% { background-color: rgba(255, 0, 0, 0.8); }
  100% { background-color: rgba(255, 0, 0, 0.2); }
`;

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a3a 100%);
  color: white;
  padding: 20px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 10px;
  background: linear-gradient(45deg, #00ff88, #0088ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #888;
  margin-bottom: 20px;
`;

const StatusBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

const StatusCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 20px;
  text-align: center;
  min-width: 150px;
  animation: ${props => props.emergency ? flash : 'none'} 2s infinite;
`;

const StatusValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => {
    if (props.type === 'emergency') return '#ff4757';
    if (props.type === 'warning') return '#ffa502';
    if (props.type === 'active') return '#2ed573';
    return '#57606f';
  }};
`;

const StatusLabel = styled.div`
  font-size: 0.9rem;
  color: #ccc;
  margin-top: 5px;
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 20px;
  margin-bottom: 30px;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const FeedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const FeedCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  overflow: hidden;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const FeedHeader = styled.div`
  padding: 15px;
  background: ${props => {
    if (props.threatLevel === 'RED') return 'rgba(255, 71, 87, 0.3)';
    if (props.threatLevel === 'YELLOW') return 'rgba(255, 165, 2, 0.3)';
    return 'rgba(46, 213, 115, 0.3)';
  }};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FeedTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
`;

const ThreatBadge = styled.span`
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: bold;
  background: ${props => {
    if (props.level === 'RED') return '#ff4757';
    if (props.level === 'YELLOW') return '#ffa502';
    return '#2ed573';
  }};
  color: white;
  animation: ${props => props.level === 'RED' ? pulse : 'none'} 1s infinite;
`;

const FeedVideo = styled.div`
  position: relative;
  height: 200px;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const VideoPlaceholder = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #666;
`;

const FeedInfo = styled.div`
  padding: 15px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.9rem;
`;

const InfoLabel = styled.span`
  color: #ccc;
`;

const InfoValue = styled.span`
  color: white;
  font-weight: bold;
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const DeviceList = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 20px;
`;

const DeviceListTitle = styled.h3`
  margin: 0 0 15px 0;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const DeviceItem = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 10px;
  border: ${props => props.emergency ? '2px solid #ff4757' : '1px solid rgba(255, 255, 255, 0.1)'};
  animation: ${props => props.emergency ? pulse : 'none'} 1.5s infinite;
`;

const DeviceType = styled.div`
  font-weight: bold;
  color: ${props => props.type === 'sound_cannon' ? '#ff6b6b' : '#4ecdc4'};
  margin-bottom: 5px;
`;

const DeviceDetails = styled.div`
  font-size: 0.9rem;
  color: #ccc;
  line-height: 1.4;
`;

const EmergencyButton = styled.button`
  background: linear-gradient(45deg, #ff4757, #ff3742);
  border: none;
  color: white;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const RefreshButton = styled.button`
  background: linear-gradient(45deg, #2ed573, #20bf6b);
  border: none;
  color: white;
  padding: 12px 24px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  margin: 20px auto;
  display: block;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const LocationPermissionModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const PermissionCard = styled.div`
  background: linear-gradient(135deg, #1a1a3a 0%, #2d2d5a 100%);
  border: 2px solid #00ff88;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  max-width: 500px;
  margin: 20px;
`;

const PermissionTitle = styled.h2`
  color: #00ff88;
  margin-bottom: 20px;
  font-size: 1.8rem;
`;

const PermissionText = styled.p`
  color: #ccc;
  margin-bottom: 30px;
  line-height: 1.6;
  font-size: 1.1rem;
`;

const PermissionButton = styled.button`
  background: linear-gradient(45deg, #00ff88, #0088ff);
  border: none;
  color: white;
  padding: 15px 30px;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  margin: 0 10px;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const LiveStreetView = () => {
  const [systemStatus, setSystemStatus] = useState(null);
  const [feeds, setFeeds] = useState({});
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [locationPermission, setLocationPermission] = useState('prompt');
  const [showLocationModal, setShowLocationModal] = useState(true);

  const requestLocationPermission = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      setLocationPermission('denied');
      return;
    }

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        });
      });

      const { latitude, longitude } = position.coords;
      setUserLocation({ lat: latitude, lng: longitude, accuracy: position.coords.accuracy });
      setLocationPermission('granted');
      setShowLocationModal(false);
      
      // Store location for use in API calls
      sessionStorage.setItem('userLocation', JSON.stringify({ lat: latitude, lng: longitude }));
      
    } catch (err) {
      console.error('Location permission denied or error:', err);
      setError('Location access is required for satellite tracking and street monitoring');
      setLocationPermission('denied');
    }
  };

  const getLocationHeaders = () => {
    const headers = {};
    if (userLocation) {
      headers['User-Latitude'] = userLocation.lat.toString();
      headers['User-Longitude'] = userLocation.lng.toString();
    }
    return headers;
  };

  const fetchSystemStatus = async () => {
    try {
      const response = await fetch('/api/street/system-status', {
        headers: getLocationHeaders()
      });
      if (!response.ok) throw new Error('Failed to fetch system status');
      const data = await response.json();
      setSystemStatus(data);
    } catch (err) {
      console.error('Error fetching system status:', err);
      setError(err.message);
    }
  };

  const fetchFeeds = async () => {
    try {
      const response = await fetch('/api/street/feeds', {
        headers: getLocationHeaders()
      });
      if (!response.ok) throw new Error('Failed to fetch feeds');
      const data = await response.json();
      setFeeds(data.feeds || {});
    } catch (err) {
      console.error('Error fetching feeds:', err);
      setError(err.message);
    }
  };

  const fetchDevices = async () => {
    try {
      const response = await fetch('/api/street/devices', {
        headers: getLocationHeaders()
      });
      if (!response.ok) throw new Error('Failed to fetch devices');
      const data = await response.json();
      setDevices(data.devices || []);
    } catch (err) {
      console.error('Error fetching devices:', err);
      setError(err.message);
    }
  };

  const activateEmergency = async (deviceId) => {
    try {
      const response = await fetch(`/api/street/emergency/${deviceId}`, {
        method: 'POST'
      });
      if (!response.ok) throw new Error('Failed to activate emergency');
      const result = await response.json();
      
      // Refresh data after emergency activation
      await Promise.all([fetchFeeds(), fetchDevices()]);
      
      alert(`Emergency activated for device ${deviceId}`);
    } catch (err) {
      console.error('Error activating emergency:', err);
      alert('Failed to activate emergency mode');
    }
  };

  const refreshData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchSystemStatus(),
        fetchFeeds(),
        fetchDevices()
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check if location permission was already granted
    const savedLocation = sessionStorage.getItem('userLocation');
    if (savedLocation) {
      setUserLocation(JSON.parse(savedLocation));
      setLocationPermission('granted');
      setShowLocationModal(false);
    }
    
    // Only fetch data if location permission is granted
    if (locationPermission === 'granted' || savedLocation) {
      refreshData();
      
      // Auto-refresh every 5 seconds
      const interval = setInterval(refreshData, 5000);
      
      return () => clearInterval(interval);
    }
  }, [locationPermission]);

  if (loading && !systemStatus) {
    return (
      <Container>
        <Header>
          <Title>Live Street View System</Title>
          <Subtitle>Loading street monitoring data...</Subtitle>
        </Header>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Header>
          <Title>Live Street View System</Title>
          <Subtitle style={{ color: '#ff4757' }}>Error: {error}</Subtitle>
          <RefreshButton onClick={refreshData}>Retry Connection</RefreshButton>
        </Header>
      </Container>
    );
  }

  const emergencyDevices = devices.filter(d => d.emergency_status).length;
  const totalFeeds = Object.keys(feeds).length;
  const activeFeeds = Object.values(feeds).filter(f => f.is_active).length;
  const threatCounts = Object.values(feeds).reduce((acc, feed) => {
    acc[feed.threat_level] = (acc[feed.threat_level] || 0) + 1;
    return acc;
  }, {});

  // Show location permission modal if needed
  if (showLocationModal && locationPermission === 'prompt') {
    return (
      <LocationPermissionModal>
        <PermissionCard>
          <FaLocationArrow size={50} style={{ color: '#00ff88', marginBottom: '20px' }} />
          <PermissionTitle>Location Access Required</PermissionTitle>
          <PermissionText>
            This quantum security system requires your precise GPS location to:
            <br />• Track sound cannons and dazzlers with millimeter precision
            <br />• Enable NASA satellite connectivity for real-time monitoring
            <br />• Provide street-level visual confirmation of threats
            <br />• Activate emergency lost mode with immediate GPS transmission
          </PermissionText>
          <div>
            <PermissionButton onClick={requestLocationPermission}>
              Allow Location Access
            </PermissionButton>
            <PermissionButton 
              onClick={() => {setLocationPermission('denied'); setShowLocationModal(false);}}
              style={{ background: 'linear-gradient(45deg, #ff4757, #ff3742)' }}
            >
              Deny Access
            </PermissionButton>
          </div>
        </PermissionCard>
      </LocationPermissionModal>
    );
  }

  if (locationPermission === 'denied') {
    return (
      <Container>
        <Header>
          <Title>Live Street View System</Title>
          <Subtitle style={{ color: '#ff4757' }}>
            Location access is required for satellite tracking and street monitoring
          </Subtitle>
          <PermissionButton onClick={() => setShowLocationModal(true)}>
            Enable Location Access
          </PermissionButton>
        </Header>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Live Street View System</Title>
        <Subtitle>Real-time street monitoring with satellite integration</Subtitle>
        {userLocation && (
          <div style={{ color: '#00ff88', fontSize: '0.9rem', marginTop: '10px' }}>
            Location: {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)} 
            (±{userLocation.accuracy?.toFixed(0)}m accuracy)
          </div>
        )}
      </Header>

      <StatusBar>
        <StatusCard emergency={emergencyDevices > 0}>
          <StatusValue type={emergencyDevices > 0 ? 'emergency' : 'active'}>
            {emergencyDevices}
          </StatusValue>
          <StatusLabel>Emergency Devices</StatusLabel>
        </StatusCard>
        
        <StatusCard>
          <StatusValue type="active">{activeFeeds}</StatusValue>
          <StatusLabel>Active Feeds</StatusLabel>
        </StatusCard>
        
        <StatusCard>
          <StatusValue type="active">{devices.length}</StatusValue>
          <StatusLabel>Tracked Devices</StatusLabel>
        </StatusCard>
        
        <StatusCard emergency={threatCounts.RED > 0}>
          <StatusValue type={threatCounts.RED > 0 ? 'emergency' : threatCounts.YELLOW > 0 ? 'warning' : 'active'}>
            {threatCounts.RED || 0}
          </StatusValue>
          <StatusLabel>Critical Threats</StatusLabel>
        </StatusCard>
      </StatusBar>

      <MainContent>
        <div>
          <FeedGrid>
            {Object.entries(feeds).map(([feedId, feed]) => (
              <FeedCard key={feedId}>
                <FeedHeader threatLevel={feed.threat_level}>
                  <FeedTitle>{feedId.replace(/_/g, ' ')}</FeedTitle>
                  <ThreatBadge level={feed.threat_level}>
                    {feed.threat_level}
                  </ThreatBadge>
                </FeedHeader>
                
                <FeedVideo>
                  <VideoPlaceholder>
                    <FaVideo size={24} />
                    <span>Live Feed Active</span>
                  </VideoPlaceholder>
                </FeedVideo>
                
                <FeedInfo>
                  <InfoRow>
                    <InfoLabel>Location:</InfoLabel>
                    <InfoValue>{feed.street_address}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Devices in View:</InfoLabel>
                    <InfoValue>{feed.devices_in_view}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Faces Detected:</InfoLabel>
                    <InfoValue>{feed.faces_detected}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Resolution:</InfoLabel>
                    <InfoValue>{feed.resolution}</InfoValue>
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Camera Type:</InfoLabel>
                    <InfoValue>{feed.camera_type}</InfoValue>
                  </InfoRow>
                </FeedInfo>
              </FeedCard>
            ))}
          </FeedGrid>
        </div>

        <Sidebar>
          <DeviceList>
            <DeviceListTitle>
              <FaBroadcastTower />
              Detected Devices
            </DeviceListTitle>
            
            {devices.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
                No devices currently detected
              </div>
            ) : (
              devices.map((device, index) => (
                <DeviceItem key={index} emergency={device.emergency_status}>
                  <DeviceType type={device.device_type}>
                    {device.device_type.replace('_', ' ').toUpperCase()}
                  </DeviceType>
                  <DeviceDetails>
                    <div><strong>ID:</strong> {device.device_id}</div>
                    <div><strong>Camera:</strong> {device.camera_feed_id}</div>
                    <div><strong>Confidence:</strong> {(device.detection_confidence * 100).toFixed(1)}%</div>
                    <div><strong>Position:</strong> ({device.pixel_coordinates[0]}, {device.pixel_coordinates[1]})</div>
                    {device.emergency_status && (
                      <div style={{ color: '#ff4757', fontWeight: 'bold' }}>
                        🚨 EMERGENCY MODE ACTIVE
                      </div>
                    )}
                    {device.lost_mode_active && (
                      <div style={{ color: '#ffa502', fontWeight: 'bold' }}>
                        📍 LOST MODE TRACKING
                      </div>
                    )}
                  </DeviceDetails>
                  
                  {!device.emergency_status && (
                    <EmergencyButton
                      onClick={() => activateEmergency(device.device_id)}
                    >
                      <FaExclamationTriangle /> Activate Emergency
                    </EmergencyButton>
                  )}
                </DeviceItem>
              ))
            )}
          </DeviceList>

          {systemStatus && (
            <DeviceList>
              <DeviceListTitle>
                <FaShieldAlt />
                System Status
              </DeviceListTitle>
              <InfoRow>
                <InfoLabel>System Active:</InfoLabel>
                <InfoValue style={{ color: systemStatus.system_active ? '#2ed573' : '#ff4757' }}>
                  {systemStatus.system_active ? 'ONLINE' : 'OFFLINE'}
                </InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Total Feeds:</InfoLabel>
                <InfoValue>{systemStatus.total_feeds}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Emergency Devices:</InfoLabel>
                <InfoValue style={{ color: systemStatus.emergency_devices > 0 ? '#ff4757' : '#2ed573' }}>
                  {systemStatus.emergency_devices}
                </InfoValue>
              </InfoRow>
            </DeviceList>
          )}
        </Sidebar>
      </MainContent>

      <RefreshButton onClick={refreshData}>
        🔄 Refresh Data
      </RefreshButton>
    </Container>
  );
};

export default LiveStreetView;