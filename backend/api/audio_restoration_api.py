import os
import tempfile
import logging
import uuid
import time
import numpy as np
import librosa
import soundfile as sf
from flask import Blueprint, request, jsonify, send_file
from werkzeug.utils import secure_filename
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import audio_restoration
from backend.utils.auth import require_auth, get_subscription_tier
from security_fixes import safe_float_conversion

logger = logging.getLogger(__name__)

audio_restoration_api = Blueprint('audio_restoration_api', __name__)
restoration_suite = audio_restoration.AudioRestoration()

# Mapping of restoration types to subscription tiers
RESTORATION_TIER_MAP = {
    "noise_reduction": "basic",          # Basic tier
    "click_removal": "basic",            # Basic tier
    "hiss_reduction": "basic",           # Basic tier
    "crackle_removal": "pro",            # Pro tier
    "audio_dehum": "pro",                # Pro tier
    "bandwidth_extension": "pro",        # Pro tier
    "dynamic_range_optimization": "ultimate",  # Ultimate tier
    "spectral_repair": "ultimate",       # Ultimate tier
    "phase_correction": "ultimate"       # Ultimate tier
}

@audio_restoration_api.route('/techniques', methods=['GET'])
@require_auth
def get_restoration_techniques():
    """Get all available restoration techniques with their descriptions and required tier."""
    
    techniques = restoration_suite.get_supported_restorations()
    
    # Define detailed info for each technique
    technique_info = {
        "noise_reduction": {
            "name": "Noise Reduction",
            "description": "Intelligently reduces background noise while preserving audio detail",
            "tier": "Basic",
            "parameters": [
                {"name": "strength", "type": "range", "min": 0, "max": 1, "default": 0.5, 
                 "description": "Strength of noise reduction"},
                {"name": "smoothing", "type": "range", "min": 0, "max": 1, "default": 0.2, 
                 "description": "Temporal smoothing factor"}
            ]
        },
        "click_removal": {
            "name": "Click & Pop Removal",
            "description": "Identifies and removes clicks and pops from recordings",
            "tier": "Basic",
            "parameters": [
                {"name": "threshold", "type": "range", "min": 0, "max": 1, "default": 0.7, 
                 "description": "Detection sensitivity"},
                {"name": "window_size", "type": "range", "min": 0.0005, "max": 0.01, "default": 0.001, 
                 "description": "Analysis window size in seconds"}
            ]
        },
        "hiss_reduction": {
            "name": "Hiss Reduction",
            "description": "Reduces tape hiss and high-frequency noise",
            "tier": "Basic",
            "parameters": [
                {"name": "strength", "type": "range", "min": 0, "max": 1, "default": 0.5, 
                 "description": "Strength of hiss reduction"},
                {"name": "frequency", "type": "range", "min": 3000, "max": 12000, "default": 6000, 
                 "description": "Target frequency threshold in Hz"}
            ]
        },
        "crackle_removal": {
            "name": "Crackle Removal",
            "description": "Removes crackle from vinyl recordings or damaged audio",
            "tier": "Pro",
            "parameters": [
                {"name": "sensitivity", "type": "range", "min": 0, "max": 1, "default": 0.6, 
                 "description": "Detection sensitivity"},
                {"name": "smoothing", "type": "range", "min": 0, "max": 1, "default": 0.2, 
                 "description": "Smoothing factor"}
            ]
        },
        "audio_dehum": {
            "name": "Hum Remover",
            "description": "Removes power line hum (50/60Hz) and harmonics",
            "tier": "Pro",
            "parameters": [
                {"name": "frequency", "type": "select", "options": [50, 60], "default": 50, 
                 "description": "Hum frequency in Hz (50Hz for Europe/Asia, 60Hz for Americas)"},
                {"name": "bandwidth", "type": "range", "min": 1, "max": 10, "default": 5, 
                 "description": "Filter bandwidth in Hz"},
                {"name": "depth", "type": "range", "min": 0, "max": 1, "default": 0.8, 
                 "description": "Notch depth"}
            ]
        },
        "bandwidth_extension": {
            "name": "Bandwidth Extension",
            "description": "Intelligently extends frequency response of limited bandwidth recordings",
            "tier": "Pro",
            "parameters": [
                {"name": "target_high", "type": "range", "min": 8000, "max": 20000, "default": 16000, 
                 "description": "Target high frequency cutoff in Hz"},
                {"name": "strength", "type": "range", "min": 0, "max": 1, "default": 0.6, 
                 "description": "Strength of enhancement"}
            ]
        },
        "dynamic_range_optimization": {
            "name": "Dynamic Range Optimization",
            "description": "Optimizes loudness and dynamic range for improved playback",
            "tier": "Ultimate",
            "parameters": [
                {"name": "target_lufs", "type": "range", "min": -24, "max": -10, "default": -14, 
                 "description": "Target loudness in LUFS"},
                {"name": "threshold", "type": "range", "min": -40, "max": -10, "default": -24, 
                 "description": "Compression threshold in dB"},
                {"name": "ratio", "type": "range", "min": 1, "max": 5, "default": 2.0, 
                 "description": "Compression ratio"}
            ]
        },
        "spectral_repair": {
            "name": "Spectral Repair",
            "description": "Advanced algorithm to repair damaged frequencies and gaps",
            "tier": "Ultimate",
            "parameters": [
                {"name": "sensitivity", "type": "range", "min": 0, "max": 1, "default": 0.7, 
                 "description": "Detection sensitivity"}
            ]
        },
        "phase_correction": {
            "name": "Phase Correction",
            "description": "Fixes phase issues and improves stereo imaging",
            "tier": "Ultimate",
            "parameters": [
                {"name": "strength", "type": "range", "min": 0, "max": 1, "default": 0.8, 
                 "description": "Correction strength"}
            ]
        }
    }
    
    # Filter techniques based on the available ones
    result = {}
    for tech in techniques:
        if tech in technique_info:
            result[tech] = technique_info[tech]
    
    return jsonify({
        "status": "success",
        "message": "Restoration techniques retrieved successfully",
        "techniques": result
    })

