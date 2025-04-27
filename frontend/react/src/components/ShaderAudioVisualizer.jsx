import React, { useRef, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useAudio } from './AudioEffects';
import * as shaderUtils from '../utils/shaderUtils';

const CanvasContainer = styled.div`
  position: relative;
  width: 100%;
  height: ${props => props.$height || '80px'};
  border-radius: 6px;
  overflow: hidden;
  background: ${props => props.$background || 'rgba(0, 0, 0, 0.2)'};
  margin: ${props => props.$margin || '10px 0'};
  box-shadow: ${props => props.$active ? '0 0 15px rgba(255, 51, 102, 0.3)' : 'none'};
  transition: box-shadow 0.3s ease-in-out;
`;

const VisualizerCanvas = styled.canvas`
  width: 100%;
  height: 100%;
  display: block;
`;

const SignalIndicator = styled.div`
  position: absolute;
  top: ${props => props.$top || '5px'};
  right: ${props => props.$right || '5px'};
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${props => {
    switch(props.$status) {
      case 'active': return 'var(--success-color)';
      case 'warning': return 'var(--warning-color)';
      case 'error': return 'var(--error-color)';
      case 'offline': return 'var(--disabled-color)';
      default: return 'var(--primary-color)';
    }
  }};
  opacity: ${props => props.$status === 'active' ? '1' : '0.6'};
  transition: opacity 0.3s ease;
`;

/**
 * GPU-accelerated Audio Visualizer using WebGL and HLSL/Cg shaders
 */
