import os
import sys
import json
import logging
import tempfile
import subprocess
import numpy as np
import soundfile as sf
from typing import Dict, Any, List, Tuple, Optional, Union

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Julia script location
JULIA_SCRIPT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'julia', 'audio_processor.jl')

def check_julia_available() -> Dict[str, Any]:
    """
    Check if Julia is available and get version information.
    
    Returns:
        Dict with status information about Julia availability
    """
    try:
        # Check if Julia is installed
        result = subprocess.run(
            ['julia', '--version'],
            capture_output=True,
            text=True,
            check=False
        )
        
        if result.returncode == 0:
            # Extract version from stdout
            logger.info("Julia detected: {}".format(result.stdout.strip()))
            return {
                'available': True,
                'version': result.stdout.strip(),
                'script_path': JULIA_SCRIPT_PATH,
                'script_exists': os.path.exists(JULIA_SCRIPT_PATH)
            }
        else:
            logger.warning("Julia is not available: {}".format(result.stderr))
            return {
                'available': False,
                'error': result.stderr
            }
    
    except FileNotFoundError:
        logger.warning("Julia not found in PATH")
        return {
            'available': False,
            'error': 'Julia executable not found in PATH'
        }
    except Exception as e:
        logger.error(f"Error checking Julia availability: {str(e)}")
        return {
            'available': False,
            'error': str(e)
        }

