import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import quantumApi from '../api/quantumApi';
import hardwareApi from '../api/hardwareApi';
import satelliteApi from '../api/satelliteApi';
import streetViewApi from '../api/streetViewApi';
import abuseDetectionApi from '../api/abuseDetectionApi';
import aiAssistantApi from '../api/aiAssistantApi';
import transmissionApi from '../api/transmissionApi';

const ThreatDataContext = createContext();

export const useThreatData = () => {
  const context = useContext(ThreatDataContext);
  if (!context) {
    throw new Error('useThreatData must be used within ThreatDataProvider');
  }
  return context;
};

export const ThreatDataProvider = ({ children }) => {
  const [quantumData, setQuantumData] = useState({
    status: null,
    threats: [],
    realTime: null,
    loading: true,
    error: null
  });

  const [hardwareData, setHardwareData] = useState({
    status: null,
    wirelessThreats: [],
    adaLaser: null,
    loading: true,
    error: null
  });

  const [satelliteData, setSatelliteData] = useState({
    tracking: null,
    detections: [],
    status: null,
    loading: true,
    error: null
  });

  const [streetViewData, setStreetViewData] = useState({
    feeds: [],
    devices: [],
    status: null,
    loading: true,
    error: null
  });

  const [abuseDetectionData, setAbuseDetectionData] = useState({
    status: null,
    recentDetections: [],
    statistics: null,
    loading: true,
    error: null
  });

  const [transmissionData, setTransmissionData] = useState({
    devices: [],
    sessions: [],
    activeBroadcasts: [],
    loading: true,
    error: null
  });

  const [systemHealth, setSystemHealth] = useState({
    quantum: 'unknown',
    hardware: 'unknown',
    satellite: 'unknown',
    streetView: 'unknown',
    abuseDetection: 'unknown',
    transmission: 'unknown',
    overall: 'unknown'
  });

  const fetchQuantumData = useCallback(async () => {
    try {
      const [status, threats, realTime] = await Promise.all([
        quantumApi.getSystemStatus().catch(() => null),
        quantumApi.getRealTimeThreats().catch(() => ({ threats: [] })),
        quantumApi.getRealTimeQuantum().catch(() => null)
      ]);

      setQuantumData({
        status,
        threats: threats?.threats || [],
        realTime,
        loading: false,
        error: null
      });

      setSystemHealth(prev => ({
        ...prev,
        quantum: status?.active ? 'operational' : 'offline'
      }));
    } catch (error) {
      console.error('Error fetching quantum data:', error);
      setQuantumData(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
      setSystemHealth(prev => ({ ...prev, quantum: 'error' }));
    }
  }, []);

  const fetchHardwareData = useCallback(async () => {
    try {
      const [status, wirelessThreats, adaLaser] = await Promise.all([
        hardwareApi.getSystemStatus().catch(() => null),
        hardwareApi.getWirelessThreats().catch(() => ({ threats: [] })),
        hardwareApi.getAdaLaserStatus().catch(() => null)
      ]);

      setHardwareData({
        status,
        wirelessThreats: wirelessThreats?.threats || [],
        adaLaser,
        loading: false,
        error: null
      });

      setSystemHealth(prev => ({
        ...prev,
        hardware: status?.active ? 'operational' : 'offline'
      }));
    } catch (error) {
      console.error('Error fetching hardware data:', error);
      setHardwareData(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
      setSystemHealth(prev => ({ ...prev, hardware: 'error' }));
    }
  }, []);

  const fetchSatelliteData = useCallback(async () => {
    try {
      const [tracking, detections, status] = await Promise.all([
        satelliteApi.getTrackingData().catch(() => null),
        satelliteApi.getDetectionHistory(50).catch(() => ({ detections: [] })),
        satelliteApi.getSystemStatus().catch(() => null)
      ]);

      setSatelliteData({
        tracking,
        detections: detections?.detections || [],
        status,
        loading: false,
        error: null
      });

      setSystemHealth(prev => ({
        ...prev,
        satellite: status?.active ? 'operational' : 'offline'
      }));
    } catch (error) {
      console.error('Error fetching satellite data:', error);
      setSatelliteData(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
      setSystemHealth(prev => ({ ...prev, satellite: 'error' }));
    }
  }, []);

  const fetchStreetViewData = useCallback(async () => {
    try {
      const [feeds, devices, status] = await Promise.all([
        streetViewApi.getFeeds().catch(() => ({ feeds: [] })),
        streetViewApi.getDevices().catch(() => ({ devices: [] })),
        streetViewApi.getSystemStatus().catch(() => null)
      ]);

      setStreetViewData({
        feeds: feeds?.feeds || [],
        devices: devices?.devices || [],
        status,
        loading: false,
        error: null
      });

      setSystemHealth(prev => ({
        ...prev,
        streetView: status?.active ? 'operational' : 'offline'
      }));
    } catch (error) {
      console.error('Error fetching street view data:', error);
      setStreetViewData(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
      setSystemHealth(prev => ({ ...prev, streetView: 'error' }));
    }
  }, []);

  const fetchAbuseDetectionData = useCallback(async () => {
    try {
      const [status, recentDetections, statistics] = await Promise.all([
        abuseDetectionApi.getStatus().catch(() => null),
        abuseDetectionApi.getRecentDetections(50).catch(() => ({ detections: [] })),
        abuseDetectionApi.getStatistics('24h').catch(() => null)
      ]);

      setAbuseDetectionData({
        status,
        recentDetections: recentDetections?.detections || [],
        statistics,
        loading: false,
        error: null
      });

      setSystemHealth(prev => ({
        ...prev,
        abuseDetection: status?.active ? 'operational' : 'offline'
      }));
    } catch (error) {
      console.error('Error fetching abuse detection data:', error);
      setAbuseDetectionData(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
      setSystemHealth(prev => ({ ...prev, abuseDetection: 'error' }));
    }
  }, []);

  const fetchTransmissionData = useCallback(async () => {
    try {
      const [devices, sessions] = await Promise.all([
        transmissionApi.getDevices(10000).catch(() => ({ devices: [] })),
        transmissionApi.getSessions('all').catch(() => ({ sessions: [] }))
      ]);

      const activeBroadcasts = sessions?.sessions?.filter(s => s.status === 'active') || [];

      setTransmissionData({
        devices: devices?.devices || [],
        sessions: sessions?.sessions || [],
        activeBroadcasts,
        loading: false,
        error: null
      });

      setSystemHealth(prev => ({
        ...prev,
        transmission: devices?.devices?.length > 0 ? 'operational' : 'offline'
      }));
    } catch (error) {
      console.error('Error fetching transmission data:', error);
      setTransmissionData(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
      setSystemHealth(prev => ({ ...prev, transmission: 'error' }));
    }
  }, []);

  const refreshAllData = useCallback(async () => {
    await Promise.all([
      fetchQuantumData(),
      fetchHardwareData(),
      fetchSatelliteData(),
      fetchStreetViewData(),
      fetchAbuseDetectionData(),
      fetchTransmissionData()
    ]);
  }, [
    fetchQuantumData,
    fetchHardwareData,
    fetchSatelliteData,
    fetchStreetViewData,
    fetchAbuseDetectionData,
    fetchTransmissionData
  ]);

  useEffect(() => {
    refreshAllData();
    
    const interval = setInterval(() => {
      refreshAllData();
    }, 5000);

    return () => clearInterval(interval);
  }, [refreshAllData]);

  useEffect(() => {
    const operational = Object.values(systemHealth).filter(s => s === 'operational').length;
    const total = Object.keys(systemHealth).length - 1;
    
    if (operational === total) {
      setSystemHealth(prev => ({ ...prev, overall: 'operational' }));
    } else if (operational > total / 2) {
      setSystemHealth(prev => ({ ...prev, overall: 'degraded' }));
    } else {
      setSystemHealth(prev => ({ ...prev, overall: 'critical' }));
    }
  }, [systemHealth.quantum, systemHealth.hardware, systemHealth.satellite, systemHealth.streetView, systemHealth.abuseDetection, systemHealth.transmission]);

  const getTotalThreats = useCallback(() => {
    return (
      (quantumData.threats?.length || 0) +
      (hardwareData.wirelessThreats?.length || 0) +
      (satelliteData.detections?.length || 0) +
      (abuseDetectionData.recentDetections?.length || 0)
    );
  }, [quantumData, hardwareData, satelliteData, abuseDetectionData]);

  const getActiveBroadcasts = useCallback(() => {
    return transmissionData.activeBroadcasts || [];
  }, [transmissionData]);

  const value = {
    quantumData,
    hardwareData,
    satelliteData,
    streetViewData,
    abuseDetectionData,
    transmissionData,
    systemHealth,
    refreshAllData,
    getTotalThreats,
    getActiveBroadcasts,
    fetchQuantumData,
    fetchHardwareData,
    fetchSatelliteData,
    fetchStreetViewData,
    fetchAbuseDetectionData,
    fetchTransmissionData
  };

  return (
    <ThreatDataContext.Provider value={value}>
      {children}
    </ThreatDataContext.Provider>
  );
};
