/**
 * Real-Time 24/7 Neutralization System Monitor
 * Ultra-low latency display with quantum optimization
 */

import React, { useEffect, useState, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { use24_7Monitoring } from '../hooks/useQuantumOptimization';

const pulseAnimation = keyframes`
  0% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
  100% { opacity: 1; transform: scale(1); }
`;

const Container = styled.div`
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  border-radius: 12px;
  padding: 24px;
  margin: 16px 0;
  border: 2px solid #00ff41;
  box-shadow: 
    0 0 20px rgba(0, 255, 65, 0.3),
    inset 0 0 20px rgba(0, 255, 65, 0.1);
  position: relative;
  overflow: hidden;
`;

const StatusHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 255, 65, 0.3);
`;

const SystemTitle = styled.h2`
  color: #00ff41;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  text-shadow: 0 0 10px rgba(0, 255, 65, 0.5);
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const StatusDot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.$status === 'ACTIVE' ? '#00ff41' : '#ff4444'};
  ${props => props.$status === 'ACTIVE' && css`
    animation: ${pulseAnimation} 2s infinite;
  `}
  box-shadow: 0 0 10px ${props => props.$status === 'ACTIVE' ? '#00ff41' : '#ff4444'};
`;

const StatusText = styled.span`
  color: ${props => props.$status === 'ACTIVE' ? '#00ff41' : '#ff4444'};
  font-weight: 600;
  font-size: 1.1rem;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;

const MetricCard = styled.div`
  background: rgba(0, 255, 65, 0.1);
  border: 1px solid rgba(0, 255, 65, 0.3);
  border-radius: 8px;
  padding: 16px;
  text-align: center;
`;

const MetricValue = styled.div`
  color: #00ff41;
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 4px;
  text-shadow: 0 0 8px rgba(0, 255, 65, 0.3);
`;

const MetricLabel = styled.div`
  color: #cccccc;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ThreatLog = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 65, 0.2);
  border-radius: 8px;
  padding: 16px;
  height: 200px;
  overflow-y: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
`;

const LogEntry = styled.div`
  color: ${props => {
    if (props.$type === 'neutralized') return '#00ff41';
    if (props.$type === 'threat') return '#ffaa00';
    if (props.$type === 'error') return '#ff4444';
    return '#cccccc';
  }};
  margin-bottom: 4px;
  padding: 2px 0;
  border-left: 3px solid ${props => {
    if (props.$type === 'neutralized') return '#00ff41';
    if (props.$type === 'threat') return '#ffaa00';
    if (props.$type === 'error') return '#ff4444';
    return 'transparent';
  }};
  padding-left: 8px;
`;

const PerformanceBar = styled.div`
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  margin-top: 8px;
`;

const PerformanceFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #00ff41 0%, #00aa2e 100%);
  width: ${props => props.$percentage}%;
  transition: width 0.3s ease;
  border-radius: 3px;
`;

const UptimeDisplay = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin: 16px 0;
  padding: 12px;
  background: rgba(0, 255, 65, 0.05);
  border-radius: 8px;
`;

const UptimeUnit = styled.div`
  text-align: center;
`;

const UptimeValue = styled.div`
  color: #00ff41;
  font-size: 1.5rem;
  font-weight: 700;
`;

const UptimeLabel = styled.div`
  color: #cccccc;
  font-size: 0.8rem;
  text-transform: uppercase;
`;

