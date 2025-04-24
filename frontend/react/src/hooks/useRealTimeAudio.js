import { useState, useEffect, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import realTimeApi from '../api/realTimeApi';

/**
 * Custom hook for real-time audio recording and processing.
 * 
 * @param {Object} options Configuration options
 * @param {number} options.chunkSizeMs Size of audio chunks in milliseconds
 * @param {boolean} options.autoStart Whether to start recording automatically
 * @returns {Object} Audio recording controls and state
 */
const useRealTimeAudio = ({ chunkSizeMs = 1000, autoStart = false } = {}) => {
  // State variables
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [audioContext, setAudioContext] = useState(null);
  const [enhancementParams, setEnhancementParams] = useState({
    noise_reduction: 0.5,
    voice_amplification: 1.5,
    clarity_boost: 0.3,
    adaptive_mode: true
  });
  const [detectedIssues, setDetectedIssues] = useState([]);
  const [environmentType, setEnvironmentType] = useState('normal');
  const [error, setError] = useState(null);
  const [statusPolling, setStatusPolling] = useState(false);
  
  // References
  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const processingQueueRef = useRef([]);
  const processingActiveRef = useRef(false);
  const statusIntervalRef = useRef(null);
  
  // Initialize audio context
  useEffect(() => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext && !audioContext) {
      setAudioContext(new AudioContext());
    }
    
    return () => {
      if (audioContext) {
        audioContext.close();
      }
    };
  }, [audioContext]);
  
  // Start monitoring on server side
  const startMonitoring = useCallback(async () => {
    try {
      setError(null);
      const result = await realTimeApi.startMonitoring();
      setIsMonitoring(result.success);
      
      // Start status polling
      if (result.success && !statusPolling) {
        setStatusPolling(true);
        statusIntervalRef.current = setInterval(async () => {
          try {
            const statusResult = await realTimeApi.getStatus();
            if (statusResult.success) {
              setEnhancementParams(statusResult.status.enhancement_params);
              setDetectedIssues(statusResult.status.detected_issues);
              setEnvironmentType(statusResult.status.environment);
              setIsMonitoring(statusResult.status.active);
            }
          } catch (err) {
            console.error('Error polling status:', err);
          }
        }, 2000);
      }
      
      return result.success;
    } catch (err) {
      setError(err.message || 'Failed to start monitoring');
      return false;
    }
  }, [statusPolling]);
  
  // Stop monitoring on server side
  const stopMonitoring = useCallback(async () => {
    try {
      setError(null);
      const result = await realTimeApi.stopMonitoring();
      setIsMonitoring(false);
      
      // Stop status polling
      if (statusPolling) {
        clearInterval(statusIntervalRef.current);
        setStatusPolling(false);
      }
      
      return result.success;
    } catch (err) {
      setError(err.message || 'Failed to stop monitoring');
      return false;
    }
  }, [statusPolling]);
  
  // Update enhancement parameters
  const updateEnhancementParams = useCallback(async (params) => {
    try {
      setError(null);
      const result = await realTimeApi.updateParams(params);
      if (result.success) {
        setEnhancementParams(result.params);
      }
      return result.success;
    } catch (err) {
      setError(err.message || 'Failed to update parameters');
      return false;
    }
  }, []);
  
  // Process audio chunks in queue
  const processNextChunk = useCallback(async () => {
    if (processingQueueRef.current.length === 0) {
      processingActiveRef.current = false;
      return;
    }
    
    processingActiveRef.current = true;
    const chunk = processingQueueRef.current.shift();
    
    try {
      setIsProcessing(true);
      const result = await realTimeApi.processChunk(chunk.audio, chunk.id);
      
      if (result.success) {
        // If needed, update local state with the results
        setEnhancementParams(result.params_used);
        setDetectedIssues(result.issues);
        setEnvironmentType(result.environment);
        
        // If you have a callback for processed audio
        if (chunk.onProcessed && typeof chunk.onProcessed === 'function') {
          chunk.onProcessed(result.enhanced_audio);
        }
      }
    } catch (err) {
      console.error('Error processing chunk:', err);
      setError(err.message || 'Failed to process audio chunk');
    } finally {
      setIsProcessing(false);
      
      // Process next chunk
      setTimeout(processNextChunk, 0);
    }
  }, []);
  
  // Add audio chunk to processing queue
  const enqueueAudioChunk = useCallback((audioData, onProcessed) => {
    const chunkId = uuidv4();
    processingQueueRef.current.push({
      id: chunkId,
      audio: audioData,
      onProcessed
    });
    
    if (!processingActiveRef.current) {
      processNextChunk();
    }
  }, [processNextChunk]);
  
  // Start recording audio
  const startRecording = useCallback(async () => {
    if (!audioContext) {
      setError('Audio context not initialized');
      return false;
    }
    
    try {
      // Start monitoring on server side first
      const monitoringStarted = await startMonitoring();
      if (!monitoringStarted) {
        throw new Error('Failed to start monitoring');
      }
      
      // Get user media for recording
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      
      // Create new media recorder
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      // Set up event handlers
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        // Process the last chunk if any
        if (audioChunksRef.current.length > 0) {
          const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
          audioChunksRef.current = [];
          
          // Convert blob to base64
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64Audio = reader.result.split(',')[1];
            enqueueAudioChunk(base64Audio);
          };
          reader.readAsDataURL(blob);
        }
      };
      
      // Set up chunk collection at regular intervals
      mediaRecorder.start();
      setIsRecording(true);
      
      // Set up regular stopping and restarting for chunking
      const chunkInterval = setInterval(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
          mediaRecorderRef.current.stop();
          
          // Start a new recording after a short delay
          setTimeout(() => {
            if (mediaRecorderRef.current) {
              mediaRecorderRef.current.start();
            }
          }, 50);
        }
      }, chunkSizeMs);
      
      // Store the interval ID for cleanup
      mediaRecorderRef.current.chunkInterval = chunkInterval;
      
      return true;
    } catch (err) {
      console.error('Error starting recording:', err);
      setError(err.message || 'Failed to start recording');
      return false;
    }
  }, [audioContext, startMonitoring, enqueueAudioChunk]);
  
  // Stop recording audio
  const stopRecording = useCallback(async () => {
    try {
      // Stop the media recorder if it's running
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
        clearInterval(mediaRecorderRef.current.chunkInterval);
      }
      
      // Stop all tracks in the media stream
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
      
      // Reset references
      mediaRecorderRef.current = null;
      mediaStreamRef.current = null;
      
      // Update state
      setIsRecording(false);
      
      // Stop monitoring on server side
      await stopMonitoring();
      
      return true;
    } catch (err) {
      console.error('Error stopping recording:', err);
      setError(err.message || 'Failed to stop recording');
      return false;
    }
  }, [stopMonitoring]);
  
  // Auto-start recording if enabled
  useEffect(() => {
    if (autoStart && audioContext) {
      startRecording();
    }
    
    return () => {
      // Clean up when component unmounts
      if (isRecording) {
        stopRecording();
      }
      
      if (statusPolling) {
        clearInterval(statusIntervalRef.current);
      }
    };
  }, [autoStart, audioContext, isRecording, startRecording, stopRecording, statusPolling]);
  
  return {
    // State
    isRecording,
    isProcessing,
    isMonitoring,
    enhancementParams,
    detectedIssues,
    environmentType,
    error,
    
    // Controls
    startRecording,
    stopRecording,
    startMonitoring,
    stopMonitoring,
    updateEnhancementParams,
  };
};

export default useRealTimeAudio;