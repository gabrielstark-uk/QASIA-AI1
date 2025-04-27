import React, { useRef, useEffect } from 'react';
import styled from 'styled-components';

const VisualizerCanvas = styled.canvas`
  width: 100%;
  height: ${props => props.$height || '100%'};
  display: block;
  background: ${props => props.$background || 'rgba(20, 20, 30, 0.7)'};
  border-radius: 8px;
`;

/**
 * ShaderAudioVisualizer Component
 * A hardware-accelerated audio visualization component using WebGL shaders
 */
const ShaderAudioVisualizer = ({
  height = '100%',
  active = false,
  status = 'inactive', // 'active', 'inactive', 'processing'
  signalStrength = 0.5,
  visualizationType = 'frequency', // 'frequency', 'waveform', 'particles'
  colorScheme = {
    baseColor: 'rgb(255, 51, 102)',
    accentColor: 'rgb(255, 102, 153)'
  },
  background = 'rgba(20, 20, 30, 0.7)'
}) => {
  const canvasRef = useRef(null);
  const glRef = useRef(null);
  const programRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  
  // Initialize WebGL context and shaders
  useEffect(() => {
    const canvas = canvasRef.current;
    
    // Try to get WebGL context
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }
    
    glRef.current = gl;
    
    // Set canvas size to match display size
    const resizeCanvas = () => {
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;
      
      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create shader program
    const vertexShaderSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      
      void main() {
        gl_Position = vec4(a_position, 0, 1);
        v_texCoord = a_position * 0.5 + 0.5;
      }
    `;
    
    // Different fragment shaders based on visualization type
    let fragmentShaderSource = '';
    
    switch (visualizationType) {
      case 'waveform':
        fragmentShaderSource = `
          precision mediump float;
          varying vec2 v_texCoord;
          uniform float u_time;
          uniform float u_active;
          uniform float u_signalStrength;
          uniform vec3 u_baseColor;
          uniform vec3 u_accentColor;
          
          float waveform(vec2 pos, float frequency, float amplitude, float phase) {
            float y = sin(pos.x * frequency + phase) * amplitude;
            float distanceToWave = abs(pos.y - y);
            float thickness = 0.02 * (1.0 + u_signalStrength * 0.5);
            return smoothstep(thickness, 0.0, distanceToWave) * 0.8;
          }
          
          void main() {
            vec2 pos = vec2(v_texCoord.x * 2.0 - 1.0, v_texCoord.y * 2.0 - 1.0);
            
            float intensity = 0.0;
            
            if (u_active > 0.5) {
              float speed = 2.0 * u_signalStrength;
              
              // Multiple waveforms with different frequencies and phases
              intensity += waveform(pos, 5.0, 0.3 * u_signalStrength, u_time * speed);
              intensity += waveform(pos, 10.0, 0.2 * u_signalStrength, u_time * speed * 1.5 + 1.0);
              intensity += waveform(pos, 15.0, 0.1 * u_signalStrength, u_time * speed * 0.7 + 2.0);
              
              // Add some noise for a more organic look
              intensity += fract(sin(dot(pos, vec2(12.9898, 78.233)) + u_time) * 43758.5453) * 0.03;
              
              // Pulse effect
              intensity *= 0.8 + 0.2 * sin(u_time * 3.0);
            } else {
              // Idle state with subtle movement
              float idleAmplitude = 0.05 + 0.02 * sin(u_time * 0.5);
              intensity = waveform(pos, 3.0, idleAmplitude, u_time * 0.2);
            }
            
            // Edge glow
            float edgeGlow = smoothstep(0.4, 0.5, abs(pos.x)) * 0.3 * (0.5 + 0.5 * sin(u_time));
            intensity += edgeGlow * u_active;
            
            // Color mixing
            vec3 color = mix(u_baseColor, u_accentColor, intensity);
            
            // Add glow
            float glow = pow(intensity, 2.0) * 2.0;
            color += glow * u_accentColor;
            
            gl_FragColor = vec4(color, intensity + 0.1);
          }
        `;
        break;
        
      case 'particles':
        fragmentShaderSource = `
          precision mediump float;
          varying vec2 v_texCoord;
          uniform float u_time;
          uniform float u_active;
          uniform float u_signalStrength;
          uniform vec3 u_baseColor;
          uniform vec3 u_accentColor;
          
          float random(vec2 st) {
            return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
          }
          
          float noise(vec2 st) {
            vec2 i = floor(st);
            vec2 f = fract(st);
            
            float a = random(i);
            float b = random(i + vec2(1.0, 0.0));
            float c = random(i + vec2(0.0, 1.0));
            float d = random(i + vec2(1.0, 1.0));
            
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
          }
          
          void main() {
            vec2 pos = vec2(v_texCoord.x * 2.0 - 1.0, v_texCoord.y * 2.0 - 1.0);
            float intensity = 0.0;
            
            // Number of particles depends on signal strength
            int numParticles = int(10.0 + u_signalStrength * 20.0 * u_active);
            
            for (int i = 0; i < 30; i++) {
              if (i >= numParticles) break;
              
              // Particle position
              float offset = float(i) * 0.1;
              float speed = (0.2 + 0.1 * noise(vec2(float(i), 0.0))) * u_signalStrength;
              float x = sin(u_time * speed + offset * 5.0);
              float y = cos(u_time * speed * 0.7 + offset * 3.0);
              
              // Particle size and brightness
              float size = 0.03 + 0.02 * u_signalStrength * (0.5 + 0.5 * sin(u_time + float(i)));
              float brightness = 0.7 + 0.3 * sin(u_time * 2.0 + float(i));
              
              // Calculate distance and add to intensity
              float distance = length(pos - vec2(x, y) * 0.5);
              intensity += brightness * smoothstep(size, 0.0, distance) * (u_active * 0.8 + 0.2);
            }
            
            // Background noise
            float noise = noise(pos * 5.0 + u_time * 0.1) * 0.05;
            intensity += noise;
            
            // Color mixing
            vec3 color = mix(u_baseColor, u_accentColor, intensity);
            
            gl_FragColor = vec4(color, intensity);
          }
        `;
        break;
        
      case 'frequency':
      default:
        fragmentShaderSource = `
          precision mediump float;
          varying vec2 v_texCoord;
          uniform float u_time;
          uniform float u_active;
          uniform float u_signalStrength;
          uniform vec3 u_baseColor;
          uniform vec3 u_accentColor;
          
          void main() {
            vec2 pos = vec2(v_texCoord.x * 2.0 - 1.0, v_texCoord.y * 2.0 - 1.0);
            
            // Create frequency bars
            float barWidth = 0.03;
            float spacing = 0.012;
            int numBars = 25;
            float totalWidth = float(numBars) * (barWidth + spacing) - spacing;
            float startX = -totalWidth / 2.0;
            
            float intensity = 0.0;
            
            for (int i = 0; i < 30; i++) {
              if (i >= numBars) break;
              
              float x = startX + float(i) * (barWidth + spacing);
              
              // Bar position and width check
              if (pos.x >= x && pos.x <= x + barWidth) {
                // Calculate height based on "frequency" (simulated)
                float heightFactor = 0.0;
                
                if (u_active > 0.5) {
                  float freq = float(i) / float(numBars - 1);
                  float phase = u_time * (1.0 + freq * 3.0) + float(i) * 0.3;
                  
                  // Different frequency response patterns
                  if (i < 5) {
                    // Low frequencies (bass)
                    heightFactor = 0.3 + 0.7 * abs(sin(phase * 0.5));
                  } else if (i < 15) {
                    // Mid frequencies
                    heightFactor = 0.2 + 0.7 * abs(sin(phase * 0.7 + 1.0));
                  } else {
                    // High frequencies
                    heightFactor = 0.1 + 0.6 * abs(sin(phase * 1.2 + 2.0));
                  }
                  
                  // Apply signal strength
                  heightFactor *= u_signalStrength;
                  
                  // Add some randomness
                  heightFactor += (sin(u_time * 10.0 + float(i) * 5.0) * 0.1) * u_signalStrength;
                } else {
                  // Idle state with minimal movement
                  heightFactor = 0.05 + 0.05 * abs(sin(u_time * 0.5 + float(i) * 0.2));
                }
                
                // Bar height calculation
                float height = heightFactor * 0.8; // Max height
                float y = -height / 2.0;
                
                // Check if pixel is within the bar
                if (pos.y >= y && pos.y <= y + height) {
                  // Gradient within the bar - brighter at the top
                  float gradientFactor = (pos.y - y) / height;
                  intensity = 0.5 + 0.5 * gradientFactor;
                  
                  // Add glow around the top of the bar
                  float topGlow = smoothstep(0.1, 0.0, abs(pos.y - (y + height)));
                  intensity += topGlow * 0.5;
                }
                
                // Add subtle glow around the bar
                float barGlow = smoothstep(0.05, 0.0, abs(pos.x - (x + barWidth/2.0)));
                intensity += barGlow * 0.1;
              }
            }
            
            // Add subtle background gradient
            float backgroundGradient = 1.0 - length(pos) * 0.5;
            intensity += backgroundGradient * 0.03;
            
            // Pulse effect based on time
            float pulse = 0.05 * sin(u_time * 2.0) * u_active;
            intensity += pulse;
            
            // Mix colors based on intensity
            vec3 color = mix(u_baseColor, u_accentColor, intensity);
            
            gl_FragColor = vec4(color, intensity + 0.05);
          }
        `;
        break;
    }
    
    // Create and compile shaders
    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vertexShaderSource);
    gl.compileShader(vertexShader);
    
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
      console.error('Vertex shader compile error:', gl.getShaderInfoLog(vertexShader));
      return;
    }
    
    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, fragmentShaderSource);
    gl.compileShader(fragmentShader);
    
    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
      console.error('Fragment shader compile error:', gl.getShaderInfoLog(fragmentShader));
      return;
    }
    
    // Create shader program
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      return;
    }
    
    programRef.current = program;
    
    // Create a buffer with a fullscreen quad
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
        -1.0,  1.0,
         1.0, -1.0,
         1.0,  1.0
      ]),
      gl.STATIC_DRAW
    );
    
    // Start animation loop
    timeRef.current = 0;
    renderFrame();
    
    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [visualizationType]);
  
  // Update on props change
  useEffect(() => {
    if (!glRef.current || !programRef.current) return;
    
    // Just update the uniforms, no need to recreate shaders
    renderFrame();
  }, [active, status, signalStrength, colorScheme]);
  
  // Render animation frame
  const renderFrame = () => {
    if (!glRef.current || !programRef.current) return;
    
    const gl = glRef.current;
    const program = programRef.current;
    
    // Use shader program
    gl.useProgram(program);
    
    // Set uniforms
    const timeLocation = gl.getUniformLocation(program, 'u_time');
    const activeLocation = gl.getUniformLocation(program, 'u_active');
    const signalStrengthLocation = gl.getUniformLocation(program, 'u_signalStrength');
    const baseColorLocation = gl.getUniformLocation(program, 'u_baseColor');
    const accentColorLocation = gl.getUniformLocation(program, 'u_accentColor');
    
    gl.uniform1f(timeLocation, timeRef.current);
    gl.uniform1f(activeLocation, active ? 1.0 : 0.0);
    gl.uniform1f(signalStrengthLocation, signalStrength);
    
    // Parse and set colors
    const baseColorMatch = colorScheme.baseColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    const accentColorMatch = colorScheme.accentColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    
    if (baseColorMatch) {
      gl.uniform3f(
        baseColorLocation,
        parseInt(baseColorMatch[1]) / 255,
        parseInt(baseColorMatch[2]) / 255,
        parseInt(baseColorMatch[3]) / 255
      );
    } else {
      gl.uniform3f(baseColorLocation, 0.8, 0.2, 0.3); // Fallback red
    }
    
    if (accentColorMatch) {
      gl.uniform3f(
        accentColorLocation,
        parseInt(accentColorMatch[1]) / 255,
        parseInt(accentColorMatch[2]) / 255,
        parseInt(accentColorMatch[3]) / 255
      );
    } else {
      gl.uniform3f(accentColorLocation, 1.0, 0.4, 0.6); // Fallback light red
    }
    
    // Set position attribute
    const positionAttributeLocation = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);
    
    // Enable blending for transparency
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    
    // Draw fullscreen quad
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    
    // Increment time
    timeRef.current += 0.01;
    
    // Continue animation loop
    animationRef.current = requestAnimationFrame(renderFrame);
  };
  
  return <VisualizerCanvas ref={canvasRef} $height={height} $background={background} />;
};

export default ShaderAudioVisualizer;