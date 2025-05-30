/**
 * Zero Latency Animation Controller for Quantum Security Platform
 * High-performance JavaScript component for real-time threat visualization
 * Interfaces with Java ZeroLatencyAnimationEngine for optimal performance
 */

class ZeroLatencyAnimationController {
  constructor() {
    this.animationFrameId = null;
    this.isRunning = false;
    this.activeAnimations = new Map();
    this.animationCallbacks = new Map();
    this.performanceMetrics = {
      frameCount: 0,
      lastFrameTime: 0,
      averageFPS: 0,
      minFrameTime: Infinity,
      maxFrameTime: 0
    };
    
    // Ultra-high performance settings
    this.targetFPS = 120; // 120 FPS for zero latency
    this.frameTime = 1000 / this.targetFPS;
    this.interpolationBuffer = new Map();
    
    // WebSocket connection for Java backend communication
    this.websocket = null;
    this.connectToBackend();
    
    console.log('Zero Latency Animation Controller initialized');
  }

  /**
   * Connect to Java backend via WebSocket for real-time updates
   */
  connectToBackend() {
    try {
      // In production, this would connect to Java WebSocket server
      // For now, we'll use HTTP polling with minimal latency
      this.startBackendPolling();
    } catch (error) {
      console.warn('WebSocket connection failed, using HTTP polling:', error);
      this.startBackendPolling();
    }
  }

  /**
   * Start high-frequency polling for animation updates
   */
  startBackendPolling() {
    const pollInterval = 16; // 16ms polling for ~60Hz update rate
    
    setInterval(async () => {
      try {
        // Poll for threat animations
        const threatResponse = await fetch('/api/threats/real-time');
        if (threatResponse.ok) {
          const threatData = await threatResponse.json();
          this.updateThreatAnimations(threatData);
        }

        // Poll for auracast animations
        const auracastResponse = await fetch('/api/auracast/real-time');
        if (auracastResponse.ok) {
          const auracastData = await auracastResponse.json();
          this.updateAuracastAnimations(auracastData);
        }

        // Poll for quantum animations
        const quantumResponse = await fetch('/api/quantum/real-time');
        if (quantumResponse.ok) {
          const quantumData = await quantumResponse.json();
          this.updateQuantumAnimations(quantumData);
        }
      } catch (error) {
        // Silent error handling to maintain performance
      }
    }, pollInterval);
  }

  /**
   * Start the zero latency animation loop
   */
  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.lastFrameTime = performance.now();
    this.animationLoop();
    
