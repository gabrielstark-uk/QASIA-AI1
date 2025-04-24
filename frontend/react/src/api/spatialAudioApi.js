import axios from 'axios';

const API_URL = '/api';

/**
 * Get supported spatial audio formats
 */
export const getSpatialFormats = async () => {
  try {
    const response = await axios.get(`${API_URL}/spatial-formats`);
    return response.data.formats;
  } catch (error) {
    console.error('Error getting spatial formats:', error);
    throw error;
  }
};

/**
 * Apply spatial audio processing with specific parameters
 * @param {string} sessionId - Session ID
 * @param {string} outputFormat - Output format (stereo, surround, surround_7_1, atmos_7_1_4, binaural)
 * @param {Object} parameters - Spatial parameters
 */
export const processSpatialAudio = async (sessionId, outputFormat, parameters = {}) => {
  try {
    const response = await axios.post(`${API_URL}/spatial-audio`, {
      session_id: sessionId,
      output_format: outputFormat,
      elevation: parameters.elevation || 0.0,
      azimuth: parameters.azimuth || 0.0,
      distance: parameters.distance || 1.0,
      room_size: parameters.roomSize || 0.5,
      reverb_amount: parameters.reverbAmount || 0.2
    });
    return response.data;
  } catch (error) {
    console.error('Error processing spatial audio:', error);
    throw error;
  }
};

/**
 * Process all spatial audio formats at once
 * @param {string} sessionId - Session ID
 * @param {Object} parameters - Spatial parameters
 */
export const processAllSpatialFormats = async (sessionId, parameters = {}) => {
  try {
    const response = await axios.post(`${API_URL}/spatial-all/${sessionId}`, {
      elevation: parameters.elevation || 0.0,
      azimuth: parameters.azimuth || 0.0,
      distance: parameters.distance || 1.0,
      room_size: parameters.roomSize || 0.5,
      reverb_amount: parameters.reverbAmount || 0.2
    });
    return response.data;
  } catch (error) {
    console.error('Error processing all spatial formats:', error);
    throw error;
  }
};

/**
 * Get the URL for a specific spatial audio format
 * @param {string} sessionId - Session ID
 * @param {string} format - The format to retrieve
 */
export const getSpatialAudioUrl = (sessionId, format) => {
  return `${API_URL}/spatial-audio/${sessionId}/${format}`;
};