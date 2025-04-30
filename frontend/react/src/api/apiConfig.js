// API configuration for frontend

// Base API URL - in development, this will be proxied to the backend
// For production, this should be set to the actual backend URL
export const API_URL = '';  // Empty string means it will use the proxy defined in vite.config.js

// API endpoints configuration
export const API_ENDPOINTS = {
  // Authentication related endpoints
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    VERIFY: '/api/auth/verify',
    REFRESH: '/api/auth/refresh',
  },
  
  // Audio processing endpoints
  AUDIO: {
    UPLOAD: '/api/upload',
    FORMATS: '/api/formats',
    PREVIEW: '/api/preview',
    ENHANCE: '/api/enhance',
    ENHANCED: '/api/enhanced',
    SPLIT: '/api/split',
    SPLIT_COMPONENT: '/api/split-component',
    TRANSCRIBE: '/api/transcribe',
    SPATIAL: '/api/spatial',
    SPATIAL_FORMATS: '/api/spatial/formats',
  },
  
  // Emotion analysis endpoints
  EMOTION: {
    ANALYZE: '/api/emotion/analyze',
    TIMELINE: '/api/emotion/timeline',
  },
  
  // Environmental sound removal endpoints
  ENVIRONMENTAL: {
    CATEGORIES: '/api/environmental-sound/categories',
    ANALYZE: '/api/environmental-sound/analyze',
    REMOVE: '/api/environmental-sound/remove',
  },
  
  // Auracast related endpoints
  AURACAST: {
    DETECT: '/api/auracast/detect',
    STOP: '/api/auracast/stop',
    TRANSMITTERS: '/api/auracast/transmitters',
    BLOCK: '/api/auracast/block',
  }
};

// Function to get authentication token from cookies or localStorage
export const getAuthToken = () => {
  // Try to get from localStorage first
  const token = localStorage.getItem('auth_token');
  if (token) return token;
  
  // If not in localStorage, try to get from cookies
  return getCookieValue('auth_token');
};

// Helper function to get a cookie value by name
const getCookieValue = (name) => {
  const cookies = document.cookie.split(';');
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim();
    if (cookie.startsWith(name + '=')) {
      return cookie.substring(name.length + 1);
    }
  }
  return null;
};

// Function to check if user is authenticated
export const isAuthenticated = () => {
  return !!getAuthToken();
};

// Function to check user's subscription tier
export const getUserSubscriptionTier = () => {
  const tierFromStorage = localStorage.getItem('subscription_tier');
  
  // Default to 'free' if not found
  return tierFromStorage || 'free';
};

// Function to check if user has access to a feature based on their subscription
export const hasFeatureAccess = (feature) => {
  const subscriptionTier = getUserSubscriptionTier();
  
  // Feature access mapping based on subscription tiers
  const featureAccess = {
    'free': ['basic_processing', 'voice_detection'],
    'basic': ['basic_processing', 'voice_detection', 'voice_enhancement', 'noise_reduction'],
    'professional': [
      'basic_processing', 'voice_detection', 'voice_enhancement', 'noise_reduction',
      'advanced_processing', 'audio_splitting', 'environmental_sound_removal'
    ],
    'ultimate': [
      'basic_processing', 'voice_detection', 'voice_enhancement', 'noise_reduction',
      'advanced_processing', 'audio_splitting', 'environmental_sound_removal',
      'spatial_audio', 'dolby_atmos', 'auracast_blocking', 'real_time_processing'
    ]
  };
  
  // Check if the feature is in the user's subscription tier
  return featureAccess[subscriptionTier]?.includes(feature) || false;
};