const ShaderAudioVisualizer = ({
  height = '80px',
  width = '100%',
  active = false,
  status = 'inactive',
  signalStrength = 0.5,
  visualizationType = 'frequency', // 'frequency', 'waveform', or 'spectrum'
  colorScheme = {
    baseColor: 'rgb(150, 30, 30)',
    accentColor: 'rgb(255, 60, 60)'
  },
  background = 'rgba(15, 15, 25, 0.7)',
  margin = '10px 0',
  onTogglePlay,
  playSound = false,
  soundType = 'notification'
}) => {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);
  const startTimeRef = useRef(Date.now());
  const [isPlaying, setIsPlaying] = useState(active);
  
  // WebGL context and associated objects
  const glRef = useRef(null);
  const programInfoRef = useRef(null);
  const bufferRef = useRef(null);
  const textureRef = useRef(null);
  
  // Audio related refs
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const { play, stop } = useAudio();
  
  // Initialize WebGL and audio context
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Set canvas resolution (multiplier for better quality)
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    
    // Initialize WebGL
    const gl = shaderUtils.initWebGL(canvas);
    if (!gl) return;
    glRef.current = gl;
    
    // Choose the appropriate shader based on visualization type
    let fragmentShader;
    switch (visualizationType) {
      case 'waveform':
        fragmentShader = shaderUtils.waveformVisualizerShader;
        break;
      case 'spectrum':
        fragmentShader = shaderUtils.spectrumAnalyzerShader;
        break;
      case 'frequency':
      default:
        fragmentShader = shaderUtils.frequencyVisualizerShader;
        break;
    }
    
    // Create shader program
    const shaderProgram = shaderUtils.createShaderProgram(
      gl, 
      shaderUtils.vertexShaderSource, 
      fragmentShader
    );
    
    if (!shaderProgram) return;
    
    // Set up program info with attribute and uniform locations
    programInfoRef.current = {
      program: shaderProgram,
      attribLocations: {
        vertexPosition: gl.getAttribLocation(shaderProgram, 'aVertexPosition'),
        textureCoord: gl.getAttribLocation(shaderProgram, 'aTextureCoord'),
      },
      uniformLocations: {
        projectionMatrix: gl.getUniformLocation(shaderProgram, 'uProjectionMatrix'),
        modelViewMatrix: gl.getUniformLocation(shaderProgram, 'uModelViewMatrix'),
        time: gl.getUniformLocation(shaderProgram, 'uTime'),
        signalStrength: gl.getUniformLocation(shaderProgram, 'uSignalStrength'),
        amplitude: gl.getUniformLocation(shaderProgram, 'uAmplitude'),
        intensity: gl.getUniformLocation(shaderProgram, 'uIntensity'),
        baseColor: gl.getUniformLocation(shaderProgram, 'uBaseColor'),
        accentColor: gl.getUniformLocation(shaderProgram, 'uAccentColor'),
        frequencyData: gl.getUniformLocation(shaderProgram, 'uFrequencyData'),
      },
    };
    
    // Initialize buffer for quad rendering
    bufferRef.current = shaderUtils.initQuadBuffer(gl);
    
    // Initialize audio context and analyzer
    if (window.AudioContext) {
      try {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        
        // Create initial frequency data and texture
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        for (let i = 0; i < dataArray.length; i++) {
          dataArray[i] = active ? Math.floor(Math.random() * 128) : 0;
        }
        
        textureRef.current = shaderUtils.createFrequencyDataTexture(gl, dataArray);
      } catch (e) {
        console.error('Audio Context initialization failed:', e);
      }
    }
    
    // Reset start time for animations
    startTimeRef.current = Date.now();
    
    // Clean up resources when component unmounts
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        try {
          audioContextRef.current.close();
        } catch (e) {
          console.error('Error closing audio context:', e);
        }
      }
      
      if (gl && programInfoRef.current && programInfoRef.current.program) {
        gl.deleteProgram(programInfoRef.current.program);
      }
      
      if (gl && bufferRef.current) {
        gl.deleteBuffer(bufferRef.current.position);
        gl.deleteBuffer(bufferRef.current.textureCoord);
        gl.deleteBuffer(bufferRef.current.indices);
      }
      
      if (gl && textureRef.current) {
        gl.deleteTexture(textureRef.current);
      }
    };
  }, [visualizationType]);
  
  // Handle activation state changes
  useEffect(() => {
    setIsPlaying(active);
    
    if (active) {
      // Play sound if requested
      if (playSound) {
        play(soundType, { volume: Math.min(signalStrength + 0.2, 1.0) });
      }
      startRenderLoop();
    } else {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    }
    
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [active, playSound, signalStrength, soundType, play]);
  
  // Handle click to toggle play state
  const handleClick = () => {
    const newPlayingState = !isPlaying;
    setIsPlaying(newPlayingState);
    
    if (onTogglePlay) {
      onTogglePlay(newPlayingState);
    }
    
    if (newPlayingState) {
      play(soundType, { volume: 0.3 });
      startRenderLoop();
    } else {
      stop(soundType);
      
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    }
  };
  
  // Main render loop for WebGL visualization
  const startRenderLoop = () => {
    const render = () => {
      const gl = glRef.current;
      const programInfo = programInfoRef.current;
      const buffers = bufferRef.current;
      
      if (!gl || !programInfo || !buffers) {
        requestRef.current = requestAnimationFrame(render);
        return;
      }
      
      // Calculate time for animations
      const elapsedTime = (Date.now() - startTimeRef.current) / 1000;
      
      // Clear the canvas
      gl.clear(gl.COLOR_BUFFER_BIT);
      
      // Update frequency data texture
      if (analyserRef.current && textureRef.current) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        
        // Generate data based on signal strength if not playing real audio
        if (!active || !analyserRef.current.getByteFrequencyData) {
          for (let i = 0; i < bufferLength; i++) {
            const normalizedIndex = i / bufferLength;
            // Create a more interesting pattern with multiple frequencies
            const value = Math.sin(normalizedIndex * 10 + elapsedTime * 2) 
                        + Math.sin(normalizedIndex * 5 - elapsedTime)
                        + Math.sin(normalizedIndex * 20 + elapsedTime * 3);
            
            const normalizedValue = ((value + 3) / 6) * signalStrength;
            dataArray[i] = Math.floor(normalizedValue * 255);
          }
        } else {
          analyserRef.current.getByteFrequencyData(dataArray);
        }
        
        // Update texture with new data
        shaderUtils.updateFrequencyDataTexture(gl, textureRef.current, dataArray);
      }
      
      // Use shader program
      gl.useProgram(programInfo.program);
      
      // Set up matrices
      const matrices = shaderUtils.createMatrices();
      
      // Set uniform values
      gl.uniformMatrix4fv(
        programInfo.uniformLocations.projectionMatrix,
        false,
        matrices.projection
      );
      gl.uniformMatrix4fv(
        programInfo.uniformLocations.modelViewMatrix,
        false,
        matrices.modelView
      );
      
      // Set time uniform
      if (programInfo.uniformLocations.time !== null) {
        gl.uniform1f(programInfo.uniformLocations.time, elapsedTime);
      }
      
      // Set signal strength or amplitude uniform
      if (programInfo.uniformLocations.signalStrength !== null) {
        gl.uniform1f(programInfo.uniformLocations.signalStrength, active ? signalStrength : 0.1);
      }
      
      if (programInfo.uniformLocations.amplitude !== null) {
        gl.uniform1f(programInfo.uniformLocations.amplitude, active ? signalStrength : 0.1);
      }
      
      if (programInfo.uniformLocations.intensity !== null) {
        gl.uniform1f(programInfo.uniformLocations.intensity, active ? signalStrength : 0.1);
      }
      
      // Set color uniforms
      if (programInfo.uniformLocations.baseColor !== null) {
        const baseColorRGB = shaderUtils.cssColorToRGB(colorScheme.baseColor);
        gl.uniform3fv(programInfo.uniformLocations.baseColor, baseColorRGB);
      }
      
      if (programInfo.uniformLocations.accentColor !== null) {
        const accentColorRGB = shaderUtils.cssColorToRGB(colorScheme.accentColor);
        gl.uniform3fv(programInfo.uniformLocations.accentColor, accentColorRGB);
      }
      
      // Bind texture
      if (programInfo.uniformLocations.frequencyData !== null && textureRef.current) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textureRef.current);
        gl.uniform1i(programInfo.uniformLocations.frequencyData, 0);
      }
      
      // Bind vertex position buffer and set attributes
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.position);
      gl.vertexAttribPointer(
        programInfo.attribLocations.vertexPosition,
        2, // 2 components per vertex (x, y)
        gl.FLOAT,
        false,
        0,
        0
      );
      gl.enableVertexAttribArray(programInfo.attribLocations.vertexPosition);
      
      // Bind texture coordinate buffer and set attributes
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.textureCoord);
      gl.vertexAttribPointer(
        programInfo.attribLocations.textureCoord,
        2, // 2 components per texture coord (s, t)
        gl.FLOAT,
        false,
        0,
        0
      );
      gl.enableVertexAttribArray(programInfo.attribLocations.textureCoord);
      
      // Bind index buffer
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);
      
      // Draw the quad
      gl.drawElements(
        gl.TRIANGLES,
        buffers.vertexCount,
        gl.UNSIGNED_SHORT,
        0
      );
      
      // Request next frame
      requestRef.current = requestAnimationFrame(render);
    };
    
    render();
  };
  
  return (
    <CanvasContainer 
      $height={height}
      $width={width}
      $active={active}
      $background={background}
      $margin={margin}
      onClick={handleClick}
    >
      <VisualizerCanvas ref={canvasRef} />
      <SignalIndicator $status={status} />
    </CanvasContainer>
  );
};

export default ShaderAudioVisualizer;