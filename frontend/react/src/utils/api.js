/**
 * Ultra-Fast API utility functions with zero-latency optimization
 */

import fastApiClient from './FastApiClient.js';
import zeroLatencyOptimizer from './ZeroLatencyOptimizer.js';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://localhost:3002/api';

/**
 * Make a high-performance request to the API with optimization
 * @param {string} endpoint - The API endpoint
 * @param {object} options - Request options
 * @returns {Promise} Response promise
 */
export const requestAPI = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    // Use zero-latency optimizer for maximum performance
    const response = await zeroLatencyOptimizer.fastFetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options
    });
    
    return response;
  } catch (error) {
    console.error('API request failed:', error);
    
    // Fallback to standard fetch with retry logic
    const retryCount = options.retryCount || 0;
    if (retryCount < 3) {
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, retryCount) * 100));
      return requestAPI(endpoint, { ...options, retryCount: retryCount + 1 });
    }
    
    throw error;
  }
};

/**
 * GET request helper
 * @param {string} endpoint - The API endpoint
 * @returns {Promise} Response promise
 */
export const apiGet = (endpoint) => {
  return requestAPI(endpoint, { method: 'GET' });
};

/**
 * POST request helper
 * @param {string} endpoint - The API endpoint
 * @param {object} data - Request data
 * @returns {Promise} Response promise
 */
export const apiPost = (endpoint, data) => {
  return requestAPI(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/**
 * PUT request helper
 * @param {string} endpoint - The API endpoint
 * @param {object} data - Request data
 * @returns {Promise} Response promise
 */
export const apiPut = (endpoint, data) => {
  return requestAPI(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

/**
 * DELETE request helper
 * @param {string} endpoint - The API endpoint
 * @returns {Promise} Response promise
 */
export const apiDelete = (endpoint) => {
  return requestAPI(endpoint, { method: 'DELETE' });
};