@audio_restoration_api.route('/process', methods=['POST'])
@require_auth
def process_audio():
    """Process audio with selected restoration technique."""
    
    # Check if file is in the request
    if 'file' not in request.files:
        return jsonify({
            "status": "error",
            "message": "No file provided"
        }), 400
    
    file = request.files['file']
    
    # Check if a file was selected
    if file.filename == '':
        return jsonify({
            "status": "error",
            "message": "No file selected"
        }), 400
    
    # Get restoration parameters
    restoration_type = request.form.get('restoration_type', 'noise_reduction')
    
    # Check subscription tier requirements
    required_tier = RESTORATION_TIER_MAP.get(restoration_type, "ultimate")
    user_tier = get_subscription_tier(request)
    
    tier_levels = {"basic": 1, "pro": 2, "ultimate": 3}
    user_tier_level = tier_levels.get(user_tier, 0)
    required_tier_level = tier_levels.get(required_tier, 3)
    
    if user_tier_level < required_tier_level:
        return jsonify({
            "status": "error",
            "message": f"This restoration technique requires {required_tier.title()} subscription",
            "required_tier": required_tier.title()
        }), 403
    
    # Create temp directory for processing
    temp_dir = tempfile.mkdtemp()
    session_id = str(uuid.uuid4())
    
    try:
        # Save uploaded file
        filename = secure_filename(file.filename)
        input_path = os.path.join(temp_dir, filename)
        file.save(input_path)
        
        # Load audio file
        logger.info(f"Loading audio file: {input_path}")
        try:
            audio, sr = librosa.load(input_path, sr=None, mono=False)
        except Exception as e:
            logger.error(f"Error loading audio file: {e}")
            return jsonify({
                "status": "error",
                "message": f"Failed to load audio file: {str(e)}"
            }), 400
        
        # Get parameters for the selected restoration
        parameters = {}
        if restoration_type == "noise_reduction":
            parameters["strength"] = safe_float_conversion(request.form.get('strength', ''), 0.5)
            parameters["smoothing"] = safe_float_conversion(request.form.get('smoothing', ''), 0.2)
        elif restoration_type == "click_removal":
            parameters["threshold"] = safe_float_conversion(request.form.get('threshold', ''), 0.7)
            parameters["window_size"] = safe_float_conversion(request.form.get('window_size', ''), 0.001)
        elif restoration_type == "hiss_reduction":
            parameters["strength"] = safe_float_conversion(request.form.get('strength', ''), 0.5)
            parameters["frequency"] = safe_float_conversion(request.form.get('frequency', ''), 6000)
        elif restoration_type == "crackle_removal":
            parameters["sensitivity"] = safe_float_conversion(request.form.get('sensitivity', ''), 0.6)
            parameters["smoothing"] = safe_float_conversion(request.form.get('smoothing', ''), 0.2)
        elif restoration_type == "audio_dehum":
            parameters["frequency"] = safe_float_conversion(request.form.get('frequency', ''), 50)
            parameters["bandwidth"] = safe_float_conversion(request.form.get('bandwidth', ''), 5)
            parameters["depth"] = safe_float_conversion(request.form.get('depth', ''), 0.8)
        elif restoration_type == "bandwidth_extension":
            parameters["target_high"] = safe_float_conversion(request.form.get('target_high', ''), 16000)
            parameters["strength"] = safe_float_conversion(request.form.get('strength', ''), 0.6)
        elif restoration_type == "dynamic_range_optimization":
            parameters["target_lufs"] = safe_float_conversion(request.form.get('target_lufs', ''), -14)
            parameters["threshold"] = safe_float_conversion(request.form.get('threshold', ''), -24)
            parameters["ratio"] = safe_float_conversion(request.form.get('ratio', ''), 2.0)
        elif restoration_type == "spectral_repair":
            parameters["sensitivity"] = safe_float_conversion(request.form.get('sensitivity', ''), 0.7)
        elif restoration_type == "phase_correction":
            parameters["strength"] = safe_float_conversion(request.form.get('strength', ''), 0.8)
        
        # Process audio with selected restoration technique
        logger.info(f"Processing audio with {restoration_type}, parameters: {parameters}")
        start_time = time.time()
        processed_audio, processed_sr = restoration_suite.process_audio(
            audio, sr, restoration_type, parameters
        )
        processing_time = time.time() - start_time
        logger.info(f"Processing completed in {processing_time:.2f} seconds")
        
        # Save processed audio
        output_filename = f"restored_{session_id}_{os.path.splitext(filename)[0]}.wav"
        output_path = os.path.join(temp_dir, output_filename)
        sf.write(output_path, processed_audio, processed_sr)
        
        # Return processed file
        return send_file(
            output_path,
            as_attachment=True,
            download_name=output_filename,
            mimetype='audio/wav'
        )
    
    except Exception as e:
        logger.error(f"Error in audio restoration: {str(e)}")
        return jsonify({
            "status": "error",
            "message": f"Audio restoration failed: {str(e)}"
        }), 500