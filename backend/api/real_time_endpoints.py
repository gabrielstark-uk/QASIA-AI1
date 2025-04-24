from flask import Blueprint, request, jsonify
import base64
import numpy as np
import logging
import json
import tempfile
import os
import uuid
import soundfile as sf
from .real_time_monitor import real_time_monitor

# Configure logging
logging.basicConfig(level=logging.INFO,
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Create Blueprint for real-time endpoints
real_time_bp = Blueprint('real_time', __name__, url_prefix='/api/real-time')

@real_time_bp.route('/start', methods=['POST'])
def start_monitoring():
    """Start real-time monitoring."""
    success = real_time_monitor.start_monitoring()
    return jsonify({
        "success": success,
        "message": "Real-time monitoring started" if success else "Monitoring already active"
    })

@real_time_bp.route('/stop', methods=['POST'])
def stop_monitoring():
    """Stop real-time monitoring."""
    success = real_time_monitor.stop_monitoring()
    return jsonify({
        "success": success,
        "message": "Real-time monitoring stopped" if success else "Monitoring not active"
    })

@real_time_bp.route('/status', methods=['GET'])
def get_status():
    """Get current monitoring status."""
    status = real_time_monitor.get_status()
    return jsonify({
        "success": True,
        "status": status
    })

@real_time_bp.route('/update-params', methods=['POST'])
def update_params():
    """Update enhancement parameters."""
    try:
        data = request.json
        params = data.get('params', {})
        
        if not params:
            return jsonify({
                "success": False,
                "message": "No parameters provided"
            }), 400
        
        updated_params = real_time_monitor.update_enhancement_params(params)
        return jsonify({
            "success": True,
            "params": updated_params
        })
    
    except Exception as e:
        logger.error(f"Error updating parameters: {str(e)}")
        return jsonify({
            "success": False,
            "message": f"Error updating parameters: {str(e)}"
        }), 500

@real_time_bp.route('/process-chunk', methods=['POST'])
def process_chunk():
    """Process an audio chunk in real-time."""
    try:
        data = request.json
        audio_data = data.get('audio_data')
        chunk_id = data.get('chunk_id')
        
        if not audio_data:
            return jsonify({
                "success": False,
                "message": "No audio data provided"
            }), 400
        
        # Process the chunk
        result = real_time_monitor.process_audio_chunk(audio_data, chunk_id)
        return jsonify(result)
    
    except Exception as e:
        logger.error(f"Error processing chunk: {str(e)}")
        return jsonify({
            "success": False,
            "message": f"Error processing chunk: {str(e)}"
        }), 500

@real_time_bp.route('/retrieve-enhanced/<chunk_id>', methods=['GET'])
def retrieve_enhanced(chunk_id):
    """Retrieve a previously enhanced audio chunk."""
    try:
        result = real_time_monitor.retrieve_enhanced_chunk(chunk_id)
        return jsonify(result)
    
    except Exception as e:
        logger.error(f"Error retrieving enhanced chunk: {str(e)}")
        return jsonify({
            "success": False,
            "message": f"Error retrieving enhanced chunk: {str(e)}"
        }), 500

# Helper function to decode base64 audio to numpy array
def decode_audio_data(base64_audio):
    """
    Decode base64 audio data to numpy array.
    
    Args:
        base64_audio: Base64 encoded audio data
        
    Returns:
        tuple: (audio_array, sample_rate)
    """
    try:
        # Decode base64 to binary
        binary_data = base64.b64decode(base64_audio)
        
        # Create a temporary file to save the audio
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
        temp_path = temp_file.name
        temp_file.close()
        
        # Save binary data to the temp file
        with open(temp_path, 'wb') as f:
            f.write(binary_data)
        
        # Read the audio file with soundfile
        audio_array, sample_rate = sf.read(temp_path)
        
        # Clean up
        os.unlink(temp_path)
        
        return audio_array, sample_rate
    
    except Exception as e:
        logger.error(f"Error decoding audio data: {str(e)}")
        raise

# Helper function to encode numpy array to base64 audio
def encode_audio_data(audio_array, sample_rate):
    """
    Encode numpy array to base64 audio data.
    
    Args:
        audio_array: Audio signal as numpy array
        sample_rate: Sample rate of the audio
        
    Returns:
        str: Base64 encoded audio data
    """
    try:
        # Create a temporary file to save the audio
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
        temp_path = temp_file.name
        temp_file.close()
        
        # Save the audio array to the temp file
        sf.write(temp_path, audio_array, sample_rate)
        
        # Read the file as binary
        with open(temp_path, 'rb') as f:
            binary_data = f.read()
        
        # Encode to base64
        base64_data = base64.b64encode(binary_data).decode('utf-8')
        
        # Clean up
        os.unlink(temp_path)
        
        return base64_data
    
    except Exception as e:
        logger.error(f"Error encoding audio data: {str(e)}")
        raise