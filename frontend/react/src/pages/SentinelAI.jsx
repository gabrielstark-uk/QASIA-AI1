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
  FaCheckCircle,
  FaCog,
  FaExclamationTriangle,
  FaSync,
  FaBolt,
  FaServer,
  FaEye,
  FaBullhorn,
  FaWater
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

const SentinelAI = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchStatus();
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

  const executeAction = async (endpoint, body = {}, label = '') => {
    setActionLoading(true);
    setResult({ label, loading: true });
    try {
      const response = await fetch(`http://localhost:5003${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      setResult({ label, data, success: true });
      fetchStatus(); // Refresh status
    } catch (error) {
      setResult({ label, error: error.message, success: false });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <PageHeader>
          <Title>Sentinel AI Platform</Title>
          <Subtitle>Loading system status...</Subtitle>
        </PageHeader>
      </Container>
    );
  }

  return (
    <Container>
      <PageHeader>
        <Title>🛡️ Sentinel AI Platform</Title>
        <Subtitle>
          AI-Powered Enterprise Cybersecurity with Autonomous Response, Purple AI, and Cloud Protection
        </Subtitle>
      </PageHeader>

      <StatusBar>
        <StatusBadge active={status?.initialized}>
          <FaCheckCircle />
          {status?.initialized ? 'SYSTEM OPERATIONAL' : 'SYSTEM OFFLINE'}
        </StatusBadge>
        <RefreshButton onClick={fetchStatus} disabled={loading}>
          <FaSync />
          Refresh Status
        </RefreshButton>
      </StatusBar>

      <StatsGrid>
        <StatCard>
          <StatValue>{status?.threats_detected || 0}</StatValue>
          <StatLabel>Threats Detected</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{status?.threats_neutralized || 0}</StatValue>
          <StatLabel>Neutralized</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{status?.autonomous_responses || 0}</StatValue>
          <StatLabel>Auto Responses</StatLabel>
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

      <SectionTitle><FaShieldAlt /> Core Capabilities</SectionTitle>
      
      <FeaturesGrid>
        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaBrain /></FeatureIcon>
            <FeatureName>Purple AI</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Agentic AI analyst that autonomously reasons, triages, investigates, and responds to threats. Reduces MTTR by 91% with neural reasoning engine.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Autonomous Investigation Active
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/purple-ai/investigate', 
              { threat_id: 'THREAT-' + Date.now() }, 
              'Purple AI Investigation'
            )}
            disabled={actionLoading}
          >
            <FaBrain /> Launch Investigation
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaRobot /></FeatureIcon>
            <FeatureName>Autonomous Response</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Automatically contains, remediates, and rolls back threats without human intervention. 0.5ms response time at machine speed.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            0.5ms Response Time
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/autonomous-response', 
              { threat_id: 'THREAT-' + Date.now() }, 
              'Autonomous Response'
            )}
            disabled={actionLoading}
          >
            <FaBolt /> Execute Response
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaNetworkWired /></FeatureIcon>
            <FeatureName>Active EDR/XDR</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Enhanced detection and response with AI correlation across endpoints, cloud, networks, identities, and email. Unified security platform.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Multi-Vector Correlation Active
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/xdr/correlate', {}, 'XDR Correlation')}
            disabled={actionLoading}
          >
            <FaNetworkWired /> Correlate Threats
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaChartLine /></FeatureIcon>
            <FeatureName>Sentinel Graph</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Transforms telemetry into security graphs for contextual threat analysis. Visualizes relationships between users, devices, and data.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Security Context Mapping
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/graph/build', {}, 'Security Graph')}
            disabled={actionLoading}
          >
            <FaChartLine /> Build Graph
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaLock /></FeatureIcon>
            <FeatureName>Ransomware Defense</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Behavioral AI detects and stops ransomware before encryption. 1-click rollback restores files instantly from automatic snapshots.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            1-Click Rollback Ready
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/ransomware/detect', {}, 'Ransomware Detection')}
            disabled={actionLoading}
          >
            <FaLock /> Scan for Ransomware
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaCloud /></FeatureIcon>
            <FeatureName>Cloud Workload Protection</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Secures containers, VMs, and serverless across AWS, Azure, and GCP. CNAPP with runtime protection and vulnerability scanning.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Multi-Cloud Security
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/cloud/scan', 
              { provider: 'AWS' }, 
              'Cloud Workload Scan'
            )}
            disabled={actionLoading}
          >
            <FaCloud /> Scan Cloud Workloads
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaUsers /></FeatureIcon>
            <FeatureName>UEBA Analytics</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            User and Entity Behavior Analytics detects insider threats and compromised identities through behavioral anomaly detection.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Behavioral Analysis Active
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/ueba/analyze', 
              { user_id: 'user_' + Date.now() }, 
              'UEBA Analysis'
            )}
            disabled={actionLoading}
          >
            <FaUsers /> Analyze Behavior
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaMapMarkedAlt /></FeatureIcon>
            <FeatureName>Ranger IoT</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Network discovery and IoT device security. Scans and secures all connected devices including cameras, speakers, and routers.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Network Discovery Active
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/ranger/discover', 
              { network_range: '192.168.1.0/24' }, 
              'Ranger Discovery'
            )}
            disabled={actionLoading}
          >
            <FaMapMarkedAlt /> Discover Devices
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaEye /></FeatureIcon>
            <FeatureName>AI Threat Detection</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            ML-powered detection identifies zero-day attacks, APTs, and fileless exploits using behavioral analysis and pattern recognition.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Behavioral AI Enabled
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/detect-threat', 
              { type: 'ZERO_DAY_ATTACK', severity: 'CRITICAL' }, 
              'AI Threat Detection'
            )}
            disabled={actionLoading}
          >
            <FaEye /> Detect Threats
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaServer /></FeatureIcon>
            <FeatureName>Fusion Detection</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            AI-driven correlation identifies multi-stage attacks across clouds and platforms using advanced pattern matching.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Multi-Stage Detection
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/fusion/detect', {}, 'Fusion Detection')}
            disabled={actionLoading}
          >
            <FaServer /> Detect Campaigns
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaCog /></FeatureIcon>
            <FeatureName>SOAR Playbooks</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Automated response workflows via Security Orchestration, Automation and Response. Pre-configured playbooks for common scenarios.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Automation Ready
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/soar/execute', 
              { playbook_name: 'ransomware_response' }, 
              'SOAR Playbook'
            )}
            disabled={actionLoading}
          >
            <FaCog /> Execute Playbook
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaExclamationTriangle /></FeatureIcon>
            <FeatureName>Storyline Mapping</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Visual attack chain mapping with automated forensics. Creates comprehensive timelines of attack progression.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            Attack Chain Visualization
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/storyline/map', 
              { threat_id: 'THREAT-' + Date.now() }, 
              'Storyline Mapping'
            )}
            disabled={actionLoading}
          >
            <FaExclamationTriangle /> Map Attack Chain
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaBullhorn /></FeatureIcon>
            <FeatureName>Security Intercom</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Two-way audio communication system with encrypted broadcasts. Emergency alerts, security announcements, and facility-wide messaging with AES-256 encryption.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            HD Audio | Encrypted
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/intercom/broadcast', 
              { 
                message: 'Security test broadcast', 
                channel: 'Security',
                priority: 'HIGH'
              }, 
              'Intercom Broadcast'
            )}
            disabled={actionLoading}
          >
            <FaBullhorn /> Broadcast Message
          </ActionButton>
        </FeatureCard>

        <FeatureCard>
          <FeatureHeader>
            <FeatureIcon><FaWater /></FeatureIcon>
            <FeatureName>Tsunami Alert System</FeatureName>
          </FeatureHeader>
          <FeatureDescription>
            Real-time seismic and ocean monitoring with 42 sensors. Provides 15-45 minute advance tsunami warnings for Pacific Coast + 500km inland coverage.
          </FeatureDescription>
          <FeatureStatus>
            <FaCheckCircle size={12} />
            42 Sensors Online
          </FeatureStatus>
          <ActionButton 
            onClick={() => executeAction('/api/sentinel/tsunami/monitor', 
              {}, 
              'Tsunami Monitoring'
            )}
            disabled={actionLoading}
          >
            <FaWater /> Check Tsunami Status
          </ActionButton>
        </FeatureCard>
      </FeaturesGrid>

      {result && (
        <ResultsPanel>
          <ResultTitle>
            {result.success ? <FaCheckCircle color="#00ff00" /> : <FaExclamationTriangle color="#ff0000" />}
            {result.label} - {result.success ? 'Success' : 'Error'}
          </ResultTitle>
          <ResultContent>
            {JSON.stringify(result.data || result.error, null, 2)}
          </ResultContent>
        </ResultsPanel>
      )}
    </Container>
  );
};

export default SentinelAI;
