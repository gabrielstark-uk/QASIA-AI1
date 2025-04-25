from flask import Blueprint, request, jsonify, send_file
import os
import logging
import numpy as np
import soundfile as sf
from datetime import datetime
import pickle
import sys

# Add the root directory to the path so we can import our modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from sound_analysis import SoundAnalyzer
from dolby_atmos_encoder import DolbyAtmosEncoder
from audio_splitter import AudioSplitter

# Configure logging
logger = logging.getLogger(__name__)

# Create blueprint
comprehensive_bp = Blueprint('comprehensive', __name__)

# Initialize components
sound_analyzer = SoundAnalyzer()
atmos_encoder = DolbyAtmosEncoder()
audio_splitter = AudioSplitter()

# Get temp directory
TEMP_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'temp')
os.makedirs(TEMP_DIR, exist_ok=True)

# Session file
SESSIONS_FILE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'sessions.pkl')

# Get sessions
def get_sessions():
    try:
        with open(SESSIONS_FILE, 'rb') as f:
            return pickle.load(f)
    except Exception as e:
        logger.error(f"Error loading sessions in comprehensive endpoints: {str(e)}")
        return {}

# Save sessions
def save_sessions(sessions):
    try:
        with open(SESSIONS_FILE, 'wb') as f:
            pickle.dump(sessions, f)
        logger.info(f"Saved {len(sessions)} sessions to disk after comprehensive analysis")
    except Exception as e:
        logger.error(f"Error saving sessions after comprehensive analysis: {str(e)}")

