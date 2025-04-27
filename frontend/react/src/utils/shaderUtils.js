/**
 * Shader utility functions for WebGL and HLSL/Cg shader programs
 * This module provides helper functions for creating and managing WebGL shaders
 */

// Vertex shader for basic rendering
export const vertexShaderSource = `
  attribute vec4 aVertexPosition;
  attribute vec2 aTextureCoord;
  
  uniform mat4 uModelViewMatrix;
  uniform mat4 uProjectionMatrix;
  
  varying highp vec2 vTextureCoord;
  
  void main() {
    gl_Position = uProjectionMatrix * uModelViewMatrix * aVertexPosition;
    vTextureCoord = aTextureCoord;
  }
`;

// Frequency visualization fragment shader (HLSL/Cg compatible syntax)
export const frequencyVisualizerShader = `
  precision highp float;
  
  uniform float uSignalStrength;
  uniform float uTime;
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform sampler2D uFrequencyData;
  
  varying highp vec2 vTextureCoord;
  
  // HLSL-style helper functions
  float lerp(float a, float b, float t) {
    return a + t * (b - a);
  }
  
  vec3 lerp(vec3 a, vec3 b, float t) {
    return a + t * (b - a);
  }
  
  void main() {
    // Sample the frequency data texture
    float frequencyValue = texture2D(uFrequencyData, vec2(vTextureCoord.x, 0.5)).r;
    
    // Apply signal strength
    frequencyValue *= uSignalStrength;
    
    // Visualize frequency data with bar height
    float barHeight = step(1.0 - frequencyValue * 1.2, vTextureCoord.y);
    
    // Calculate glow effect
    float glow = smoothstep(0.0, 0.1, frequencyValue) * 
                 sin(uTime * 3.0 + vTextureCoord.x * 10.0) * 0.5 + 0.5;
    
    // Create color gradient based on frequency and position
    vec3 barColor = lerp(uBaseColor, uAccentColor, vTextureCoord.x);
    
    // Apply glow effect and transparency
    vec4 finalColor = vec4(barColor * (0.8 + glow * 0.5), barHeight * 0.95);
    
    // Apply intensity based on the vertical position
    finalColor.rgb *= (0.4 + vTextureCoord.y * 0.6);
    
    gl_FragColor = finalColor;
  }
`;

// Waveform visualization fragment shader (HLSL/Cg compatible syntax)
export const waveformVisualizerShader = `
  precision highp float;
  
  uniform float uTime;
  uniform float uAmplitude;
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  
  varying highp vec2 vTextureCoord;
  
  // HLSL-style helper functions
  float lerp(float a, float b, float t) {
    return a + t * (b - a);
  }
  
  vec3 lerp(vec3 a, vec3 b, float t) {
    return a + t * (b - a);
  }
  
  void main() {
    // Generate waveform data (sine waves with different frequencies)
    float wave1 = sin(vTextureCoord.x * 30.0 + uTime * 2.0) * 0.25;
    float wave2 = sin(vTextureCoord.x * 15.0 - uTime * 1.5) * 0.15;
    float wave3 = sin(vTextureCoord.x * 45.0 + uTime * 3.0) * 0.1;
    
    // Combine waves and apply amplitude
    float combinedWave = (wave1 + wave2 + wave3) * uAmplitude;
    
    // Center the waveform vertically
    float normalizedY = vTextureCoord.y * 2.0 - 1.0;
    
    // Calculate distance from wave to current pixel
    float distanceToWave = abs(normalizedY - combinedWave);
    
    // Create line with soft edge
    float line = smoothstep(0.05, 0.0, distanceToWave);
    
    // Create subtle background glow
    float glow = smoothstep(0.2, 0.0, distanceToWave);
    
    // Create color gradient
    vec3 waveColor = lerp(uBaseColor, uAccentColor, 
                         sin(vTextureCoord.x * 6.28 + uTime) * 0.5 + 0.5);
    
    // Apply color with glow effect
    vec3 finalColor = mix(waveColor * 0.3 * glow, waveColor, line);
    
    gl_FragColor = vec4(finalColor, glow * 0.8);
  }
`;

