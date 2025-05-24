from flask import Blueprint, request, jsonify
import os
import tempfile
import logging
from werkzeug.utils import secure_filename
import soundfile as sf
import numpy as np

from backend.ai_assistant import ted_assistant
from audio_splitter import AudioSplitter
from sound_analysis import SoundAnalyzer

# Configure logging
logger = logging.getLogger(__name__)

# Create Blueprint
ted_api = Blueprint('ted_api', __name__)

# Initialize components
audio_splitter = AudioSplitter()
sound_analyzer = SoundAnalyzer()

# Allowed audio file extensions
ALLOWED_EXTENSIONS = {'wav', 'mp3', 'ogg', 'm4a', 'flac'}

def allowed_file(filename):
    """Check if the file extension is allowed."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@ted_api.route('/api/assistant/ted', methods=['POST'])
def process_ted_query():
    """
    Process a query to Ted AI assistant.
    
    Request can include:
    - 'message': User's message/query (required)
    - 'audio': Audio file for analysis (optional)
    - 'reset_conversation': Boolean to reset conversation history (optional)
    
    Returns:
        JSON response with Ted's answer
    """
    if not ted_assistant.is_ready():
        return jsonify({
            'error': 'Ted AI assistant is not available. Please check the API key configuration.'
        }), 503
    
    # Check if we need to reset the conversation
    if request.form.get('reset_conversation') == 'true':
        ted_assistant.reset_conversation()
        return jsonify({'status': 'Conversation reset successfully'}), 200
    
    # Get user message
    message = request.form.get('message')
    if not message:
        return jsonify({'error': 'No message provided'}), 400
    
    # Process any audio file if included
    audio_file_path = None
    audio_metrics = None
    
    if 'audio' in request.files:
        audio_file = request.files['audio']
        
        if audio_file and allowed_file(audio_file.filename):
            # Save uploaded file to temporary location
            with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(audio_file.filename)[1]) as temp_file:
                audio_file_path = temp_file.name
                audio_file.save(audio_file_path)
                
            try:
                # Extract audio metrics for advanced context
                audio_data, sample_rate = sf.read(audio_file_path)
                
                # Perform basic analysis
                audio_metrics = {
                    'basic_info': {
                        'sample_rate': sample_rate,
                        'duration': len(audio_data) / sample_rate,
                        'channels': 1 if len(audio_data.shape) == 1 else audio_data.shape[1]
                    }
                }
                
                # Add spectral analysis
                if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
                    # Convert stereo to mono for analysis
                    audio_mono = np.mean(audio_data, axis=1)
                else:
                    audio_mono = audio_data
                
                # Add voice detection results
                voice_detected = sound_analyzer.detect_voice_presence(audio_mono, sample_rate)
                audio_metrics['voice_detection'] = {
                    'voice_detected': bool(voice_detected),
                    'confidence': float(voice_detected) if isinstance(voice_detected, (int, float)) else 0.0
                }
                
                # Add spectrum decomposition results (simplified)
                decomposition = audio_splitter.military_grade_spectrum_decomposition(
                    audio_mono, 
                    sample_rate, 
                    max_components=5,
                    sensitivity=0.9, 
                    detection_mode="enhanced"
                )
                
                # Add component categories to metrics
                component_categories = {}
                for name, category in decomposition['categories'].items():
                    component_categories[name] = category.name
                
                audio_metrics['spectrum_analysis'] = {
                    'component_categories': component_categories,
                    'metadata': decomposition['metadata']
                }
                
            except Exception as e:
                logger.error(f"Error analyzing audio file: {e}")
                # Continue with processing even if analysis fails
    
    # Process the query through Ted
    response = ted_assistant.process_message(
        user_message=message,
        audio_file_path=audio_file_path,
        audio_metrics=audio_metrics
    )
    
    # Clean up temporary file if it exists
    if audio_file_path and os.path.exists(audio_file_path):
        os.unlink(audio_file_path)
    
    return jsonify(response)

@ted_api.route('/api/assistant/ted/audio-advice', methods=['GET'])
def get_audio_advice():
    """
    Get specialized audio advice from Ted for a specific audio type or issue.
    
    Query parameters:
    - 'audio_type': Type of audio (e.g., 'voice', 'music', 'ambient')
    - 'issue': Specific issue to address (optional)
    
    Returns:
        JSON response with Ted's expert advice
    """
    if not ted_assistant.is_ready():
        return jsonify({
            'error': 'Ted AI assistant is not available. Please check the API key configuration.'
        }), 503
    
    audio_type = request.args.get('audio_type')
    issue = request.args.get('issue')
    
    if not audio_type:
        return jsonify({'error': 'No audio_type provided'}), 400
    
    advice = ted_assistant.get_audio_advice(audio_type=audio_type, issue=issue)
    
    return jsonify({
        'audio_type': audio_type,
        'issue': issue,
        'advice': advice
    })

@ted_api.route('/api/assistant/ted/status', methods=['GET'])
def get_status():
    """
    Check if Ted AI assistant is available and ready to use.
    
    Returns:
        JSON response with Ted's status
    """
    is_ready = ted_assistant.is_ready()
    
    return jsonify({
        'available': is_ready,
        'name': 'Ted',
        'description': 'Audify AI\'s intelligent assistant',
        'status': 'ready' if is_ready else 'unavailable',
        'capabilities': [
            'Audio analysis',
            'Voice enhancement advice',
            'Audio processing recommendations',
            'Technical explanations',
            'Feature guidance'
        ]
    })

def register_blueprint(app):
    """Register the Ted API blueprint with the Flask app."""
    app.register_blueprint(ted_api)
    logger.info("Ted API blueprint registered successfully")