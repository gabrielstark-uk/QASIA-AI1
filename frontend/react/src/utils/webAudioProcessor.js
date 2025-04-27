/**
 * Web Audio API Processor for Audify AI
 * 
 * This module provides client-side audio processing capabilities using the Web Audio API.
 * It enables real-time audio manipulation directly in the browser without server roundtrips.
 */

class WebAudioProcessor {
  constructor() {
    this.audioContext = null;
    this.analyser = null;
    this.gainNode = null;
    this.filters = {};
    this.source = null;
    this.isInitialized = false;
    this.processingNodes = new Map();
    this.audioBuffer = null;
  }

  /**
   * Initialize the Web Audio API context and basic nodes
   * @returns {boolean} Success status
   */
  initialize() {
    try {
      // Check for Web Audio API support
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        console.error('Web Audio API is not supported in this browser');
        return false;
      }

      // Create audio context
      this.audioContext = new AudioContext();
      
      // Create analyzer for visualization
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.8;
      
      // Create main gain node
      this.gainNode = this.audioContext.createGain();
      this.gainNode.gain.value = 1.0;
      
      // Connect basic processing chain
      this.gainNode.connect(this.analyser);
      this.analyser.connect(this.audioContext.destination);
      
      this.isInitialized = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize Web Audio API:', error);
      return false;
    }
  }
  
  /**
   * Load audio data from ArrayBuffer with enhanced format support
   * Supports a wide range of audio formats with fallback mechanisms
   * @param {ArrayBuffer} arrayBuffer - Audio data as ArrayBuffer
   * @returns {Promise<AudioBuffer>} Decoded audio buffer
   */
  async loadAudioData(arrayBuffer) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    if (!arrayBuffer || arrayBuffer.byteLength === 0) {
      throw new Error('Invalid or empty audio data');
    }
    
    try {
      // Check if arrayBuffer might be a video file
      const header = new Uint8Array(arrayBuffer.slice(0, 16));
      const isLikelyVideo = this._checkIfVideoFormat(header);
      
      if (isLikelyVideo) {
        console.warn('Video format detected. Some browsers may not be able to decode this directly.');
      }
      
      try {
        // Try standard decoding first
        this.audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
        return this.audioBuffer;
      } catch (initialError) {
        console.warn('Initial decode attempt failed:', initialError);
        
        // For some formats like AAC in some browsers, we need to try again with a copy of the buffer
        const arrayBufferCopy = arrayBuffer.slice(0);
        try {
          this.audioBuffer = await this.audioContext.decodeAudioData(arrayBufferCopy);
          return this.audioBuffer;
        } catch (retryError) {
          console.error('Failed to decode audio after retry:', retryError);
          throw new Error(`Format not supported by your browser. Error: ${retryError.message || 'Unknown error'}`);
        }
      }
    } catch (error) {
      console.error('Failed to decode audio data:', error);
      throw error;
    }
  }
  
  /**
   * Helper method to check if buffer might be a video format
   * @private
   * @param {Uint8Array} header - First bytes of the file
   * @returns {boolean} True if likely a video format
   */
  _checkIfVideoFormat(header) {
    // Check for common video format signatures
    
    // MP4/MOV (ftyp, moov)
    if (
      (header[4] === 0x66 && header[5] === 0x74 && header[6] === 0x79 && header[7] === 0x70) || // 'ftyp'
      (header[4] === 0x6D && header[5] === 0x6F && header[6] === 0x6F && header[7] === 0x76) // 'moov'
    ) {
      return true;
    }
    
    // AVI (RIFF....AVI)
    if (
      header[0] === 0x52 && header[1] === 0x49 && header[2] === 0x46 && header[3] === 0x46 && // 'RIFF'
      header[8] === 0x41 && header[9] === 0x56 && header[10] === 0x49 // 'AVI'
    ) {
      return true;
    }
    
    // WebM/MKV (starts with 0x1A 0x45 0xDF 0xA3)
    if (header[0] === 0x1A && header[1] === 0x45 && header[2] === 0xDF && header[3] === 0xA3) {
      return true;
    }
    
    return false;
  }
  
  /**
   * Play loaded audio with applied processing nodes
   * @param {number} offset - Start position in seconds
   * @returns {Promise<void>}
   */
  async playAudio(offset = 0) {
    if (!this.audioBuffer) {
      console.error('Audio buffer is not loaded');
      throw new Error('No audio loaded');
    }
    
    if (!this.audioContext) {
      console.error('Audio context is not initialized');
      throw new Error('Audio context not initialized');
    }

    try {    
      // Stop any currently playing audio
      if (this.source) {
        try {
          this.source.stop();
          this.source.disconnect();
        } catch (e) {
          // Ignore errors if source was already stopped
          console.warn('Error stopping previous source:', e);
        }
      }
      
      console.log('Creating new audio source with buffer length:', this.audioBuffer.length);
      
      // Create new source node
      this.source = this.audioContext.createBufferSource();
      this.source.buffer = this.audioBuffer;
      
      // Build processing chain
      let currentNode = this.source;
      
      // Add all processing nodes in order if any exist
      if (this.processingNodes.size > 0) {
        for (const [name, node] of this.processingNodes) {
          if (!node || !node.node) {
            console.warn(`Processing node ${name} is invalid, skipping`);
            continue;
          }
          try {
            currentNode.connect(node.node);
            currentNode = node.node;
          } catch (e) {
            console.error(`Error connecting node ${name}:`, e);
          }
        }
      }
      
      // Make sure the gain node exists
      if (!this.gainNode) {
        console.log('Creating new gain node as it was missing');
        this.gainNode = this.audioContext.createGain();
        this.gainNode.gain.value = 1.0;
        this.gainNode.connect(this.analyser || this.audioContext.destination);
      }
      
      // Connect to gain node
      try {
        currentNode.connect(this.gainNode);
      } catch (e) {
        console.error('Error connecting to gain node:', e);
        // Try direct connection as fallback
        this.source.connect(this.audioContext.destination);
      }
      
      // Resume the audio context if it's suspended
      if (this.audioContext.state === 'suspended') {
        console.log('Resuming suspended audio context');
        await this.audioContext.resume();
      }
      
      // Start playback with safety checks
      console.log('Starting audio playback');
      this.source.start(0, Math.min(offset || 0, this.audioBuffer.duration - 0.01));
      
      return new Promise((resolve) => {
        this.source.onended = () => {
          console.log('Audio playback ended');
          resolve();
        };
      });
    } catch (error) {
      console.error('Playback error details:', error);
      throw error;
    }
  }
  
  /**
   * Stop audio playback
   */
  stopAudio() {
    if (this.source) {
      try {
        this.source.stop();
        this.source = null;
      } catch (e) {
        console.warn('Error stopping audio source:', e);
      }
    }
  }
  
  /**
   * Add a filter node to the processing chain
   * @param {string} type - Filter type: 'lowpass', 'highpass', 'bandpass', etc.
   * @param {Object} options - Filter options
   * @returns {Object} Filter node and parameters
   */
  addFilter(type, options = {}) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    // Create filter node
    const filter = this.audioContext.createBiquadFilter();
    filter.type = type;
    
    // Set filter parameters
    if (options.frequency) filter.frequency.value = options.frequency;
    if (options.Q) filter.Q.value = options.Q;
    if (options.gain) filter.gain.value = options.gain;
    
    // Add to processing nodes
    const id = `filter_${Date.now()}`;
    this.processingNodes.set(id, {
      node: filter,
      type: 'filter',
      params: {
        type,
        ...options
      }
    });
    
    return {
      id,
      node: filter,
      updateParams: (params) => this.updateFilterParams(id, params)
    };
  }
  
  /**
   * Update filter parameters
   * @param {string} id - Filter ID
   * @param {Object} params - New parameters
   */
  updateFilterParams(id, params) {
    const filterInfo = this.processingNodes.get(id);
    if (!filterInfo || filterInfo.type !== 'filter') {
      throw new Error(`No filter found with ID: ${id}`);
    }
    
    const filter = filterInfo.node;
    
    // Update filter parameters
    if (params.frequency !== undefined) {
      filter.frequency.value = params.frequency;
      filterInfo.params.frequency = params.frequency;
    }
    
    if (params.Q !== undefined) {
      filter.Q.value = params.Q;
      filterInfo.params.Q = params.Q;
    }
    
    if (params.gain !== undefined) {
      filter.gain.value = params.gain;
      filterInfo.params.gain = params.gain;
    }
    
    if (params.type !== undefined) {
      filter.type = params.type;
      filterInfo.params.type = params.type;
    }
  }
  
  /**
   * Add a dynamics compressor to the processing chain
   * @param {Object} options - Compressor options
   * @returns {Object} Compressor node and parameters
   */
  addCompressor(options = {}) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    // Create compressor node
    const compressor = this.audioContext.createDynamicsCompressor();
    
    // Set compressor parameters
    if (options.threshold) compressor.threshold.value = options.threshold;
    if (options.knee) compressor.knee.value = options.knee;
    if (options.ratio) compressor.ratio.value = options.ratio;
    if (options.attack) compressor.attack.value = options.attack;
    if (options.release) compressor.release.value = options.release;
    
    // Add to processing nodes
    const id = `compressor_${Date.now()}`;
    this.processingNodes.set(id, {
      node: compressor,
      type: 'compressor',
      params: {
        ...options
      }
    });
    
    return {
      id,
      node: compressor,
      updateParams: (params) => this.updateCompressorParams(id, params)
    };
  }
  
  /**
   * Update compressor parameters
   * @param {string} id - Compressor ID
   * @param {Object} params - New parameters
   */
  updateCompressorParams(id, params) {
    const compressorInfo = this.processingNodes.get(id);
    if (!compressorInfo || compressorInfo.type !== 'compressor') {
      throw new Error(`No compressor found with ID: ${id}`);
    }
    
    const compressor = compressorInfo.node;
    
    // Update compressor parameters
    if (params.threshold !== undefined) {
      compressor.threshold.value = params.threshold;
      compressorInfo.params.threshold = params.threshold;
    }
    
    if (params.knee !== undefined) {
      compressor.knee.value = params.knee;
      compressorInfo.params.knee = params.knee;
    }
    
    if (params.ratio !== undefined) {
      compressor.ratio.value = params.ratio;
      compressorInfo.params.ratio = params.ratio;
    }
    
    if (params.attack !== undefined) {
      compressor.attack.value = params.attack;
      compressorInfo.params.attack = params.attack;
    }
    
    if (params.release !== undefined) {
      compressor.release.value = params.release;
      compressorInfo.params.release = params.release;
    }
  }
  
  /**
   * Add a delay effect to the processing chain
   * @param {Object} options - Delay options
   * @returns {Object} Delay nodes and parameters
   */
  addDelay(options = {}) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    // Set default options
    const delayTime = options.delayTime || 0.5;
    const feedback = options.feedback || 0.3;
    const mix = options.mix || 0.5;
    
    // Create nodes
    const delayNode = this.audioContext.createDelay();
    delayNode.delayTime.value = delayTime;
    
    const feedbackGain = this.audioContext.createGain();
    feedbackGain.gain.value = feedback;
    
    const dryGain = this.audioContext.createGain();
    dryGain.gain.value = 1 - mix;
    
    const wetGain = this.audioContext.createGain();
    wetGain.gain.value = mix;
    
    const outputNode = this.audioContext.createGain();
    
    // Connect nodes to create delay effect with feedback loop
    // Delay path
    delayNode.connect(feedbackGain);
    feedbackGain.connect(delayNode);
    delayNode.connect(wetGain);
    
    // Connect wet and dry to output
    wetGain.connect(outputNode);
    dryGain.connect(outputNode);
    
    // Create node group object
    const delayGroup = {
      input: {
        connect(node) {
          node.connect(delayNode);
          node.connect(dryGain);
        }
      },
      output: outputNode,
      delayNode,
      feedbackGain,
      dryGain,
      wetGain
    };
    
    // Add to processing nodes
    const id = `delay_${Date.now()}`;
    this.processingNodes.set(id, {
      node: delayGroup.output,
      type: 'delay',
      group: delayGroup,
      params: {
        delayTime,
        feedback,
        mix
      }
    });
    
    return {
      id,
      node: delayGroup.output,
      updateParams: (params) => this.updateDelayParams(id, params)
    };
  }
  
  /**
   * Update delay parameters
   * @param {string} id - Delay ID
   * @param {Object} params - New parameters
   */
  updateDelayParams(id, params) {
    const delayInfo = this.processingNodes.get(id);
    if (!delayInfo || delayInfo.type !== 'delay') {
      throw new Error(`No delay found with ID: ${id}`);
    }
    
    const group = delayInfo.group;
    
    // Update delay parameters
    if (params.delayTime !== undefined) {
      group.delayNode.delayTime.value = params.delayTime;
      delayInfo.params.delayTime = params.delayTime;
    }
    
    if (params.feedback !== undefined) {
      group.feedbackGain.gain.value = params.feedback;
      delayInfo.params.feedback = params.feedback;
    }
    
    if (params.mix !== undefined) {
      group.dryGain.gain.value = 1 - params.mix;
      group.wetGain.gain.value = params.mix;
      delayInfo.params.mix = params.mix;
    }
  }
  
  /**
   * Add a reverb effect to the processing chain
   * @param {Object} options - Reverb options
   * @returns {Promise<Object>} Reverb nodes and parameters
   */
  async addReverb(options = {}) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    // Set default options
    const decayTime = options.decayTime || 2.0;
    const mix = options.mix || 0.3;
    
    // Create convolver node
    const convolver = this.audioContext.createConvolver();
    
    // Create impulse response
    const impulseResponse = await this.createReverbImpulse(decayTime);
    convolver.buffer = impulseResponse;
    
    // Create dry/wet mix nodes
    const dryGain = this.audioContext.createGain();
    dryGain.gain.value = 1 - mix;
    
    const wetGain = this.audioContext.createGain();
    wetGain.gain.value = mix;
    
    const outputNode = this.audioContext.createGain();
    
    // Connect nodes
    convolver.connect(wetGain);
    wetGain.connect(outputNode);
    dryGain.connect(outputNode);
    
    // Create node group object
    const reverbGroup = {
      input: {
        connect(node) {
          node.connect(convolver);
          node.connect(dryGain);
        }
      },
      output: outputNode,
      convolver,
      dryGain,
      wetGain
    };
    
    // Add to processing nodes
    const id = `reverb_${Date.now()}`;
    this.processingNodes.set(id, {
      node: reverbGroup.output,
      type: 'reverb',
      group: reverbGroup,
      params: {
        decayTime,
        mix
      }
    });
    
    return {
      id,
      node: reverbGroup.output,
      updateParams: (params) => this.updateReverbParams(id, params)
    };
  }
  
  /**
   * Create a reverb impulse response
   * @param {number} decayTime - Decay time in seconds
   * @returns {AudioBuffer} Impulse response buffer
   */
  async createReverbImpulse(decayTime) {
    const sampleRate = this.audioContext.sampleRate;
    const length = sampleRate * decayTime;
    const impulse = this.audioContext.createBuffer(2, length, sampleRate);
    
    // Fill both channels with white noise that decays exponentially
    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel);
      
      for (let i = 0; i < length; i++) {
        const decay = Math.exp(-i / (sampleRate * decayTime));
        channelData[i] = (Math.random() * 2 - 1) * decay;
      }
    }
    
    return impulse;
  }
  
  /**
   * Update reverb parameters
   * @param {string} id - Reverb ID
   * @param {Object} params - New parameters
   */
  async updateReverbParams(id, params) {
    const reverbInfo = this.processingNodes.get(id);
    if (!reverbInfo || reverbInfo.type !== 'reverb') {
      throw new Error(`No reverb found with ID: ${id}`);
    }
    
    const group = reverbInfo.group;
    
    // Update reverb parameters
    if (params.decayTime !== undefined) {
      const impulseResponse = await this.createReverbImpulse(params.decayTime);
      group.convolver.buffer = impulseResponse;
      reverbInfo.params.decayTime = params.decayTime;
    }
    
    if (params.mix !== undefined) {
      group.dryGain.gain.value = 1 - params.mix;
      group.wetGain.gain.value = params.mix;
      reverbInfo.params.mix = params.mix;
    }
  }
  
  /**
   * Add a pitch shifter effect
   * @param {Object} options - Pitch shifter options
   * @returns {Object} Pitch shifter nodes and parameters
   */
  addPitchShifter(options = {}) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    // Set default options
    const semitones = options.semitones || 0;
    const bufferSize = options.bufferSize || 4096;
    const mix = options.mix || 1.0;
    
    // Create a script processor node for pitch shifting
    const pitchShifterNode = this.audioContext.createScriptProcessor(
      bufferSize, 2, 2
    );
    
    // Create dry/wet mix nodes
    const dryGain = this.audioContext.createGain();
    dryGain.gain.value = 1 - mix;
    
    const wetGain = this.audioContext.createGain();
    wetGain.gain.value = mix;
    
    const outputNode = this.audioContext.createGain();
    
    // Connect nodes
    pitchShifterNode.connect(wetGain);
    wetGain.connect(outputNode);
    dryGain.connect(outputNode);
    
    // Pitch shifting variables
    let shiftRatio = Math.pow(2, semitones / 12);
    const grainSize = bufferSize / 2;
    let pitchRatio = shiftRatio;
    
    // Buffers for the pitch shifting algorithm
    const leftBuffer = new Float32Array(bufferSize);
    const rightBuffer = new Float32Array(bufferSize);
    let leftGrainWindow = new Float32Array(grainSize);
    let rightGrainWindow = new Float32Array(grainSize);
    
    // Initialize grain windows with Hann window function
    for (let i = 0; i < grainSize; i++) {
      leftGrainWindow[i] = rightGrainWindow[i] = 0.5 * (1.0 - Math.cos(2.0 * Math.PI * i / grainSize));
    }
    
    // Processing variables
    let leftGrainPosition = 0;
    let rightGrainPosition = 0;
    
    // Implement the pitch shifting algorithm
    pitchShifterNode.onaudioprocess = (e) => {
      const inputL = e.inputBuffer.getChannelData(0);
      const inputR = e.inputBuffer.getChannelData(1);
      const outputL = e.outputBuffer.getChannelData(0);
      const outputR = e.outputBuffer.getChannelData(1);
      
      // Copy input to the internal buffer
      for (let i = 0; i < bufferSize; i++) {
        leftBuffer[i] = inputL[i];
        rightBuffer[i] = inputR[i];
        
        // Clear output buffer
        outputL[i] = 0;
        outputR[i] = 0;
      }
      
      // Process left channel
      for (let i = 0; i < bufferSize; i++) {
        // Apply grain window to avoid clicks
        outputL[i] += leftBuffer[Math.floor(leftGrainPosition)] * leftGrainWindow[Math.floor(leftGrainPosition) % grainSize];
        
        // Update grain position
        leftGrainPosition += pitchRatio;
        if (leftGrainPosition >= bufferSize) {
          leftGrainPosition = 0;
        }
      }
      
      // Process right channel
      for (let i = 0; i < bufferSize; i++) {
        // Apply grain window to avoid clicks
        outputR[i] += rightBuffer[Math.floor(rightGrainPosition)] * rightGrainWindow[Math.floor(rightGrainPosition) % grainSize];
        
        // Update grain position
        rightGrainPosition += pitchRatio;
        if (rightGrainPosition >= bufferSize) {
          rightGrainPosition = 0;
        }
      }
    };
    
    // Create node group object
    const pitchShifterGroup = {
      input: {
        connect(node) {
          node.connect(pitchShifterNode);
          node.connect(dryGain);
        }
      },
      output: outputNode,
      pitchShifterNode,
      dryGain,
      wetGain,
      updatePitchRatio: (newSemitones) => {
        pitchRatio = Math.pow(2, newSemitones / 12);
        return pitchRatio;
      }
    };
    
    // Add to processing nodes
    const id = `pitchShifter_${Date.now()}`;
    this.processingNodes.set(id, {
      node: pitchShifterGroup.output,
      type: 'pitchShifter',
      group: pitchShifterGroup,
      params: {
        semitones,
        bufferSize,
        mix
      }
    });
    
    return {
      id,
      node: pitchShifterGroup.output,
      updateParams: (params) => this.updatePitchShifterParams(id, params)
    };
  }
  
  /**
   * Update pitch shifter parameters
   * @param {string} id - Pitch shifter ID
   * @param {Object} params - New parameters
   */
  updatePitchShifterParams(id, params) {
    const pitchShifterInfo = this.processingNodes.get(id);
    if (!pitchShifterInfo || pitchShifterInfo.type !== 'pitchShifter') {
      throw new Error(`No pitch shifter found with ID: ${id}`);
    }
    
    const group = pitchShifterInfo.group;
    
    // Update pitch shifter parameters
    if (params.semitones !== undefined) {
      group.updatePitchRatio(params.semitones);
      pitchShifterInfo.params.semitones = params.semitones;
    }
    
    if (params.mix !== undefined) {
      group.dryGain.gain.value = 1 - params.mix;
      group.wetGain.gain.value = params.mix;
      pitchShifterInfo.params.mix = params.mix;
    }
  }
  
  /**
   * Process audio data with all current processing nodes
   * @param {AudioBuffer} audioBuffer - The audio buffer to process
   * @returns {Promise<AudioBuffer>} Processed audio buffer
   */
  async processAudio(audioBuffer) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    // If no processing nodes, return the original
    if (this.processingNodes.size === 0) {
      return audioBuffer;
    }
    
    // Create offline context for processing
    const offlineContext = new OfflineAudioContext(
      audioBuffer.numberOfChannels,
      audioBuffer.length,
      audioBuffer.sampleRate
    );
    
    // Create source node
    const offlineSource = offlineContext.createBufferSource();
    offlineSource.buffer = audioBuffer;
    
    // Build processing chain
    let currentNode = offlineSource;
    const offlineNodes = new Map();
    
    // Clone processing nodes to offline context
    for (const [id, nodeInfo] of this.processingNodes) {
      let offlineNode;
      
      switch (nodeInfo.type) {
        case 'filter':
          offlineNode = offlineContext.createBiquadFilter();
          offlineNode.type = nodeInfo.params.type;
          if (nodeInfo.params.frequency) offlineNode.frequency.value = nodeInfo.params.frequency;
          if (nodeInfo.params.Q) offlineNode.Q.value = nodeInfo.params.Q;
          if (nodeInfo.params.gain) offlineNode.gain.value = nodeInfo.params.gain;
          break;
          
        case 'compressor':
          offlineNode = offlineContext.createDynamicsCompressor();
          if (nodeInfo.params.threshold) offlineNode.threshold.value = nodeInfo.params.threshold;
          if (nodeInfo.params.knee) offlineNode.knee.value = nodeInfo.params.knee;
          if (nodeInfo.params.ratio) offlineNode.ratio.value = nodeInfo.params.ratio;
          if (nodeInfo.params.attack) offlineNode.attack.value = nodeInfo.params.attack;
          if (nodeInfo.params.release) offlineNode.release.value = nodeInfo.params.release;
          break;
          
        // For more complex effects like reverb, delay, etc.
        // we'd need to recreate the entire group structure
        // This is a simplified example
        default:
          console.warn(`Processing type ${nodeInfo.type} not supported in offline mode`);
          continue;
      }
      
      offlineNodes.set(id, offlineNode);
      
      currentNode.connect(offlineNode);
      currentNode = offlineNode;
    }
    
    // Connect to destination
    currentNode.connect(offlineContext.destination);
    
    // Start offline processing
    offlineSource.start(0);
    
    // Render the audio
    const renderedBuffer = await offlineContext.startRendering();
    return renderedBuffer;
  }
  
  /**
   * Remove a processing node
   * @param {string} id - Node ID
   */
  removeProcessingNode(id) {
    if (!this.processingNodes.has(id)) {
      return;
    }
    
    this.processingNodes.delete(id);
  }
  
  /**
   * Clear all processing nodes
   */
  clearProcessingNodes() {
    this.processingNodes.clear();
  }
  
  /**
   * Set master volume
   * @param {number} value - Volume level (0-1)
   */
  setVolume(value) {
    if (!this.isInitialized) {
      if (!this.initialize()) {
        throw new Error('Failed to initialize Web Audio API');
      }
    }
    
    this.gainNode.gain.value = Math.max(0, Math.min(1, value));
  }
  
  /**
   * Get frequency data for visualization
   * @returns {Uint8Array} Frequency data
   */
  getFrequencyData() {
    if (!this.isInitialized || !this.analyser) {
      return new Uint8Array(0);
    }
    
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(dataArray);
    return dataArray;
  }
  
  /**
   * Get time domain data for visualization
   * @returns {Uint8Array} Time domain data
   */
  getTimeDomainData() {
    if (!this.isInitialized || !this.analyser) {
      return new Uint8Array(0);
    }
    
    const dataArray = new Uint8Array(this.analyser.fftSize);
    this.analyser.getByteTimeDomainData(dataArray);
    return dataArray;
  }
  
  /**
   * Export processed audio as WAV
   * @returns {Promise<Blob>} WAV blob
   */
  async exportAsWav() {
    if (!this.audioBuffer) {
      throw new Error('No audio loaded');
    }
    
    // Process the audio with all current processing nodes
    const processedBuffer = await this.processAudio(this.audioBuffer);
    
    // Convert AudioBuffer to WAV format
    const numOfChannels = processedBuffer.numberOfChannels;
    const length = processedBuffer.length * numOfChannels * 2; // 16-bit samples
    const sampleRate = processedBuffer.sampleRate;
    
    // Create WAV header
    const buffer = new ArrayBuffer(44 + length);
    const view = new DataView(buffer);
    
    // Write WAV header
    // "RIFF" chunk descriptor
    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + length, true);
    writeString(view, 8, 'WAVE');
    
    // "fmt " sub-chunk
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true); // fmt chunk size
    view.setUint16(20, 1, true); // audio format (PCM)
    view.setUint16(22, numOfChannels, true); // channels
    view.setUint32(24, sampleRate, true); // sample rate
    view.setUint32(28, sampleRate * numOfChannels * 2, true); // byte rate
    view.setUint16(32, numOfChannels * 2, true); // block align
    view.setUint16(34, 16, true); // bits per sample
    
    // "data" sub-chunk
    writeString(view, 36, 'data');
    view.setUint32(40, length, true); // data size
    
    // Write audio data
    const offset = 44;
    const channelData = [];
    
    // Get channel data
    for (let channel = 0; channel < numOfChannels; channel++) {
      channelData.push(processedBuffer.getChannelData(channel));
    }
    
    // Interleave channel data and convert to 16-bit PCM
    let index = 0;
    for (let i = 0; i < processedBuffer.length; i++) {
      for (let channel = 0; channel < numOfChannels; channel++) {
        const sample = Math.max(-1, Math.min(1, channelData[channel][i]));
        const pcmSample = sample < 0 ? sample * 32768 : sample * 32767;
        view.setInt16(offset + index, pcmSample, true);
        index += 2;
      }
    }
    
    // Helper function to write strings to the buffer
    function writeString(view, offset, string) {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    }
    
    // Create Blob with WAV data
    return new Blob([buffer], { type: 'audio/wav' });
  }
  
  /**
   * Clean up resources
   */
  dispose() {
    this.stopAudio();
    this.clearProcessingNodes();
    
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    
    this.analyser = null;
    this.gainNode = null;
    this.source = null;
    this.audioBuffer = null;
    this.isInitialized = false;
  }
}

// Export singleton instance
const webAudioProcessor = new WebAudioProcessor();
export default webAudioProcessor;