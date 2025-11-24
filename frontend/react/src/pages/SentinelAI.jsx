import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useThreatData } from '../contexts/ThreatDataContext';
import aiAssistantApi from '../api/aiAssistantApi';
import transmissionApi from '../api/transmissionApi';
import MusicPlayer from '../components/MusicPlayer';
import LiveTransmission from '../components/LiveTransmission';
import { 
  FaShieldAlt, 
  FaBrain, 
  FaCloud, 
  FaLock, 
  FaRobot, 
  FaNetworkWired,
  FaChartLine,
  FaUsers,
  FaMapMarkedAlt,
  FaCheckCircle,
  FaCog,
  FaExclamationTriangle,
  FaSync,
  FaBolt,
  FaServer,
  FaEye,
  FaBullhorn,
  FaWater,
  FaBroadcastTower,
  FaSatellite,
  FaVideo,
  FaMicrophone,
  FaPlay,
  FaStop,
  FaMusic
} from 'react-icons/fa';

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 10px rgba(138, 43, 226, 0.4); }
  50% { box-shadow: 0 0 25px rgba(138, 43, 226, 0.8); }
  100% { box-shadow: 0 0 10px rgba(138, 43, 226, 0.4); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, rgba(138, 43, 226, 0.1) 0%, rgba(75, 0, 130, 0.1) 100%);
  border-radius: 20px;
  border: 2px solid rgba(138, 43, 226, 0.3);
  animation: ${pulseGlow} 4s ease-in-out infinite;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(138, 43, 226, 0.1), transparent);
    animation: ${shimmer} 3s infinite;
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(90deg, #8a2be2, #9370db, #8a2be2);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const StatusBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const StatusBadge = styled.div`
  padding: 0.75rem 1.5rem;
  background: ${props => props.active ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 0, 0, 0.2)'};
  border: 1px solid ${props => props.active ? 'rgba(0, 255, 0, 0.5)' : 'rgba(255, 0, 0, 0.5)'};
  border-radius: 20px;
  color: ${props => props.active ? '#00ff00' : '#ff0000'};
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const RefreshButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #8a2be2, #9370db);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(138, 43, 226, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const StatCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(138, 43, 226, 0.4);
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(138, 43, 226, 0.8);
    box-shadow: 0 10px 30px rgba(138, 43, 226, 0.3);
  }
`;

const StatValue = styled.div`
  font-size: 3rem;
  font-weight: 700;
  color: #8a2be2;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  color: #8a2be2;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const FeatureCard = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 12px;
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(138, 43, 226, 0.1);
    border-color: rgba(138, 43, 226, 0.6);
    transform: translateY(-5px);
  }
`;

const FeatureHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const FeatureIcon = styled.div`
  font-size: 2.5rem;
  color: #8a2be2;
`;

const FeatureName = styled.h3`
  font-size: 1.3rem;
  color: #fff;
  margin: 0;
`;

const FeatureDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const FeatureStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(0, 255, 0, 0.8);
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const ActionButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(135deg, #8a2be2, #9370db);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(138, 43, 226, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ResultsPanel = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 12px;
  padding: 2rem;
  margin-top: 2rem;
`;

const ResultTitle = styled.h3`
  color: #8a2be2;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ResultContent = styled.pre`
  background: rgba(0, 0, 0, 0.5);
  padding: 1rem;
  border-radius: 8px;
  overflow-x: auto;
  color: #00ff00;
  font-size: 0.9rem;
  max-height: 400px;
  overflow-y: auto;
`;

const TabContainer = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 3rem;
`;

const TabHeader = styled.div`
  display: flex;
  background: rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid rgba(138, 43, 226, 0.3);
  overflow-x: auto;
`;

const Tab = styled.button`
  flex: 1;
  padding: 1.2rem 2rem;
  background: ${props => props.active ? 'rgba(138, 43, 226, 0.3)' : 'transparent'};
  border: none;
  border-bottom: 3px solid ${props => props.active ? '#8a2be2' : 'transparent'};
  color: ${props => props.active ? '#fff' : 'rgba(255, 255, 255, 0.6)'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;

  &:hover {
    background: rgba(138, 43, 226, 0.2);
    color: #fff;
  }
`;

