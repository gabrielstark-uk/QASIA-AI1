/**
 * Utility functions for platform detection including Apple Silicon M-series chips
 */

/**
 * Detects if the device is running on Apple Silicon (M1, M2, M3 series)
 * @returns {boolean} True if running on Apple Silicon
 */
export const isAppleSilicon = () => {
  const userAgent = navigator.userAgent;
  
  // Detect Mac first
  const isMac = /Mac/.test(userAgent);
  if (!isMac) return false;
  
  // Check for M-series chip indicators
  const hasM1 = /Apple M1/.test(userAgent);
  const hasM2 = /Apple M2/.test(userAgent);
  const hasM3 = /Apple M3/.test(userAgent);
  
  // Additional checks for macOS 11 (Big Sur) and later which run on M-series chips
  const isBigSurOrLater = /Mac OS X 1[1-9]/.test(userAgent);
  
  return hasM1 || hasM2 || hasM3 || (isMac && isBigSurOrLater);
};

/**
 * Returns the number of available CPU cores
 * Note: this will be limited on some browsers for security reasons
 * @returns {number} Number of logical processor cores
 */
export const getAvailableCores = () => {
  return navigator.hardwareConcurrency || 4; // Fallback to 4 if not available
};

/**
 * Detects if the device supports high-performance processing functions
 * @returns {boolean} True if high-performance processing is available
 */
export const supportsHighPerformanceProcessing = () => {
  // Check for WebAssembly which is needed for high-performance audio processing
  const hasWasm = typeof WebAssembly === 'object' && 
                  typeof WebAssembly.instantiate === 'function';
  
  // Check for AudioWorklet API which enables multi-threaded audio processing
  const hasAudioWorklet = typeof AudioWorkletNode === 'function';
  
  // Check for sufficient cores (at least quad-core)
  const hasSufficientCores = getAvailableCores() >= 4;
  
  return hasWasm && hasAudioWorklet && hasSufficientCores;
};

/**
 * Gets all audio input devices (microphones)
 * Requires getUserMedia permission
 * @returns {Promise<MediaDeviceInfo[]>} Promise resolving to array of microphone devices
 */
export const getAudioInputDevices = async () => {
  try {
    // Request permission first
    await navigator.mediaDevices.getUserMedia({ audio: true });
    
    // Enumerate devices
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.filter(device => device.kind === 'audioinput');
  } catch (error) {
    console.error('Error getting audio input devices:', error);
    return [];
  }
};

/**
 * Detects if wide-field/array microphones are available
 * @param {MediaDeviceInfo[]} devices - List of microphone devices
 * @returns {boolean} True if wide-field microphones are available
 */
export const hasWideFieldMicrophones = (devices) => {
  return devices.some(device => 
    device.label.toLowerCase().includes('wide') || 
    device.label.toLowerCase().includes('array') ||
    device.label.toLowerCase().includes('ambient') ||
    device.label.toLowerCase().includes('field')
  );
};

/**
 * Gets the optimal audio processing settings based on platform
 * @returns {Object} Object containing optimal settings
 */
export const getOptimalAudioSettings = () => {
  const isM1Mac = isAppleSilicon();
  const cores = getAvailableCores();
  const hasHighPerf = supportsHighPerformanceProcessing();
  
  return {
    // Higher sampling rate for M-series chips
    sampleRate: isM1Mac ? 48000 : 44100,
    
    // More FFT points for better resolution on capable hardware
    fftSize: isM1Mac ? 2048 : (hasHighPerf ? 1024 : 512),
    
    // Lower latency for M-series chips
    bufferSize: isM1Mac ? 256 : 512,
    
    // Enable advanced processing only on capable hardware
    enableAdvancedFilters: isM1Mac || hasHighPerf,
    
    // Use more threads on multi-core systems
    threadCount: Math.min(cores - 1, 4), // Leave one core free, max 4 threads
    
    // Better quality noise reduction on M-series
    noiseReductionQuality: isM1Mac ? 'high' : (hasHighPerf ? 'medium' : 'low'),
    
    // Platform info
    platform: {
      isAppleSilicon: isM1Mac,
      cores: cores,
      supportsHighPerformance: hasHighPerf
    }
  };
};