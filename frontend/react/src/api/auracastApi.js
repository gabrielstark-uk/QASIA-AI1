/**
 * Service for interacting with Auracast transmitter detection API
 */
// Use relative URL to work with Replit's proxy
const API_BASE_URL = '/api/auracast';

export const auracastApi = {
  /**
   * Start Auracast transmitter detection
   * @param {number} detectionInterval - Interval between detection attempts (seconds)
   */
  async startDetection(detectionInterval = 1.0) {
    try {
      const response = await fetch(`${API_BASE_URL}/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ detection_interval: detectionInterval }),
      });

      if (!response.ok) {
        throw new Error(`Start detection failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Start detection failed:', error);
      throw error;
    }
  },

  /**
   * Stop Auracast transmitter detection
   */
  async stopDetection() {
    try {
      const response = await fetch(`${API_BASE_URL}/stop`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error(`Stop detection failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Stop detection failed:', error);
      throw error;
    }
  },

  /**
   * Get detected Auracast transmitters
   */
  async getTransmitters() {
    try {
      const response = await fetch(`${API_BASE_URL}/transmitters`);

      if (!response.ok) {
        throw new Error(`Get transmitters failed with status: ${response.status}`);
      }

      const data = await response.json();
      return data.transmitters || [];
    } catch (error) {
      console.error('Get transmitters failed:', error);
      throw error;
    }
  },

  /**
   * Stop an Auracast transmitter
   * @param {string} transmitterId - ID of the transmitter to stop
   */
  async stopTransmitter(transmitterId) {
    try {
      const response = await fetch(`${API_BASE_URL}/stop-transmitter/${transmitterId}`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error(`Stop transmitter failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Stop transmitter failed:', error);
      throw error;
    }
  },

  /**
   * Simulate an Auracast transmitter for testing
   * @param {string} bandName - Optional band name to use for simulation
   */
  async simulateTransmitter(bandName = null) {
    try {
      const response = await fetch(`${API_BASE_URL}/simulate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ band_name: bandName }),
      });

      if (!response.ok) {
        throw new Error(`Simulate transmitter failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Simulate transmitter failed:', error);
      throw error;
    }
  },

  /**
   * Detect Auracast transmitters from an uploaded audio file
   * @param {string} sessionId - Session ID of the uploaded file
   */
  async detectFromFile(sessionId) {
    try {
      const response = await fetch(`${API_BASE_URL}/detect-from-file/${sessionId}`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error(`Detect from file failed with status: ${response.status}`);
      }

      const data = await response.json();
      return data.transmitters || [];
    } catch (error) {
      console.error('Detect from file failed:', error);
      throw error;
    }
  }
};

export default auracastApi;