const TabContent = styled.div`
  padding: 2rem;
`;

const ThreatGrid = styled.div`
  display: grid;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ThreatCard = styled.div`
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 8px;
  padding: 1rem;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1rem;
  align-items: center;
`;

const ThreatSeverity = styled.div`
  width: 8px;
  height: 100%;
  border-radius: 4px;
  background: ${props => {
    switch(props.severity) {
      case 'critical': return '#ff0000';
      case 'high': return '#ff6600';
      case 'medium': return '#ffaa00';
      default: return '#00ff00';
    }
  }};
`;

const ThreatInfo = styled.div`
  color: rgba(255, 255, 255, 0.9);
`;

const ThreatType = styled.div`
  font-weight: 600;
  color: #ff6666;
  margin-bottom: 0.3rem;
`;

const ThreatDetails = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
`;

const BroadcastPanel = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const BroadcastForm = styled.div`
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
`;

const Input = styled.input`
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(138, 43, 226, 0.4);
  border-radius: 8px;
  color: #fff;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #8a2be2;
  }
`;

const TextArea = styled.textarea`
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(138, 43, 226, 0.4);
  border-radius: 8px;
  color: #fff;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #8a2be2;
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(138, 43, 226, 0.4);
  border-radius: 8px;
  color: #fff;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #8a2be2;
  }

  option {
    background: #1a1a1a;
  }
`;

const DeviceList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const DeviceCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 8px;
  padding: 1rem;
`;

const DeviceName = styled.div`
  font-weight: 600;
  color: #00ffff;
  margin-bottom: 0.5rem;
`;

const DeviceInfo = styled.div`
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 0.3rem;
`;

const ConversationPanel = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  height: 500px;
  display: flex;
  flex-direction: column;
`;

const MessageList = styled.div`
  flex: 1;
  overflow-y: auto;
  margin-bottom: 1rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
`;

const Message = styled.div`
  margin-bottom: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  background: ${props => props.isUser ? 'rgba(138, 43, 226, 0.2)' : 'rgba(0, 255, 255, 0.1)'};
  border: 1px solid ${props => props.isUser ? 'rgba(138, 43, 226, 0.4)' : 'rgba(0, 255, 255, 0.3)'};
`;

const MessageHeader = styled.div`
  font-weight: 600;
  color: ${props => props.isUser ? '#8a2be2' : '#00ffff'};
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
`;

const MessageContent = styled.div`
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
`;

const InputRow = styled.div`
  display: flex;
  gap: 1rem;
`;

