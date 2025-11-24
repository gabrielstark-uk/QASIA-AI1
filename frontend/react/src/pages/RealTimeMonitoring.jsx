import React, { useState, useEffect, useMemo } from 'react';
import styled, { keyframes } from 'styled-components';
import { useThreatData } from '../contexts/ThreatDataContext';
import {
  FaShieldAlt,
  FaExclamationTriangle,
  FaMapMarkedAlt,
  FaClock,
  FaFilter,
  FaSync,
  FaBolt,
  FaSatellite,
  FaVideo,
  FaRadiation,
  FaCheckCircle,
  FaTimes,
  FaChartLine,
  FaNetworkWired
} from 'react-icons/fa';

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  max-width: 1600px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(90deg, #00ffff, #0080ff);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
`;

const ControlBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(0, 255, 255, 0.4);
  border-radius: 8px;
  color: #fff;
  font-size: 0.95rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #00ffff;
  }

  option {
    background: #1a1a1a;
  }
`;

const RefreshButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #00ffff, #0080ff);
  border: none;
  border-radius: 8px;
  color: #000;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 255, 255, 0.4);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(0, 255, 255, 0.6);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.2);
  }
`;

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.color || '#00ffff'};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const ThreatMapPanel = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  min-height: 600px;
`;

const PanelTitle = styled.h2`
  font-size: 1.5rem;
  color: #00ffff;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const ThreatGrid = styled.div`
  display: grid;
  gap: 1rem;
  max-height: 550px;
  overflow-y: auto;
  padding-right: 0.5rem;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 255, 255, 0.3);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 255, 255, 0.5);
  }
`;

const ThreatCard = styled.div`
  background: ${props => {
    switch(props.severity) {
      case 'critical': return 'rgba(255, 0, 0, 0.1)';
      case 'high': return 'rgba(255, 100, 0, 0.1)';
      case 'medium': return 'rgba(255, 170, 0, 0.1)';
      default: return 'rgba(0, 255, 255, 0.05)';
    }
  }};
  border: 1px solid ${props => {
    switch(props.severity) {
      case 'critical': return 'rgba(255, 0, 0, 0.4)';
      case 'high': return 'rgba(255, 100, 0, 0.4)';
      case 'medium': return 'rgba(255, 170, 0, 0.4)';
      default: return 'rgba(0, 255, 255, 0.3)';
    }
  }};
  border-radius: 8px;
  padding: 1rem;
  animation: ${slideIn} 0.3s ease-out;
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(5px);
    box-shadow: 0 5px 20px rgba(0, 255, 255, 0.2);
  }
`;

const ThreatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
`;

const ThreatType = styled.div`
  font-weight: 600;
  color: ${props => {
    switch(props.severity) {
      case 'critical': return '#ff0000';
      case 'high': return '#ff6600';
      case 'medium': return '#ffaa00';
      default: return '#00ffff';
    }
  }};
  font-size: 1rem;
`;

const ThreatBadge = styled.span`
  padding: 0.25rem 0.75rem;
  background: ${props => {
    switch(props.type) {
      case 'critical': return 'rgba(255, 0, 0, 0.2)';
      case 'high': return 'rgba(255, 100, 0, 0.2)';
      case 'medium': return 'rgba(255, 170, 0, 0.2)';
      default: return 'rgba(0, 255, 255, 0.2)';
    }
  }};
  border: 1px solid ${props => {
    switch(props.type) {
      case 'critical': return 'rgba(255, 0, 0, 0.5)';
      case 'high': return 'rgba(255, 100, 0, 0.5)';
      case 'medium': return 'rgba(255, 170, 0, 0.5)';
      default: return 'rgba(0, 255, 255, 0.5)';
    }
  }};
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #fff;
`;

const ThreatDetails = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  line-height: 1.4;
`;

const ThreatMeta = styled.div`
  display: flex;
  gap: 1rem;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
`;

const TimelinePanel = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
`;

const Timeline = styled.div`
  position: relative;
  max-height: 550px;
  overflow-y: auto;
  padding-left: 2rem;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 255, 255, 0.3);
    border-radius: 4px;
  }

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, #00ffff, rgba(0, 255, 255, 0.1));
  }
`;

