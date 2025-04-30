import os
import time
import uuid
import json
import base64
import logging
import tempfile
import numpy as np
from flask import Blueprint, request, jsonify, send_file
from werkzeug.utils import secure_filename
import soundfile as sf
from io import BytesIO
import sys

# Add the root directory to the path so we can import our modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

# Import required classes
from audio_converter import AudioConverter
from audio_processor import AudioProcessor
from voice_detector import VoiceDetector
from emotion_analyzer import EmotionAnalyzer

# Set up logging
logger = logging.getLogger(__name__)

# Create instances of required classes
audio_converter = AudioConverter()
audio_processor = AudioProcessor()
voice_detector = VoiceDetector()
emotion_analyzer = EmotionAnalyzer()

# Create blueprint for the integrated audio processing API
integrated_audio_bp = Blueprint('integrated_audio_api', __name__)

# Store sessions
sessions = {}
session_dir = tempfile.mkdtemp(prefix="integrated_audio_sessions_")

# Load sessions from disk if available
def load_sessions():
    sessions_file = os.path.join(session_dir, "sessions.json")
    if os.path.exists(sessions_file):
        try:
            with open(sessions_file, 'r') as f:
                data = json.load(f)
                return data
        except Exception as e:
            logger.error(f"Error loading sessions: {str(e)}")
    return {}

# Save sessions to disk
def save_sessions():
    sessions_file = os.path.join(session_dir, "sessions.json")
    try:
        # Filter out non-serializable data before saving
        serializable_sessions = {}
        for session_id, session_data in sessions.items():
            # Create a copy to avoid modifying the original
            serializable_session = session_data.copy()
            # Remove non-serializable fields
            if 'audio_data' in serializable_session:
                del serializable_session['audio_data']
            serializable_sessions[session_id] = serializable_session
            
        with open(sessions_file, 'w') as f:
            json.dump(serializable_sessions, f)
    except Exception as e:
        logger.error(f"Error saving sessions: {str(e)}")

# Load sessions at startup
sessions = load_sessions()
logger.info(f"Loaded {len(sessions)} sessions from disk")

