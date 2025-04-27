/**
 * React hook for using the Web Audio API processor
 * Provides an interface for React components to leverage browser-based audio processing
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import webAudioProcessor from '../utils/webAudioProcessor';

/**
 * Hook for using Web Audio API processing in React components
 * @param {Object} options - Initial options
 * @returns {Object} Web Audio processing controls and state
 */
const useWebAudioProcessor = (options = {}) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioBuffer, setAudioBuffer] = useState(null);
  const [volume, setVolume] = useState(options.volume || 1.0);
  const [processingNodes, setProcessingNodes] = useState([]);
  const [processingEnabled, setProcessingEnabled] = useState(true);
  
  // Use refs for values that shouldn't trigger re-renders
  const animationFrameRef = useRef(null);
  const audioContextRef = useRef(null);
  
  // Initialize Web Audio API on mount
  useEffect(() => {
    const init = async () => {
      try {
        const success = webAudioProcessor.initialize();
        setIsInitialized(success);
        
        if (success) {
          webAudioProcessor.setVolume(volume);
          audioContextRef.current = webAudioProcessor.audioContext;
        }
      } catch (error) {
        console.error('Failed to initialize Web Audio Processor:', error);
      }
    };
    
    init();
    
    // Clean up on unmount
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      // Stop any playing audio
      if (isPlaying) {
        webAudioProcessor.stopAudio();
      }
    };
  }, []);
  
  // Update volume when it changes
  useEffect(() => {
    if (isInitialized) {
      webAudioProcessor.setVolume(volume);
    }
  }, [volume, isInitialized]);
  
  /**
   * Load audio from a file or Blob
   * @param {File|Blob} file - Audio file or blob
   * @returns {Promise<{success: boolean, error?: string}>} Result with success status and error message if applicable
   */
  const loadAudio = useCallback(async (file) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return { success: false, error: 'Web Audio API not initialized' };
    }
    
    try {
      // Check if file type is supported
      const fileType = file.type.toLowerCase();
      const fileName = file.name.toLowerCase();
      
      // Comprehensive format checking
      const isAudioVideo = 
        fileType.includes('audio') || 
        fileType.includes('video') || 
        fileName.endsWith('.mp3') || 
        fileName.endsWith('.wav') || 
        fileName.endsWith('.m4a') || 
        fileName.endsWith('.aac') || 
        fileName.endsWith('.flac') || 
        fileName.endsWith('.ogg') || 
        fileName.endsWith('.opus') || 
        fileName.endsWith('.aiff') || 
        fileName.endsWith('.wma') || 
        fileName.endsWith('.alac') || 
        fileName.endsWith('.mp4') || 
        fileName.endsWith('.mov') || 
        fileName.endsWith('.avi') || 
        fileName.endsWith('.wmv');
      
      if (!isAudioVideo) {
        return { 
          success: false, 
          error: `Unsupported file format: ${file.type || 'Unknown'}. Please use a supported audio or video format.` 
        };
      }
      
      // Read file as ArrayBuffer
      const arrayBuffer = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (e) => reject(new Error(`FileReader error: ${e.message || 'Unknown error'}`));
        reader.readAsArrayBuffer(file);
      });
      
      if (!arrayBuffer || arrayBuffer.byteLength === 0) {
        return { success: false, error: 'File is empty or could not be read' };
      }
      
      // Decode audio data with enhanced error handling
      try {
        const buffer = await webAudioProcessor.loadAudioData(arrayBuffer);
        
        if (!buffer) {
          return { success: false, error: 'Failed to decode audio data' };
        }
        
        setAudioBuffer(buffer);
        return { success: true };
      } catch (decodeError) {
        console.error('Audio decoding error:', decodeError);
        return { 
          success: false, 
          error: `Could not decode audio data: ${decodeError.message || 'Format may be unsupported by your browser'}`
        };
      }
    } catch (error) {
      console.error('Failed to load audio:', error);
      return { 
        success: false, 
        error: `Failed to load audio: ${error.message || 'Unknown error'}`
      };
    }
  }, [isInitialized]);
  
  /**
   * Play loaded audio
   * @param {number} offset - Start position in seconds
   * @returns {Promise<void>}
   */
  const playAudio = useCallback(async (offset = 0) => {
    if (!isInitialized) {
      console.error('Cannot play: Web Audio API not initialized');
      return;
    }
    
    if (!audioBuffer) {
      console.error('Cannot play: No audio loaded');
      return;
    }
    
    try {
      // First make sure the audio context is resumed
      if (webAudioProcessor.audioContext && webAudioProcessor.audioContext.state === 'suspended') {
        console.log('Resuming suspended audio context before playback');
        // Some browsers require a user interaction to resume the context
        await webAudioProcessor.audioContext.resume();
      }
      
      setIsPlaying(true);
      console.log('Starting audio playback in hook, buffer length:', audioBuffer.length);
      
      // Add a timeout to fix issues with rapid start/stop calls
      await new Promise(resolve => setTimeout(resolve, 50));
      
      try {
        await webAudioProcessor.playAudio(offset);
        console.log('Playback completed normally');
      } catch (playError) {
        console.error('Playback error in processor:', playError);
      }
      
      setIsPlaying(false);
    } catch (error) {
      console.error('Failed to play audio in hook:', error);
      setIsPlaying(false);
    }
  }, [isInitialized, audioBuffer]);
  
  /**
   * Stop audio playback
   */
  const stopAudio = useCallback(() => {
    if (isPlaying) {
      webAudioProcessor.stopAudio();
      setIsPlaying(false);
    }
  }, [isPlaying]);
  
  /**
   * Add a filter node to the processing chain
   * @param {string} type - Filter type: 'lowpass', 'highpass', 'bandpass', etc.
   * @param {Object} filterOptions - Filter options
   * @returns {string} Filter ID or null if failed
   */
  const addFilter = useCallback((type, filterOptions = {}) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return null;
    }
    
    try {
      const filter = webAudioProcessor.addFilter(type, filterOptions);
      
      setProcessingNodes(prev => [
        ...prev, 
        { 
          id: filter.id, 
          type: 'filter', 
          filterType: type,
          params: filterOptions
        }
      ]);
      
      return filter.id;
    } catch (error) {
      console.error('Failed to add filter:', error);
      return null;
    }
  }, [isInitialized]);
  
  /**
   * Update filter parameters
   * @param {string} id - Filter ID
   * @param {Object} params - New parameters
   */
  const updateFilterParams = useCallback((id, params) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return;
    }
    
    try {
      webAudioProcessor.updateFilterParams(id, params);
      
      // Update processing nodes state
      setProcessingNodes(prev => 
        prev.map(node => 
          node.id === id 
            ? { ...node, params: { ...node.params, ...params } } 
            : node
        )
      );
    } catch (error) {
      console.error('Failed to update filter:', error);
    }
  }, [isInitialized]);
  
  /**
   * Add a compressor node to the processing chain
   * @param {Object} compressorOptions - Compressor options
   * @returns {string} Compressor ID or null if failed
   */
  const addCompressor = useCallback((compressorOptions = {}) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return null;
    }
    
    try {
      const compressor = webAudioProcessor.addCompressor(compressorOptions);
      
      setProcessingNodes(prev => [
        ...prev, 
        { 
          id: compressor.id, 
          type: 'compressor',
          params: compressorOptions
        }
      ]);
      
      return compressor.id;
    } catch (error) {
      console.error('Failed to add compressor:', error);
      return null;
    }
  }, [isInitialized]);
  
  /**
   * Add a delay effect to the processing chain
   * @param {Object} delayOptions - Delay options
   * @returns {string} Delay ID or null if failed
   */
  const addDelay = useCallback((delayOptions = {}) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return null;
    }
    
    try {
      const delay = webAudioProcessor.addDelay(delayOptions);
      
      setProcessingNodes(prev => [
        ...prev, 
        { 
          id: delay.id, 
          type: 'delay',
          params: delayOptions
        }
      ]);
      
      return delay.id;
    } catch (error) {
      console.error('Failed to add delay:', error);
      return null;
    }
  }, [isInitialized]);
  
  /**
   * Add a reverb effect to the processing chain
   * @param {Object} reverbOptions - Reverb options
   * @returns {Promise<string>} Reverb ID or null if failed
   */
  const addReverb = useCallback(async (reverbOptions = {}) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return null;
    }
    
    try {
      const reverb = await webAudioProcessor.addReverb(reverbOptions);
      
      setProcessingNodes(prev => [
        ...prev, 
        { 
          id: reverb.id, 
          type: 'reverb',
          params: reverbOptions
        }
      ]);
      
      return reverb.id;
    } catch (error) {
      console.error('Failed to add reverb:', error);
      return null;
    }
  }, [isInitialized]);
  
  /**
   * Add a pitch shifter effect to the processing chain
   * @param {Object} pitchShifterOptions - Pitch shifter options
   * @returns {string} Pitch shifter ID or null if failed
   */
  const addPitchShifter = useCallback((pitchShifterOptions = {}) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return null;
    }
    
    try {
      const pitchShifter = webAudioProcessor.addPitchShifter(pitchShifterOptions);
      
      setProcessingNodes(prev => [
        ...prev, 
        { 
          id: pitchShifter.id, 
          type: 'pitchShifter',
          params: pitchShifterOptions
        }
      ]);
      
      return pitchShifter.id;
    } catch (error) {
      console.error('Failed to add pitch shifter:', error);
      return null;
    }
  }, [isInitialized]);
  
  /**
   * Remove a processing node
   * @param {string} id - Node ID
   */
  const removeProcessingNode = useCallback((id) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return;
    }
    
    try {
      webAudioProcessor.removeProcessingNode(id);
      
      setProcessingNodes(prev => 
        prev.filter(node => node.id !== id)
      );
    } catch (error) {
      console.error('Failed to remove processing node:', error);
    }
  }, [isInitialized]);
  
  /**
   * Clear all processing nodes
   */
  const clearProcessingNodes = useCallback(() => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return;
    }
    
    try {
      webAudioProcessor.clearProcessingNodes();
      setProcessingNodes([]);
    } catch (error) {
      console.error('Failed to clear processing nodes:', error);
    }
  }, [isInitialized]);
  
  /**
   * Process audio data with current processing nodes
   * @returns {Promise<ArrayBuffer>} Processed audio as ArrayBuffer
   */
  const processAudio = useCallback(async () => {
    if (!isInitialized || !audioBuffer) {
      console.error('Cannot process: Audio not loaded or API not initialized');
      return null;
    }
    
    try {
      const processedBuffer = await webAudioProcessor.processAudio(audioBuffer);
      return processedBuffer;
    } catch (error) {
      console.error('Failed to process audio:', error);
      return null;
    }
  }, [isInitialized, audioBuffer]);
  
  /**
   * Export processed audio as WAV
   * @returns {Promise<Blob>} WAV blob
   */
  const exportAsWav = useCallback(async () => {
    if (!isInitialized || !audioBuffer) {
      console.error('Cannot export: Audio not loaded or API not initialized');
      return null;
    }
    
    try {
      const wavBlob = await webAudioProcessor.exportAsWav();
      return wavBlob;
    } catch (error) {
      console.error('Failed to export audio:', error);
      return null;
    }
  }, [isInitialized, audioBuffer]);
  
  /**
   * Get frequency and time domain data for visualization
   * @returns {Object} Frequency and time domain data
   */
  const getVisualizationData = useCallback(() => {
    if (!isInitialized) {
      return {
        frequencyData: new Uint8Array(0),
        timeDomainData: new Uint8Array(0)
      };
    }
    
    return {
      frequencyData: webAudioProcessor.getFrequencyData(),
      timeDomainData: webAudioProcessor.getTimeDomainData()
    };
  }, [isInitialized]);
  
  // Start animation frame for visualization updates
  const startVisualizationUpdates = useCallback((callback) => {
    if (!isInitialized) {
      console.error('Web Audio API not initialized');
      return;
    }
    
    const update = () => {
      const data = getVisualizationData();
      callback(data);
      animationFrameRef.current = requestAnimationFrame(update);
    };
    
    animationFrameRef.current = requestAnimationFrame(update);
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [isInitialized, getVisualizationData]);
  
  // Stop visualization updates
  const stopVisualizationUpdates = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);
  
  return {
    isInitialized,
    isPlaying,
    audioBuffer,
    volume,
    setVolume,
    processingNodes,
    processingEnabled,
    setProcessingEnabled,
    loadAudio,
    playAudio,
    stopAudio,
    addFilter,
    updateFilterParams,
    addCompressor,
    addDelay,
    addReverb,
    addPitchShifter,
    removeProcessingNode,
    clearProcessingNodes,
    processAudio,
    exportAsWav,
    getVisualizationData,
    startVisualizationUpdates,
    stopVisualizationUpdates,
    audioContext: audioContextRef.current
  };
};

export default useWebAudioProcessor;