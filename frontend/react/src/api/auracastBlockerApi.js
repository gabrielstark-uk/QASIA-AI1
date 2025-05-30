import axios from 'axios';

// Using the existing auracast API endpoints
const BASE_URL = '/api/auracast';

export const auracastBlockerApi = {
  // Start blocker
  startBlocker: async (sensitivity = 0.8, enableAdaptiveShielding = true) => {
    try {
      // Use the existing endpoint for starting detection but with blocker mode
      const response = await axios.post(`${BASE_URL}/start`, {
        sensitivity,
        enable_blocker: true,
        adaptive_shielding: enableAdaptiveShielding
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
      // Use the existing endpoint for disabling the blocker mode
      const response = await axios.post(`${BASE_URL}/stop-blocker`);
      return response.data;
    } catch (error) {
      console.error('Error stopping blocker:', error);
      // Fallback to using the regular stop endpoint if stop-blocker doesn't exist
      try {
        const fallbackResponse = await axios.post(`${BASE_URL}/stop`);
        return fallbackResponse.data;
      } catch (fallbackError) {
        console.error('Error with fallback stop method:', fallbackError);
        throw error;
      }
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
  
  // Get active jammers - use the existing endpoint
  getActiveJammers: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/active-jammers`);
      return response.data;
    } catch (error) {
      console.error('Error fetching jammers:', error);
      throw error;
    }
  },
  
  // Disable sound cannon - use the existing endpoint
  disableSoundCannon: async (cannonId) => {
    try {
      const response = await axios.post(`${BASE_URL}/disable-sound-cannon/${cannonId}`);
      return response.data;
    } catch (error) {
      console.error('Error disabling sound cannon:', error);
      throw error;
    }
  },
  
  // Block transmitter - use the existing endpoint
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
  
  // Get transmitters - reuse the existing endpoint
  getTransmitters: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/transmitters`);
      return response.data;
    } catch (error) {
      console.error('Error fetching transmitters:', error);
      throw error;
    }
  },
  
  // Simulate transmitter for testing
  simulateTransmitter: async (params = {}, isSoundCannon = false) => {
    try {
      const response = await axios.post(`${BASE_URL}/simulate-transmitter`, {
        type: isSoundCannon ? 'sound_cannon' : 'auracast_standard',
        ...params
      });
      return response.data;
    } catch (error) {
      console.error('Error simulating transmitter:', error);
      throw error;
    }
  },
  
  // Get active blocks
  getBlocks: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/blocks`);
      return response.data;
    } catch (error) {
      console.error('Error fetching blocks:', error);
      // Return empty blocks object as fallback
      return {};
    }
  },
  
  // Disable block
  disableBlock: async (blockId) => {
    try {
      const response = await axios.delete(`${BASE_URL}/blocks/${blockId}`);
      return response.data;
    } catch (error) {
      console.error('Error disabling block:', error);
      throw error;
    }
  }
};

export default auracastBlockerApi;