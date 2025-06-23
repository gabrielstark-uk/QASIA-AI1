"""
ChucK programming language bridge for Audify AI
This module provides an interface for integrating ChucK audio programming language 
capabilities with the Python-based audio processing system.

ChucK is a strongly-timed audio programming language designed for real-time synthesis, 
composition, and performance.
"""

import os
import sys
import subprocess
import tempfile
import time
import logging
from threading import Thread
import re
import random
import numpy as np
from pydub import AudioSegment
import json

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ChuckBridge:
    """
    Bridge for ChucK audio programming language integration
    """
    def __init__(self):
        """
        Initialize the ChucK bridge, checking for Chuck installation
        and setting up execution environment
        """
        self.chuck_installed = self._check_chuck_installation()
        self.chuck_path = self._get_chuck_path()
        self.temp_dir = tempfile.gettempdir()
        
        if self.chuck_installed:
            logger.info(f"ChucK detected: {self.chuck_path}")
        else:
            logger.warning("ChucK not found. Some audio synthesis features will be unavailable.")
            
        # Dictionary of running ChucK processes
        self.running_processes = {}
        
    def _check_chuck_installation(self):
        """
        Check if ChucK is installed on the system
        """
        try:
            # Secure subprocess call with explicit arguments
            process = subprocess.run(["chuck", "--version"], 
                                   stdout=subprocess.PIPE, 
                                   stderr=subprocess.PIPE,
                                   text=True,
                                   timeout=2,
                                   shell=False)
            return process.returncode == 0
        except (subprocess.SubprocessError, FileNotFoundError):
            return False
            
    def _get_chuck_path(self):
        """
        Get the path to the ChucK executable
        """
        if not self.chuck_installed:
            return None
            
        try:
            # Try to find chuck in PATH - secure subprocess call
            process = subprocess.run(["which", "chuck"], 
                                   stdout=subprocess.PIPE, 
                                   stderr=subprocess.PIPE,
                                   text=True,
                                   shell=False,
                                   timeout=5)
            if process.returncode == 0:
                return process.stdout.strip()
        except subprocess.SubprocessError:
            pass
            
        # Default locations to check
        default_paths = [
            "/usr/bin/chuck",
            "/usr/local/bin/chuck",
            "/opt/homebrew/bin/chuck",  # macOS with Homebrew
        ]
        
        for path in default_paths:
            if os.path.exists(path) and os.access(path, os.X_OK):
                return path
                
        return "chuck"  # Fall back to PATH lookup
    
    def generate_audio(self, chuck_code, duration=5.0, output_file=None):
        """
        Generate audio using ChucK code
        
        Args:
            chuck_code (str): The ChucK code to execute
            duration (float): Duration of the audio in seconds
            output_file (str, optional): Output file path. If None, a temporary file is used.
            
        Returns:
            tuple: (audio_array, sample_rate, temp_path) or None if generation failed
        """
        if not self.chuck_installed:
            logger.error("ChucK is not installed. Cannot generate audio.")
            return None
            
        # Create a temporary file for the ChucK code
        with tempfile.NamedTemporaryFile(suffix='.ck', delete=False, mode='w') as ck_file:
            ck_file.write(chuck_code)
            ck_file_path = ck_file.name
            
        # Create output file path if not provided
        if output_file is None:
            output_file = os.path.join(self.temp_dir, f"chuck_output_{int(time.time())}.wav")
            
        # Add recording to the ChucK code if not already present
        if "dac" in chuck_code and "WvOut" not in chuck_code:
            # Create a temporary file for the recording wrapper
            with tempfile.NamedTemporaryFile(suffix='.ck', delete=False, mode='w') as rec_file:
                recording_code = f"""
// Original ChucK code
{chuck_code}

// Recording setup
WvOut recorder => blackhole;
"{output_file}" => recorder.wavFilename;

// Let the original code run for the specified duration
{duration}::second => now;

// Close the output file
recorder.closeFile();
"""
                rec_file.write(recording_code)
                rec_file_path = rec_file.name
        else:
            rec_file_path = ck_file_path
            
        try:
            # Execute the ChucK code - filter out None values
            cmd = [path for path in [self.chuck_path, rec_file_path] if path is not None]
            if not cmd or len(cmd) < 2:
                logger.error("Invalid ChucK command - missing executable or file path")
                return None
                
            timeout = max(10, duration + 5) if duration else 15  # Ensure timeout is defined
            process = subprocess.run(cmd, 
                                    stdout=subprocess.PIPE, 
                                    stderr=subprocess.PIPE,
                                    text=True,
                                    shell=False,
                                    timeout=timeout)
                                    
            if process.returncode != 0:
                logger.error(f"ChucK execution failed: {process.stderr}")
                return None
                
            # Check if output file was created
            if not os.path.exists(output_file):
                logger.error(f"ChucK output file not created: {output_file}")
                return None
                
            # Load the generated audio
            audio = AudioSegment.from_wav(output_file)
            audio_array = np.array(audio.get_array_of_samples())
            
            # Convert to float32 normalized between -1 and 1
            if audio.sample_width == 2:  # 16-bit audio
                audio_array = audio_array.astype(np.float32) / 32768.0
            else:  # Assume 32-bit audio
                audio_array = audio_array.astype(np.float32) / 2147483648.0
                
            return (audio_array, audio.frame_rate, output_file)
            
        except subprocess.TimeoutExpired:
            logger.error(f"ChucK execution timed out after {duration + 5} seconds")
            return None
        except Exception as e:
            logger.error(f"Error generating audio with ChucK: {str(e)}")
            return None
        finally:
            # Clean up temporary files
            if os.path.exists(ck_file_path):
                os.unlink(ck_file_path)
            if rec_file_path != ck_file_path and os.path.exists(rec_file_path):
                os.unlink(rec_file_path)
                
    def run_realtime(self, chuck_code, process_id=None):
        """
        Run ChucK code in real-time mode
        
        Args:
            chuck_code (str): The ChucK code to execute
            process_id (str, optional): ID for the process. If None, a random ID is generated.
            
        Returns:
            str: Process ID if successful, None otherwise
        """
        if not self.chuck_installed:
            logger.error("ChucK is not installed. Cannot run real-time processing.")
            return None
            
        # Generate a process ID if not provided
        if process_id is None:
            process_id = f"chuck_{random.randint(1000, 9999)}"
            
        # Create a temporary file for the ChucK code
        with tempfile.NamedTemporaryFile(suffix='.ck', delete=False, mode='w') as ck_file:
            ck_file.write(chuck_code)
            ck_file_path = ck_file.name
            
        try:
            # Start the ChucK process - filter out None values
            cmd = [path for path in [self.chuck_path, ck_file_path] if path is not None]
            if not cmd or len(cmd) < 2:
                logger.error("Invalid ChucK command - missing executable or file path")
                return None
                
            process = subprocess.Popen(cmd, 
                                     stdout=subprocess.PIPE, 
                                     stderr=subprocess.PIPE,
                                     text=True,
                                     shell=False)
                                     
            # Store the process and file path for later cleanup
            self.running_processes[process_id] = {
                'process': process,
                'file_path': ck_file_path
            }
            
            return process_id
            
        except Exception as e:
            logger.error(f"Error starting ChucK process: {str(e)}")
            if os.path.exists(ck_file_path):
                os.unlink(ck_file_path)
            return None
            
    def stop_realtime(self, process_id):
        """
        Stop a running ChucK process
        
        Args:
            process_id (str): The process ID to stop
            
        Returns:
            bool: True if successful, False otherwise
        """
        if process_id not in self.running_processes:
            logger.warning(f"Process ID {process_id} not found")
            return False
            
        try:
            process_info = self.running_processes[process_id]
            process = process_info['process']
            
            # Terminate the process
            process.terminate()
            process.wait(timeout=2)
            
            # Clean up the temporary file
            if os.path.exists(process_info['file_path']):
                os.unlink(process_info['file_path'])
                
            # Remove from the dictionary
            del self.running_processes[process_id]
            
            return True
            
        except Exception as e:
            logger.error(f"Error stopping ChucK process: {str(e)}")
            return False
            
    def apply_chuck_processing(self, audio_array, sample_rate, chuck_code):
        """
        Apply ChucK processing to an audio array
        
        Args:
            audio_array (numpy.ndarray): Audio data as a NumPy array
            sample_rate (int): Sample rate of the audio
            chuck_code (str): ChucK code to process the audio
            
        Returns:
            tuple: (processed_audio_array, sample_rate) or None if processing failed
        """
        if not self.chuck_installed:
            logger.error("ChucK is not installed. Cannot process audio.")
            return None
            
        # Set timeout early for all code paths
        duration = len(audio_array) / sample_rate
        timeout = max(10, duration * 2)
        
        # Create temporary files for input and output
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as in_file:
            input_path = in_file.name
            
        output_path = os.path.join(self.temp_dir, f"chuck_processed_{int(time.time())}.wav")
        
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
        
        # Create ChucK code for processing
        with tempfile.NamedTemporaryFile(suffix='.ck', delete=False, mode='w') as ck_file:
            # Add input/output file handling if not already in the code
            if "SndBuf" not in chuck_code or "WvOut" not in chuck_code:
                process_code = f"""
// Input file
SndBuf input => blackhole;
"{input_path}" => input.read;

// Custom processing
{chuck_code}

// Output file
WvOut output => blackhole;
"{output_path}" => output.wavFilename;

// Process the entire file
input.samples()::samp => now;

// Close the output file
output.closeFile();
"""
                ck_file.write(process_code)
            else:
                ck_file.write(chuck_code)
                
            ck_file_path = ck_file.name
            
        try:
            # Execute the ChucK code - filter out None values
            cmd = [path for path in [self.chuck_path, ck_file_path] if path is not None]
            if not cmd or len(cmd) < 2:
                logger.error("Invalid ChucK command - missing executable or file path")
                return None
                
            duration = len(audio_array) / sample_rate  # Estimate duration in seconds
            timeout = max(10, duration * 2)  # Allow extra time for processing
            
            process = subprocess.run(cmd, 
                                    stdout=subprocess.PIPE, 
                                    stderr=subprocess.PIPE,
                                    text=True,
                                    shell=False,
                                    timeout=timeout)
                                    
            if process.returncode != 0:
                logger.error(f"ChucK processing failed: {process.stderr}")
                return None
                
            # Check if output file was created
            if not os.path.exists(output_path):
                logger.error(f"ChucK output file not created: {output_path}")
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
            logger.error(f"ChucK processing timed out after {timeout} seconds")
            return None
        except Exception as e:
            logger.error(f"Error processing audio with ChucK: {str(e)}")
            return None
        finally:
            # Clean up temporary files
            for path in [input_path, output_path, ck_file_path]:
                if os.path.exists(path):
                    try:
                        os.unlink(path)
                    except:
                        pass
                        
    def get_chuck_examples(self):
        """
        Return a dictionary of example ChucK code snippets
        
        Returns:
            dict: Dictionary of ChucK examples by category
        """
        examples = {
            "basic_synthesis": {
                "sine_wave": """
// Basic sine wave synthesis
SinOsc s => dac;
0.5 => s.gain;
220 => s.freq;
2::second => now;
                """,
                "square_wave": """
// Square wave with frequency sweep
SqrOsc s => dac;
0.3 => s.gain;
for (100 => int i; i < 2000; i += 10) {
    i => s.freq;
    10::ms => now;
}
                """
            },
            "effects": {
                "echo": """
// Echo effect
SinOsc s => Echo e => dac;
0.4 => s.gain;
440 => s.freq;

// Set echo parameters
250::ms => e.delay;
0.5 => e.mix;
0.7 => e.gain;
e => e; // Feedback loop

2::second => now;
                """,
                "reverb": """
// Reverb effect
SinOsc s => JCRev r => dac;
0.3 => s.gain;
330 => s.freq;
0.8 => r.mix;

3::second => now;
                """
            },
            "voice_processing": {
                "voice_filter": """
// Voice filtering example
// For actual application, replace adc with SndBuf loaded from file
adc => BPF filter => dac;
0.8 => filter.gain;
800 => filter.freq;
0.2 => filter.Q;
2::second => now;
                """
            }
        }
        
        return examples
                        
    def cleanup(self):
        """
        Clean up all running processes and temporary files
        """
        for process_id in list(self.running_processes.keys()):
            self.stop_realtime(process_id)
            

if __name__ == "__main__":
    # Test the ChucK bridge
    bridge = ChuckBridge()
    
    if bridge.chuck_installed:
        # Test simple audio generation
        print("Testing ChucK audio generation...")
        test_code = """
        SinOsc s => dac;
        0.5 => s.gain;
        
        // Play a simple melody
        [60, 62, 64, 65, 67, 69, 71, 72] @=> int notes[];
        
        for(0 => int i; i < notes.size(); i++) {
            Std.mtof(notes[i]) => s.freq;
            0.2::second => now;
        }
        """
        
        result = bridge.generate_audio(test_code, duration=2.0)
        if result:
            print(f"Successfully generated audio: {result[2]}")
            
        # Cleanup
        bridge.cleanup()
    else:
        print("ChucK not installed. Tests skipped.")