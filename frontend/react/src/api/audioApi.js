import axios from 'axios';

const API_BASE_URL = '/api';

/**
 * Service for interacting with audio processing API
 */
export const audioApi = {
  /**
   * Check API health
   */
  healthCheck: async () => {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  },
  
  /**
   * Get supported file formats
   */
  getFormats: async () => {
    const response = await axios.get(`${API_BASE_URL}/formats`);
    return response.data.formats;
  },
  
  /**
   * Upload and convert an audio file
   * @param {File} file - The file to upload
   */
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data;
  },
  
  /**
   * Get audio preview URL
   * @param {string} sessionId - The session ID
   */
  getPreviewUrl: (sessionId) => {
    return `${API_BASE_URL}/preview/${sessionId}`;
  },
  
  /**
   * Enhance audio with voice detection
   * @param {Object} params - Enhancement parameters
   */
  enhanceAudio: async (params) => {
    const response = await axios.post(`${API_BASE_URL}/enhance`, params);
    return response.data;
  },
  
  /**
   * Get enhanced audio URL
   * @param {string} sessionId - The session ID
   */
  getEnhancedUrl: (sessionId) => {
    return `${API_BASE_URL}/enhanced/${sessionId}`;
  },
  
  /**
   * Split audio using different methods
   * @param {Object} params - Split parameters
   */
  splitAudio: async (params) => {
    const response = await axios.post(`${API_BASE_URL}/split`, params);
    return response.data;
  },
  
  /**
   * Get split component URL
   * @param {string} sessionId - The session ID
   * @param {string} component - The component name
   */
  getSplitComponentUrl: (sessionId, component) => {
    return `${API_BASE_URL}/split/${sessionId}/${component}`;
  },
  
  /**
   * Transcribe audio
   * @param {Object} params - Transcription parameters
   */
  transcribeAudio: async (params) => {
    const response = await axios.post(`${API_BASE_URL}/transcribe`, params);
    return response.data;
  },
  
  /**
   * Clean up session
   * @param {string} sessionId - The session ID
   */
  cleanupSession: async (sessionId) => {
    const response = await axios.delete(`${API_BASE_URL}/cleanup/${sessionId}`);
    return response.data;
  }
};