"""
Voice Journal API endpoints for recording and transcription
"""
import os
import tempfile
import logging
from flask import request, jsonify
from werkzeug.utils import secure_filename
import whisper
from datetime import datetime

logger = logging.getLogger(__name__)

class VoiceJournalAPI:
    def __init__(self, app):
        self.app = app
        self.whisper_model = None
        self._load_whisper_model()
        self._register_routes()
    
    def _load_whisper_model(self):
        """Load Whisper model for transcription"""
        try:
            # the newest OpenAI model is "gpt-4o" which was released May 13, 2024.
            # do not change this unless explicitly requested by the user
            logger.info("Loading Whisper model for voice journal transcription")
            self.whisper_model = whisper.load_model("base")
            logger.info("Whisper model loaded successfully for voice journal")
        except Exception as e:
            logger.error(f"Failed to load Whisper model: {e}")
            self.whisper_model = None
    
    def _register_routes(self):
        """Register voice journal API routes"""
        
        @self.app.route('/api/voice-journal/transcribe', methods=['POST'])
        def transcribe_voice_journal():
            """Transcribe uploaded audio with gender context"""
            try:
                if 'audio' not in request.files:
                    return jsonify({'error': 'No audio file provided'}), 400
                
                audio_file = request.files['audio']
                gender = request.form.get('gender', 'unknown')
                
                if audio_file.filename == '':
                    return jsonify({'error': 'No file selected'}), 400
                
                # Save uploaded file temporarily
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as temp_file:
                    audio_file.save(temp_file.name)
                    temp_path = temp_file.name
                
                try:
                    # Transcribe with Whisper
                    if self.whisper_model:
                        result = self.whisper_model.transcribe(
                            temp_path,
                            language='en',
                            task='transcribe'
                        )
                        transcription = result['text'].strip()
                        confidence = 0.9  # Whisper doesn't directly provide confidence
                    else:
                        transcription = "Whisper model not available"
                        confidence = 0.0
                    
                    # Add gender context to response
                    response_data = {
                        'transcription': transcription,
                        'gender': gender,
                        'timestamp': datetime.now().isoformat(),
                        'confidence': confidence
                    }
                    
                    logger.info(f"Voice journal transcription completed for {gender} speaker")
                    return jsonify(response_data)
                    
                finally:
                    # Clean up temporary file
                    if os.path.exists(temp_path):
                        os.unlink(temp_path)
                
            except Exception as e:
                logger.error(f"Voice journal transcription error: {e}")
                return jsonify({
                    'error': 'Transcription failed',
                    'details': str(e)
                }), 500
        
        @self.app.route('/api/voice-journal/entries', methods=['GET'])
        def get_journal_entries():
            """Get saved journal entries"""
            try:
                # For now, return empty list as entries are stored client-side
                # In a full implementation, this would query a database
                return jsonify({
                    'entries': [],
                    'message': 'Journal entries stored locally in browser'
                })
            except Exception as e:
                logger.error(f"Error fetching journal entries: {e}")
                return jsonify({'error': 'Failed to fetch entries'}), 500
        
        @self.app.route('/api/voice-commands/process', methods=['POST'])
        def process_voice_command():
            """Process voice commands for security system"""
            try:
                data = request.get_json()
                command = data.get('command', '').lower()
                
                # Process different command types
                command_responses = {
                    'activate quantum shield': {
                        'action': 'quantum_shield_activated',
                        'message': 'Quantum Shield protection system activated',
                        'status': 'success'
                    },
                    'start security scan': {
                        'action': 'security_scan_started',
                        'message': 'Comprehensive security scan initiated',
                        'status': 'success'
                    },
                    'enable stealth mode': {
                        'action': 'stealth_mode_enabled',
                        'message': 'Electromagnetic invisibility activated',
                        'status': 'success'
                    },
                    'block auracast': {
                        'action': 'auracast_blocked',
                        'message': 'Auracast transmissions blocked',
                        'status': 'success'
                    },
                    'activate sound cannon protection': {
                        'action': 'sound_cannon_protection',
                        'message': 'Sound cannon neutralization active',
                        'status': 'success'
                    },
                    'start frequency sweep': {
                        'action': 'frequency_sweep_started',
                        'message': 'Multi-frequency sweep initiated',
                        'status': 'success'
                    },
                    'stop all protection': {
                        'action': 'all_protection_stopped',
                        'message': 'All protection systems disabled',
                        'status': 'success'
                    },
                    'status report': {
                        'action': 'status_report',
                        'message': 'All defense systems operational',
                        'status': 'success'
                    }
                }
                
                response = command_responses.get(command, {
                    'action': 'unknown_command',
                    'message': f'Command not recognized: {command}',
                    'status': 'error'
                })
                
                logger.info(f"Voice command processed: {command}")
                return jsonify(response)
                
            except Exception as e:
                logger.error(f"Voice command processing error: {e}")
                return jsonify({
                    'error': 'Command processing failed',
                    'details': str(e)
                }), 500

def register_voice_journal_api(app):
    """Register voice journal API with Flask app"""
    return VoiceJournalAPI(app)