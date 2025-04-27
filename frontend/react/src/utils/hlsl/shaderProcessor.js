/**
 * HLSL/Cg Shader Processor for Audio Visualization
 * 
 * This module handles compilation and execution of custom HLSL shaders for
 * real-time audio visualization. It converts HLSL/Cg shader code into WebGL
 * compatible shaders.
 */

// Maps HLSL/Cg types to GLSL types
const typeMap = {
  'float4': 'vec4',
  'float3': 'vec3',
  'float2': 'vec2',
  'float': 'float',
  'half4': 'vec4',
  'half3': 'vec3',
  'half2': 'vec2',
  'half': 'float',
  'int4': 'ivec4',
  'int3': 'ivec3',
  'int2': 'ivec2',
  'int': 'int',
  'sampler2D': 'sampler2D',
  'bool': 'bool'
};

// Maps HLSL/Cg functions to GLSL functions
const functionMap = {
  'lerp': 'mix',
  'mul': 'matrixCompMult',
  'frac': 'fract',
  'saturate': 'clamp(#1, 0.0, 1.0)',
  'ddx': 'dFdx',
  'ddy': 'dFdy',
  'tex2D': 'texture2D',
  'tex2Dlod': 'texture2DLod',
  'tex2Dproj': 'texture2DProj'
};

// Maps HLSL/Cg semantics to attributes/varying in GLSL
const semanticMap = {
  'SV_POSITION': 'gl_Position',
  'SV_Target': 'gl_FragColor',
  'TEXCOORD0': 'vTexCoord',
  'TEXCOORD1': 'vTexCoord1',
  'POSITION': 'aPosition',
  'COLOR': 'aColor',
  'COLOR0': 'aColor'
};

/**
 * Convert HLSL/Cg shader to WebGL compatible GLSL
 * @param {string} shader - HLSL or Cg shader code
 * @param {string} shaderType - 'vertex' or 'fragment'
 * @returns {string} WebGL compatible GLSL code
 */
export function convertHLSLtoGLSL(shader, shaderType) {
  let glslShader = shader;
  
  // Add precision specifier for fragment shaders
  if (shaderType === 'fragment') {
    glslShader = 'precision highp float;\n' + glslShader;
  }
  
  // Replace HLSL types with GLSL types
  for (const [hlslType, glslType] of Object.entries(typeMap)) {
    const regex = new RegExp(`\\b${hlslType}\\b`, 'g');
    glslShader = glslShader.replace(regex, glslType);
  }
  
  // Replace semantics
  for (const [hlslSemantic, glslVar] of Object.entries(semanticMap)) {
    const regex = new RegExp(`:\\s*${hlslSemantic}\\b`, 'g');
    glslShader = glslShader.replace(regex, ''); // Remove the semantic
    
    // Replace variable names where appropriate
    if (hlslSemantic === 'SV_POSITION' || hlslSemantic === 'SV_Target') {
      // These are output variables, handled differently
      if (hlslSemantic === 'SV_Target' && shaderType === 'fragment') {
        // Find the return statement and replace it
        glslShader = glslShader.replace(
          /return\s+([^;]+);/g,
          `${glslVar} = $1;`
        );
      }
    }
  }
  
  // Replace HLSL functions with GLSL equivalents
  for (const [hlslFunc, glslFunc] of Object.entries(functionMap)) {
    if (glslFunc.includes('#1')) {
      // Function with special replacement pattern
      const regex = new RegExp(`\\b${hlslFunc}\\s*\\(([^)]+)\\)`, 'g');
      glslShader = glslShader.replace(regex, (match, args) => {
        return glslFunc.replace('#1', args);
      });
    } else {
      // Standard function name replacement
      const regex = new RegExp(`\\b${hlslFunc}\\b`, 'g');
      glslShader = glslShader.replace(regex, glslFunc);
    }
  }
  
  // Replace HLSL style constructors (float4(1,2,3,4) -> vec4(1,2,3,4))
  glslShader = glslShader.replace(
    /\b(float|half|int|uint)(2|3|4)\s*\(/g,
    (match, type, size) => {
      const glslType = type === 'half' ? 'vec' : type === 'float' ? 'vec' : type === 'int' ? 'ivec' : 'uvec';
      return `${glslType}${size}(`;
    }
  );
  
  // Handle special HLSL syntax constructs
  // 1. Structure initialization with curly braces
  glslShader = glslShader.replace(
    /(\w+)\s+(\w+)\s*=\s*{([^}]+)}/g,
    (match, type, name, values) => {
      const glslType = typeMap[type] || type;
      return `${glslType} ${name} = ${glslType}(${values});`;
    }
  );
  
  // 2. matrix[row][col] access to GLSL mat[row, col] or mat[col][row] based on whether row-major or column-major
  glslShader = glslShader.replace(
    /(\w+)\[(\w+)\]\[(\w+)\]/g,
    '$1[$2][$3]' // Assuming column-major for WebGL
  );
  
  // 3. Replace HLSL register assignments (: register(b0))
  glslShader = glslShader.replace(
    /:\s*register\s*\(\w+\d*\)/g,
    ''
  );
  
  // 4. Replace HLSL struct definitions
  glslShader = glslShader.replace(
    /struct\s+(\w+)\s*{\s*([\s\S]*?)};/g,
    (match, name, fields) => {
      // Process each field in the struct
      const processedFields = fields.replace(
        /(\w+)\s+(\w+)(\s*:\s*\w+)?;/g,
        (match, type, name, semantic) => {
          const glslType = typeMap[type] || type;
          return `${glslType} ${name};`;
        }
      );
      return `struct ${name} {\n${processedFields}\n};`;
    }
  );
  
  return glslShader;
}

