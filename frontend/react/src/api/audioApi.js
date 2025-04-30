import axios from 'axios';
import { API_URL } from './apiConfig';

const audioApi = {
  // Get supported audio formats
  getSupportedFormats: async () => {
    try {
      const response = await axios.get(`${API_URL}/api/formats`);
      return response.data;
    } catch (error) {
      console.error('Error getting supported formats:', error);
      throw error;
    }
  },

  // Upload audio file
  uploadAudio: async (formData) => {
    try {
      const response = await axios.post(`${API_URL}/api/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading audio:', error);
      throw error;
    }
  },

  // Get audio preview
  getAudioPreview: async (sessionId) => {
    try {
      // Return the URL directly
      return `${API_URL}/api/preview/${sessionId}`;
    } catch (error) {
      console.error('Error getting audio preview:', error);
      throw error;
    }
  },

  // Enhance audio with voice detection
  enhanceAudio: async (params) => {
    try {
      const response = await axios.post(`${API_URL}/api/enhance`, params);
      return response.data;
    } catch (error) {
      console.error('Error enhancing audio:', error);
      throw error;
    }
  },

  // Get enhanced audio
  getEnhancedAudio: async (sessionId) => {
    try {
      // Return the URL directly
      return `${API_URL}/api/enhanced/${sessionId}`;
    } catch (error) {
      console.error('Error getting enhanced audio:', error);
      throw error;
    }
  },

  // Process spatial audio
  processSpatialAudio: async (params) => {
    try {
      const response = await axios.post(`${API_URL}/api/spatial`, params);
      return response.data;
    } catch (error) {
      console.error('Error processing spatial audio:', error);
      throw error;
    }
  },

  // Get spatial audio
  getSpatialAudio: async (sessionId) => {
    try {
      // Return the URL directly
      return `${API_URL}/api/spatial/${sessionId}`;
    } catch (error) {
      console.error('Error getting spatial audio:', error);
      throw error;
    }
  },
  
  // Split audio into components
  splitAudio: async (params) => {
    try {
      const response = await axios.post(`${API_URL}/api/split`, params);
      return response.data;
    } catch (error) {
      console.error('Error splitting audio:', error);
      throw error;
    }
  },
  
  // Get split component URL
  getSplitComponentUrl: (sessionId, component) => {
    return `${API_URL}/api/split-component/${sessionId}/${component}`;
  },

  // Analyze emotion in audio
  analyzeEmotion: async (formData) => {
    try {
      const response = await axios.post(`${API_URL}/api/emotion/analyze`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error analyzing emotion:', error);
      throw error;
    }
  },

  // Environmental sound removal API methods
  getEnvironmentalSoundCategories: async () => {
    try {
      const response = await axios.get(`${API_URL}/api/environmental-sound/categories`);
      return response.data;
    } catch (error) {
      console.error('Error getting environmental sound categories:', error);
      throw error;
    }
  },

  analyzeEnvironmentalSounds: async (formData) => {
    try {
      const response = await axios.post(`${API_URL}/api/environmental-sound/analyze`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error analyzing environmental sounds:', error);
      throw error;
    }
  },

  removeEnvironmentalSounds: async (formData) => {
    try {
      const response = await axios.post(`${API_URL}/api/environmental-sound/remove`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        responseType: 'blob', // Important for handling the returned audio file
      });
      
      // Create object URL for the returned blob
      const audioBlob = new Blob([response.data], { type: 'audio/wav' });
      const audioUrl = URL.createObjectURL(audioBlob);
      
      return {
        success: true,
        processedAudio: audioUrl
      };
    } catch (error) {
      console.error('Error removing environmental sounds:', error);
      throw error;
    }
  },
};

// Export both the default and named export
export default audioApi;
export { audioApi };