@integrated_audio_bp.route('/api/audio/formats', methods=['GET'])
def get_formats():
    """Get supported audio formats."""
    try:
        formats = audio_converter.get_supported_formats()
        
        return jsonify({
            "success": True,
            "formats": formats
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting formats: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@integrated_audio_bp.route('/api/audio/upload', methods=['POST'])
def upload_audio():
    """Upload audio file and create a processing session."""
    try:
        if 'file' not in request.files:
            return jsonify({"success": False, "error": "No file part"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"success": False, "error": "No selected file"}), 400
        
        # Get file extension
        filename = secure_filename(file.filename)
        file_extension = os.path.splitext(filename)[1][1:].lower()
        
        # Check if the format is supported
        if file_extension not in audio_converter.get_supported_formats():
            return jsonify({
                "success": False, 
                "error": f"Unsupported file format: {file_extension}. Supported formats: {', '.join(audio_converter.get_supported_formats())}"
            }), 400
        
        # Create a temporary file to store the uploaded file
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
            return jsonify({"success": False, "error": f"Error converting audio file: {str(e)}"}), 400
        
        # Create a new session
        session_id = str(uuid.uuid4())
        
        # Create storage directories for the session
        session_path = os.path.join(session_dir, session_id)
        os.makedirs(session_path, exist_ok=True)
        
        # Save original audio to the session directory
        original_path = os.path.join(session_path, "original.wav")
        sf.write(original_path, audio, sample_rate)
        
        # Create the session
        session = {
            "id": session_id,
            "filename": filename,
            "original_path": original_path,
            "sample_rate": sample_rate,
            "created_at": time.time(),
            "status": "uploaded",
            "original_duration": len(audio) / sample_rate,
            "channel_count": 1 if audio.ndim == 1 else audio.shape[1],
            "progress": 0
        }
        
        # Store the session
        sessions[session_id] = session
        save_sessions()
        
        # Clean up the temporary WAV file
        os.unlink(temp_path)
        
        # Generate a temporary URL for the original audio
        original_url = f"/api/audio/session/{session_id}/original"
        
        return jsonify({
            "success": True,
            "session_id": session_id,
            "original_url": original_url,
            "filename": filename,
            "duration": session["original_duration"],
            "sample_rate": sample_rate,
            "status": "ready"
        }), 200
        
    except Exception as e:
        logger.error(f"Error uploading audio: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@integrated_audio_bp.route('/api/audio/session/<session_id>/original', methods=['GET'])
def get_original_audio(session_id):
    """Get the original audio file for a session."""
    try:
        if session_id not in sessions:
            return jsonify({"success": False, "error": "Session not found"}), 404
        
        session = sessions[session_id]
        original_path = session.get("original_path")
        
        if not original_path or not os.path.exists(original_path):
            return jsonify({"success": False, "error": "Original audio file not found"}), 404
        
        return send_file(original_path, as_attachment=True, download_name=f"original_{session['filename']}")
        
    except Exception as e:
        logger.error(f"Error getting original audio: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@integrated_audio_bp.route('/api/audio/process/<session_id>', methods=['POST'])
def process_audio(session_id):
    """Process audio file with enhancement and noise reduction."""
    try:
        if session_id not in sessions:
            return jsonify({"success": False, "error": "Session not found"}), 404
        
        session = sessions[session_id]
        session["status"] = "processing"
        session["progress"] = 0
        
        # Get processing parameters
        data = request.json or {}
        voice_threshold = float(data.get('voice_threshold', 0.5))
        amplification_factor = float(data.get('amplification_factor', 2.0))
        noise_reduction = float(data.get('noise_reduction', 0.7))
        distant_focus = float(data.get('distant_focus', 0.7))
        model_type = data.get('model_type', 'advanced')
        
        # Load original audio
        original_path = session.get("original_path")
        if not original_path or not os.path.exists(original_path):
            return jsonify({"success": False, "error": "Original audio file not found"}), 404
        
        # Load the audio data
        audio, sample_rate = sf.read(original_path)
        
        # Update progress
        session["progress"] = 10
        
        # Detect voice segments
        logger.info(f"Detecting voices with threshold {voice_threshold}")
        voice_mask = voice_detector.detect_voice_segments(audio, sample_rate, threshold=voice_threshold)
        
        # Update progress
        session["progress"] = 30
        
        # Process audio with voice enhancement and noise reduction
        logger.info(f"Processing audio with voice focus {amplification_factor}, noise reduction {noise_reduction}")
        processed_audio = audio_processor.process_audio(
            audio, 
            voice_mask, 
            amplification_factor=amplification_factor, 
            noise_reduction=noise_reduction
        )
        
        # Update progress
        session["progress"] = 70
        
        # Apply distant focus adjustment if needed
        if distant_focus > 0.2:  # Only apply if significantly requested
            logger.info(f"Applying distant voice focus with level {distant_focus}")
            distant_voice_mask = audio_processor.detect_distant_voices(audio, sample_rate)
            
            # Selectively enhance distant voice segments
            distant_enhancement_factor = 1.0 + (distant_focus * 2.0)  # Scale the enhancement factor based on the distant_focus value
            
            # Apply selective amplification to distant voice segments
            for i in range(len(voice_mask)):
                if distant_voice_mask[i]:
                    # Enhance distant voice segments more
                    processed_audio[i] *= distant_enhancement_factor
            
            # Normalize after enhancement
            if np.max(np.abs(processed_audio)) > 0.99:
                processed_audio = processed_audio / np.max(np.abs(processed_audio)) * 0.99
        
        # Update progress
        session["progress"] = 85
        
        # Create enhanced output path
        enhanced_path = os.path.join(session_dir, session_id, "enhanced.wav")
        
        # Save processed audio
        sf.write(enhanced_path, processed_audio, sample_rate)
        
        # Update session
        session["enhanced_path"] = enhanced_path
        session["status"] = "completed"
        session["processing_params"] = {
            "voice_threshold": voice_threshold,
            "amplification_factor": amplification_factor,
            "noise_reduction": noise_reduction,
            "distant_focus": distant_focus,
            "model_type": model_type
        }
        session["completed_at"] = time.time()
        session["progress"] = 100
        
        # Save sessions
        save_sessions()
        
        # Generate enhanced URL
        enhanced_url = f"/api/audio/session/{session_id}/enhanced"
        
        return jsonify({
            "success": True,
            "session_id": session_id,
            "status": "completed",
            "enhanced_url": enhanced_url,
            "processing_time": session["completed_at"] - session["created_at"]
        }), 200
        
    except Exception as e:
        logger.error(f"Error processing audio: {str(e)}")
        # Update session status on error
        if session_id in sessions:
            sessions[session_id]["status"] = "error"
            sessions[session_id]["error"] = str(e)
        return jsonify({"success": False, "error": str(e)}), 500

@integrated_audio_bp.route('/api/audio/session/<session_id>/enhanced', methods=['GET'])
def get_enhanced_audio(session_id):
    """Get the enhanced audio file for a session."""
    try:
        if session_id not in sessions:
            return jsonify({"success": False, "error": "Session not found"}), 404
        
        session = sessions[session_id]
        enhanced_path = session.get("enhanced_path")
        
        if not enhanced_path or not os.path.exists(enhanced_path):
            return jsonify({"success": False, "error": "Enhanced audio file not found"}), 404
        
        return send_file(enhanced_path, as_attachment=True, download_name=f"enhanced_{session['filename']}")
        
    except Exception as e:
        logger.error(f"Error getting enhanced audio: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@integrated_audio_bp.route('/api/audio/session/<session_id>/status', methods=['GET'])
def get_session_status(session_id):
    """Get the status of a session."""
    try:
        if session_id not in sessions:
            return jsonify({"success": False, "error": "Session not found"}), 404
        
        session = sessions[session_id]
        
        # Filter out non-serializable data
        status_data = {
            "id": session.get("id"),
            "filename": session.get("filename"),
            "created_at": session.get("created_at"),
            "status": session.get("status"),
            "progress": session.get("progress"),
            "original_duration": session.get("original_duration"),
            "channel_count": session.get("channel_count"),
            "sample_rate": session.get("sample_rate")
        }
        
        # Add completed info if available
        if session.get("completed_at"):
            status_data["completed_at"] = session.get("completed_at")
            status_data["processing_time"] = session.get("completed_at") - session.get("created_at")
        
        # Add error info if available
        if session.get("error"):
            status_data["error"] = session.get("error")
        
        # Add processing parameters if available
        if session.get("processing_params"):
            status_data["processing_params"] = session.get("processing_params")
        
        return jsonify({
            "success": True,
            "session": status_data
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting session status: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@integrated_audio_bp.route('/api/audio/history', methods=['GET'])
def get_session_history():
    """Get the history of sessions."""
    try:
        session_list = []
        
        for session_id, session in sessions.items():
            # Filter out non-serializable data
            session_data = {
                "id": session.get("id"),
                "filename": session.get("filename"),
                "created_at": session.get("created_at"),
                "status": session.get("status"),
                "original_duration": session.get("original_duration")
            }
            
            # Add completed info if available
            if session.get("completed_at"):
                session_data["completed_at"] = session.get("completed_at")
            
            session_list.append(session_data)
        
        # Sort by created_at, newest first
        session_list.sort(key=lambda x: x.get("created_at", 0), reverse=True)
        
        return jsonify({
            "success": True,
            "sessions": session_list
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting session history: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@integrated_audio_bp.route('/api/audio/session/<session_id>', methods=['DELETE'])
def delete_session(session_id):
    """Delete a session."""
    try:
        if session_id not in sessions:
            return jsonify({"success": False, "error": "Session not found"}), 404
        
        session = sessions[session_id]
        
        # Delete files
        if session.get("original_path") and os.path.exists(session["original_path"]):
            os.unlink(session["original_path"])
        
        if session.get("enhanced_path") and os.path.exists(session["enhanced_path"]):
            os.unlink(session["enhanced_path"])
        
        # Delete session directory
        session_path = os.path.join(session_dir, session_id)
        if os.path.exists(session_path):
            try:
                os.rmdir(session_path)
            except:
                logger.warning(f"Could not remove session directory {session_path}")
        
        # Remove from sessions dictionary
        del sessions[session_id]
        
        # Save sessions
        save_sessions()
        
        return jsonify({
            "success": True,
            "message": f"Session {session_id} deleted"
        }), 200
        
    except Exception as e:
        logger.error(f"Error deleting session: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500