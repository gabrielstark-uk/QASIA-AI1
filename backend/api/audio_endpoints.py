import os
import base64
import logging
import numpy as np
from flask import Blueprint, request, jsonify, send_file
import soundfile as sf
import tempfile
from io import BytesIO
import json
import time
import sys

# Add the root directory to the path so we can import our modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

# Import required classes from main modules
from audio_splitter import AudioSplitter, AudioComponentCategory
from voice_detector import VoiceDetector
from audio_processor import AudioProcessor
from audio_converter import AudioConverter
from security_fixes import safe_float_conversion

# Set up logging
logger = logging.getLogger(__name__)

# Create instances of required classes
audio_splitter = AudioSplitter()
voice_detector = VoiceDetector()
audio_processor = AudioProcessor()

# Create the audio blueprint
audio_bp = Blueprint('audio_api', __name__)

# Create audio directory
@audio_bp.route('/api/create-audio-directory', methods=['POST'])
def create_audio_directory():
    """Create the audio directory for static audio files."""
    try:
        # Create audio directory in the public folder
        audio_dir = os.path.join('frontend', 'react', 'public', 'audio')
        os.makedirs(audio_dir, exist_ok=True)
        logger.info(f"Created or verified audio directory at {audio_dir}")
        return jsonify({"success": True, "message": "Audio directory created successfully"}), 200
    except Exception as e:
        logger.error(f"Error creating audio directory: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@audio_bp.route('/api/create-audio-file', methods=['POST'])
def create_audio_file():
    """Create an audio file for the application."""
    try:
        data = request.json
        if not data or 'name' not in data or 'type' not in data:
            return jsonify({"success": False, "error": "Missing required parameters (name, type)"}), 400
        
        file_name = data['name']
        sound_type = data['type']
        
        # Create path to sound file
        audio_dir = os.path.join('frontend', 'react', 'public', 'audio')
        file_path = os.path.join(audio_dir, file_name)
        
        # Check if file already exists
        if os.path.exists(file_path):
            logger.info(f"Audio file {file_name} already exists")
            return jsonify({"success": True, "message": "Audio file already exists"}), 200
        
        # Generate appropriate audio based on type
        sample_rate = 44100  # Standard sample rate
        duration = 1.0  # 1 second of audio by default
        
        # Create audio based on type
        if sound_type == 'notification':
            # Quick ascending beep sound
            t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
            frequency = np.linspace(440, 880, len(t))
            waveform = 0.5 * np.sin(2 * np.pi * frequency * t)
            # Apply fade out
            fade_out = np.linspace(1.0, 0, int(0.2 * sample_rate))
            waveform[-len(fade_out):] *= fade_out
            
        elif sound_type == 'alert':
            # Alternating high-low alert sound
            t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
            # Create pulses at 4Hz
            pulse_freq = 4
            pulses = np.sin(2 * np.pi * pulse_freq * t) > 0
            # High frequency when pulse is high, low when pulse is low
            freq = np.where(pulses, 880, 440)
            waveform = 0.5 * np.sin(2 * np.pi * freq * t)
            
        elif sound_type == 'transmitter':
            # Digital sci-fi detection sound
            t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
            # Base frequency sweep
            base_freq = np.linspace(300, 1200, len(t))
            # Add some noise
            noise = 0.1 * np.random.rand(len(t))
            # Create waveform
            waveform = 0.4 * np.sin(2 * np.pi * base_freq * t) + noise
            # Add some digital artifacts
            for i in range(5):
                idx = int(np.random.rand() * len(t))
                window = int(0.05 * sample_rate)  # 50ms window
                if idx + window < len(t):
                    waveform[idx:idx+window] = 0
            
        elif sound_type == 'ambient':
            # Longer ambient background
            duration = 10.0  # 10 seconds for ambient
            t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
            # Low frequency base
            base = 0.2 * np.sin(2 * np.pi * 60 * t)
            # Mid-range texture
            mid = 0.05 * np.sin(2 * np.pi * 240 * t)
            # High frequency texture
            high = 0.02 * np.sin(2 * np.pi * 480 * t)
            # Some noise
            noise = 0.02 * np.random.rand(len(t))
            # Combine
            waveform = base + mid + high + noise
            
        elif sound_type == 'intercom':
            # Short beep
            t = np.linspace(0, 0.2, int(sample_rate * 0.2), endpoint=False)  # 200ms
            beep = 0.5 * np.sin(2 * np.pi * 1000 * t)
            # Silent period
            silence = np.zeros(int(sample_rate * 0.1))  # 100ms
            # Second beep
            t2 = np.linspace(0, 0.2, int(sample_rate * 0.2), endpoint=False)
            beep2 = 0.5 * np.sin(2 * np.pi * 1200 * t2)
            # Combine
            waveform = np.concatenate([beep, silence, beep2])
        
        else:
            # Default simple beep
            t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
            waveform = 0.5 * np.sin(2 * np.pi * 440 * t)
        
        # Apply fade-in and fade-out to avoid clicks
        if len(waveform) > sample_rate * 0.05:  # Apply only if longer than 50ms
            fade_samples = int(sample_rate * 0.02)  # 20ms fade
            fade_in = np.linspace(0, 1.0, fade_samples)
            fade_out = np.linspace(1.0, 0, fade_samples)
            waveform[:fade_samples] *= fade_in
            waveform[-fade_samples:] *= fade_out
        
        # Write audio file
        sf.write(file_path, waveform, sample_rate)
        logger.info(f"Created audio file {file_name}")
        
        return jsonify({
            "success": True,
            "message": f"Audio file {file_name} created successfully",
            "path": f"/audio/{file_name}"
        }), 200
        
    except Exception as e:
        logger.error(f"Error creating audio file: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@audio_bp.route('/api/audio/military-grade-decomposition', methods=['POST'])
def military_grade_decomposition():
    """Perform military-grade audio spectrum decomposition on uploaded audio."""
    try:
        if 'file' not in request.files:
            return jsonify({"error": "No file part"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"error": "No selected file"}), 400
        
        # Get parameters
        max_components = int(request.form.get('max_components', 12))
        sensitivity = safe_float_conversion(request.form.get('sensitivity', ''), 0.95)
        detection_mode = request.form.get('detection_mode', "enhanced")
        
        # Create audio converter to support all formats
        audio_converter = AudioConverter()
        
        # Get file extension
        file_extension = os.path.splitext(file.filename)[1][1:].lower()
        
        # Check if the format is supported
        if file_extension not in audio_converter.get_supported_formats():
            return jsonify({"error": f"Unsupported file format: {file_extension}. Supported formats: {', '.join(audio_converter.get_supported_formats())}"}), 400
            
        # Convert the uploaded file to WAV format using the AudioConverter
        with tempfile.NamedTemporaryFile(suffix=f'.{file_extension}', delete=False) as temp_input:
            file.save(temp_input.name)
            temp_input_path = temp_input.name
            
        # Convert to WAV format for processing
        try:
            audio, sample_rate, temp_path = audio_converter.convert_to_wav_from_path(temp_input_path)
            # Remove the temporary input file
            if os.path.exists(temp_input_path):
                os.unlink(temp_input_path)
        except Exception as e:
            # Clean up if conversion fails
            if os.path.exists(temp_input_path):
                os.unlink(temp_input_path)
            return jsonify({"error": f"Error converting audio file: {str(e)}"}), 400
        
        # Run military-grade decomposition
        logger.info(f"Running military-grade decomposition with {max_components} components, {sensitivity} sensitivity, {detection_mode} mode")
        result = audio_splitter.military_grade_spectrum_decomposition(
            audio, 
            sample_rate,
            max_components=max_components,
            sensitivity=sensitivity,
            detection_mode=detection_mode
        )
        
        # Create temporary directory for component files
        temp_dir = tempfile.mkdtemp()
        component_files = {}
        categories = {}
        
        # Save each component as a separate file
        for name, audio_data in result["components"].items():
            component_path = os.path.join(temp_dir, f"{name}.wav")
            sf.write(component_path, audio_data, sample_rate)
            component_files[name] = component_path
            
            # Convert enum to string
            if name in result["categories"]:
                category_enum = result["categories"][name]
                categories[name] = category_enum.name
        
        # Prepare response
        response = {
            "success": True,
            "processing_time": result["metadata"]["processing_time"],
            "component_count": result["metadata"]["component_count"],
            "detection_mode": result["metadata"]["detection_mode"],
            "categories": categories,
            "components": component_files,
            "sample_rate": sample_rate
        }
        
        # Clean up the temporary input file
        os.unlink(temp_path)
        
        return jsonify(response), 200
        
    except Exception as e:
        logger.error(f"Error in military-grade decomposition: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@audio_bp.route('/api/audio/distant-voice-isolation', methods=['POST'])
def distant_voice_isolation():
    """
    Apply advanced distant voice isolation with military-grade algorithms.
    Extracts human voices from recordings with exceptional clarity, even when
    the voices are extremely distant or in high-noise environments.
    """
    try:
        if 'file' not in request.files:
            return jsonify({"error": "No file part"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"error": "No selected file"}), 400
        
        # Get enhancement level (1-5)
        enhancement_level = int(request.form.get('enhancement_level', 3))
        # Ensure it's within range
        enhancement_level = max(1, min(5, enhancement_level))
        
        # Create audio converter to support all formats
        audio_converter = AudioConverter()
        
        # Get file extension
        file_extension = os.path.splitext(file.filename)[1][1:].lower()
        
        # Check if the format is supported
        if file_extension not in audio_converter.get_supported_formats():
            return jsonify({"error": f"Unsupported file format: {file_extension}. Supported formats: {', '.join(audio_converter.get_supported_formats())}"}), 400
            
        # Convert the uploaded file to WAV format using the AudioConverter
        with tempfile.NamedTemporaryFile(suffix=f'.{file_extension}', delete=False) as temp_input:
            file.save(temp_input.name)
            temp_input_path = temp_input.name
            
        # Convert to WAV format for processing
        try:
            audio, sample_rate, temp_path = audio_converter.convert_to_wav_from_path(temp_input_path)
            # Remove the temporary input file
            if os.path.exists(temp_input_path):
                os.unlink(temp_input_path)
        except Exception as e:
            # Clean up if conversion fails
            if os.path.exists(temp_input_path):
                os.unlink(temp_input_path)
            return jsonify({"error": f"Error converting audio file: {str(e)}"}), 400
        
        # Apply advanced distant voice isolation
        logger.info(f"Running advanced distant voice isolation with enhancement level {enhancement_level}")
        result = audio_splitter.advanced_distant_voice_isolation(
            audio, 
            sample_rate,
            enhancement_level=enhancement_level
        )
        
        # Save isolated voice to a temp file
        isolated_voice_path = tempfile.mktemp(suffix='.wav')
        sf.write(isolated_voice_path, result["isolated_voice"], sample_rate)
        
        # Prepare response
        response = {
            "success": True,
            "enhancement_level": enhancement_level,
            "algorithm_version": result["processing_metadata"]["algorithm_version"],
            "voice_components_found": result["processing_metadata"]["voice_components_found"],
            "isolated_voice_file": isolated_voice_path
        }
        
        # Clean up the temporary input file
        os.unlink(temp_path)
        
        return jsonify(response), 200
        
    except Exception as e:
        logger.error(f"Error in distant voice isolation: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@audio_bp.route('/api/audio/component-categories', methods=['GET'])
def get_component_categories():
    """
    Get the list of available audio component categories for classification.
    """
    try:
        # Convert enum to dictionary of name/value pairs
        categories = {category.name: category.value for category in AudioComponentCategory}
        
        return jsonify({
            "success": True,
            "categories": categories
        }), 200
    
    except Exception as e:
        logger.error(f"Error getting component categories: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@audio_bp.route('/api/audio/generate', methods=['POST'])
def generate_audio():
    """Generate custom audio based on parameters."""
    try:
        data = request.json
        if not data:
            return jsonify({"success": False, "error": "Missing required parameters"}), 400
        
        # Extract parameters
        duration = data.get('duration', 1.0)
        frequency = data.get('frequency', 440)
        waveform_type = data.get('waveform', 'sine')
        
        # Limit duration for safety
        if duration > 10.0:
            duration = 10.0
        
        # Generate audio
        sample_rate = 44100
        t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
        
        # Create waveform based on type
        if waveform_type == 'sine':
            audio = 0.5 * np.sin(2 * np.pi * frequency * t)
        elif waveform_type == 'square':
            audio = 0.5 * np.sign(np.sin(2 * np.pi * frequency * t))
        elif waveform_type == 'sawtooth':
            audio = 0.5 * ((t * frequency) % 1.0 * 2 - 1)
        elif waveform_type == 'noise':
            audio = 0.5 * np.random.rand(len(t)) * 2 - 1
        else:
            # Default to sine
            audio = 0.5 * np.sin(2 * np.pi * frequency * t)
        
        # Apply fade in/out
        fade_samples = int(sample_rate * 0.01)  # 10ms fade
        if len(audio) > fade_samples * 2:
            fade_in = np.linspace(0, 1.0, fade_samples)
            fade_out = np.linspace(1.0, 0, fade_samples)
            audio[:fade_samples] *= fade_in
            audio[-fade_samples:] *= fade_out
        
        # Write to temporary file
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as temp_file:
            sf.write(temp_file.name, audio, sample_rate)
            temp_path = temp_file.name
        
        # Return the audio file
        return send_file(
            temp_path,
            as_attachment=True,
            download_name=f"generated_{waveform_type}_{frequency}Hz.wav",
            mimetype="audio/wav"
        )
        
    except Exception as e:
        logger.error(f"Error generating audio: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500