const SentinelAI = () => {
  const { 
    quantumData, 
    hardwareData, 
    satelliteData,
    streetViewData,
    abuseDetectionData,
    transmissionData,
    systemHealth,
    getTotalThreats,
    refreshAllData
  } = useThreatData();

  const [activeTab, setActiveTab] = useState('threat-posture');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastType, setBroadcastType] = useState('intercom');
  const [broadcastPriority, setBroadcastPriority] = useState('NORMAL');
  const [broadcastResult, setBroadcastResult] = useState(null);
  const [broadcastLoading, setBroadcastLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const totalThreats = getTotalThreats();

  const handleBroadcast = async () => {
    setBroadcastLoading(true);
    setBroadcastResult(null);
    
    try {
      let result;
      if (broadcastType === 'intercom') {
        result = await transmissionApi.sendIntercomBroadcast({
          message: broadcastMessage,
          priority: broadcastPriority,
          override_all: true
        });
      } else {
        result = await transmissionApi.sendTsunamiAlert({
          message: broadcastMessage,
          alert_level: 'CRITICAL',
          location: [0, 0],
          alert_type: 'TSUNAMI'
        });
      }
      
      setBroadcastResult({ success: true, data: result });
      setBroadcastMessage('');
      setTimeout(() => refreshAllData(), 1000);
    } catch (error) {
      setBroadcastResult({ success: false, error: error.message });
    } finally {
      setBroadcastLoading(false);
    }
  };

  const handleAiChat = async () => {
    if (!aiInput.trim()) return;

    const userMessage = { role: 'user', content: aiInput, timestamp: new Date().toISOString() };
    setAiMessages(prev => [...prev, userMessage]);
    setAiInput('');
    setAiLoading(true);

    try {
      const response = await aiAssistantApi.chat([...aiMessages, userMessage]);
      const assistantMessage = { 
        role: 'assistant', 
        content: response.message || response.response || 'No response', 
        timestamp: new Date().toISOString() 
      };
      setAiMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = { 
        role: 'assistant', 
        content: `Error: ${error.message}`, 
        timestamp: new Date().toISOString() 
      };
      setAiMessages(prev => [...prev, errorMessage]);
    } finally {
      setAiLoading(false);
    }
  };

  const allThreats = [
    ...(quantumData.threats || []).map(t => ({ ...t, source: 'Quantum', severity: t.severity || 'medium' })),
    ...(hardwareData.wirelessThreats || []).map(t => ({ ...t, source: 'Hardware', severity: t.severity || 'high' })),
    ...(satelliteData.detections || []).map(t => ({ ...t, source: 'Satellite', severity: 'high' })),
    ...(abuseDetectionData.recentDetections || []).map(t => ({ ...t, source: 'Abuse Detection', severity: t.severity || 'critical' }))
  ];

  return (
    <Container>
      <PageHeader>
        <Title>🛡️ Sentinel AI Command Center</Title>
        <Subtitle>
          Unified threat intelligence platform with real-time monitoring, broadcast controls, and AI-powered security analysis
        </Subtitle>
      </PageHeader>

      <StatusBar>
        <StatusBadge active={systemHealth.overall === 'operational'}>
          <FaCheckCircle />
          {systemHealth.overall === 'operational' ? 'ALL SYSTEMS OPERATIONAL' : 
           systemHealth.overall === 'degraded' ? 'SYSTEMS DEGRADED' : 'SYSTEMS CRITICAL'}
        </StatusBadge>
        <RefreshButton onClick={refreshAllData}>
          <FaSync />
          Refresh All Data
        </RefreshButton>
      </StatusBar>

      <StatsGrid>
        <StatCard>
          <StatValue>{totalThreats}</StatValue>
          <StatLabel>Total Active Threats</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{quantumData.threats?.length || 0}</StatValue>
          <StatLabel>Quantum Threats</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{hardwareData.wirelessThreats?.length || 0}</StatValue>
          <StatLabel>Wireless Threats</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{satelliteData.detections?.length || 0}</StatValue>
          <StatLabel>Satellite Detections</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{transmissionData.devices?.length || 0}</StatValue>
          <StatLabel>Broadcast Devices</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{transmissionData.activeBroadcasts?.length || 0}</StatValue>
          <StatLabel>Active Broadcasts</StatLabel>
        </StatCard>
      </StatsGrid>

      <TabContainer>
        <TabHeader>
          <Tab active={activeTab === 'threat-posture'} onClick={() => setActiveTab('threat-posture')}>
            <FaShieldAlt style={{ marginRight: '0.5rem' }} />
            Threat Posture
          </Tab>
          <Tab active={activeTab === 'broadcast'} onClick={() => setActiveTab('broadcast')}>
            <FaBroadcastTower style={{ marginRight: '0.5rem' }} />
            Broadcast Controls
          </Tab>
          <Tab active={activeTab === 'ai-assistant'} onClick={() => setActiveTab('ai-assistant')}>
            <FaBrain style={{ marginRight: '0.5rem' }} />
            AI Assistant
          </Tab>
          <Tab active={activeTab === 'music'} onClick={() => setActiveTab('music')}>
            <FaMusic style={{ marginRight: '0.5rem' }} />
            Music
          </Tab>
          <Tab active={activeTab === 'system-status'} onClick={() => setActiveTab('system-status')}>
            <FaCog style={{ marginRight: '0.5rem' }} />
            System Status
          </Tab>
        </TabHeader>

        <TabContent>
          {activeTab === 'threat-posture' && (
            <>
              <SectionTitle><FaShieldAlt /> Real-Time Threat Intelligence</SectionTitle>
              
              {allThreats.length === 0 ? (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '3rem', 
                  color: 'rgba(255, 255, 255, 0.6)' 
                }}>
                  <FaCheckCircle size={48} style={{ color: '#00ff00', marginBottom: '1rem' }} />
                  <h3 style={{ color: '#00ff00' }}>All Clear</h3>
                  <p>No active threats detected across all monitoring systems</p>
                </div>
              ) : (
                <ThreatGrid>
                  {allThreats.map((threat, index) => (
                    <ThreatCard key={index}>
                      <ThreatSeverity severity={threat.severity} />
                      <ThreatInfo>
                        <ThreatType>
                          {threat.threat_type || threat.type || `${threat.source} Threat`}
                        </ThreatType>
                        <ThreatDetails>
                          {threat.description || threat.details || threat.location || 'No details available'}
                        </ThreatDetails>
                        <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.5)', marginTop: '0.3rem' }}>
                          Source: {threat.source} | Severity: {threat.severity}
                          {threat.timestamp && ` | ${new Date(threat.timestamp).toLocaleString()}`}
                        </div>
                      </ThreatInfo>
                      <div>
                        <ActionButton onClick={() => alert('Neutralization protocol initiated')}>
                          <FaBolt /> Neutralize
                        </ActionButton>
                      </div>
                    </ThreatCard>
                  ))}
                </ThreatGrid>
              )}

              <div style={{ marginTop: '2rem' }}>
                <SectionTitle><FaChartLine /> Threat Distribution</SectionTitle>
                <StatsGrid>
                  <StatCard>
                    <StatValue style={{ color: '#00ffff' }}>{quantumData.threats?.length || 0}</StatValue>
                    <StatLabel>Quantum Security</StatLabel>
                  </StatCard>
                  <StatCard>
                    <StatValue style={{ color: '#ff6600' }}>{hardwareData.wirelessThreats?.length || 0}</StatValue>
                    <StatLabel>Wireless Scanning</StatLabel>
                  </StatCard>
                  <StatCard>
                    <StatValue style={{ color: '#ffaa00' }}>{satelliteData.detections?.length || 0}</StatValue>
                    <StatLabel>Satellite Tracking</StatLabel>
                  </StatCard>
                  <StatCard>
                    <StatValue style={{ color: '#ff0000' }}>{abuseDetectionData.recentDetections?.length || 0}</StatValue>
                    <StatLabel>Abuse Detection</StatLabel>
                  </StatCard>
                </StatsGrid>
              </div>
            </>
          )}

          {activeTab === 'broadcast' && (
            <>
              <SectionTitle><FaBroadcastTower /> Emergency Broadcast System</SectionTitle>
              
              <div style={{ marginBottom: '1rem', padding: '0.75rem', background: 'rgba(0, 0, 0, 0.3)', borderRadius: '8px', border: `1px solid ${systemHealth.transmission === 'operational' ? '#00ff00' : '#ff0000'}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: systemHealth.transmission === 'operational' ? '#00ff00' : '#ff0000' }}>
                  <FaCheckCircle />
                  <strong>Transmission System: {systemHealth.transmission === 'operational' ? 'Operational' : 'Offline'}</strong>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                  Devices: {transmissionData.devices?.length || 0} | Active Broadcasts: {transmissionData.activeBroadcasts?.length || 0}
                </div>
              </div>
              
              <BroadcastPanel>
                <h3 style={{ color: '#00ffff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaMicrophone />
                  Broadcast Configuration
                </h3>
                
                <BroadcastForm>
                  <FormGroup>
                    <Label>Broadcast Type</Label>
                    <Select value={broadcastType} onChange={(e) => setBroadcastType(e.target.value)}>
                      <option value="intercom">Security Intercom</option>
                      <option value="tsunami">Tsunami Alert</option>
                    </Select>
                  </FormGroup>

                  {broadcastType === 'intercom' && (
                    <FormGroup>
                      <Label>Priority Level</Label>
                      <Select value={broadcastPriority} onChange={(e) => setBroadcastPriority(e.target.value)}>
                        <option value="LOW">Low Priority</option>
                        <option value="NORMAL">Normal Priority</option>
                        <option value="HIGH">High Priority</option>
                        <option value="CRITICAL">Critical Priority</option>
                        <option value="EMERGENCY">Emergency Override</option>
                      </Select>
                    </FormGroup>
                  )}

                  <FormGroup>
                    <Label>Message</Label>
                    <TextArea
                      value={broadcastMessage}
                      onChange={(e) => setBroadcastMessage(e.target.value)}
                      placeholder={broadcastType === 'tsunami' 
                        ? 'Enter tsunami warning message...' 
                        : 'Enter security announcement message...'}
                    />
                  </FormGroup>

                  <ActionButton 
                    onClick={handleBroadcast} 
                    disabled={!broadcastMessage.trim() || broadcastLoading}
                    style={{ marginTop: '1rem' }}
                  >
                    {broadcastLoading ? (
                      <>
                        <FaSync className="fa-spin" /> Broadcasting...
                      </>
                    ) : (
                      <>
                        <FaPlay /> Initiate Broadcast
                      </>
                    )}
                  </ActionButton>
                </BroadcastForm>

                {broadcastResult && (
                  <ResultsPanel style={{ marginTop: '1.5rem' }}>
                    <ResultTitle>
                      {broadcastResult.success ? (
                        <FaCheckCircle color="#00ff00" />
                      ) : (
                        <FaExclamationTriangle color="#ff0000" />
                      )}
                      {broadcastResult.success ? 'Broadcast Successful' : 'Broadcast Failed'}
                    </ResultTitle>
                    <ResultContent>
                      {JSON.stringify(broadcastResult.data || broadcastResult.error, null, 2)}
                    </ResultContent>
                  </ResultsPanel>
                )}
              </BroadcastPanel>

              <SectionTitle><FaBroadcastTower /> Active Broadcast Devices ({transmissionData.devices?.length || 0})</SectionTitle>
              
              {transmissionData.devices?.length > 0 ? (
                <DeviceList>
                  {transmissionData.devices.map((device, index) => (
                    <DeviceCard key={index}>
                      <DeviceName>{device.device_name || device.name || `Device ${index + 1}`}</DeviceName>
                      <DeviceInfo>
                        <strong>Type:</strong> {device.device_type || 'Directional Speaker'}
                      </DeviceInfo>
                      <DeviceInfo>
                        <strong>Location:</strong> {device.location || 'Unknown'}
                      </DeviceInfo>
                      <DeviceInfo>
                        <strong>Range:</strong> {device.max_range_meters || 0}m
                      </DeviceInfo>
                      <DeviceInfo>
                        <strong>Status:</strong>{' '}
                        <span style={{ color: device.status === 'active' ? '#00ff00' : '#ffaa00' }}>
                          {device.status || 'unknown'}
                        </span>
                      </DeviceInfo>
                    </DeviceCard>
                  ))}
                </DeviceList>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                  No broadcast devices registered
                </div>
              )}

              {transmissionData.activeBroadcasts?.length > 0 && (
                <>
                  <SectionTitle style={{ marginTop: '2rem' }}>
                    <FaPlay /> Active Broadcasts ({transmissionData.activeBroadcasts.length})
                  </SectionTitle>
                  
                  <ThreatGrid>
                    {transmissionData.activeBroadcasts.map((broadcast, index) => (
                      <ThreatCard key={index} style={{ borderColor: 'rgba(0, 255, 255, 0.5)' }}>
                        <ThreatSeverity severity="high" style={{ background: '#00ffff' }} />
                        <ThreatInfo>
                          <ThreatType style={{ color: '#00ffff' }}>
                            {broadcast.broadcast_type || 'Broadcast'}
                          </ThreatType>
                          <ThreatDetails>
                            Message: {broadcast.message || broadcast.content}
                          </ThreatDetails>
                          <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.5)', marginTop: '0.3rem' }}>
                            Started: {broadcast.start_time ? new Date(broadcast.start_time).toLocaleString() : 'Unknown'}
                          </div>
                        </ThreatInfo>
                        <div>
                          <ActionButton onClick={() => alert('Stop broadcast functionality')}>
                            <FaStop /> Stop
                          </ActionButton>
                        </div>
                      </ThreatCard>
                    ))}
                  </ThreatGrid>
                </>
              )}
            </>
          )}

          {activeTab === 'music' && (
            <>
              <SectionTitle><FaMusic /> Defensive Audio Countermeasures</SectionTitle>
              
              <LiveTransmission detectedThreats={allThreats} />
              
              <div style={{ 
                background: 'rgba(138, 43, 226, 0.1)', 
                border: '1px solid rgba(138, 43, 226, 0.3)',
                borderRadius: '12px',
                padding: '1.5rem',
                marginBottom: '2rem'
              }}>
                <h4 style={{ color: '#8a2be2', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaShieldAlt /> Music Broadcasting System
                </h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6', marginBottom: '1rem' }}>
                  Broadcast specific songs via wireless waves directly to detected threat locations as defensive countermeasures.
                  Tracks marked as "COUNTERMEASURE" can be transmitted to neutralize threat sources.
                </p>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                  ⚡ Real-time transmission • 📡 10km wireless range • 🎵 Audio payload delivery
                </p>
              </div>
              
              <MusicPlayer detectedThreats={allThreats} />
            </>
          )}

          {activeTab === 'ai-assistant' && (
            <>
              <SectionTitle><FaBrain /> Sentinel AI Assistant</SectionTitle>
              
              <ConversationPanel>
                <MessageList>
                  {aiMessages.length === 0 ? (
                    <div style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.6)', padding: '2rem' }}>
                      <FaBrain size={48} style={{ color: '#8a2be2', marginBottom: '1rem' }} />
                      <h3>AI Assistant Ready</h3>
                      <p>Ask me about security threats, system status, or request automated responses</p>
                    </div>
                  ) : (
                    aiMessages.map((message, index) => (
                      <Message key={index} isUser={message.role === 'user'}>
                        <MessageHeader isUser={message.role === 'user'}>
                          {message.role === 'user' ? 'You' : 'Sentinel AI'}
                        </MessageHeader>
                        <MessageContent>{message.content}</MessageContent>
                      </Message>
                    ))
                  )}
                  {aiLoading && (
                    <Message isUser={false}>
                      <MessageHeader isUser={false}>Sentinel AI</MessageHeader>
                      <MessageContent>
                        <FaSync className="fa-spin" /> Analyzing...
                      </MessageContent>
                    </Message>
                  )}
                </MessageList>
                
                <InputRow>
                  <Input
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !aiLoading && handleAiChat()}
                    placeholder="Ask Sentinel AI about threats, system status, or request actions..."
                    disabled={aiLoading}
                  />
                  <ActionButton 
                    onClick={handleAiChat} 
                    disabled={!aiInput.trim() || aiLoading}
                    style={{ width: 'auto', padding: '0.75rem 2rem' }}
                  >
                    {aiLoading ? <FaSync className="fa-spin" /> : <FaBrain />} Send
                  </ActionButton>
                </InputRow>
              </ConversationPanel>

              <div style={{ 
                background: 'rgba(138, 43, 226, 0.1)', 
                border: '1px solid rgba(138, 43, 226, 0.3)',
                borderRadius: '12px',
                padding: '1.5rem',
                marginTop: '1rem'
              }}>
                <h4 style={{ color: '#8a2be2', marginBottom: '1rem' }}>Quick Commands</h4>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '0.75rem' 
                }}>
                  {[
                    'Analyze current threat posture',
                    'List all active threats',
                    'Check system health',
                    'Generate security report',
                    'Recommend countermeasures',
                    'Show broadcast history'
                  ].map((cmd, i) => (
                    <ActionButton
                      key={i}
                      onClick={() => {
                        setAiInput(cmd);
                        setTimeout(() => handleAiChat(), 100);
                      }}
                      style={{ fontSize: '0.85rem', padding: '0.6rem 1rem' }}
                    >
                      {cmd}
                    </ActionButton>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'system-status' && (
            <>
              <SectionTitle><FaServer /> Backend Systems Health</SectionTitle>
              
              <FeaturesGrid>
                <FeatureCard>
                  <FeatureHeader>
                    <FeatureIcon><FaBolt /></FeatureIcon>
                    <FeatureName>Quantum Security</FeatureName>
                  </FeatureHeader>
                  <FeatureDescription>
                    Real-time quantum threat detection and millimeter-precision GPS tracking
                  </FeatureDescription>
                  <FeatureStatus style={{ color: systemHealth.quantum === 'operational' ? '#00ff00' : '#ff0000' }}>
                    <FaCheckCircle size={12} />
                    {systemHealth.quantum === 'operational' ? 'Operational' : 'Offline'}
                  </FeatureStatus>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                    Active Threats: {quantumData.threats?.length || 0}
                  </div>
                </FeatureCard>

                <FeatureCard>
                  <FeatureHeader>
                    <FeatureIcon><FaNetworkWired /></FeatureIcon>
                    <FeatureName>Hardware Scanner</FeatureName>
                  </FeatureHeader>
                  <FeatureDescription>
                    Hardware-based wireless threat detection for EM weapons, dazzlers, and voice cloning
                  </FeatureDescription>
                  <FeatureStatus style={{ color: systemHealth.hardware === 'operational' ? '#00ff00' : '#ff0000' }}>
                    <FaCheckCircle size={12} />
                    {systemHealth.hardware === 'operational' ? 'Operational' : 'Offline'}
                  </FeatureStatus>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                    Wireless Threats: {hardwareData.wirelessThreats?.length || 0}
                  </div>
                </FeatureCard>

                <FeatureCard>
                  <FeatureHeader>
                    <FeatureIcon><FaSatellite /></FeatureIcon>
                    <FeatureName>Satellite Tracking</FeatureName>
                  </FeatureHeader>
                  <FeatureDescription>
                    Real-time facial recognition and tracking via satellite imagery integration
                  </FeatureDescription>
                  <FeatureStatus style={{ color: systemHealth.satellite === 'operational' ? '#00ff00' : '#ff0000' }}>
                    <FaCheckCircle size={12} />
                    {systemHealth.satellite === 'operational' ? 'Operational' : 'Offline'}
                  </FeatureStatus>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                    Detections: {satelliteData.detections?.length || 0}
                  </div>
                </FeatureCard>

                <FeatureCard>
                  <FeatureHeader>
                    <FeatureIcon><FaVideo /></FeatureIcon>
                    <FeatureName>Live Street View</FeatureName>
                  </FeatureHeader>
                  <FeatureDescription>
                    Real-time video feeds from street-level surveillance cameras and IoT devices
                  </FeatureDescription>
                  <FeatureStatus style={{ color: systemHealth.streetView === 'operational' ? '#00ff00' : '#ff0000' }}>
                    <FaCheckCircle size={12} />
                    {systemHealth.streetView === 'operational' ? 'Operational' : 'Offline'}
                  </FeatureStatus>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                    Active Feeds: {streetViewData.feeds?.length || 0}
                  </div>
                </FeatureCard>

                <FeatureCard>
                  <FeatureHeader>
                    <FeatureIcon><FaExclamationTriangle /></FeatureIcon>
                    <FeatureName>Abuse Detection</FeatureName>
                  </FeatureHeader>
                  <FeatureDescription>
                    Environmental abuse monitoring with real-time alerts and response protocols
                  </FeatureDescription>
                  <FeatureStatus style={{ color: systemHealth.abuseDetection === 'operational' ? '#00ff00' : '#ff0000' }}>
                    <FaCheckCircle size={12} />
                    {systemHealth.abuseDetection === 'operational' ? 'Operational' : 'Offline'}
                  </FeatureStatus>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                    Recent Detections: {abuseDetectionData.recentDetections?.length || 0}
                  </div>
                </FeatureCard>

                <FeatureCard>
                  <FeatureHeader>
                    <FeatureIcon><FaBroadcastTower /></FeatureIcon>
                    <FeatureName>Transmission Orchestrator</FeatureName>
                  </FeatureHeader>
                  <FeatureDescription>
                    Forceful broadcast system with 10km radius coverage via radio and BLE frequencies
                  </FeatureDescription>
                  <FeatureStatus style={{ color: systemHealth.transmission === 'operational' ? '#00ff00' : '#ff0000' }}>
                    <FaCheckCircle size={12} />
                    {systemHealth.transmission === 'operational' ? 'Operational' : 'Offline'}
                  </FeatureStatus>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                    Devices: {transmissionData.devices?.length || 0} | Active Broadcasts: {transmissionData.activeBroadcasts?.length || 0}
                  </div>
                </FeatureCard>
              </FeaturesGrid>
            </>
          )}
        </TabContent>
      </TabContainer>
    </Container>
  );
};

export default SentinelAI;
