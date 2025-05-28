/**
 * API utility functions for making requests to the backend
 */

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://localhost:80/api';

/**
 * Make a request to the API
 * @param {string} endpoint - The API endpoint
 * @param {object} options - Request options
 * @returns {Promise} Response promise
 */
export const requestAPI = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const requestOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, requestOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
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