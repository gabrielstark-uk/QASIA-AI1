/**
 * Performance Metrics Dashboard
 * Real-time display of zero-latency optimization metrics
 */

import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import zeroLatencyOptimizer from '../utils/ZeroLatencyOptimizer';
import fastApiClient from '../utils/FastApiClient';
import { zeroLatencyAnimationController } from '../utils/ZeroLatencyAnimationController';

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
`;

const Container = styled.div`
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0a0a0a 100%);
  border-radius: 12px;
  padding: 20px;
  margin: 16px 0;
  border: 1px solid rgba(0, 255, 65, 0.3);
  box-shadow: 0 0 15px rgba(0, 255, 65, 0.2);
`;

const Title = styled.h3`
  color: #00ff41;
  margin: 0 0 20px 0;
  font-size: 1.3rem;
  font-weight: 600;
  text-align: center;
  text-shadow: 0 0 8px rgba(0, 255, 65, 0.3);
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
`;

const MetricCard = styled.div`
  background: rgba(0, 255, 65, 0.1);
  border: 1px solid rgba(0, 255, 65, 0.2);
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: rgba(0, 255, 65, 0.5);
    box-shadow: 0 0 10px rgba(0, 255, 65, 0.2);
  }
`;

const MetricValue = styled.div`
  color: #00ff41;
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 4px;
  text-shadow: 0 0 5px rgba(0, 255, 65, 0.3);
`;

const MetricLabel = styled.div`
  color: #cccccc;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const MetricUnit = styled.span`
  font-size: 0.9rem;
  opacity: 0.8;
`;

const StatusIndicator = styled.div`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.$status === 'optimal' ? '#00ff41' : 
                      props.$status === 'warning' ? '#ffaa00' : '#ff4444'};
  margin-left: 8px;
  box-shadow: 0 0 6px ${props => props.$status === 'optimal' ? '#00ff41' : 
                                 props.$status === 'warning' ? '#ffaa00' : '#ff4444'};
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
  margin-top: 6px;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #00ff41 0%, #00aa2e 100%);
  width: ${props => props.$percentage}%;
  transition: width 0.3s ease;
  border-radius: 2px;
`;

const LoadingShimmer = styled.div`
  background: linear-gradient(90deg, transparent, rgba(0, 255, 65, 0.2), transparent);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  width: 60%;
  height: 1.4rem;
  border-radius: 4px;