/**
 * Parse custom shader parameters from code comments
 * @param {string} shaderCode - Shader code with parameter annotations
 * @returns {Object} Object containing parameter metadata
 */
export function parseShaderParameters(shaderCode) {
  const params = {};
  
  // Look for parameter annotations in comments
  // Format: // @param name:type [min:max] - description
  const paramRegex = /\/\/\s*@param\s+(\w+)\s*:\s*(\w+)(?:\s*\[([^:]+):([^\]]+)\])?\s*-\s*(.+)/g;
  
  let match;
  while ((match = paramRegex.exec(shaderCode)) !== null) {
    const [_, name, type, min, max, description] = match;
    
    params[name] = {
      type: type,
      min: min !== undefined ? parseFloat(min) : undefined,
      max: max !== undefined ? parseFloat(max) : undefined,
      description: description.trim()
    };
  }
  
  return params;
}

/**
 * Create uniform setters based on parameter types
 * @param {WebGLRenderingContext} gl - WebGL context
 * @param {WebGLProgram} program - Compiled shader program
 * @param {Object} parameters - Parameter metadata
 * @returns {Object} Object with parameter setter functions
 */
export function createUniformSetters(gl, program, parameters) {
  const setters = {};
  
  for (const [name, meta] of Object.entries(parameters)) {
    const location = gl.getUniformLocation(program, name);
    
    if (location === null) continue;
    
    switch (meta.type) {
      case 'float':
        setters[name] = value => gl.uniform1f(location, value);
        break;
      case 'float2':
      case 'vec2':
        setters[name] = value => gl.uniform2fv(location, value);
        break;
      case 'float3':
      case 'vec3':
        setters[name] = value => gl.uniform3fv(location, value);
        break;
      case 'float4':
      case 'vec4':
        setters[name] = value => gl.uniform4fv(location, value);
        break;
      case 'int':
        setters[name] = value => gl.uniform1i(location, value);
        break;
      case 'bool':
        setters[name] = value => gl.uniform1i(location, value ? 1 : 0);
        break;
      case 'sampler2D':
        setters[name] = (value, textureUnit) => {
          gl.activeTexture(gl.TEXTURE0 + textureUnit);
          gl.bindTexture(gl.TEXTURE_2D, value);
          gl.uniform1i(location, textureUnit);
        };
        break;
      default:
        console.warn(`Unknown parameter type: ${meta.type} for uniform ${name}`);
    }
  }
  
  return setters;
}

/**
 * Creates a customizable shader module for audio visualization
 * @param {WebGLRenderingContext} gl - WebGL context
 * @param {string} vertexShaderCode - HLSL/Cg vertex shader code
 * @param {string} fragmentShaderCode - HLSL/Cg fragment shader code
 * @returns {Object} Shader module with render functions and parameter setters
 */
export function createShaderModule(gl, vertexShaderCode, fragmentShaderCode) {
  // Convert HLSL/Cg shaders to GLSL
  const glslVertexShader = convertHLSLtoGLSL(vertexShaderCode, 'vertex');
  const glslFragmentShader = convertHLSLtoGLSL(fragmentShaderCode, 'fragment');
  
  // Parse parameters from shader comments
  const parameters = {
    ...parseShaderParameters(vertexShaderCode),
    ...parseShaderParameters(fragmentShaderCode)
  };
  
  // Compile shaders and create program
  const vertexShader = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vertexShader, glslVertexShader);
  gl.compileShader(vertexShader);
  
  if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
    const error = gl.getShaderInfoLog(vertexShader);
    gl.deleteShader(vertexShader);
    throw new Error(`Vertex shader compilation failed: ${error}`);
  }
  
  const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fragmentShader, glslFragmentShader);
  gl.compileShader(fragmentShader);
  
  if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
    const error = gl.getShaderInfoLog(fragmentShader);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    throw new Error(`Fragment shader compilation failed: ${error}`);
  }
  
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const error = gl.getProgramInfoLog(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    gl.deleteProgram(program);
    throw new Error(`Shader program linking failed: ${error}`);
  }
  
  // Create uniform setters
  const uniformSetters = createUniformSetters(gl, program, parameters);
  
  // Create render function
  function render(uniforms, attributes, textures) {
    gl.useProgram(program);
    
    // Set uniforms
    for (const [name, value] of Object.entries(uniforms)) {
      if (uniformSetters[name]) {
        uniformSetters[name](value);
      }
    }
    
    // Set textures
    let textureUnit = 0;
    for (const [name, texture] of Object.entries(textures || {})) {
      if (uniformSetters[name]) {
        uniformSetters[name](texture, textureUnit);
        textureUnit++;
      }
    }
    
    // Set attributes
    for (const [name, attr] of Object.entries(attributes)) {
      const location = gl.getAttribLocation(program, name);
      if (location !== -1) {
        gl.bindBuffer(gl.ARRAY_BUFFER, attr.buffer);
        gl.vertexAttribPointer(
          location,
          attr.size,
          attr.type || gl.FLOAT,
          attr.normalized || false,
          attr.stride || 0,
          attr.offset || 0
        );
        gl.enableVertexAttribArray(location);
      }
    }
    
    // Render
    if (attributes.indices) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, attributes.indices.buffer);
      gl.drawElements(
        attributes.mode || gl.TRIANGLES,
        attributes.count,
        attributes.indices.type || gl.UNSIGNED_SHORT,
        attributes.indices.offset || 0
      );
    } else {
      gl.drawArrays(
        attributes.mode || gl.TRIANGLES,
        attributes.offset || 0,
        attributes.count
      );
    }
  }
  
  // Return shader module
  return {
    program,
    parameters,
    uniformSetters,
    render,
    dispose() {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteProgram(program);
    }
  };
}