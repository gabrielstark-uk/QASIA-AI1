import axios from 'axios';

const BASE_URL = '/api/audio';

export const audioApi = {
  // Get supported formats
  getFormats: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/formats`);
      return response.data.formats || [];
    } catch (error) {
      console.error('Error fetching supported formats:', error);
      return ['mp3', 'wav', 'm4a', 'flac', 'aac']; // Fallback formats
    }
  },
  
  // Upload audio file and create session
  uploadAudio: async (formData) => {
    try {
      const response = await axios.post(`${BASE_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        // Add progress tracking if needed
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Upload progress: ${percentCompleted}%`);
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading audio:', error);
      throw error;
    }
  },
  
  // Process audio with enhancement
  processAudio: async (sessionId, params) => {
    try {
      const response = await axios.post(`${BASE_URL}/process/${sessionId}`, params);
      return response.data;
    } catch (error) {
      console.error('Error processing audio:', error);
      throw error;
    }
  },
  
  // Get audio processing session status
  getSessionStatus: async (sessionId) => {
    try {
      const response = await axios.get(`${BASE_URL}/session/${sessionId}/status`);
      return response.data;
    } catch (error) {
      console.error('Error getting session status:', error);
      throw error;
    }
  },
  
  // Get audio session history
  getSessionHistory: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/history`);
      return response.data.sessions || [];
    } catch (error) {
      console.error('Error fetching session history:', error);
      return [];
    }
  },
  
  // Delete a session
  deleteSession: async (sessionId) => {
    try {
      const response = await axios.delete(`${BASE_URL}/session/${sessionId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting session:', error);
      throw error;
    }
  }
};

export default audioApi;