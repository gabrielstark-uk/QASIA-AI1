/**
 * Service for interacting with audio processing API
 */
// Use relative URL to work with Replit's proxy
const API_BASE_URL = '/api';

export const audioApi = {
  /**
   * Check API health
   */
  async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      return await response.json();
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  },

  /**
   * Get supported file formats
   */
  async getFormats() {
    try {
      const response = await fetch(`${API_BASE_URL}/formats`);
      const data = await response.json();
      return data.formats || [];
    } catch (error) {
      console.error('Failed to get formats:', error);
      return ['wav', 'mp3', 'aac', 'ogg', 'm4a', 'flac']; // Default formats
    }
  },

  /**
   * Upload and convert an audio file
   * @param {File} file - The file to upload
   */
  async uploadFile(file) {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Upload failed:', error);
      throw error;
    }
  },

  /**
   * Get audio preview URL
   * @param {string} sessionId - The session ID
   */
  getPreviewUrl(sessionId) {
    return `${API_BASE_URL}/preview/${sessionId}`;
  },

  /**
   * Enhance audio with voice detection
   * @param {Object} params - Enhancement parameters
   */
  async enhanceAudio(params) {
    try {
      const response = await fetch(`${API_BASE_URL}/enhance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Enhancement failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Enhancement failed:', error);
      throw error;
    }
  },

  /**
   * Get enhanced audio URL
   * @param {string} sessionId - The session ID
   */
  getEnhancedUrl(sessionId) {
    return `${API_BASE_URL}/enhanced/${sessionId}`;
  },

  /**
   * Split audio using different methods
   * @param {Object} params - Split parameters
   */
  async splitAudio(params) {
    try {
      const response = await fetch(`${API_BASE_URL}/split`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Split failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Split failed:', error);
      throw error;
    }
  },

  /**
   * Get split component URL
   * @param {string} sessionId - The session ID
   * @param {string} component - The component name
   */
  getSplitComponentUrl(sessionId, component) {
    return `${API_BASE_URL}/split-component/${sessionId}/${component}`;
  },

  /**
   * Transcribe audio
   * @param {Object} params - Transcription parameters
   */
  async transcribeAudio(params) {
    try {
      const response = await fetch(`${API_BASE_URL}/transcription/transcribe/${params.session_id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Transcription failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Transcription failed:', error);
      throw error;
    }
  },

  /**
   * Get transcription file URL
   * @param {string} sessionId - The session ID
   * @param {string} fileType - The file type (text, json, srt, enhanced_audio)
   */
  getTranscriptionFileUrl(sessionId, fileType) {
    return `${API_BASE_URL}/transcription/file/${sessionId}/${fileType}`;
  },

  /**
   * Get enhanced audio with distant voices amplified
   * @param {string} sessionId - The session ID
   */
  getEnhancedVoicesUrl(sessionId) {
    return `${API_BASE_URL}/transcription/enhanced/${sessionId}`;
  },

  /**
   * Generate a summary of the transcribed content
   * @param {string} sessionId - The session ID
   * @param {Object} params - Summary parameters
   */
  async generateTranscriptionSummary(sessionId, params = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}/transcription/summary/${sessionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Summary generation failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Summary generation failed:', error);
      throw error;
    }
  },

  /**
   * Clean up session
   * @param {string} sessionId - The session ID
   */
  async cleanupSession(sessionId) {
    try {
      const response = await fetch(`${API_BASE_URL}/cleanup/${sessionId}`, {
        method: 'POST',
      });

      if (!response.ok) {
        console.error(`Cleanup failed with status: ${response.status}`);
      }

      return true;
    } catch (error) {
      console.error('Cleanup failed:', error);
      return false;
    }
  },

  /**
   * AI separate noise components
   * @param {Object} params - Separation parameters
   */
  async separateNoiseComponents(params) {
    try {
      const response = await fetch(`${API_BASE_URL}/separate-noise`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Noise separation failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Noise separation failed:', error);
      throw error;
    }
  },

  /**
   * Get noise component URL
   * @param {string} sessionId - The session ID
   * @param {string} componentId - The component ID
   */
  getNoiseComponentUrl(sessionId, componentId) {
    return `${API_BASE_URL}/noise-component/${sessionId}/${componentId}`;
  },

  /**
   * Get all noise components for a file from database
   * @param {number} fileId - The file ID
   */
  async getNoiseComponentsFromDb(fileId) {
    try {
      const response = await fetch(`${API_BASE_URL}/db/noise-components/${fileId}`);

      if (!response.ok) {
        throw new Error(`Failed to get noise components with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get noise components from database:', error);
      throw error;
    }
  },

  /**
   * Update noise component volume in database
   * @param {number} componentId - The component ID
   * @param {number} volume - New volume value (0.0-2.0)
   * @param {boolean} isActive - Whether the component is active
   */
  async updateNoiseComponentVolume(componentId, volume, isActive = true) {
    try {
      const response = await fetch(`${API_BASE_URL}/db/update-noise-component/${componentId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          volume: volume,
          is_active: isActive
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to update noise component with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to update noise component:', error);
      throw error;
    }
  },

  /**
   * Get all processed audio files from database
   */
  async getAudioFilesFromDb() {
    try {
      const response = await fetch(`${API_BASE_URL}/db/audio-files`);

      if (!response.ok) {
        throw new Error(`Failed to get audio files with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get audio files from database:', error);
      throw error;
    }
  },

  /**
   * Get session information
   * @param {string} sessionId - The session ID
   */
  async getSessionInfo(sessionId) {
    try {
      const response = await fetch(`${API_BASE_URL}/session/${sessionId}`);

      if (!response.ok) {
        throw new Error(`Failed to get session info with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get session info:', error);
      throw error;
    }
  },

  /**
   * Run comprehensive audio analysis
   * @param {string} sessionId - The session ID
   * @param {Object} params - Analysis parameters
   */
  async runComprehensiveAnalysis(sessionId, params) {
    try {
      const response = await fetch(`${API_BASE_URL}/comprehensive/analyze/${sessionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Comprehensive analysis failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Comprehensive analysis failed:', error);
      throw error;
    }
  },

  /**
   * Get analysis file URL
   * @param {string} sessionId - The session ID
   * @param {string} fileType - The file type (component name, "recombined", or "dolby_atmos")
   */
  getAnalysisFileUrl(sessionId, fileType) {
    return `${API_BASE_URL}/comprehensive/file/${sessionId}/${fileType}`;
  }
};

export default audioApi;

// Adding missing exports
export const splitAudio = async (audioFile) => {
  const formData = new FormData();
  formData.append('audio_file', audioFile);

  try {
    const response = await fetch('/api/audio/split', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Error splitting audio: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error splitting audio:', error);
    throw error;
  }
};

export const getSplitComponentUrl = (componentId) => {
  if (!componentId) return null;
  return `/api/audio/components/${componentId}`;
};