export const RealTimeNeutralizationMonitor = () => {
  const {
    data,
    loading,
    error,
    metrics,
    lastUpdate,
    isConnected,
    performance
  } = use24_7Monitoring();

  const [logEntries, setLogEntries] = useState([]);
  const [uptime, setUptime] = useState({ days: 0, hours: 0, minutes: 0 });
  const logRef = useRef(null);

  // Parse uptime from monitoring data
  useEffect(() => {
    const statusData = data['/api/24-7-neutralization/status'];
    if (statusData?.continuous_operation?.uptime_hours) {
      const totalHours = statusData.continuous_operation.uptime_hours;
      const days = Math.floor(totalHours / 24);
      const hours = Math.floor(totalHours % 24);
      const minutes = Math.floor((totalHours % 1) * 60);
      
      setUptime({ days, hours, minutes });
    }
  }, [data]);

  // Update threat log
  useEffect(() => {
    const statusData = data['/api/24-7-neutralization/status'];
    const threatData = data['/api/defense/active-threats'];
    
    if (statusData || threatData) {
      const newEntries = [];
      
      if (statusData?.neutralization_stats?.threats_neutralized_24h) {
        const count = statusData.neutralization_stats.threats_neutralized_24h;
        newEntries.push({
          id: Date.now(),
          type: 'neutralized',
          message: `✓ ${count} threats neutralized in 24h period`,
          timestamp: new Date().toLocaleTimeString()
        });
      }

      if (threatData?.threats?.length > 0) {
        threatData.threats.forEach((threat, index) => {
          newEntries.push({
            id: Date.now() + index,
            type: 'threat',
            message: `⚠ ${threat.type} detected at ${threat.distance}m`,
            timestamp: new Date().toLocaleTimeString()
          });
        });
      }

      if (newEntries.length > 0) {
        setLogEntries(prev => [...newEntries, ...prev].slice(0, 50));
      }
    }
  }, [data]);

  // Auto-scroll log
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = 0;
    }
  }, [logEntries]);

  const statusData = data['/api/24-7-neutralization/status'];
  const systemStatus = statusData?.system_status || 'UNKNOWN';
  const isActive = systemStatus === 'ACTIVE_24_7';

  const neutralizedCount = statusData?.neutralization_stats?.threats_neutralized_24h || 0;
  const detectedCount = statusData?.neutralization_stats?.current_detected_weapons || 0;
  const quantumPower = statusData?.neutralization_stats?.quantum_power_watts || 0;
  const operationalRange = statusData?.neutralization_stats?.operational_range_meters || 0;

  const latency = metrics?.requestLatency || 0;
  const successRate = performance?.successfulRequests && performance?.totalRequests 
    ? (performance.successfulRequests / performance.totalRequests * 100) 
    : 100;

  return (
    <Container>
      <StatusHeader>
        <SystemTitle>24/7 Quantum Neutralization System</SystemTitle>
        <StatusIndicator>
          <StatusDot $status={isActive ? 'ACTIVE' : 'INACTIVE'} />
          <StatusText $status={isActive ? 'ACTIVE' : 'INACTIVE'}>
            {systemStatus}
          </StatusText>
        </StatusIndicator>
      </StatusHeader>

      <UptimeDisplay>
        <UptimeUnit>
          <UptimeValue>{uptime.days}</UptimeValue>
          <UptimeLabel>Days</UptimeLabel>
        </UptimeUnit>
        <UptimeUnit>
          <UptimeValue>{uptime.hours}</UptimeValue>
          <UptimeLabel>Hours</UptimeLabel>
        </UptimeUnit>
        <UptimeUnit>
          <UptimeValue>{uptime.minutes}</UptimeValue>
          <UptimeLabel>Minutes</UptimeLabel>
        </UptimeUnit>
      </UptimeDisplay>

      <MetricsGrid>
        <MetricCard>
          <MetricValue>{neutralizedCount}</MetricValue>
          <MetricLabel>Neutralized (24h)</MetricLabel>
        </MetricCard>
        
        <MetricCard>
          <MetricValue>{detectedCount}</MetricValue>
          <MetricLabel>Active Threats</MetricLabel>
        </MetricCard>
        
        <MetricCard>
          <MetricValue>{(quantumPower / 1000).toFixed(0)}kW</MetricValue>
          <MetricLabel>Quantum Power</MetricLabel>
        </MetricCard>
        
        <MetricCard>
          <MetricValue>{(operationalRange / 1000).toFixed(0)}km</MetricValue>
          <MetricLabel>Range</MetricLabel>
        </MetricCard>

        <MetricCard>
          <MetricValue>{latency.toFixed(0)}ms</MetricValue>
          <MetricLabel>Response Time</MetricLabel>
          <PerformanceBar>
            <PerformanceFill $percentage={Math.max(0, 100 - (latency / 10))} />
          </PerformanceBar>
        </MetricCard>

        <MetricCard>
          <MetricValue>{successRate.toFixed(1)}%</MetricValue>
          <MetricLabel>Success Rate</MetricLabel>
          <PerformanceBar>
            <PerformanceFill $percentage={successRate} />
          </PerformanceBar>
        </MetricCard>
      </MetricsGrid>

      <ThreatLog ref={logRef}>
        {loading && (
          <LogEntry $type="info">
            [{new Date().toLocaleTimeString()}] System loading...
          </LogEntry>
        )}
        
        {error && (
          <LogEntry $type="error">
            [{new Date().toLocaleTimeString()}] Connection error: {error.message}
          </LogEntry>
        )}

        {!isConnected && (
          <LogEntry $type="error">
            [{new Date().toLocaleTimeString()}] Real-time connection lost
          </LogEntry>
        )}

        {logEntries.map(entry => (
          <LogEntry key={entry.id} $type={entry.type}>
            [{entry.timestamp}] {entry.message}
          </LogEntry>
        ))}

        {logEntries.length === 0 && !loading && (
          <LogEntry $type="info">
            [{new Date().toLocaleTimeString()}] System monitoring active - No threats detected
          </LogEntry>
        )}
      </ThreatLog>

      {lastUpdate && (
        <div style={{ 
          textAlign: 'center', 
          marginTop: '12px', 
          color: '#888', 
          fontSize: '0.8rem' 
        }}>
          Last Update: {new Date(lastUpdate).toLocaleTimeString()}
        </div>
      )}
    </Container>
  );
};

export default RealTimeNeutralizationMonitor;