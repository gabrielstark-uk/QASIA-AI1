/**
 * Service for interacting with Auracast transmitter detection API
 */
// Use relative URL to work with Replit's proxy
const API_BASE_URL = '/api/auracast';

export const auracastApi = {
  /**
   * Start Auracast transmitter detection
   * @param {number} detectionInterval - Interval between detection attempts (seconds)
   * @param {boolean} autoDisableSoundCannons - Whether to automatically disable detected sound cannons
   */
  async startDetection(detectionInterval = 1.0, autoDisableSoundCannons = true) {
    try {
      const response = await fetch(`${API_BASE_URL}/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          detection_interval: detectionInterval,
          auto_disable_sound_cannons: autoDisableSoundCannons
        }),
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
   * @param {boolean} soundCannon - Whether to simulate a sound cannon
   */
  async simulateTransmitter(bandName = null, soundCannon = false) {
    try {
      const response = await fetch(`${API_BASE_URL}/simulate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          band_name: bandName,
          sound_cannon: soundCannon
        }),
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
  },

  /**
   * Get active jammers that are currently running
   */
  async getActiveJammers() {
    try {
      const response = await fetch(`${API_BASE_URL}/active-jammers`);

      if (!response.ok) {
        throw new Error(`Get active jammers failed with status: ${response.status}`);
      }

      const data = await response.json();
      return data.jammers || [];
    } catch (error) {
      console.error('Get active jammers failed:', error);
      throw error;
    }
  },

  /**
   * Disable a sound cannon by starting a jammer
   * @param {string} soundCannonId - ID of the sound cannon to disable
   */
  async disableSoundCannon(soundCannonId) {
    try {
      const response = await fetch(`${API_BASE_URL}/disable-sound-cannon/${soundCannonId}`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error(`Disable sound cannon failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Disable sound cannon failed:', error);
      throw error;
    }
  }
};

export default auracastApi;