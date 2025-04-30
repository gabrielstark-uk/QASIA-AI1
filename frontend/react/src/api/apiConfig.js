/**
 * API Endpoints Configuration
 * 
 * This file contains all API endpoint URLs for the Audify AI application.
 * Using a centralized configuration makes it easier to maintain and update
 * API paths throughout the application.
 */

// Base API URL
const API_BASE_URL = '';  // Empty for relative URLs (same domain)

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: `${API_BASE_URL}/api/admin/login`,
  LOGOUT: `${API_BASE_URL}/api/admin/logout`,
  REGISTER: `${API_BASE_URL}/api/admin/register`,
  VERIFY_TOKEN: `${API_BASE_URL}/api/admin/verify-token`,
  
  // User management
  USERS: `${API_BASE_URL}/api/admin/users`,
  USER_DETAILS: (userId) => `${API_BASE_URL}/api/admin/users/${userId}`,
  
  // Audio processing
  UPLOAD: `${API_BASE_URL}/api/upload`,
  FORMATS: `${API_BASE_URL}/api/formats`,
  PREVIEW: (sessionId) => `${API_BASE_URL}/api/preview/${sessionId}`,
  ENHANCE: `${API_BASE_URL}/api/enhance`,
  DOWNLOAD: (sessionId) => `${API_BASE_URL}/api/download/${sessionId}`,
  
  // Integrated Audio Processing API
  AUDIO_FORMATS: `${API_BASE_URL}/api/audio/formats`,
  AUDIO_UPLOAD: `${API_BASE_URL}/api/audio/upload`,
  AUDIO_PROCESS: (sessionId) => `${API_BASE_URL}/api/audio/process/${sessionId}`,
  AUDIO_SESSION_STATUS: (sessionId) => `${API_BASE_URL}/api/audio/session/${sessionId}/status`,
  AUDIO_HISTORY: `${API_BASE_URL}/api/audio/history`,
  AUDIO_DELETE: (sessionId) => `${API_BASE_URL}/api/audio/session/${sessionId}`,
  
  // Transcription
  TRANSCRIBE: `${API_BASE_URL}/api/transcription/transcribe`,
  TRANSCRIPTION_FULL: `${API_BASE_URL}/api/transcription/full`,
  
  // Speaker management
  SPEAKERS: `${API_BASE_URL}/api/speakers`,
  SPEAKER_DETAILS: (speakerId) => `${API_BASE_URL}/api/speakers/${speakerId}`,
  
  // Environment filters
  ENVIRONMENT_FILTERS: `${API_BASE_URL}/api/environment-filters`,
  
  // Comprehensive analysis
  COMPREHENSIVE: `${API_BASE_URL}/api/comprehensive/analyze`,
  
  // Subscription management
  CHECK_SUBSCRIPTION: `${API_BASE_URL}/api/subscription/check`,
  SUBSCRIPTION_PLANS: `${API_BASE_URL}/api/subscription/plans`,
  ACTIVATE: `${API_BASE_URL}/api/subscription/activate`,
  CANCEL: `${API_BASE_URL}/api/subscription/cancel`,
  
  // Payment processing
  PROCESS_PAYMENT: `${API_BASE_URL}/api/payment/process`,
  PAYMENT_METHODS: `${API_BASE_URL}/api/payment/methods`,
  PAYMENT_HISTORY: `${API_BASE_URL}/api/payment/history`,
  
  // Downloads and updates
  DOWNLOADS_INFO: `${API_BASE_URL}/api/downloads/info`,
  
  // Auracast functionality
  AURACAST_DETECT: `${API_BASE_URL}/api/auracast/detect`,
  AURACAST_BLOCK: `${API_BASE_URL}/api/auracast/block`,
  AURACAST_STATUS: `${API_BASE_URL}/api/auracast/status`,
  
  // Ted AI assistant
  ASSISTANT_STATUS: `${API_BASE_URL}/api/assistant/ted/status`,
  ASSISTANT_CHAT: `${API_BASE_URL}/api/assistant/ted/chat`,
  
  // New Emotion Analysis endpoints
  ANALYZE_EMOTION: `${API_BASE_URL}/api/emotion/analyze`,
  ANALYZE_EMOTION_STREAM: `${API_BASE_URL}/api/emotion/analyze-stream`,
  EMOTION_INFO: `${API_BASE_URL}/api/emotion/emotions`,
  
  // Real-time monitoring
  REAL_TIME_STATUS: `${API_BASE_URL}/api/real-time/status`,
  REAL_TIME_START: `${API_BASE_URL}/api/real-time/start`,
  REAL_TIME_STOP: `${API_BASE_URL}/api/real-time/stop`,
  
  // Advanced processing
  ADVANCED_PROCESS: `${API_BASE_URL}/api/advanced/process`,
  ADVANCED_STATUS: `${API_BASE_URL}/api/advanced/status`,
  
  // System health and stats
  HEALTH: `${API_BASE_URL}/api/health`,
  ADMIN_STATS: `${API_BASE_URL}/api/admin/stats`,
};

// Request timeout (in milliseconds)
export const REQUEST_TIMEOUT = 30000;

// Maximum file size for uploads (in bytes)
export const MAX_UPLOAD_SIZE = 100 * 1024 * 1024;  // 100MB

// Authentication storage key
export const AUTH_TOKEN_KEY = 'audify_auth_token';

// Subscription storage key
export const SUBSCRIPTION_STORAGE_KEY = 'audify_subscription';

// Session storage key
export const SESSION_STORAGE_KEY = 'audify_session';

export default API_ENDPOINTS;