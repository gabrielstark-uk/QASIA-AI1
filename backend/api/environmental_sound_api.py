"""
Environmental Sound API

This module provides API endpoints for detecting and removing environmental sounds from audio.
"""

import os
import numpy as np
import librosa
import soundfile as sf
import tempfile
import logging
import json
from flask import Blueprint, request, jsonify, send_file
from werkzeug.utils import secure_filename
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from environmental_sound_removal import EnvironmentalSoundRemoval
from utils.auth import login_required, subscription_required
from security_fixes import safe_float_conversion

# Set up logging
logger = logging.getLogger(__name__)

# Create blueprint
environmental_sound_api = Blueprint('environmental_sound_api', __name__)

# Initialize the sound removal processor
sound_removal = EnvironmentalSoundRemoval()

@environmental_sound_api.route('/api/environmental-sound/categories', methods=['GET'])
def get_categories():
    """Get supported environmental sound categories."""
    try:
        categories = sound_removal.get_sound_categories()
        return jsonify({
            'success': True,
            'categories': categories
        })
    except Exception as e:
        logger.error(f"Error getting environmental sound categories: {str(e)}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@environmental_sound_api.route('/api/environmental-sound/analyze', methods=['POST'])
@login_required
@subscription_required('professional')  # Only available to Professional subscribers or higher
def analyze_audio():
    """
    Analyze audio to detect environmental sounds.
    
    Requires a file upload.
    """
    try:
        # Check if file is included
        if 'file' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No file provided'
            }), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
        
        # Save uploaded file
        temp_dir = tempfile.mkdtemp()
        filename = secure_filename(file.filename)
        filepath = os.path.join(temp_dir, filename)
        file.save(filepath)
        
        logger.info(f"Saved uploaded file to {filepath}")
        
        # Load audio
        audio, sr = librosa.load(filepath, sr=None)
        
        # Analyze audio to detect environmental sounds
        detected_sounds = sound_removal.analyze_audio(audio, sr)
        
        # Clean up temp file
        os.remove(filepath)
        os.rmdir(temp_dir)
        
        return jsonify({
            'success': True,
            'detectedSounds': detected_sounds
        })
        
    except Exception as e:
        logger.error(f"Error analyzing environmental sounds: {str(e)}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@environmental_sound_api.route('/api/environmental-sound/remove', methods=['POST'])
@login_required
@subscription_required('professional')  # Only available to Professional subscribers or higher
def remove_environmental_sounds():
    """
    Remove specified environmental sounds from audio.
    
    Requires:
    - audio file upload
    - categories: list of sound category IDs to remove
    - intensity: removal intensity (0-100)
    """
    try:
        # Check if file is included
        if 'file' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No file provided'
            }), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
            
        # Get categories to remove
        categories = request.form.get('categories', '[]')
        try:
            categories = json.loads(categories)
        except:
            return jsonify({
                'success': False,
                'error': 'Invalid categories format'
            }), 400
            
        # Get removal intensity
        try:
            intensity = safe_float_conversion(request.form.get('intensity', '75'), 75.0, 0.0, 100.0) / 100.0  # Convert from 0-100 to 0-1
            intensity = max(0.0, min(1.0, intensity))  # Clamp to 0-1
        except:
            return jsonify({
                'success': False,
                'error': 'Invalid intensity value'
            }), 400
        
        # Save uploaded file
        temp_dir = tempfile.mkdtemp()
        filename = secure_filename(file.filename)
        filepath = os.path.join(temp_dir, filename)
        file.save(filepath)
        
        logger.info(f"Saved uploaded file to {filepath}")
        
        # Process the audio
        audio, sr = librosa.load(filepath, sr=None)
        
        # Remove environmental sounds
        processed_audio = sound_removal.remove_environmental_sounds(
            audio, sr, categories, intensity
        )
        
        # Save processed audio
        output_path = os.path.join(temp_dir, f"processed_{filename}")
        sf.write(output_path, processed_audio, sr)
        
        logger.info(f"Saved processed audio to {output_path}")
        
        # Return the processed file
        return send_file(
            output_path,
            mimetype='audio/wav',
            as_attachment=True,
            download_name=f"processed_{filename}"
        )
        
    except Exception as e:
        logger.error(f"Error removing environmental sounds: {str(e)}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500