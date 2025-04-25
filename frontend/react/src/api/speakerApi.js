import axios from 'axios';
import { API_BASE_URL } from './config';

/**
 * API service for speaker recognition and management
 */
export const speakerApi = {
  /**
   * Get all speaker profiles
   * @returns {Promise<Object>} Speaker profiles
   */
  getSpeakers: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/speakers`);
      return response.data.speakers;
    } catch (error) {
      console.error('Error fetching speakers:', error);
      throw error;
    }
  },

  /**
   * Get a specific speaker profile
   * @param {number} speakerId - ID of the speaker to retrieve
   * @returns {Promise<Object>} Speaker profile
   */
  getSpeaker: async (speakerId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/speakers/${speakerId}`);
      return response.data.speaker;
    } catch (error) {
      console.error(`Error fetching speaker ${speakerId}:`, error);
      throw error;
    }
  },

  /**
   * Create a new speaker profile from an audio sample
   * @param {FormData} formData - Form data with audio_file, name, description
   * @returns {Promise<Object>} Created speaker profile
   */
  createSpeaker: async (formData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/speakers`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error creating speaker profile:', error);
      throw error;
    }
  },

  /**
   * Update an existing speaker profile
   * @param {number} speakerId - ID of the speaker to update
   * @param {Object} data - Speaker data to update (name, description)
   * @returns {Promise<Object>} Updated speaker profile
   */
  updateSpeaker: async (speakerId, data) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/speakers/${speakerId}`, data);
      return response.data;
    } catch (error) {
      console.error(`Error updating speaker ${speakerId}:`, error);
      throw error;
    }
  },

  /**
   * Delete a speaker profile
   * @param {number} speakerId - ID of the speaker to delete
   * @returns {Promise<Object>} Deletion confirmation
   */
  deleteSpeaker: async (speakerId) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/api/speakers/${speakerId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting speaker ${speakerId}:`, error);
      throw error;
    }
  },

  /**
   * Identify speakers in an audio file
   * @param {number} fileId - ID of the audio file
   * @param {Object} params - Parameters for speaker identification
   * @returns {Promise<Object>} Speaker segments
   */
  identifySpeakers: async (fileId, params) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/audio/${fileId}/identify-speakers`, params);
      return response.data;
    } catch (error) {
      console.error(`Error identifying speakers in file ${fileId}:`, error);
      throw error;
    }
  },

  /**
   * Get speaker segments for an audio file
   * @param {number} fileId - ID of the audio file
   * @returns {Promise<Object>} Speaker segments
   */
  getSpeakerSegments: async (fileId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/audio/${fileId}/speaker-segments`);
      return response.data.segments;
    } catch (error) {
      console.error(`Error fetching speaker segments for file ${fileId}:`, error);
      throw error;
    }
  }
};