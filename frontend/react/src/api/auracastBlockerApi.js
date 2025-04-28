import axios from 'axios';

/**
 * Auracast Blocker API
 * 
 * Client for interacting with the Auracast Blocker system through REST API.
 * This provides UNPRECEDENTED TECHNOLOGY for detecting and blocking unwanted 
 * audio transmissions.
 */
export const auracastBlockerApi = {
  /**
   * Get the current status of the Auracast detection and blocking system
   * @returns {Promise<Object>} System status information
   */
  getStatus: async () => {
    try {
      const response = await axios.get('/api/auracast/status');
      return response.data;
    } catch (error) {
      console.error('Failed to get Auracast status:', error);
      throw error;
    }
  },

  /**
   * Get a list of detected Auracast transmitters
   * @returns {Promise<Object>} Object containing transmitters array and count
   */
  getTransmitters: async () => {
    try {
      const response = await axios.get('/api/auracast/transmitters');
      return response.data;
    } catch (error) {
      console.error('Failed to get transmitters:', error);
      throw error;
    }
  },

  /**
   * Get a list of active blocks
   * @returns {Promise<Object>} Object containing blocks array and count
   */
  getBlocks: async () => {
    try {
      const response = await axios.get('/api/auracast/blocks');
      return response.data;
    } catch (error) {
      console.error('Failed to get active blocks:', error);
      throw error;
    }
  },

  /**
   * Start Auracast detection
   * @param {Object} options Detection options
   * @param {number} options.audio_device Optional audio device index
   * @returns {Promise<Object>} Response containing success status
   */
  startDetection: async (options = {}) => {
    try {
      const response = await axios.post('/api/auracast/start-detection', options);
      return response.data;
    } catch (error) {
      console.error('Failed to start detection:', error);
      throw error;
    }
  },

  /**
   * Stop Auracast detection
   * @returns {Promise<Object>} Response containing success status
   */
  stopDetection: async () => {
    try {
      const response = await axios.post('/api/auracast/stop-detection');
      return response.data;
    } catch (error) {
      console.error('Failed to stop detection:', error);
      throw error;
    }
  },

  /**
   * Start the Auracast blocker
   * @param {Object} options Blocker options
   * @param {boolean} options.auto_block Whether to auto-block detected transmitters
   * @param {number} options.sensitivity Detection sensitivity (0.0-1.0)
   * @returns {Promise<Object>} Response containing success status
   */
  startBlocker: async (options = { auto_block: true, sensitivity: 0.7 }) => {
    try {
      const response = await axios.post('/api/auracast/start-blocker', options);
      return response.data;
    } catch (error) {
      console.error('Failed to start blocker:', error);
      throw error;
    }
  },

  /**
   * Stop the Auracast blocker
   * @returns {Promise<Object>} Response containing success status
   */
  stopBlocker: async () => {
    try {
      const response = await axios.post('/api/auracast/stop-blocker');
      return response.data;
    } catch (error) {
      console.error('Failed to stop blocker:', error);
      throw error;
    }
  },

  /**
   * Block a specific transmitter
   * @param {Object} options Block options
   * @param {string} options.transmitter_id ID of the transmitter to block
   * @param {string} options.block_type Type of blocking to apply (selective, band_jam, adaptive, total_shield)
   * @param {number|null} options.duration Duration in seconds, or null for indefinite
   * @returns {Promise<Object>} Response containing block ID and success status
   */
  blockTransmitter: async (options) => {
    try {
      const response = await axios.post('/api/auracast/block-transmitter', options);
      return response.data;
    } catch (error) {
      console.error('Failed to block transmitter:', error);
      throw error;
    }
  },

  /**
   * Block a frequency band
   * @param {Object} options Block options
   * @param {number} options.start_freq Start frequency in MHz
   * @param {number} options.end_freq End frequency in MHz
   * @param {string} options.block_type Type of blocking to apply
   * @param {number|null} options.duration Duration in seconds, or null for indefinite
   * @returns {Promise<Object>} Response containing block ID and success status
   */
  blockFrequency: async (options) => {
    try {
      const response = await axios.post('/api/auracast/block-frequency', options);
      return response.data;
    } catch (error) {
      console.error('Failed to block frequency band:', error);
      throw error;
    }
  },

  /**
   * Disable an active block
   * @param {string} blockId ID of the block to disable
   * @returns {Promise<Object>} Response containing success status
   */
  disableBlock: async (blockId) => {
    try {
      const response = await axios.post('/api/auracast/disable-block', { block_id: blockId });
      return response.data;
    } catch (error) {
      console.error('Failed to disable block:', error);
      throw error;
    }
  },

  /**
   * Get a list of block patterns
   * @returns {Promise<Object>} Object containing patterns and count
   */
  getPatterns: async () => {
    try {
      const response = await axios.get('/api/auracast/patterns');
      return response.data;
    } catch (error) {
      console.error('Failed to get patterns:', error);
      throw error;
    }
  },

  /**
   * Add a block pattern
   * @param {Object} options Pattern options
   * @param {string} options.name Pattern name
   * @param {string} options.type Pattern type (name, frequency_band, modulation)
   * @param {Object} options.config Pattern configuration details
   * @returns {Promise<Object>} Response containing pattern ID and success status
   */
  addPattern: async (options) => {
    try {
      const response = await axios.post('/api/auracast/patterns', options);
      return response.data;
    } catch (error) {
      console.error('Failed to add pattern:', error);
      throw error;
    }
  },

  /**
   * Remove a block pattern
   * @param {string} patternId ID of the pattern to remove
   * @returns {Promise<Object>} Response containing success status
   */
  removePattern: async (patternId) => {
    try {
      const response = await axios.delete(`/api/auracast/patterns/${patternId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to remove pattern:', error);
      throw error;
    }
  },

  /**
   * Scan the environment for transmitters
   * @param {Object} options Scan options
   * @param {number} options.duration Scan duration in seconds (default: 30)
   * @returns {Promise<Object>} Response containing task ID and success status
   */
  scanEnvironment: async (options = { duration: 30 }) => {
    try {
      const response = await axios.post('/api/auracast/scan', options);
      return response.data;
    } catch (error) {
      console.error('Failed to start scan:', error);
      throw error;
    }
  },

  /**
   * Get the status of a background task
   * @param {string} taskId ID of the task to check
   * @returns {Promise<Object>} Task status information
   */
  getTaskStatus: async (taskId) => {
    try {
      const response = await axios.get(`/api/auracast/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to get task status:', error);
      throw error;
    }
  }
};

export default auracastBlockerApi;