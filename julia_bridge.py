import os
import subprocess
import tempfile
import json
import logging
import numpy as np
import soundfile as sf

# Set up logging
logger = logging.getLogger(__name__)

class JuliaAudioProcessor:
    """
    Bridge to the Julia audio processor implementation.
    Allows calling the Julia-based high-performance audio processing from Python.
    """
    
    def __init__(self):
        """Initialize the Julia audio processor bridge."""
        # Check if Julia is installed
        try:
            result = subprocess.run(
                ["julia", "--version"], 
                capture_output=True, 
                text=True, 
                check=True
            )
            logger.info(f"Julia detected: {result.stdout.strip()}")
            self.julia_available = True
        except (subprocess.SubprocessError, FileNotFoundError) as e:
            logger.warning(f"Julia not found or error checking version: {e}")
            self.julia_available = False
            
        # Path to Julia script
        self.julia_script = os.path.join("julia", "audio_processor.jl")
        
        # Check if script exists
        if not os.path.exists(self.julia_script):
            logger.warning(f"Julia audio processor script not found at {self.julia_script}")
            
    def is_available(self):
        """Check if Julia processing is available."""
        return self.julia_available and os.path.exists(self.julia_script)
        
    def decompose_spectrum(self, audio, sample_rate, max_components=12, 
                          sensitivity=0.95, mode="ENHANCED"):
        """
        Use Julia to perform military-grade audio spectrum decomposition.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate in Hz
            max_components: Maximum number of components (6-18)
            sensitivity: Sensitivity level (0.7-1.0)
            mode: Processing mode ("STANDARD", "ENHANCED", "MAXIMUM", "ULTRA")
            
        Returns:
            Dictionary with components, categories, and metadata
        """
        if not self.is_available():
            logger.error("Julia audio processor not available")
            raise RuntimeError("Julia audio processor not available")
            
        # Create temporary files
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as input_file, \
             tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as output_file:
            
            input_path = input_file.name
            output_path = output_file.name
            
            # Save audio to input file
            sf.write(input_path, audio, sample_rate)
            
            # Call Julia script
            cmd = [
                "julia", 
                self.julia_script,
                input_path,
                output_path,
                "--operation", "decompose",
                "--max-components", str(max_components),
                "--sensitivity", str(sensitivity),
                "--mode", mode
            ]
            
            try:
                # Execute Julia process
                result = subprocess.run(
                    cmd, 
                    capture_output=True, 
                    text=True, 
                    check=True
                )
                
                logger.info(f"Julia decompose_spectrum completed: {result.stdout}")
                
                # Load metadata file
                metadata_path = output_path.replace('.wav', '_metadata.json')
                with open(metadata_path, 'r') as f:
                    metadata = json.load(f)
                    
                # Load components
                components = {}
                component_categories = {}
                
                for name, path in metadata["component_files"].items():
                    # Load audio file
                    audio_data, _ = sf.read(path)
                    components[name] = audio_data
                    component_categories[name] = metadata["categories"][name]
                    
                # Clean up temporary files
                try:
                    os.unlink(input_path)
                    os.unlink(output_path)
                    os.unlink(metadata_path)
                    
                    # Delete component files
                    for path in metadata["component_files"].values():
                        if os.path.exists(path):
                            os.unlink(path)
                except Exception as e:
                    logger.warning(f"Error cleaning up temporary files: {e}")
                
                # Return results
                return {
                    "components": components,
                    "categories": component_categories,
                    "metadata": metadata["processing_metadata"]
                }
                
            except subprocess.SubprocessError as e:
                logger.error(f"Error running Julia script: {e}")
                if e.stderr:
                    logger.error(f"Julia error output: {e.stderr}")
                raise RuntimeError(f"Error in Julia processing: {e}")
            
    def isolate_distant_voice(self, audio, sample_rate, enhancement_level=3):
        """
        Use Julia to perform advanced distant voice isolation.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate in Hz
            enhancement_level: Enhancement level (1-5)
            
        Returns:
            Dictionary with isolated voice and metadata
        """
        if not self.is_available():
            logger.error("Julia audio processor not available")
            raise RuntimeError("Julia audio processor not available")
            
        # Create temporary files
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as input_file, \
             tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as output_file:
            
            input_path = input_file.name
            output_path = output_file.name
            
            # Save audio to input file
            sf.write(input_path, audio, sample_rate)
            
            # Call Julia script
            cmd = [
                "julia",
                self.julia_script,
                input_path,
                output_path,
                "--operation", "isolate_voice",
                "--enhancement-level", str(enhancement_level)
            ]
            
            try:
                # Execute Julia process
                result = subprocess.run(
                    cmd, 
                    capture_output=True, 
                    text=True, 
                    check=True
                )
                
                logger.info(f"Julia isolate_distant_voice completed: {result.stdout}")
                
                # Load output audio
                isolated_voice, _ = sf.read(output_path)
                
                # Clean up temporary files
                try:
                    os.unlink(input_path)
                    os.unlink(output_path)
                except Exception as e:
                    logger.warning(f"Error cleaning up temporary files: {e}")
                
                # Extract metadata from stdout
                processing_metadata = {
                    "enhancement_level": enhancement_level,
                    "algorithm_version": "julia-bridge-v1.0",
                }
                
                # Return results
                return {
                    "isolated_voice": isolated_voice,
                    "processing_metadata": processing_metadata
                }
                
            except subprocess.SubprocessError as e:
                logger.error(f"Error running Julia script: {e}")
                if e.stderr:
                    logger.error(f"Julia error output: {e.stderr}")
                raise RuntimeError(f"Error in Julia processing: {e}")
            
    def enhance_audio(self, audio, sample_rate, enhancement_type="voice", params=None):
        """
        Use Julia to enhance audio with professional-grade algorithms.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate in Hz
            enhancement_type: Type of enhancement ("voice", "clarity", "noise_reduction")
            params: Additional parameters specific to enhancement type
            
        Returns:
            Enhanced audio signal
        """
        if not self.is_available():
            logger.error("Julia audio processor not available")
            raise RuntimeError("Julia audio processor not available")
        
        if params is None:
            params = {}
            
        # Create temporary files
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as input_file, \
             tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as output_file:
            
            input_path = input_file.name
            output_path = output_file.name
            
            # Save audio to input file
            sf.write(input_path, audio, sample_rate)
            
            # Convert params to JSON
            params_json = json.dumps(params)
            
            # Call Julia script
            cmd = [
                "julia",
                self.julia_script,
                input_path,
                output_path,
                "--operation", "enhance",
                "--enhancement-type", enhancement_type,
                "--params", params_json
            ]
            
            try:
                # Execute Julia process
                result = subprocess.run(
                    cmd, 
                    capture_output=True, 
                    text=True, 
                    check=True
                )
                
                logger.info(f"Julia enhance_audio completed: {result.stdout}")
                
                # Load output audio
                enhanced_audio, _ = sf.read(output_path)
                
                # Clean up temporary files
                try:
                    os.unlink(input_path)
                    os.unlink(output_path)
                except Exception as e:
                    logger.warning(f"Error cleaning up temporary files: {e}")
                
                # Return enhanced audio
                return enhanced_audio
                
            except subprocess.SubprocessError as e:
                logger.error(f"Error running Julia script: {e}")
                if e.stderr:
                    logger.error(f"Julia error output: {e.stderr}")
                raise RuntimeError(f"Error in Julia processing: {e}")

# Create a singleton instance
julia_audio_processor = JuliaAudioProcessor()