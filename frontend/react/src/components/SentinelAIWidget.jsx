import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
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
  FaCheckCircle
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

const WidgetContainer = styled.div`
  background: linear-gradient(135deg, rgba(138, 43, 226, 0.1) 0%, rgba(75, 0, 130, 0.1) 100%);
  border: 2px solid rgba(138, 43, 226, 0.3);
  border-radius: 20px;
  padding: 2rem;
  margin: 2rem 0;
  backdrop-filter: blur(10px);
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

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(90deg, #8a2be2, #9370db, #8a2be2);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0;
`;

const StatusBadge = styled.div`
  padding: 0.5rem 1rem;
  background: ${props => props.active ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 0, 0, 0.2)'};
  border: 1px solid ${props => props.active ? 'rgba(0, 255, 0, 0.5)' : 'rgba(255, 0, 0, 0.5)'};
  border-radius: 20px;
  color: ${props => props.active ? '#00ff00' : '#ff0000'};
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
`;

const StatCard = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(138, 43, 226, 0.4);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(138, 43, 226, 0.8);
    box-shadow: 0 10px 30px rgba(138, 43, 226, 0.3);
  }
`;

const StatValue = styled.div`
  font-size: 2.5rem;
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

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
`;

const FeatureCard = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(138, 43, 226, 0.1);
    border-color: rgba(138, 43, 226, 0.6);
    transform: translateX(5px);
  }
`;

const FeatureIcon = styled.div`
  font-size: 2rem;
  color: #8a2be2;
  min-width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FeatureInfo = styled.div`
  flex: 1;
`;

const FeatureName = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.25rem;
`;

const FeatureStatus = styled.div`
  font-size: 0.85rem;
  color: rgba(0, 255, 0, 0.8);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;
`;

const ActionButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #8a2be2, #9370db);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(138, 43, 226, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SentinelAIWidget = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await fetch('http://localhost:5003/api/sentinel/status');
      const data = await response.json();
      setStatus(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching Sentinel AI status:', error);
      setLoading(false);
    }
  };

  const handleThreatDetection = async () => {
    try {
      const response = await fetch('http://localhost:5003/api/sentinel/detect-threat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'ADVANCED_PERSISTENT_THREAT',
          severity: 'HIGH',
          source_ip: '192.168.1.100',
          target: 'critical-server'
        })
      });
      const data = await response.json();
      console.log('Threat detected:', data);
      fetchStatus(); // Refresh status
    } catch (error) {
      console.error('Error detecting threat:', error);
    }
  };

  const handleRansomwareDetection = async () => {
    try {
      const response = await fetch('http://localhost:5003/api/sentinel/ransomware/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      console.log('Ransomware detection result:', data);
      fetchStatus();
    } catch (error) {
      console.error('Error detecting ransomware:', error);
    }
  };

  const handleCloudScan = async () => {
    try {
      const response = await fetch('http://localhost:5003/api/sentinel/cloud/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: 'AWS' })
      });
      const data = await response.json();
      console.log('Cloud scan result:', data);
      fetchStatus();
    } catch (error) {
      console.error('Error scanning cloud:', error);
    }
  };

  if (loading) {
    return (
      <WidgetContainer>
        <Header>
          <Title><FaShieldAlt /> Sentinel AI Platform</Title>
          <StatusBadge active={false}>Loading...</StatusBadge>
        </Header>
      </WidgetContainer>
    );
  }

  return (
    <WidgetContainer>
      <Header>
        <Title>
          <FaShieldAlt /> Sentinel AI Platform
        </Title>
        <StatusBadge active={status?.initialized}>
          <FaCheckCircle />
          {status?.initialized ? 'OPERATIONAL' : 'OFFLINE'}
        </StatusBadge>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatValue>{status?.threats_detected || 0}</StatValue>
          <StatLabel>Threats Detected</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{status?.threats_neutralized || 0}</StatValue>
          <StatLabel>Threats Neutralized</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{status?.autonomous_responses || 0}</StatValue>
          <StatLabel>Autonomous Responses</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{status?.purple_ai_investigations || 0}</StatValue>
          <StatLabel>AI Investigations</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{status?.cloud_workloads_protected || 0}</StatValue>
          <StatLabel>Cloud Workloads</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{status?.ransomware_blocked || 0}</StatValue>
          <StatLabel>Ransomware Blocked</StatLabel>
        </StatCard>
      </StatsGrid>

      <FeaturesGrid>
        <FeatureCard>
          <FeatureIcon><FaBrain /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>Purple AI</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              Autonomous Investigation
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon><FaRobot /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>Autonomous Response</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              0.5ms Response Time
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon><FaNetworkWired /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>Active EDR/XDR</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              Multi-Vector Correlation
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon><FaCloud /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>Cloud Protection</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              AWS, Azure, GCP
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon><FaLock /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>Ransomware Defense</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              1-Click Rollback
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon><FaUsers /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>UEBA Analytics</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              Behavioral Analysis
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon><FaChartLine /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>Sentinel Graph</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              Security Context
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon><FaMapMarkedAlt /></FeatureIcon>
          <FeatureInfo>
            <FeatureName>Ranger IoT</FeatureName>
            <FeatureStatus>
              <FaCheckCircle size={12} />
              Network Discovery
            </FeatureStatus>
          </FeatureInfo>
        </FeatureCard>
      </FeaturesGrid>

      <ActionButtons>
        <ActionButton onClick={handleThreatDetection}>
          <FaShieldAlt />
          AI Threat Detection
        </ActionButton>
        <ActionButton onClick={handleRansomwareDetection}>
          <FaLock />
          Ransomware Scan
        </ActionButton>
        <ActionButton onClick={handleCloudScan}>
          <FaCloud />
          Cloud Workload Scan
        </ActionButton>
      </ActionButtons>
    </WidgetContainer>
  );
};

export default SentinelAIWidget;