const TimelineItem = styled.div`
  position: relative;
  padding-bottom: 2rem;
  animation: ${slideIn} 0.3s ease-out;

  &::before {
    content: '';
    position: absolute;
    left: -2.5rem;
    top: 0.25rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${props => {
      switch(props.severity) {
        case 'critical': return '#ff0000';
        case 'high': return '#ff6600';
        case 'medium': return '#ffaa00';
        default: return '#00ffff';
      }
    }};
    border: 2px solid rgba(0, 0, 0, 0.8);
    animation: ${pulse} 2s ease-in-out infinite;
  }
`;

const TimelineTime = styled.div`
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 0.3rem;
`;

const TimelineContent = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 8px;
  padding: 0.75rem;
`;

const TimelineTitle = styled.div`
  font-weight: 600;
  color: #00ffff;
  margin-bottom: 0.3rem;
`;

const TimelineDescription = styled.div`
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: rgba(255, 255, 255, 0.5);
`;

const RealTimeMonitoring = () => {
  const {
    quantumData,
    hardwareData,
    satelliteData,
    streetViewData,
    abuseDetectionData,
    systemHealth,
    getTotalThreats,
    refreshAllData
  } = useThreatData();

  const [severityFilter, setSeverityFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      refreshAllData();
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshAllData]);

  const allThreats = useMemo(() => {
    const threats = [
      ...(quantumData.threats || []).map(t => ({
        ...t,
        source: 'Quantum Security',
        sourceIcon: FaBolt,
        severity: t.severity || 'medium',
        timestamp: t.timestamp || new Date().toISOString()
      })),
      ...(hardwareData.wirelessThreats || []).map(t => ({
        ...t,
        source: 'Hardware Scanner',
        sourceIcon: FaNetworkWired,
        severity: t.severity || 'high',
        timestamp: t.timestamp || new Date().toISOString()
      })),
      ...(satelliteData.detections || []).map(t => ({
        ...t,
        source: 'Satellite Tracking',
        sourceIcon: FaSatellite,
        severity: 'high',
        timestamp: t.timestamp || new Date().toISOString()
      })),
      ...(abuseDetectionData.recentDetections || []).map(t => ({
        ...t,
        source: 'Abuse Detection',
        sourceIcon: FaExclamationTriangle,
        severity: t.severity || 'critical',
        timestamp: t.timestamp || new Date().toISOString()
      }))
    ];

    return threats
      .filter(t => severityFilter === 'all' || t.severity === severityFilter)
      .filter(t => sourceFilter === 'all' || t.source === sourceFilter)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [quantumData, hardwareData, satelliteData, abuseDetectionData, severityFilter, sourceFilter]);

  const totalThreats = getTotalThreats();

  const getSeverityCount = (severity) => {
    return allThreats.filter(t => t.severity === severity).length;
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <Container>
      <Header>
        <Title>Real-Time Threat Monitoring</Title>
        <Subtitle>
          Unified security intelligence dashboard with aggregated threat visualization and chronological timeline
        </Subtitle>
      </Header>

      <ControlBar>
        <FilterGroup>
          <FaFilter style={{ color: '#00ffff' }} />
          <Select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </Select>

          <Select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
            <option value="all">All Sources</option>
            <option value="Quantum Security">Quantum Security</option>
            <option value="Hardware Scanner">Hardware Scanner</option>
            <option value="Satellite Tracking">Satellite Tracking</option>
            <option value="Abuse Detection">Abuse Detection</option>
          </Select>
        </FilterGroup>

        <RefreshButton onClick={() => refreshAllData()}>
          <FaSync />
          Refresh Data
        </RefreshButton>
      </ControlBar>

      <StatsGrid>
        <StatCard>
          <StatValue color="#00ffff">{totalThreats}</StatValue>
          <StatLabel>Total Threats</StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color="#ff0000">{getSeverityCount('critical')}</StatValue>
          <StatLabel>Critical</StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color="#ff6600">{getSeverityCount('high')}</StatValue>
          <StatLabel>High Priority</StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color="#ffaa00">{getSeverityCount('medium')}</StatValue>
          <StatLabel>Medium</StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color={systemHealth.overall === 'operational' ? '#00ff00' : '#ff0000'}>
            {systemHealth.overall === 'operational' ? 'OPERATIONAL' : 'DEGRADED'}
          </StatValue>
          <StatLabel>System Status</StatLabel>
        </StatCard>
      </StatsGrid>

      <ContentGrid>
        <ThreatMapPanel>
          <PanelTitle>
            <FaMapMarkedAlt />
            Threat Map - All Sources
          </PanelTitle>

          {allThreats.length === 0 ? (
            <EmptyState>
              <FaCheckCircle size={64} style={{ color: '#00ff00', marginBottom: '1rem' }} />
              <h3 style={{ color: '#00ff00', marginBottom: '0.5rem' }}>All Clear</h3>
              <p>No active threats detected across all monitoring systems</p>
            </EmptyState>
          ) : (
            <ThreatGrid>
              {allThreats.map((threat, index) => {
                const SourceIcon = threat.sourceIcon || FaShieldAlt;
                return (
                  <ThreatCard key={index} severity={threat.severity}>
                    <ThreatHeader>
                      <ThreatType severity={threat.severity}>
                        {threat.threat_type || threat.type || 'Security Threat'}
                      </ThreatType>
                      <ThreatBadge type={threat.severity}>
                        {threat.severity}
                      </ThreatBadge>
                    </ThreatHeader>

                    <ThreatDetails>
                      {threat.description || threat.details || threat.location || 'Threat detected - investigating'}
                    </ThreatDetails>

                    <ThreatMeta>
                      <span>
                        <SourceIcon style={{ marginRight: '0.3rem' }} />
                        {threat.source}
                      </span>
                      <span>
                        <FaClock style={{ marginRight: '0.3rem' }} />
                        {formatTimestamp(threat.timestamp)}
                      </span>
                    </ThreatMeta>
                  </ThreatCard>
                );
              })}
            </ThreatGrid>
          )}
        </ThreatMapPanel>

        <TimelinePanel>
          <PanelTitle>
            <FaClock />
            Threat Timeline
          </PanelTitle>

          {allThreats.length === 0 ? (
            <EmptyState>
              <FaClock size={48} style={{ color: '#00ffff', marginBottom: '1rem' }} />
              <p>No timeline events to display</p>
            </EmptyState>
          ) : (
            <Timeline>
              {allThreats.slice(0, 50).map((threat, index) => (
                <TimelineItem key={index} severity={threat.severity}>
                  <TimelineTime>{formatTimestamp(threat.timestamp)}</TimelineTime>
                  <TimelineContent>
                    <TimelineTitle>
                      {threat.threat_type || threat.type || 'Security Event'}
                    </TimelineTitle>
                    <TimelineDescription>
                      {threat.source} - {threat.description || threat.details || threat.location || 'No details'}
                    </TimelineDescription>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          )}
        </TimelinePanel>
      </ContentGrid>

      <div style={{
        background: 'rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(0, 255, 255, 0.3)',
        borderRadius: '12px',
        padding: '1.5rem'
      }}>
        <PanelTitle>
          <FaChartLine />
          System Health Overview
        </PanelTitle>

        <StatsGrid>
          <StatCard>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {systemHealth.quantum === 'operational' ? '✓' : '✗'}
            </div>
            <StatLabel>Quantum Security</StatLabel>
            <div style={{ 
              fontSize: '0.85rem', 
              color: systemHealth.quantum === 'operational' ? '#00ff00' : '#ff0000',
              marginTop: '0.5rem'
            }}>
              {quantumData.threats?.length || 0} active threats
            </div>
          </StatCard>

          <StatCard>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {systemHealth.hardware === 'operational' ? '✓' : '✗'}
            </div>
            <StatLabel>Hardware Scanner</StatLabel>
            <div style={{ 
              fontSize: '0.85rem', 
              color: systemHealth.hardware === 'operational' ? '#00ff00' : '#ff0000',
              marginTop: '0.5rem'
            }}>
              {hardwareData.wirelessThreats?.length || 0} wireless threats
            </div>
          </StatCard>

          <StatCard>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {systemHealth.satellite === 'operational' ? '✓' : '✗'}
            </div>
            <StatLabel>Satellite Tracking</StatLabel>
            <div style={{ 
              fontSize: '0.85rem', 
              color: systemHealth.satellite === 'operational' ? '#00ff00' : '#ff0000',
              marginTop: '0.5rem'
            }}>
              {satelliteData.detections?.length || 0} detections
            </div>
          </StatCard>

          <StatCard>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {systemHealth.abuseDetection === 'operational' ? '✓' : '✗'}
            </div>
            <StatLabel>Abuse Detection</StatLabel>
            <div style={{ 
              fontSize: '0.85rem', 
              color: systemHealth.abuseDetection === 'operational' ? '#00ff00' : '#ff0000',
              marginTop: '0.5rem'
            }}>
              {abuseDetectionData.recentDetections?.length || 0} incidents
            </div>
          </StatCard>
        </StatsGrid>
      </div>
    </Container>
  );
};

export default RealTimeMonitoring;
