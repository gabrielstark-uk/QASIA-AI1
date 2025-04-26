import os
import base64
import logging
import numpy as np
from flask import Blueprint, request, jsonify, send_file
import soundfile as sf
import tempfile
from io import BytesIO

# Set up logging
logger = logging.getLogger(__name__)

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