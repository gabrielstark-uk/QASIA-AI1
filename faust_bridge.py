"""
Faust DSP language bridge for Audify AI

This module provides an interface for integrating Faust (Functional AUdio STream) 
DSP language capabilities with the Python-based audio processing system.

Faust is a functional programming language for sound synthesis and audio processing 
with a strong focus on the design of synthesizers, musical instruments, and audio effects.
"""

import os
import sys
import subprocess
import tempfile
import time
import logging
import re
import numpy as np
from pydub import AudioSegment
import json
import shutil

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class FaustBridge:
    """
    Bridge for Faust DSP language integration
    """
    def __init__(self):
        """
        Initialize the Faust bridge, checking for Faust installation
        and setting up execution environment
        """
        self.faust_installed = self._check_faust_installation()
        self.faust_path = self._get_faust_path()
        self.temp_dir = tempfile.gettempdir()
        
        if self.faust_installed:
            logger.info(f"Faust detected: {self.faust_path}")
            self.faust_version = self._get_faust_version()
            logger.info(f"Faust version: {self.faust_version}")
        else:
            logger.warning("Faust not found. Advanced DSP capabilities will be unavailable.")
            
    def _check_faust_installation(self):
        """
        Check if Faust is installed on the system
        """
        try:
            import shlex
            # Use shell=False and explicit command list for security
            process = subprocess.run(["faust", "-v"], 
                                   stdout=subprocess.PIPE, 
                                   stderr=subprocess.PIPE,
                                   text=True,
                                   timeout=2,
                                   shell=False)
            return process.returncode == 0
        except (subprocess.SubprocessError, FileNotFoundError):
            return False
            
    def _get_faust_path(self):
        """
        Get the path to the Faust executable
        """
        if not self.faust_installed:
            return None
            
        try:
            # Try to find faust in PATH
            process = subprocess.run(["which", "faust"], 
                                   stdout=subprocess.PIPE, 
                                   stderr=subprocess.PIPE,
                                   text=True)
            if process.returncode == 0:
                return process.stdout.strip()
        except subprocess.SubprocessError:
            pass
            
        # Default locations to check
        default_paths = [
            "/usr/bin/faust",
            "/usr/local/bin/faust",
            "/opt/homebrew/bin/faust",  # macOS with Homebrew
        ]
        
        for path in default_paths:
            if os.path.exists(path) and os.access(path, os.X_OK):
                return path
                
        return "faust"  # Fall back to PATH lookup
    
    def _get_faust_version(self):
        """
        Get the version of Faust
        """
        if not self.faust_installed:
            return None
            
        try:
            process = subprocess.run([self.faust_path, "-v"], 
                                   stdout=subprocess.PIPE, 
                                   stderr=subprocess.PIPE,
                                   text=True)
            if process.returncode == 0:
                # Parse version from output
                version_match = re.search(r'FAUST\s+Version\s+([\d\.]+)', 
                                         process.stdout + process.stderr)
                if version_match:
                    return version_match.group(1)
            return "Unknown"
        except subprocess.SubprocessError:
            return "Unknown"
            
    def compile_dsp(self, faust_code, output_format="cpp", additional_options=None):
        """
        Compile Faust DSP code to the specified output format
        
        Args:
            faust_code (str): The Faust DSP code to compile
            output_format (str): Output format (cpp, c, rust, wasm, etc.)
            additional_options (list): Additional compilation options
            
        Returns:
            tuple: (compiled_code, error_message) - Compiled code as string or None if compilation failed
        """
        if not self.faust_installed:
            logger.error("Faust is not installed. Cannot compile DSP code.")
            return None, "Faust is not installed"
            
        # Create a temporary file for the Faust code
        with tempfile.NamedTemporaryFile(suffix='.dsp', delete=False, mode='w') as dsp_file:
            dsp_file.write(faust_code)
            dsp_file_path = dsp_file.name
            
        # Create a temporary file for the output
        output_path = os.path.join(self.temp_dir, f"faust_output_{int(time.time())}.{output_format}")
        
        try:
            # Build the command
            cmd = [self.faust_path, "-lang", output_format, "-o", output_path]
            
            # Add additional options if provided
            if additional_options:
                cmd.extend(additional_options)
                
            cmd.append(dsp_file_path)
            
            # Execute the Faust compiler
            process = subprocess.run(cmd, 
                                   stdout=subprocess.PIPE, 
                                   stderr=subprocess.PIPE,
                                   text=True,
                                   timeout=30)
                                   
            if process.returncode != 0:
                logger.error(f"Faust compilation failed: {process.stderr}")
                return None, process.stderr
                
            # Read the compiled output
            with open(output_path, 'r') as out_file:
                compiled_code = out_file.read()
                
            return compiled_code, None
            
        except subprocess.TimeoutExpired:
            logger.error("Faust compilation timed out")
            return None, "Compilation timed out"
        except Exception as e:
            logger.error(f"Error compiling Faust code: {str(e)}")
            return None, str(e)
        finally:
            # Clean up temporary files
            for path in [dsp_file_path, output_path]:
                if os.path.exists(path):
                    try:
                        os.unlink(path)
                    except:
                        pass
                        
    def create_audio_processor(self, faust_code, name="processor"):
        """
        Create a standalone audio processor from Faust code
        
        Args:
            faust_code (str): The Faust DSP code
            name (str): Name for the processor
            
        Returns:
            str: Path to the compiled processor or None if compilation failed
        """
        if not self.faust_installed:
            logger.error("Faust is not installed. Cannot create audio processor.")
            return None
            
        # Create a temporary directory for the build
        build_dir = os.path.join(self.temp_dir, f"faust_build_{int(time.time())}")
        os.makedirs(build_dir, exist_ok=True)
        
        # Create a temporary file for the Faust code
        dsp_file_path = os.path.join(build_dir, f"{name}.dsp")
        with open(dsp_file_path, 'w') as dsp_file:
            dsp_file.write(faust_code)
            
        # Path for the compiled processor
        output_path = os.path.join(build_dir, name)
        
        try:
            # Build the command to create a standalone application
            cmd = [
                self.faust_path,
                "-a", "jack-qt.cpp",  # Use JACK audio architecture with Qt interface
                "-o", os.path.join(build_dir, f"{name}.cpp"),
                dsp_file_path
            ]
            
            # Execute the Faust compiler
            process = subprocess.run(cmd, 
                                   stdout=subprocess.PIPE, 
                                   stderr=subprocess.PIPE,
                                   text=True,
                                   cwd=build_dir,
                                   timeout=30)
                                   
            if process.returncode != 0:
                logger.error(f"Faust DSP compilation failed: {process.stderr}")
                return None
                
            # Compile the C++ code
            compile_cmd = [
                "g++", 
                "-O3",
                "-o", output_path,
                f"{name}.cpp",
                "`pkg-config --cflags --libs jack`",
                "-lpthread",
                "-lm"
            ]
            
            # Execute the C++ compiler
            compile_process = subprocess.run(" ".join(compile_cmd), 
                                          stdout=subprocess.PIPE, 
                                          stderr=subprocess.PIPE,
                                          text=True,
                                          cwd=build_dir,
                                          shell=True,
                                          timeout=60)
                                          
            if compile_process.returncode != 0:
                logger.error(f"C++ compilation failed: {compile_process.stderr}")
                return None
                
            # Make the processor executable
            os.chmod(output_path, 0o755)
            return output_path
            
        except subprocess.TimeoutExpired:
            logger.error("Processor compilation timed out")
            return None
        except Exception as e:
            logger.error(f"Error creating audio processor: {str(e)}")
            return None
            
    def apply_faust_processing(self, audio_array, sample_rate, faust_code):
        """
        Apply Faust DSP processing to an audio array
        
        Args:
            audio_array (numpy.ndarray): Audio data as a NumPy array
            sample_rate (int): Sample rate of the audio
            faust_code (str): Faust DSP code to process the audio
            
        Returns:
            tuple: (processed_audio_array, sample_rate) or None if processing failed
        """
        if not self.faust_installed:
            logger.error("Faust is not installed. Cannot process audio.")
            return None
            
        # Create a temporary directory for the processing
        temp_dir = os.path.join(self.temp_dir, f"faust_process_{int(time.time())}")
        os.makedirs(temp_dir, exist_ok=True)
        
        # Create input and output file paths
        input_path = os.path.join(temp_dir, "input.wav")
        output_path = os.path.join(temp_dir, "output.wav")
        
        # Save the input audio to a temporary WAV file
        # Convert to int16 for saving
        audio_int16 = (audio_array * 32767).astype(np.int16)
        temp_segment = AudioSegment(
            audio_int16.tobytes(),
            frame_rate=sample_rate,
            sample_width=2,
            channels=1 if len(audio_array.shape) == 1 else audio_array.shape[1]
        )
        temp_segment.export(input_path, format="wav")
        
        # Create the Faust DSP file
        dsp_file_path = os.path.join(temp_dir, "processor.dsp")
        with open(dsp_file_path, 'w') as dsp_file:
            dsp_file.write(faust_code)
            
        try:
            # Modify the Faust code to include file I/O if not already present
            if "process" in faust_code and not ("fdelayline" in faust_code.lower() or "rdtable" in faust_code.lower()):
                # Compile for command-line audio processing
                cmd = [
                    self.faust_path,
                    "-inj", "1",  # Inject meta information
                    "-a", "sndfile.cpp",  # Use sndfile architecture for file processing
                    "-i", input_path,
                    "-o", output_path,
                    dsp_file_path
                ]
                
                # Execute the Faust processor
                process = subprocess.run(cmd, 
                                       stdout=subprocess.PIPE, 
                                       stderr=subprocess.PIPE,
                                       text=True,
                                       timeout=60)
                                       
                if process.returncode != 0:
                    logger.error(f"Faust processing failed: {process.stderr}")
                    return None
            else:
                # More complex processing, compile and execute separately
                compiler_output = os.path.join(temp_dir, "processor")
                
                # Compile the Faust code
                compile_cmd = [
                    self.faust_path,
                    "-a", "sndfile.cpp",
                    "-o", f"{compiler_output}.cpp",
                    dsp_file_path
                ]
                
                compile_process = subprocess.run(compile_cmd, 
                                              stdout=subprocess.PIPE, 
                                              stderr=subprocess.PIPE,
                                              text=True,
                                              cwd=temp_dir,
                                              timeout=30)
                                              
                if compile_process.returncode != 0:
                    logger.error(f"Faust compilation failed: {compile_process.stderr}")
                    return None
                    
                # Compile the C++ code
                cpp_cmd = [
                    "g++", 
                    "-O3",
                    "-o", compiler_output,
                    f"{compiler_output}.cpp",
                    "-lsndfile",
                    "-lpthread",
                    "-lm"
                ]
                
                cpp_process = subprocess.run(" ".join(cpp_cmd), 
                                          stdout=subprocess.PIPE, 
                                          stderr=subprocess.PIPE,
                                          text=True,
                                          cwd=temp_dir,
                                          shell=True,
                                          timeout=60)
                                          
                if cpp_process.returncode != 0:
                    logger.error(f"C++ compilation failed: {cpp_process.stderr}")
                    return None
                    
                # Execute the processor
                os.chmod(compiler_output, 0o755)
                execute_cmd = [
                    compiler_output,
                    input_path,
                    output_path
                ]
                
                execute_process = subprocess.run(execute_cmd, 
                                              stdout=subprocess.PIPE, 
                                              stderr=subprocess.PIPE,
                                              text=True,
                                              cwd=temp_dir,
                                              timeout=60)
                                              
                if execute_process.returncode != 0:
                    logger.error(f"Processor execution failed: {execute_process.stderr}")
                    return None
                
            # Check if output file was created
            if not os.path.exists(output_path):
                logger.error(f"Faust output file not created: {output_path}")
                return None
                
            # Load the processed audio
            audio = AudioSegment.from_wav(output_path)
            processed_array = np.array(audio.get_array_of_samples())
            
            # Convert to float32 normalized between -1 and 1
            if audio.sample_width == 2:  # 16-bit audio
                processed_array = processed_array.astype(np.float32) / 32768.0
            else:  # Assume 32-bit audio
                processed_array = processed_array.astype(np.float32) / 2147483648.0
                
            return (processed_array, audio.frame_rate)
            
        except subprocess.TimeoutExpired:
            logger.error("Faust processing timed out")
            return None
        except Exception as e:
            logger.error(f"Error processing audio with Faust: {str(e)}")
            return None
        finally:
            # Clean up temporary directory
            try:
                shutil.rmtree(temp_dir)
            except:
                logger.warning(f"Failed to clean up temporary directory: {temp_dir}")
                
    def get_faust_examples(self):
        """
        Return a dictionary of example Faust DSP code snippets
        
        Returns:
            dict: Dictionary of Faust examples by category
        """
        examples = {
            "basic_dsp": {
                "simple_gain": """
// Simple gain control
gain = hslider("gain", 0.5, 0, 1, 0.01);
process = *(gain);
                """,
                "stereo_pan": """
// Stereo panner
pan = hslider("pan", 0.5, 0, 1, 0.01);
process = _ <: *(1-pan), *(pan);
                """
            },
            "filters": {
                "low_pass": """
// Low-pass filter
cutoff = hslider("cutoff", 1000, 20, 20000, 1);
process = fi.lowpass(3, cutoff);
                """,
                "high_pass": """
// High-pass filter
cutoff = hslider("cutoff", 1000, 20, 20000, 1);
process = fi.highpass(3, cutoff);
                """,
                "band_pass": """
// Band-pass filter
freq = hslider("freq", 1000, 20, 20000, 1);
q = hslider("q", 1, 0.1, 100, 0.1);
process = fi.bandpass(3, freq, q);
                """
            },
            "voice_processing": {
                "voice_enhancer": """
// Voice enhancer
import("stdfaust.lib");

// Parameters
gain = hslider("gain", 0.5, 0, 1, 0.01);
lowShelf_freq = hslider("low_shelf_freq", 200, 20, 1000, 1);
lowShelf_gain = hslider("low_shelf_gain", 0, -20, 20, 0.1);
hiShelf_freq = hslider("high_shelf_freq", 6000, 1000, 20000, 1);
hiShelf_gain = hslider("high_shelf_gain", 3, -20, 20, 0.1);
compThreshold = hslider("comp_threshold", -20, -60, 0, 0.1);
compRatio = hslider("comp_ratio", 4, 1, 20, 0.1);
compAttack = hslider("comp_attack", 0.005, 0.001, 0.5, 0.001);
compRelease = hslider("comp_release", 0.2, 0.01, 2, 0.01);

// Voice enhancer process
process = _ : 
    *(gain) : 
    fi.low_shelf(lowShelf_gain, lowShelf_freq) : 
    fi.high_shelf(hiShelf_gain, hiShelf_freq) : 
    co.compressor_mono(compThreshold, compRatio, compAttack, compRelease);
                """
            },
            "effects": {
                "echo": """
// Echo effect
import("stdfaust.lib");

delay = hslider("delay_time", 0.3, 0.05, 1, 0.01);
feedback = hslider("feedback", 0.5, 0, 0.95, 0.01);
wet = hslider("wet_mix", 0.5, 0, 1, 0.01);

echo = + ~ (de.delay(44100, int(delay * 44100)) * feedback);
process = _ <: _, (echo * wet) :> _;
                """,
                "chorus": """
// Chorus effect
import("stdfaust.lib");

depth = hslider("depth", 0.005, 0, 0.1, 0.001);
rate = hslider("rate", 0.5, 0, 10, 0.01);
wet = hslider("wet_mix", 0.5, 0, 1, 0.01);

lfo(f) = os.osc(f) * depth * 0.5 + 0.005;
chorus = ef.chorus(2, rate, depth, 0, 0.5);
process = _ <: _, (chorus * wet) :> _;
                """
            }
        }
        
        return examples
            
if __name__ == "__main__":
    # Test the Faust bridge
    bridge = FaustBridge()
    
    if bridge.faust_installed:
        # Test simple compilation
        print("Testing Faust compilation...")
        test_code = """
        // Simple gain control
        gain = hslider("gain", 0.5, 0, 1, 0.01);
        process = *(gain);
        """
        
        compiled, error = bridge.compile_dsp(test_code, output_format="cpp")
        if compiled:
            print("Successfully compiled Faust code")
        else:
            print(f"Compilation failed: {error}")
    else:
        print("Faust not installed. Tests skipped.")