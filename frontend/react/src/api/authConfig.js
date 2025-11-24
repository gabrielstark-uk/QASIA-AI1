// API authentication configuration
// SECURITY NOTICE: Authentication is REQUIRED for all mutation endpoints

export const getAuthHeaders = () => {
  const apiKey = localStorage.getItem('api_key');
  
  if (!apiKey) {
    throw new Error(
      'API authentication required. Please configure an API key in security settings. ' +
      'System administrators should provision API keys through the security_manager module.'
    );
  }
  
  return {
    'Content-Type': 'application/json',
    'X-API-Key': apiKey,
    // Alternative: 'Authorization': `Bearer ${token}` for JWT when implemented
  };
};

// Placeholder for future auth implementation
export const isAuthenticated = () => {
  // In production, check for valid JWT token
  return !!localStorage.getItem('api_key');
};

export const setApiKey = (key) => {
  localStorage.setItem('api_key', key);
};

export const clearAuth = () => {
  localStorage.removeItem('api_key');
};