// Spectrum analyzer fragment shader (HLSL/Cg compatible syntax)
export const spectrumAnalyzerShader = `
  precision highp float;
  
  uniform float uTime;
  uniform float uIntensity;
  uniform sampler2D uFrequencyData;
  
  varying highp vec2 vTextureCoord;
  
  void main() {
    // Sample frequency data
    float frequency = texture2D(uFrequencyData, vec2(vTextureCoord.x, 0.5)).r;
    
    // Apply intensity modifier
    frequency *= uIntensity;
    
    // Create a spectrum visualization with color mapping based on frequency
    float normalizedFreq = frequency * 2.0;
    
    // Color mapping based on frequency ranges (low, mid, high)
    vec3 lowColor = vec3(0.8, 0.1, 0.1); // Red
    vec3 midColor = vec3(0.8, 0.6, 0.1); // Amber
    vec3 highColor = vec3(1.0, 0.9, 0.3); // Yellow
    
    // Mix colors based on frequency
    vec3 color;
    if (frequency < 0.33) {
      color = mix(vec3(0.1), lowColor, frequency * 3.0);
    } else if (frequency < 0.66) {
      color = mix(lowColor, midColor, (frequency - 0.33) * 3.0);
    } else {
      color = mix(midColor, highColor, (frequency - 0.66) * 3.0);
    }
    
    // Add some pulsing glow based on frequency intensity
    float glow = sin(uTime * 2.0) * 0.1 + 0.9;
    color *= glow * (0.8 + frequency * 0.5);
    
    // Bar visualization (higher frequency = taller bar)
    float barHeight = step(1.0 - frequency, vTextureCoord.y);
    
    // Apply alpha based on bar height and add subtle background
    float alpha = barHeight * 0.9 + 0.1 * step(vTextureCoord.y, 0.05);
    
    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * Initialize a WebGL context
 * @param {HTMLCanvasElement} canvas - Canvas element to initialize WebGL on
 * @returns {WebGLRenderingContext|null} The WebGL context or null if initialization failed
 */
export function initWebGL(canvas) {
  let gl = null;
  
  try {
    // Try to get WebGL 2 context first, fall back to WebGL 1
    gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    if (!gl) {
      console.error('WebGL is not supported by your browser');
      return null;
    }
    
    // Set viewport to match canvas dimensions
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.0, 0.0, 0.0, 0.0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    
    return gl;
  } catch (e) {
    console.error('WebGL initialization failed:', e);
    return null;
  }
}

/**
 * Create and compile a shader program
 * @param {WebGLRenderingContext} gl - The WebGL context
 * @param {string} vsSource - Vertex shader source code
 * @param {string} fsSource - Fragment shader source code
 * @returns {WebGLProgram|null} Compiled shader program or null on failure
 */
export function createShaderProgram(gl, vsSource, fsSource) {
  // Create and compile vertex shader
  const vertexShader = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vertexShader, vsSource);
  gl.compileShader(vertexShader);
  
  // Check for compilation errors
  if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
    console.error('Vertex shader compilation failed:', gl.getShaderInfoLog(vertexShader));
    gl.deleteShader(vertexShader);
    return null;
  }
  
  // Create and compile fragment shader
  const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fragmentShader, fsSource);
  gl.compileShader(fragmentShader);
  
  // Check for compilation errors
  if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
    console.error('Fragment shader compilation failed:', gl.getShaderInfoLog(fragmentShader));
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }
  
  // Create shader program and attach shaders
  const shaderProgram = gl.createProgram();
  gl.attachShader(shaderProgram, vertexShader);
  gl.attachShader(shaderProgram, fragmentShader);
  gl.linkProgram(shaderProgram);
  
  // Check for linking errors
  if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
    console.error('Shader program linking failed:', gl.getProgramInfoLog(shaderProgram));
    return null;
  }
  
  return shaderProgram;
}

/**
 * Create a vertex buffer for a simple quad covering the entire canvas
 * @param {WebGLRenderingContext} gl - The WebGL context
 * @returns {Object} Object containing buffer information
 */
export function initQuadBuffer(gl) {
  // Create vertex positions for a quad (2 triangles forming a rectangle)
  const positions = [
    -1.0, -1.0,  // Bottom left
     1.0, -1.0,  // Bottom right
     1.0,  1.0,  // Top right
    -1.0,  1.0,  // Top left
  ];
  
  // Create texture coordinates
  const textureCoordinates = [
    0.0, 0.0,
    1.0, 0.0,
    1.0, 1.0,
    0.0, 1.0,
  ];
  
  // Create indices for the triangles
  const indices = [
    0, 1, 2,
    0, 2, 3,
  ];
  
  // Create and bind position buffer
  const positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
  
  // Create and bind texture coordinate buffer
  const textureCoordBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, textureCoordBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(textureCoordinates), gl.STATIC_DRAW);
  
  // Create and bind index buffer
  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  
  return {
    position: positionBuffer,
    textureCoord: textureCoordBuffer,
    indices: indexBuffer,
    vertexCount: 6, // 6 vertices for 2 triangles
  };
}

/**
 * Create a texture from frequency data
 * @param {WebGLRenderingContext} gl - The WebGL context
 * @param {Uint8Array} frequencyData - Frequency data from audio analyzer
 * @returns {WebGLTexture} The created texture
 */
export function createFrequencyDataTexture(gl, frequencyData) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  
  // Set texture parameters
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  
  // Create texture from frequency data
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.LUMINANCE, // Single channel texture
    frequencyData.length,
    1,
    0,
    gl.LUMINANCE,
    gl.UNSIGNED_BYTE,
    frequencyData
  );
  
  return texture;
}

/**
 * Update a frequency data texture with new data
 * @param {WebGLRenderingContext} gl - The WebGL context
 * @param {WebGLTexture} texture - The texture to update
 * @param {Uint8Array} frequencyData - New frequency data
 */
export function updateFrequencyDataTexture(gl, texture, frequencyData) {
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.LUMINANCE,
    frequencyData.length,
    1,
    0,
    gl.LUMINANCE,
    gl.UNSIGNED_BYTE,
    frequencyData
  );
}

/**
 * Create transformation matrices for WebGL rendering
 * @returns {Object} Object containing projection and model-view matrices
 */
export function createMatrices() {
  // Create a simple orthographic projection matrix
  const projectionMatrix = [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
  
  // Create a simple model-view matrix (identity)
  const modelViewMatrix = [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
  
  return {
    projection: projectionMatrix,
    modelView: modelViewMatrix
  };
}

/**
 * Convert a CSS color string to RGB values
 * @param {string} color - CSS color string (hex, rgb, or color name)
 * @returns {Array} Array of [r, g, b] values normalized to 0-1
 */
export function cssColorToRGB(color) {
  // Create a temporary element to compute color
  const tempElem = document.createElement('div');
  tempElem.style.color = color;
  tempElem.style.display = 'none';
  document.body.appendChild(tempElem);
  
  // Get computed color
  const computedColor = window.getComputedStyle(tempElem).color;
  document.body.removeChild(tempElem);
  
  // Parse RGB values
  const rgbMatch = computedColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);
  
  if (rgbMatch) {
    return [
      parseInt(rgbMatch[1], 10) / 255,
      parseInt(rgbMatch[2], 10) / 255,
      parseInt(rgbMatch[3], 10) / 255
    ];
  }
  
  // Default to red if parsing fails
  return [1, 0, 0];
}