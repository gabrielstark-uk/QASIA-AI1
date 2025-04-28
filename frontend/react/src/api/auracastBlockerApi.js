import axios from 'axios';

const BASE_URL = '/api/auracast-blocker';

export const auracastBlockerApi = {
  // Start blocker
  startBlocker: async (sensitivity = 0.8, enableAdaptiveShielding = true) => {
    try {
      const response = await axios.post(`${BASE_URL}/start`, {
        sensitivity,
        enableAdaptiveShielding
      });
      return response.data;
    } catch (error) {
      console.error('Error starting blocker:', error);
      throw error;
    }
  },
  
  // Stop blocker
  stopBlocker: async () => {
    try {
      const response = await axios.post(`${BASE_URL}/stop`);
      return response.data;
    } catch (error) {
      console.error('Error stopping blocker:', error);
      throw error;
    }
  },
  
  // Get blocker status
  getStatus: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/status`);
      return response.data;
    } catch (error) {
      console.error('Error fetching blocker status:', error);
      throw error;
    }
  },
  
  // Get active jammers
  getActiveJammers: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/jammers`);
      return response.data;
    } catch (error) {
      console.error('Error fetching jammers:', error);
      throw error;
    }
  },
  
  // Disable sound cannon
  disableSoundCannon: async (cannonId) => {
    try {
      const response = await axios.post(`${BASE_URL}/disable-cannon/${cannonId}`);
      return response.data;
    } catch (error) {
      console.error('Error disabling sound cannon:', error);
      throw error;
    }
  },
  
  // Block transmitter
  blockTransmitter: async (transmitterId, duration = null) => {
    try {
      const response = await axios.post(`${BASE_URL}/block-transmitter/${transmitterId}`, { 
        duration 
      });
      return response.data;
    } catch (error) {
      console.error('Error blocking transmitter:', error);
      throw error;
    }
  },
  
  // Remove blocker
  removeBlocker: async (jammerId) => {
    try {
      const response = await axios.delete(`${BASE_URL}/jammers/${jammerId}`);
      return response.data;
    } catch (error) {
      console.error('Error removing blocker:', error);
      throw error;
    }
  },
  
  // Get blocker effectiveness
  getEffectiveness: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/effectiveness`);
      return response.data;
    } catch (error) {
      console.error('Error fetching effectiveness:', error);
      throw error;
    }
  },
  
  // Configure blocker settings
  configureSettings: async (settings) => {
    try {
      const response = await axios.post(`${BASE_URL}/configure`, settings);
      return response.data;
    } catch (error) {
      console.error('Error configuring settings:', error);
      throw error;
    }
  }
};

export default auracastBlockerApi;