@comprehensive_bp.route('/analyze/<session_id>', methods=['POST'])
def comprehensive_audio_analysis(session_id):
    """
    Perform comprehensive audio analysis including sound cannon detection,
    age-related transmission analysis, noise component separation with individual control,
    and Dolby Atmos encoding - all in one integrated process.
    """
    sessions = get_sessions()
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        converted_file = session["converted_file"]
        sr = session["sample_rate"]
        
        # Get parameters from request
        data = request.json
        
        # Sound analyzer parameters
        analyzer_params = data.get('analyzer', {})
        
        # Noise component parameters
        noise_params = data.get('noise_components', {})
        sensitivity = float(noise_params.get('sensitivity', 0.7))
        num_components = min(max(2, int(noise_params.get('num_components', 4))), 5)
        
        # Component gain controls (default to 1.0 for each detected component)
        component_gains = noise_params.get('component_gains', {})
        
        # Atmos encoding parameters
        atmos_params = data.get('atmos', {})
        height_factor = float(atmos_params.get('height_factor', 0.5))
        room_size = float(atmos_params.get('room_size', 0.7))
        
        # Load the audio file
        audio, sr = sf.read(converted_file)
        
        # Create directory for analysis results
        analysis_dir = os.path.join(TEMP_DIR, session_id, "analysis")
        os.makedirs(analysis_dir, exist_ok=True)
        
        # 1. Perform sound cannon transmission detection
        logger.info(f"Analyzing sound cannon transmissions for session {session_id}")
        sound_cannon_results = sound_analyzer.detect_sound_cannon_transmissions(audio, sr)
        
        # 2. Perform age-related transmission analysis
        logger.info(f"Analyzing age-related characteristics for session {session_id}")
        age_analysis_results = sound_analyzer.analyze_age_related_transmissions(audio, sr)
        
        # 3. Separate noise components with AI
        logger.info(f"Separating noise components (num_components={num_components}, sensitivity={sensitivity})")
        noise_components = audio_splitter.ai_separate_noise_components(
            audio, sr, 
            num_components=num_components,
            sensitivity=sensitivity
        )
        
        # Apply individual gains to each component
        modified_components = {}
        for comp_name, comp_audio in noise_components.items():
            # Get gain for this component (default to 1.0)
            gain = float(component_gains.get(comp_name, 1.0))
            
            # Apply gain
            modified_audio = comp_audio * gain
            modified_components[comp_name] = modified_audio
            
            # Save component to file
            comp_path = os.path.join(analysis_dir, f"{comp_name}.wav")
            sf.write(comp_path, modified_audio, sr)
            
            logger.info(f"Saved component {comp_name} with gain {gain} to {comp_path}")
        
        # 4. Recombine modified components
        recombined_audio = np.zeros_like(audio)
        if len(audio.shape) > 1:  # Handle stereo
            recombined_audio = np.zeros((len(audio), audio.shape[1]), dtype=audio.dtype)
        
        for comp_audio in modified_components.values():
            # Ensure same shape as recombined_audio
            if len(comp_audio.shape) != len(recombined_audio.shape):
                if len(recombined_audio.shape) > 1:  # Stereo recombined
                    comp_audio = np.column_stack((comp_audio, comp_audio))
                else:  # Mono recombined
                    comp_audio = np.mean(comp_audio, axis=1) if len(comp_audio.shape) > 1 else comp_audio
                    
            # Ensure same length
            if len(comp_audio) > len(recombined_audio):
                comp_audio = comp_audio[:len(recombined_audio)]
            elif len(comp_audio) < len(recombined_audio):
                # Pad with zeros
                if len(recombined_audio.shape) > 1:  # Stereo
                    padding = np.zeros((len(recombined_audio) - len(comp_audio), recombined_audio.shape[1]), dtype=recombined_audio.dtype)
                    comp_audio = np.vstack((comp_audio, padding))
                else:  # Mono
                    padding = np.zeros(len(recombined_audio) - len(comp_audio), dtype=recombined_audio.dtype)
                    comp_audio = np.concatenate((comp_audio, padding))
                    
            recombined_audio += comp_audio
            
        # Normalize to prevent clipping
        max_val = np.max(np.abs(recombined_audio))
        if max_val > 1.0:
            recombined_audio = recombined_audio / max_val * 0.95  # Leave slight headroom
            
        # Save recombined audio
        recombined_path = os.path.join(analysis_dir, "recombined.wav")
        sf.write(recombined_path, recombined_audio, sr)
        logger.info(f"Saved recombined audio to {recombined_path}")
        
        # 5. Encode to Dolby Atmos format
        logger.info(f"Encoding to Dolby Atmos format (height_factor={height_factor}, room_size={room_size})")
        atmos_path = os.path.join(analysis_dir, "dolby_atmos.wav")
        atmos_file, _ = atmos_encoder.encode_to_atmos(
            recombined_audio, sr, 
            output_path=atmos_path,
            height_factor=height_factor,
            room_size=room_size
        )
        
        # Create metadata file
        atmos_encoder.create_atmos_metadata(atmos_path, sr)
        
        # Save results to session
        session["analysis_results"] = {
            "timestamp": datetime.now().isoformat(),
            "sound_cannon_detection": sound_cannon_results,
            "age_analysis": age_analysis_results,
            "noise_components": {
                "num_components": num_components,
                "sensitivity": sensitivity,
                "component_names": list(noise_components.keys()),
                "component_gains": component_gains
            },
            "atmos_encoding": {
                "height_factor": height_factor,
                "room_size": room_size,
                "file_path": atmos_path
            },
            "component_paths": {comp_name: os.path.join(analysis_dir, f"{comp_name}.wav") 
                               for comp_name in noise_components.keys()},
            "recombined_path": recombined_path,
            "atmos_path": atmos_path
        }
        
        # Save sessions to disk
        save_sessions(sessions)
        
        # Return the analysis results
        return jsonify({
            "session_id": session_id,
            "sound_cannon_detection": sound_cannon_results,
            "age_analysis": age_analysis_results,
            "noise_components": {
                "num_components": num_components,
                "component_names": list(noise_components.keys())
            },
            "atmos_encoding": {
                "height_factor": height_factor,
                "room_size": room_size
            },
            "available_files": {
                "components": list(noise_components.keys()),
                "recombined": "recombined",
                "atmos": "dolby_atmos"
            }
        })
    
    except Exception as e:
        logger.error(f"Error in comprehensive audio analysis: {str(e)}")
        return jsonify({"error": str(e)}), 500

@comprehensive_bp.route('/file/<session_id>/<file_type>', methods=['GET'])
def get_analysis_file(session_id, file_type):
    """Get a specific analysis file"""
    sessions = get_sessions()
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        
        # Check if analysis results exist
        if "analysis_results" not in session:
            return jsonify({"error": "No analysis results available"}), 404
        
        analysis_results = session["analysis_results"]
        
        # Check for specific file types
        if file_type == "recombined":
            file_path = analysis_results["recombined_path"]
        elif file_type == "dolby_atmos":
            file_path = analysis_results["atmos_path"]
        elif file_type in analysis_results["component_paths"]:
            file_path = analysis_results["component_paths"][file_type]
        else:
            return jsonify({"error": f"File type '{file_type}' not found in analysis results"}), 404
        
        # Return the file
        return send_file(file_path, download_name=f"{file_type}.wav", as_attachment=True)
    
    except Exception as e:
        logger.error(f"Error getting analysis file: {str(e)}")
        return jsonify({"error": str(e)}), 500