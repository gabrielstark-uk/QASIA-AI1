import axios from 'axios';

// Use relative URL for API endpoint to work in both development and production
const API_URL = '/api/real-time';

/**
 * Service for real-time audio monitoring and adaptive enhancement.
 */
const realTimeApi = {
  /**
   * Start real-time monitoring.
   * @returns {Promise} Promise that resolves with the monitoring status
   */
  startMonitoring: async () => {
    try {
      const response = await axios.post(`${API_URL}/start`);
      return response.data;
    } catch (error) {
      console.error('Error starting monitoring:', error);
      throw error;
    }
  },

  /**
   * Stop real-time monitoring.
   * @returns {Promise} Promise that resolves with the status after stopping
   */
  stopMonitoring: async () => {
    try {
      const response = await axios.post(`${API_URL}/stop`);
      return response.data;
    } catch (error) {
      console.error('Error stopping monitoring:', error);
      throw error;
    }
  },

  /**
   * Get current monitoring status.
   * @returns {Promise} Promise that resolves with the current status
   */
  getStatus: async () => {
    try {
      const response = await axios.get(`${API_URL}/status`);
      return response.data;
    } catch (error) {
      console.error('Error getting status:', error);
      throw error;
    }
  },

  /**
   * Update enhancement parameters.
   * @param {Object} params - Parameters to update
   * @returns {Promise} Promise that resolves with updated parameters
   */
  updateParams: async (params) => {
    try {
      const response = await axios.post(`${API_URL}/update-params`, { params });
      return response.data;
    } catch (error) {
      console.error('Error updating parameters:', error);
      throw error;
    }
  },

  /**
   * Process an audio chunk in real-time.
   * @param {string} audioData - Base64 encoded audio chunk
   * @param {string} chunkId - Unique ID for this chunk
   * @returns {Promise} Promise that resolves with the processing result
   */
  processChunk: async (audioData, chunkId) => {
    try {
      const response = await axios.post(`${API_URL}/process-chunk`, {
        audio_data: audioData,
        chunk_id: chunkId
      });
      return response.data;
    } catch (error) {
      console.error('Error processing audio chunk:', error);
      throw error;
    }
  },

  /**
   * Retrieve a previously enhanced audio chunk.
   * @param {string} chunkId - ID of the chunk to retrieve
   * @returns {Promise} Promise that resolves with the enhanced audio data
   */
  retrieveEnhanced: async (chunkId) => {
    try {
      const response = await axios.get(`${API_URL}/retrieve-enhanced/${chunkId}`);
      return response.data;
    } catch (error) {
      console.error('Error retrieving enhanced audio:', error);
      throw error;
    }
  }
};

export default realTimeApi;