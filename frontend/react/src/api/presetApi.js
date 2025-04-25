/**
 * API client for managing presets
 */
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

/**
 * Create a new preset
 * @param {Object} presetData - Preset data including name, preset_type, settings, etc.
 * @returns {Promise} - API response
 */
export const createPreset = async (presetData) => {
  try {
    const response = await axios.post(`${API_URL}/presets`, presetData);
    return response.data;
  } catch (error) {
    console.error('Error creating preset:', error);
    throw error;
  }
};

/**
 * Update an existing preset
 * @param {number} presetId - ID of the preset to update
 * @param {Object} presetData - Updated preset data
 * @returns {Promise} - API response
 */
export const updatePreset = async (presetId, presetData) => {
  try {
    const response = await axios.put(`${API_URL}/presets/${presetId}`, presetData);
    return response.data;
  } catch (error) {
    console.error('Error updating preset:', error);
    throw error;
  }
};

/**
 * Delete a preset
 * @param {number} presetId - ID of the preset to delete
 * @returns {Promise} - API response
 */
export const deletePreset = async (presetId) => {
  try {
    const response = await axios.delete(`${API_URL}/presets/${presetId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting preset:', error);
    throw error;
  }
};

/**
 * Get a preset by ID
 * @param {number} presetId - ID of the preset to retrieve
 * @returns {Promise} - API response
 */
export const getPresetById = async (presetId) => {
  try {
    const response = await axios.get(`${API_URL}/presets/${presetId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching preset:', error);
    throw error;
  }
};

/**
 * Get all presets of a specific type
 * @param {string} presetType - Type of presets to retrieve
 * @returns {Promise} - API response
 */
export const getPresetsByType = async (presetType) => {
  try {
    const response = await axios.get(`${API_URL}/presets/type/${presetType}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching presets:', error);
    throw error;
  }
};

/**
 * Get the default preset for a specific type
 * @param {string} presetType - Type of preset to retrieve
 * @returns {Promise} - API response
 */
export const getDefaultPreset = async (presetType) => {
  try {
    const response = await axios.get(`${API_URL}/presets/default/${presetType}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching default preset:', error);
    throw error;
  }
};