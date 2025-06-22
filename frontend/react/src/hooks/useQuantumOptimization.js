/**
 * Quantum Optimization Hook for 24/7 Security Monitoring
 * Implements zero-latency data fetching with real-time updates
 */

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import fastApiClient from '../utils/FastApiClient.js';
import zeroLatencyOptimizer from '../utils/ZeroLatencyOptimizer.js';

export const useQuantumOptimization = (endpoints = [], options = {}) => {
    const {
        refreshInterval = 2000,
        batchSize = 10,
        enableRealTime = true,
        enablePredictive = true,
        maxRetries = 3
    } = options;

    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [metrics, setMetrics] = useState({});
    const [lastUpdate, setLastUpdate] = useState(null);

    const intervalRef = useRef(null);
    const wsRef = useRef(null);
    const requestQueue = useRef([]);
    const performanceTracker = useRef({
        totalRequests: 0,
        successfulRequests: 0,
        averageLatency: 0,
        cacheHitRate: 0
    });

    // Initialize WebSocket for real-time updates
    const initializeWebSocket = useCallback(() => {
        if (!enableRealTime) return;

        try {
            wsRef.current = fastApiClient.createWebSocket('/ws/security-updates');
            
            wsRef.current.onmessage = (event) => {
                const update = JSON.parse(event.data);
                
                // Update data based on real-time events
                setData(prevData => ({
                    ...prevData,
                    [update.endpoint]: update.data
                }));
                
                setLastUpdate(new Date().toISOString());
            };

            wsRef.current.onerror = (error) => {
                console.warn('WebSocket connection error:', error);
            };
        } catch (error) {
            console.warn('WebSocket initialization failed:', error);
        }
    }, [enableRealTime]);

    // Batch fetch multiple endpoints with optimization
    const batchFetch = useCallback(async (endpointList) => {
        const startTime = performance.now();
        setLoading(true);
        setError(null);

        try {
            const requests = endpointList.map(endpoint => ({
                method: 'get',
                endpoint: endpoint.startsWith('/') ? endpoint : `/${endpoint}`,
                options: { timeout: 5000 }
            }));

            const results = await fastApiClient.batch(requests);
            const newData = {};
            const errors = [];

            results.forEach((result, index) => {
                const endpoint = endpointList[index];
                
                if (result.status === 'fulfilled') {
                    newData[endpoint] = result.value;
                    performanceTracker.current.successfulRequests++;
                } else {
                    errors.push({ endpoint, error: result.reason });
                    console.error(`Failed to fetch ${endpoint}:`, result.reason);
                }
                
                performanceTracker.current.totalRequests++;
            });

            setData(prevData => ({ ...prevData, ...newData }));
            
            if (errors.length > 0 && errors.length === endpointList.length) {
                setError(errors);
            }

            // Update performance metrics
            const endTime = performance.now();
            const latency = endTime - startTime;
            
            performanceTracker.current.averageLatency = 
                (performanceTracker.current.averageLatency + latency) / 2;

            setMetrics({
                ...fastApiClient.getPerformanceMetrics(),
                ...zeroLatencyOptimizer.getMetrics(),
                requestLatency: latency,
                performance: performanceTracker.current
            });

            setLastUpdate(new Date().toISOString());

        } catch (error) {
            setError(error);
            console.error('Batch fetch failed:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    // Predictive prefetching based on user patterns
    const predictivePrefetch = useCallback(async (currentEndpoint) => {
        if (!enablePredictive) return;

        const predictions = {
            '/security/system-status': ['/threats/recent', '/defense/system-status'],
            '/threats/recent': ['/defense/threat-history', '/quantum/status'],
            '/defense/system-status': ['/auracast/status', '/laser-defense/status'],
            '/quantum/status': ['/quantum/calculate', '/quantum/threats']
        };

        const nextEndpoints = predictions[currentEndpoint];
        if (nextEndpoints) {
            // Prefetch in background without updating UI
            try {
                await fastApiClient.batch(
                    nextEndpoints.map(endpoint => ({
                        method: 'get',
                        endpoint
                    }))
                );
            } catch (error) {
                // Silent prefetch failures
                console.debug('Predictive prefetch failed:', error);
            }
        }
    }, [enablePredictive]);

    // Force immediate refresh
    const refresh = useCallback(() => {
        if (endpoints.length > 0) {
            batchFetch(endpoints);
        }
    }, [endpoints, batchFetch]);

    // Get specific endpoint data
    const getData = useCallback((endpoint) => {
        return data[endpoint] || null;
    }, [data]);

    // Check if data is stale
    const isStale = useCallback((endpoint, maxAge = 30000) => {
        const endpointData = data[endpoint];
        if (!endpointData || !endpointData._timestamp) return true;
        
        return Date.now() - endpointData._timestamp > maxAge;
    }, [data]);

    // Real-time monitoring for 24/7 neutralization system
    const monitor24_7Status = useCallback(() => {
        const statusEndpoints = [
            '/api/24-7-neutralization/status',
            '/api/quantum/neutralization-stats',
            '/api/defense/active-threats',
            '/api/security/system-health'
        ];

        return batchFetch(statusEndpoints);
    }, [batchFetch]);

    // Emergency threat response
    const emergencyResponse = useCallback(async () => {
        try {
            const response = await fastApiClient.post('/api/defense/emergency-scan', {
                priority: 'CRITICAL',
                timestamp: new Date().toISOString()
            });
            
            // Trigger immediate refresh of all monitoring data
            refresh();
            
            return response;
        } catch (error) {
            console.error('Emergency response failed:', error);
            throw error;
        }
    }, [refresh]);

    // Initialize optimization
    useEffect(() => {
        if (endpoints.length > 0) {
            // Initial data fetch
            batchFetch(endpoints);
            
            // Setup real-time updates
            initializeWebSocket();
            
            // Setup polling interval
            intervalRef.current = setInterval(() => {
                batchFetch(endpoints);
            }, refreshInterval);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, [endpoints, refreshInterval, batchFetch, initializeWebSocket]);

    // Predictive prefetching on data updates
    useEffect(() => {
        const lastEndpoint = endpoints[endpoints.length - 1];
        if (lastEndpoint && data[lastEndpoint]) {
            predictivePrefetch(lastEndpoint);
        }
    }, [data, endpoints, predictivePrefetch]);

    // Memoized return value for performance
    const returnValue = useMemo(() => ({
        data,
        loading,
        error,
        metrics,
        lastUpdate,
        refresh,
        getData,
        isStale,
        monitor24_7Status,
        emergencyResponse,
        isConnected: wsRef.current?.readyState === WebSocket.OPEN,
        performance: performanceTracker.current
    }), [
        data, 
        loading, 
        error, 
        metrics, 
        lastUpdate, 
        refresh, 
        getData, 
        isStale, 
        monitor24_7Status, 
        emergencyResponse
    ]);

    return returnValue;
};

// Specialized hook for 24/7 neutralization monitoring
export const use24_7Monitoring = () => {
    return useQuantumOptimization([
        '/api/24-7-neutralization/status',
        '/api/quantum/neutralization-stats',
        '/api/defense/active-threats',
        '/api/security/system-health',
        '/api/threats/recent'
    ], {
        refreshInterval: 1000, // 1 second for critical monitoring
        enableRealTime: true,
        enablePredictive: true
    });
};

// Hook for threat visualization with optimized updates
export const useThreatVisualization = () => {
    return useQuantumOptimization([
        '/api/defense/threat-history',
        '/api/quantum/threat-analysis',
        '/api/security/visualization-data'
    ], {
        refreshInterval: 5000,
        enableRealTime: true,
        enablePredictive: false // Disable for visualization to reduce overhead
    });
};

export default useQuantumOptimization;