    console.log('Zero Latency Animation Controller started');
  }

  /**
   * Stop the animation loop
   */
  stop() {
    this.isRunning = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    
    console.log('Zero Latency Animation Controller stopped');
  }

  /**
   * High-performance animation loop with minimal latency
   */
  animationLoop() {
    if (!this.isRunning) return;

    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastFrameTime;

    // Update performance metrics
    this.updatePerformanceMetrics(currentTime, deltaTime);

    // Process all active animations
    this.processAnimations(currentTime, deltaTime);

    // Schedule next frame with minimal delay
    this.animationFrameId = requestAnimationFrame(() => this.animationLoop());
    this.lastFrameTime = currentTime;
  }

  /**
   * Update performance metrics for monitoring
   */
  updatePerformanceMetrics(currentTime, deltaTime) {
    this.performanceMetrics.frameCount++;
    this.performanceMetrics.minFrameTime = Math.min(this.performanceMetrics.minFrameTime, deltaTime);
    this.performanceMetrics.maxFrameTime = Math.max(this.performanceMetrics.maxFrameTime, deltaTime);
    
    // Calculate average FPS every second
    if (this.performanceMetrics.frameCount % 60 === 0) {
      this.performanceMetrics.averageFPS = 1000 / (deltaTime || 1);
    }
  }

  /**
   * Process all active animations with optimized calculations
   */
  processAnimations(currentTime, deltaTime) {
    for (const [animationId, animation] of this.activeAnimations) {
      this.updateAnimation(animation, currentTime, deltaTime);
      
      // Call registered callbacks for this animation
      const callback = this.animationCallbacks.get(animationId);
      if (callback) {
        callback(animation);
      }
    }
  }

  /**
   * Update individual animation with zero latency calculations
   */
  updateAnimation(animation, currentTime, deltaTime) {
    const elapsed = (currentTime - animation.startTime) / 1000;
    
    // High-performance animation calculations based on type
    switch (animation.type) {
      case 'threat':
        this.updateThreatAnimation(animation, elapsed);
        break;
      case 'auracast':
        this.updateAuracastAnimation(animation, elapsed);
        break;
      case 'quantum':
        this.updateQuantumAnimation(animation, elapsed);
        break;
      case 'particle':
        this.updateParticleAnimation(animation, elapsed);
        break;
    }

    // Mark as dirty for rendering
    animation.dirty = true;
  }

  /**
   * Update threat animation with aggressive visual effects
   */
  updateThreatAnimation(animation, elapsed) {
    const threat = animation.data;
    const severity = threat.severity || 1.0;
    
    // Aggressive pulsing and movement for high threat levels
    animation.x = threat.initialX + Math.sin(elapsed * 4 * severity) * 10 * severity;
    animation.y = threat.initialY + Math.cos(elapsed * 3 * severity) * 8 * severity;
    animation.rotation = elapsed * 180 * severity;
    animation.scale = 1.0 + Math.sin(elapsed * 6 * severity) * 0.3 * severity;
    animation.opacity = 0.7 + Math.sin(elapsed * 8 * severity) * 0.3;
    
    // Add emergency glow effect for critical threats
    if (severity > 0.8) {
      animation.glow = 0.5 + Math.sin(elapsed * 12) * 0.5;
    }
  }

  /**
   * Update auracast animation with quantum interference effects
   */
  updateAuracastAnimation(animation, elapsed) {
    const auracast = animation.data;
    
    if (auracast.blocked) {
      // Blocked transmitter - show interference pattern
      animation.x = auracast.x + Math.sin(elapsed * 12) * 2;
      animation.y = auracast.y + Math.cos(elapsed * 10) * 2;
      animation.rotation = elapsed * 360 * 2;
      animation.scale = 0.8 + Math.sin(elapsed * 15) * 0.4;
      animation.opacity = 0.9;
      animation.blocked = true;
    } else {
      // Active transmitter - subtle pulse
      animation.x = auracast.x;
      animation.y = auracast.y;
      animation.rotation = elapsed * 45;
      animation.scale = 1.0;
      animation.opacity = 0.6 + Math.sin(elapsed * 4) * 0.2;
      animation.blocked = false;
    }
  }

  /**
   * Update quantum animation with interference patterns
   */
  updateQuantumAnimation(animation, elapsed) {
    const quantum = animation.data;
    const interference = quantum.interference || 0;
    
    // Complex quantum interference patterns
    animation.x = quantum.x + Math.sin(elapsed * 8 + interference) * 15;
    animation.y = quantum.y + Math.cos(elapsed * 6 + interference) * 12;
    animation.rotation = elapsed * 270 + interference * 180;
    animation.scale = 1.2 + Math.sin(elapsed * 10 + interference) * 0.5;
    animation.opacity = 0.8 + Math.sin(elapsed * 12 + interference) * 0.2;
    
    // Add quantum field effect
    animation.fieldStrength = Math.sin(elapsed * 16 + interference) * 0.5 + 0.5;
  }

  /**
   * Update particle animation for background effects
   */
  updateParticleAnimation(animation, elapsed) {
    const particle = animation.data;
    
    // Electrified sand particle movement
    animation.x = particle.initialX + Math.sin(elapsed * particle.speed + particle.offset) * particle.amplitude;
    animation.y = particle.initialY + Math.cos(elapsed * particle.speed * 0.7 + particle.offset) * particle.amplitude * 0.6;
    animation.opacity = particle.baseOpacity * (0.5 + Math.sin(elapsed * particle.glowSpeed + particle.offset) * 0.5);
    animation.scale = particle.baseScale * (0.8 + Math.sin(elapsed * particle.scaleSpeed + particle.offset) * 0.4);
  }

  /**
   * Register new threat animation
   */
  registerThreatAnimation(threatData, callback) {
    const animationId = `threat_${Date.now()}_${Math.random()}`;
    const animation = {
      id: animationId,
      type: 'threat',
      data: threatData,
      startTime: performance.now(),
      x: threatData.initialX || 0,
      y: threatData.initialY || 0,
      rotation: 0,
      scale: 1,
      opacity: 1,
      dirty: true
    };
    
    this.activeAnimations.set(animationId, animation);
    if (callback) {
      this.animationCallbacks.set(animationId, callback);
    }
    
    return animationId;
  }

  /**
   * Register new auracast animation
   */
  registerAuracastAnimation(auracastData, callback) {
    const animationId = `auracast_${Date.now()}_${Math.random()}`;
    const animation = {
      id: animationId,
      type: 'auracast',
      data: auracastData,
      startTime: performance.now(),
      x: auracastData.x || 0,
      y: auracastData.y || 0,
      rotation: 0,
      scale: 1,
      opacity: 1,
      blocked: auracastData.blocked || false,
      dirty: true
    };
    
    this.activeAnimations.set(animationId, animation);
    if (callback) {
      this.animationCallbacks.set(animationId, callback);
    }
    
    return animationId;
  }

  /**
   * Register new quantum animation
   */
  registerQuantumAnimation(quantumData, callback) {
    const animationId = `quantum_${Date.now()}_${Math.random()}`;
    const animation = {
      id: animationId,
      type: 'quantum',
      data: quantumData,
      startTime: performance.now(),
      x: quantumData.x || 0,
      y: quantumData.y || 0,
      rotation: 0,
      scale: 1,
      opacity: 1,
      fieldStrength: 0,
      dirty: true
    };
    
    this.activeAnimations.set(animationId, animation);
    if (callback) {
      this.animationCallbacks.set(animationId, callback);
    }
    
    return animationId;
  }

  /**
   * Update threat animations from backend data
   */
  updateThreatAnimations(threatData) {
    if (!threatData.threats) return;
    
    threatData.threats.forEach(threat => {
      const existingAnimation = Array.from(this.activeAnimations.values())
        .find(anim => anim.type === 'threat' && anim.data.id === threat.id);
      
      if (existingAnimation) {
        // Update existing animation data
        existingAnimation.data = { ...existingAnimation.data, ...threat };
      } else {
        // Create new animation
        this.registerThreatAnimation(threat);
      }
    });
  }

  /**
   * Update auracast animations from backend data
   */
  updateAuracastAnimations(auracastData) {
    if (!auracastData.transmitters) return;
    
    auracastData.transmitters.forEach(transmitter => {
      const existingAnimation = Array.from(this.activeAnimations.values())
        .find(anim => anim.type === 'auracast' && anim.data.id === transmitter.id);
      
      if (existingAnimation) {
        // Update existing animation data
        existingAnimation.data = { ...existingAnimation.data, ...transmitter };
      } else {
        // Create new animation
        this.registerAuracastAnimation(transmitter);
      }
    });
  }

  /**
   * Update quantum animations from backend data
   */
  updateQuantumAnimations(quantumData) {
    if (!quantumData.quantum_effects) return;
    
    quantumData.quantum_effects.forEach(effect => {
      const existingAnimation = Array.from(this.activeAnimations.values())
        .find(anim => anim.type === 'quantum' && anim.data.id === effect.id);
      
      if (existingAnimation) {
        // Update existing animation data
        existingAnimation.data = { ...existingAnimation.data, ...effect };
      } else {
        // Create new animation
        this.registerQuantumAnimation(effect);
      }
    });
  }

  /**
   * Remove animation
   */
  removeAnimation(animationId) {
    this.activeAnimations.delete(animationId);
    this.animationCallbacks.delete(animationId);
  }

  /**
   * Get all active animations
   */
  getActiveAnimations() {
    return Array.from(this.activeAnimations.values());
  }

  /**
   * Get performance metrics
   */
  getPerformanceMetrics() {
    return { ...this.performanceMetrics };
  }

  /**
   * Clear all animations
   */
  clearAllAnimations() {
    this.activeAnimations.clear();
    this.animationCallbacks.clear();
  }
}

// Global instance for zero latency animations
export const zeroLatencyAnimationController = new ZeroLatencyAnimationController();

export default ZeroLatencyAnimationController;