def spectrum_decomposition(audio: np.ndarray, fs: int, num_components: int = 5, sensitivity: float = 0.7) -> Dict[str, Any]:
    """
    Decompose an audio signal into its spectral components using Julia's advanced decomposition algorithm.
    
    Args:
        audio: Audio signal as numpy array
        fs: Sample rate of the audio
        num_components: Maximum number of components to extract
        sensitivity: Sensitivity parameter (0-1) for detection threshold
        
    Returns:
        Dictionary containing the decomposed audio components and their metadata
    """
    if not os.path.exists(JULIA_SCRIPT_PATH):
        raise FileNotFoundError(f"Julia script not found at {JULIA_SCRIPT_PATH}")
    
    # Create a temporary file to store the audio data
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as temp_file:
        temp_path = temp_file.name
        
        # Save audio to temporary file
        sf.write(temp_path, audio, fs)
    
    # Create a temporary file for the result
    with tempfile.NamedTemporaryFile(suffix='.json', delete=False) as output_file:
        output_path = output_file.name
    
    try:
        # Call Julia script
        cmd = [
            'julia',
            '-e', f'include("{JULIA_SCRIPT_PATH}"); using .AudioProcessor; open("{output_path}", "w") do io; write(io, JSON.json(spectrum_decomposition(readwav("{temp_path}")[1], {fs}, {num_components}, {sensitivity}))); end'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Read the result from the output file
        with open(output_path, 'r') as f:
            components = json.load(f)
        
        return components
        
    except subprocess.CalledProcessError as e:
        logger.error(f"Julia script execution failed: {e}")
        if e.stderr:
            logger.error(f"Julia error: {e.stderr}")
        raise RuntimeError(f"Julia script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in spectrum_decomposition: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary files
        if os.path.exists(temp_path):
            os.unlink(temp_path)
        if os.path.exists(output_path):
            os.unlink(output_path)

def detect_distant_voices(audio: np.ndarray, fs: int, sensitivity: float = 0.7) -> np.ndarray:
    """
    Detect distant voice sources in audio using Julia's advanced spectral analysis.
    
    Args:
        audio: Audio signal as numpy array
        fs: Sample rate of the audio
        sensitivity: Sensitivity parameter (0-1) for detection threshold
        
    Returns:
        Boolean mask indicating frames containing distant voices
    """
    if not os.path.exists(JULIA_SCRIPT_PATH):
        raise FileNotFoundError(f"Julia script not found at {JULIA_SCRIPT_PATH}")
    
    # Create a temporary file to store the audio data
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as temp_file:
        temp_path = temp_file.name
        
        # Save audio to temporary file
        sf.write(temp_path, audio, fs)
    
    # Create a temporary file for the result
    with tempfile.NamedTemporaryFile(suffix='.txt', delete=False) as output_file:
        output_path = output_file.name
    
    try:
        # Call Julia script
        cmd = [
            'julia',
            '-e', f'include("{JULIA_SCRIPT_PATH}"); using .AudioProcessor; mask = detect_distant_voices(readwav("{temp_path}")[1], {fs}, {sensitivity}); open("{output_path}", "w") do io; writedlm(io, convert(Array{{Int}}, mask), ","); end'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Read the result from the output file
        voice_mask = np.loadtxt(output_path, delimiter=',', dtype=bool)
        
        return voice_mask
        
    except subprocess.CalledProcessError as e:
        logger.error(f"Julia script execution failed: {e}")
        if e.stderr:
            logger.error(f"Julia error: {e.stderr}")
        raise RuntimeError(f"Julia script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in detect_distant_voices: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary files
        if os.path.exists(temp_path):
            os.unlink(temp_path)
        if os.path.exists(output_path):
            os.unlink(output_path)

def enhance_audio(audio: np.ndarray, fs: int, voice_mask: np.ndarray, amplification: float = 2.0) -> np.ndarray:
    """
    Enhance voice components in audio using Julia's advanced audio enhancement algorithm.
    
    Args:
        audio: Audio signal as numpy array
        fs: Sample rate of the audio
        voice_mask: Boolean mask indicating voice frames
        amplification: Amplification factor for voice components
        
    Returns:
        Enhanced audio signal
    """
    if not os.path.exists(JULIA_SCRIPT_PATH):
        raise FileNotFoundError(f"Julia script not found at {JULIA_SCRIPT_PATH}")
    
    # Create temporary files
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as audio_file, \
         tempfile.NamedTemporaryFile(suffix='.txt', delete=False) as mask_file, \
         tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as output_file:
        
        audio_path = audio_file.name
        mask_path = mask_file.name
        output_path = output_file.name
        
        # Save audio to temporary file
        sf.write(audio_path, audio, fs)
        
        # Save voice mask to temporary file
        np.savetxt(mask_path, voice_mask.astype(int), fmt='%d', delimiter=',')
    
    try:
        # Call Julia script
        cmd = [
            'julia',
            '-e', f'include("{JULIA_SCRIPT_PATH}"); using .AudioProcessor; audio, sr = readwav("{audio_path}"); mask = convert(BitArray, vec(readdlm("{mask_path}", \'," Int))); enhanced = enhance_audio(audio, sr, mask, {amplification}); writewav("{output_path}", enhanced, sr)'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Read the enhanced audio
        enhanced_audio, _ = sf.read(output_path)
        
        return enhanced_audio
        
    except subprocess.CalledProcessError as e:
        logger.error(f"Julia script execution failed: {e}")
        if e.stderr:
            logger.error(f"Julia error: {e.stderr}")
        raise RuntimeError(f"Julia script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in enhance_audio: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary files
        for path in [audio_path, mask_path, output_path]:
            if os.path.exists(path):
                os.unlink(path)

def compute_spatial_coordinates(multi_channel_audio: np.ndarray, fs: int) -> List[Dict[str, Any]]:
    """
    Compute spatial coordinates of sound sources from multi-channel audio using Julia.
    
    Args:
        multi_channel_audio: Multi-channel audio data (samples x channels)
        fs: Sample rate of the audio
        
    Returns:
        List of dictionaries containing source coordinates
    """
    if not os.path.exists(JULIA_SCRIPT_PATH):
        raise FileNotFoundError(f"Julia script not found at {JULIA_SCRIPT_PATH}")
    
    # Ensure multi_channel_audio is in the right format (channels x samples)
    if len(multi_channel_audio.shape) == 1:
        # Single channel, cannot compute spatial coordinates
        raise ValueError("Multi-channel audio required for spatial coordinate computation")
    
    # Transpose if needed (samples x channels -> channels x samples)
    if multi_channel_audio.shape[1] < multi_channel_audio.shape[0]:
        multi_channel_audio = multi_channel_audio.T
    
    # Create temporary files
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as audio_file, \
         tempfile.NamedTemporaryFile(suffix='.json', delete=False) as output_file:
        
        audio_path = audio_file.name
        output_path = output_file.name
        
        # Save audio to temporary file
        sf.write(audio_path, multi_channel_audio.T, fs)  # Transpose back for saving
    
    try:
        # Call Julia script
        cmd = [
            'julia',
            '-e', f'include("{JULIA_SCRIPT_PATH}"); using .AudioProcessor; audio, sr = readwav("{audio_path}"); audio = permutedims(audio); coords = compute_spatial_coordinates(audio, sr); open("{output_path}", "w") do io; write(io, JSON.json(coords)); end'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Read the result from the output file
        with open(output_path, 'r') as f:
            coordinates = json.load(f)
        
        return coordinates
        
    except subprocess.CalledProcessError as e:
        logger.error(f"Julia script execution failed: {e}")
        if e.stderr:
            logger.error(f"Julia error: {e.stderr}")
        raise RuntimeError(f"Julia script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in compute_spatial_coordinates: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary files
        for path in [audio_path, output_path]:
            if os.path.exists(path):
                os.unlink(path)

# Main function for testing
if __name__ == "__main__":
    # Print Julia availability
    print(check_julia_available())
    
    # If Julia script exists, run a test with sample data
    if os.path.exists(JULIA_SCRIPT_PATH):
        test_audio = np.random.rand(44100)  # 1 second of random noise at 44.1kHz
        try:
            # Test spectrum decomposition
            print("Testing spectrum decomposition...")
            components = spectrum_decomposition(test_audio, 44100)
            print(f"Found {len(components.get('components', {}))} components")
            
            # Test voice detection
            print("Testing distant voice detection...")
            voice_mask = detect_distant_voices(test_audio, 44100)
            print(f"Voice detection result: {np.mean(voice_mask) * 100:.2f}% frames contain voice")
            
            # Test audio enhancement
            print("Testing audio enhancement...")
            enhanced = enhance_audio(test_audio, 44100, voice_mask)
            print(f"Enhanced audio shape: {enhanced.shape}")
            
        except Exception as e:
            print(f"Error during testing: {str(e)}")