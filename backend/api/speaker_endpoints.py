from flask import request, jsonify, Blueprint
import os
from werkzeug.utils import secure_filename
import json
import logging
import database
from voice_recognition import VoiceRecognition

# Initialize logger
logger = logging.getLogger(__name__)

# Initialize the voice recognition system
voice_recognition = VoiceRecognition()

# Create the blueprint
speaker_bp = Blueprint('speaker_bp', __name__)

@speaker_bp.route('/speakers', methods=['GET'])
def get_speakers():
    """Get all speaker profiles."""
    try:
        speakers = database.get_all_speakers()
        return jsonify({"speakers": speakers})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@speaker_bp.route('/speakers/<int:speaker_id>', methods=['GET'])
def get_speaker(speaker_id):
    """Get a specific speaker profile by ID."""
    try:
        speaker = database.get_speaker_by_id(speaker_id)
        if not speaker:
            return jsonify({"error": "Speaker not found"}), 404
        return jsonify({"speaker": speaker})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@speaker_bp.route('/speakers', methods=['POST'])
def create_speaker():
    """Create a new speaker profile from an audio file."""
    try:
        # Check if the post request has the file part
        if 'audio_file' not in request.files:
            return jsonify({"error": "No audio file provided"}), 400
            
        file = request.files['audio_file']
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
            
        # Get speaker information from form
        name = request.form.get('name')
        if not name:
            return jsonify({"error": "Speaker name is required"}), 400
            
        description = request.form.get('description', '')
        
        # Reference to an existing audio file in the database
        reference_file_id = request.form.get('reference_file_id')
        if reference_file_id:
            try:
                reference_file_id = int(reference_file_id)
            except ValueError:
                reference_file_id = None
        
        # Save the file temporarily
        temp_dir = "temp"
        os.makedirs(temp_dir, exist_ok=True)
        
        filename = secure_filename(file.filename)
        file_path = os.path.join(temp_dir, filename)
        file.save(file_path)
        
        # Create speaker profile
        speaker_id = voice_recognition.create_speaker_profile(
            name=name,
            audio_path=file_path,
            description=description,
            reference_file_id=reference_file_id
        )
        
        # Clean up
        if os.path.exists(file_path):
            os.remove(file_path)
        
        if not speaker_id:
            return jsonify({"error": "Failed to create speaker profile"}), 500
            
        # Get the created speaker
        speaker = database.get_speaker_by_id(speaker_id)
        
        return jsonify({
            "message": "Speaker profile created successfully",
            "speaker": speaker
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@speaker_bp.route('/speakers/<int:speaker_id>', methods=['PUT'])
def update_speaker(speaker_id):
    """Update an existing speaker profile."""
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400
            
        name = data.get('name')
        description = data.get('description')
        
        # Update speaker profile
        success = database.update_speaker(
            speaker_id=speaker_id,
            name=name,
            description=description
        )
        
        if not success:
            return jsonify({"error": "Speaker not found or update failed"}), 404
            
        # Get the updated speaker
        speaker = database.get_speaker_by_id(speaker_id)
        
        return jsonify({
            "message": "Speaker profile updated successfully",
            "speaker": speaker
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@speaker_bp.route('/speakers/<int:speaker_id>', methods=['DELETE'])
def delete_speaker(speaker_id):
    """Delete a speaker profile."""
    try:
        success = database.delete_speaker(speaker_id)
        
        if not success:
            return jsonify({"error": "Speaker not found or delete failed"}), 404
            
        return jsonify({
            "message": "Speaker profile deleted successfully"
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@speaker_bp.route('/audio/<int:file_id>/identify-speakers', methods=['POST'])
def identify_speakers(file_id):
    """Identify speakers in an audio file."""
    try:
        # Get audio file path from session or database
        audio_path = request.json.get('audio_path')
        if not audio_path:
            return jsonify({"error": "Audio path is required"}), 400
            
        # Get voice segments
        voice_segments = database.get_voice_segments_by_file_id(file_id)
        if not voice_segments:
            return jsonify({"error": "No voice segments found for this audio file"}), 404
            
        # Get similarity threshold
        threshold = float(request.json.get('threshold', 0.7))
        
        # Segment audio by speakers
        speaker_segments = voice_recognition.segment_audio_by_speakers(
            audio_path=audio_path,
            voice_segments=voice_segments,
            threshold=threshold
        )
        
        # Save speaker segments
        analyze_emotion = request.json.get('analyze_emotion', True)
        segment_ids = voice_recognition.save_speaker_segments(
            file_id=file_id,
            segments=speaker_segments,
            analyze_emotion=analyze_emotion,
            audio_path=audio_path
        )
        
        # Get saved segments
        saved_segments = database.get_speaker_segments_by_file_id(file_id)
        
        return jsonify({
            "message": f"Successfully identified speakers in {len(segment_ids)} segments",
            "segments": saved_segments
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@speaker_bp.route('/audio/<int:file_id>/speaker-segments', methods=['GET'])
def get_speaker_segments(file_id):
    """Get all speaker segments for an audio file."""
    try:
        segments = database.get_speaker_segments_by_file_id(file_id)
        return jsonify({"segments": segments})
    except Exception as e:
        return jsonify({"error": str(e)}), 500