`;

export const PerformanceMetricsDashboard = () => {
  const [metrics, setMetrics] = useState({
    latency: 0,
    fps: 0,
    cacheHitRate: 0,
    memoryUsage: 0,
    activeConnections: 0,
    requestsPerSecond: 0,
    activeAnimations: 0,
    networkLatency: 0
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const updateMetrics = () => {
      try {
        // Get optimizer metrics
        const optimizerMetrics = zeroLatencyOptimizer.getMetrics();
        
        // Get API client metrics
        const apiMetrics = fastApiClient.getPerformanceMetrics();
        
        // Get animation controller metrics
        const animationMetrics = zeroLatencyAnimationController.getPerformanceMetrics();

        setMetrics({
          latency: Math.round(optimizerMetrics.requestLatency || 0),
          fps: Math.round(animationMetrics.averageFPS || 0),
          cacheHitRate: Math.round(optimizerMetrics.cacheHitRate || 0),
          memoryUsage: optimizerMetrics.memoryUsage ? Math.round(optimizerMetrics.memoryUsage.used) : 0,
          activeConnections: apiMetrics.activeConnections || 0,
          requestsPerSecond: Math.round(apiMetrics.requestsPerSecond || 0),
          activeAnimations: animationMetrics.activeAnimations || 0,
          networkLatency: Math.round(apiMetrics.averageLatency || 0)
        });
        
        setLoading(false);
      } catch (error) {
        console.debug('Metrics collection error:', error);
      }
    };

    // Initial update
    updateMetrics();

    // Update every 2 seconds
    const interval = setInterval(updateMetrics, 2000);

    return () => clearInterval(interval);
  }, []);

  const getLatencyStatus = (latency) => {
    if (latency < 50) return 'optimal';
    if (latency < 100) return 'warning';
    return 'critical';
  };

  const getFpsStatus = (fps) => {
    if (fps >= 60) return 'optimal';
    if (fps >= 30) return 'warning';
    return 'critical';
  };

  const getCacheStatus = (hitRate) => {
    if (hitRate >= 80) return 'optimal';
    if (hitRate >= 60) return 'warning';
    return 'critical';
  };

  if (loading) {
    return (
      <Container>
        <Title>Performance Metrics</Title>
        <MetricsGrid>
          {[...Array(8)].map((_, i) => (
            <MetricCard key={i}>
              <LoadingShimmer />
              <MetricLabel style={{ marginTop: '8px' }}>Loading...</MetricLabel>
            </MetricCard>
          ))}
        </MetricsGrid>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Zero-Latency Performance Metrics</Title>
      
      <MetricsGrid>
        <MetricCard>
          <MetricValue>
            {metrics.latency}<MetricUnit>ms</MetricUnit>
            <StatusIndicator $status={getLatencyStatus(metrics.latency)} />
          </MetricValue>
          <MetricLabel>Response Time</MetricLabel>
          <ProgressBar>
            <ProgressFill $percentage={Math.max(0, 100 - (metrics.latency / 2))} />
          </ProgressBar>
        </MetricCard>

        <MetricCard>
          <MetricValue>
            {metrics.fps}<MetricUnit>fps</MetricUnit>
            <StatusIndicator $status={getFpsStatus(metrics.fps)} />
          </MetricValue>
          <MetricLabel>Frame Rate</MetricLabel>
          <ProgressBar>
            <ProgressFill $percentage={Math.min(100, (metrics.fps / 120) * 100)} />
          </ProgressBar>
        </MetricCard>

        <MetricCard>
          <MetricValue>
            {metrics.cacheHitRate}<MetricUnit>%</MetricUnit>
            <StatusIndicator $status={getCacheStatus(metrics.cacheHitRate)} />
          </MetricValue>
          <MetricLabel>Cache Hit Rate</MetricLabel>
          <ProgressBar>
            <ProgressFill $percentage={metrics.cacheHitRate} />
          </ProgressBar>
        </MetricCard>

        <MetricCard>
          <MetricValue>
            {metrics.memoryUsage}<MetricUnit>MB</MetricUnit>
          </MetricValue>
          <MetricLabel>Memory Usage</MetricLabel>
          <ProgressBar>
            <ProgressFill $percentage={Math.min(100, (metrics.memoryUsage / 100) * 100)} />
          </ProgressBar>
        </MetricCard>

        <MetricCard>
          <MetricValue>
            {metrics.activeConnections}
          </MetricValue>
          <MetricLabel>Active Connections</MetricLabel>
        </MetricCard>

        <MetricCard>
          <MetricValue>
            {metrics.requestsPerSecond}<MetricUnit>/s</MetricUnit>
          </MetricValue>
          <MetricLabel>Requests/Sec</MetricLabel>
        </MetricCard>

        <MetricCard>
          <MetricValue>
            {metrics.activeAnimations}
          </MetricValue>
          <MetricLabel>Active Animations</MetricLabel>
        </MetricCard>

        <MetricCard>
          <MetricValue>
            {metrics.networkLatency}<MetricUnit>ms</MetricUnit>
            <StatusIndicator $status={getLatencyStatus(metrics.networkLatency)} />
          </MetricValue>
          <MetricLabel>Network Latency</MetricLabel>
          <ProgressBar>
            <ProgressFill $percentage={Math.max(0, 100 - (metrics.networkLatency / 2))} />
          </ProgressBar>
        </MetricCard>
      </MetricsGrid>
    </Container>
  );
};

export default PerformanceMetricsDashboard;