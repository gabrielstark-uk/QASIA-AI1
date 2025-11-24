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
  },

  // Quantum Security endpoints
  QUANTUM: {
    SYSTEM_STATUS: '/api/security/system-status',
    ACTIVATE: '/api/security/activate',
    SCAN: '/api/security/scan',
    THREAT_HISTORY: '/api/security/threat-history',
    DETECT_ALL: '/api/precision/detect-all-threats',
    DETECT_DAZZLERS: '/api/precision/detect-dazzlers',
    DETECT_EM: '/api/precision/detect-electromagnetic',
    NEUTRALIZE: '/api/neutralize',
    MATRIX: '/api/quantum/matrix',
    REAL_TIME: '/api/quantum/real-time',
  },

  // Hardware & Wireless endpoints
  HARDWARE: {
    SYSTEM_STATUS: '/api/security/system-status',
    WIRELESS_SCAN: '/api/wireless/scan',
    WIRELESS_THREATS: '/api/wireless/threats',
    ADA_LASER_STATUS: '/api/ada-laser/status',
    ADA_LASER_SCAN: '/api/ada-laser/scan',
    ADA_LASER_LOG: '/api/ada-laser/log',
    DESTROY_TARGET: '/api/ada-laser/destroy-target',
    AREA_SWEEP: '/api/ada-laser/area-sweep',
    DISTRESS_SIGNAL: '/api/ada-laser/distress-signal',
    PHONE_TRACKER_STATUS: '/api/phone-tracker/status',
    PHONE_TRACKER_TRACK: '/api/phone-tracker/track',
  },

  // Satellite & Facial Recognition endpoints
  SATELLITE: {
    TRACK_DEVICE: '/api/satellite/track-device',
    ACTIVATE_LOST_MODE: '/api/satellite/activate-lost-mode',
    DEVICE_STATUS: '/api/satellite/device-status',
    ADD_KNOWN_FACE: '/api/facial/add-known-face',
    DETECT_FACES: '/api/facial/detect-faces',
    DETECTION_HISTORY: '/api/satellite/detection-history',
    TRACKING: '/api/satellites/tracking',
    DATA: '/api/satellites/data',
    SYSTEM_STATUS: '/api/satellite/system-status',
  },

  // Live Street View endpoints
  STREET_VIEW: {
    FEEDS: '/api/street/feeds',
    FEED: '/api/street/feed',
    DEVICES: '/api/street/devices',
    EMERGENCY: '/api/street/emergency',
    LIVE_FRAME: '/api/street/live-frame',
    SNAPSHOT: '/api/street/snapshot',
    SYSTEM_STATUS: '/api/street/system-status',
  },

  // Abuse Detection endpoints
  ABUSE_DETECTION: {
    ANALYZE: '/api/abuse-detection/analyze',
    STATUS: '/api/abuse-detection/status',
    RECENT: '/api/abuse-detection/recent',
    REPORTS: '/api/abuse-detection/reports',
    MONITOR_AUDIO: '/api/abuse-detection/monitor-audio',
    EMERGENCY_ALERT: '/api/abuse-detection/emergency-alert',
    STATISTICS: '/api/abuse-detection/statistics',
    CONFIGURE: '/api/abuse-detection/configure',
  },

  // AI Assistant endpoints
  AI_ASSISTANT: {
    PROCESS_COMMAND: '/api/ai/process-command',
    COMMAND: '/api/ai/command',
    STATUS: '/api/ai/status',
    CONVERSATION_HISTORY: '/api/ai/conversation-history',
    SYNTHESIZE_SPEECH: '/api/ai/synthesize-speech',
    VOICE_SETTINGS: '/api/ai/voice-settings',
  },

  // Transmission Orchestrator endpoints
  TRANSMISSION: {
    DEVICES: '/api/transmissions/devices',
    SESSIONS: '/api/transmissions/sessions',
    BROADCAST: '/api/transmissions/broadcast',
    TELEMETRY: '/api/transmissions/telemetry',
    TSUNAMI: '/api/transmissions/tsunami',
    INTERCOM: '/api/transmissions/intercom',
  },

  // Sentinel AI endpoints
  SENTINEL: {
    STATUS: '/api/sentinel/status',
    DETECT_THREAT: '/api/sentinel/detect-threat',
    AUTONOMOUS_RESPONSE: '/api/sentinel/autonomous-response',
    PURPLE_AI: '/api/sentinel/purple-ai/investigate',
    CLOUD_SCAN: '/api/sentinel/cloud/scan',
    RANSOMWARE: '/api/sentinel/ransomware/detect',
    RANGER: '/api/sentinel/ranger/discover',
    UEBA: '/api/sentinel/ueba/analyze',
    INTERCOM_STATUS: '/api/sentinel/intercom/status',
    INTERCOM_BROADCAST: '/api/sentinel/intercom/broadcast',
    INTERCOM_ACTIVATE: '/api/sentinel/intercom/activate',
    TSUNAMI_STATUS: '/api/sentinel/tsunami/status',
    TSUNAMI_MONITOR: '/api/sentinel/tsunami/monitor',
    TSUNAMI_ALERT: '/api/sentinel/tsunami/alert',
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