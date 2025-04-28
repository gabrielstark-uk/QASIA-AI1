"""
Emotion Analysis API Endpoints for Audify AI
--------------------------------------------

This module provides API endpoints for emotion and sentiment analysis
features in Audify AI.
"""

import os
import json
import logging
import tempfile
from flask import Blueprint, request, jsonify, session
from werkzeug.utils import secure_filename
import numpy as np
import soundfile as sf

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from emotion_analyzer import EmotionAnalyzer
from api.auth_utils import require_auth, get_user_from_token
from transcription import AudioTranscriber

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize the Emotion Analyzer
emotion_analyzer = EmotionAnalyzer()

# Initialize the Audio Transcriber for text-based analysis
transcriber = AudioTranscriber()

# Create Blueprint
emotion_bp = Blueprint('emotion', __name__, url_prefix='/api/emotion')

@emotion_bp.route('/analyze', methods=['POST'])
@require_auth
def analyze_emotion():
    """
    Analyze emotion in an audio file.
    
    This endpoint accepts an audio file upload and returns an analysis
    of the emotional content in the audio, including:
    - Dominant emotions
    - Emotion timeline
    - Sentiment scores
    - Confidence levels
    
    Request:
    - Multipart form with 'audio' file
    - Optional 'include_transcript' parameter (boolean)
    
    Response:
    - JSON with emotion analysis results
    """
    try:
        user_id = get_user_from_token(request)
        logger.info(f"Processing emotion analysis request for user {user_id}")
        
        # Check if file was uploaded
        if 'audio' not in request.files:
            return jsonify({
                'success': False,
                'message': 'No audio file provided'
            }), 400
        
        audio_file = request.files['audio']
        if audio_file.filename == '':
            return jsonify({
                'success': False,
                'message': 'No file selected'
            }), 400
        
        # Get parameters
        include_transcript = request.form.get('include_transcript', 'false').lower() == 'true'
        
        # Save file temporarily
        temp_dir = tempfile.mkdtemp()
        filename = secure_filename(audio_file.filename)
        temp_path = os.path.join(temp_dir, filename)
        audio_file.save(temp_path)
        
        # Load audio file
        try:
            audio, sr = sf.read(temp_path)
            logger.info(f"Audio loaded: {audio.shape}, sample rate: {sr}")
        except Exception as e:
            logger.error(f"Error loading audio file: {str(e)}")
            return jsonify({
                'success': False,
                'message': f'Error loading audio file: {str(e)}'
            }), 400
        
        # Get transcript if requested
        transcript = None
        transcript_text = None
        if include_transcript:
            logger.info("Generating transcript for emotion analysis")
            try:
                transcript = transcriber.transcribe(audio, sr)
                transcript_text = transcript.get('text', '')
                logger.info(f"Generated transcript of length {len(transcript_text)}")
            except Exception as e:
                logger.error(f"Error generating transcript: {str(e)}")
                # Continue with analysis even without transcript
        
        # Perform emotion analysis
        analysis_result = emotion_analyzer.analyze_audio_emotion(
            audio=audio,
            sr=sr,
            transcript=transcript_text
        )
        
        # Add transcript to result if included
        if transcript:
            analysis_result['transcript'] = transcript
        
        # Clean up temporary file
        try:
            os.remove(temp_path)
            os.rmdir(temp_dir)
        except:
            pass
        
        return jsonify({
            'success': True,
            'analysis': analysis_result
        }), 200
    
    except Exception as e:
        logger.error(f"Error in emotion analysis: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Error processing emotion analysis: {str(e)}'
        }), 500

@emotion_bp.route('/analyze-stream', methods=['POST'])
@require_auth
def analyze_emotion_stream():
    """
    Analyze emotion in a streaming audio segment.
    
    This endpoint is designed for real-time analysis of audio segments
    during recording or playback.
    
    Request:
    - JSON with 'audio_data' (base64 encoded audio)
    - Optional 'transcript' field with text
    
    Response:
    - JSON with emotion analysis for the segment
    """
    try:
        user_id = get_user_from_token(request)
        
        # Get request data
        data = request.json
        if not data or 'audio_data' not in data:
            return jsonify({
                'success': False,
                'message': 'No audio data provided'
            }), 400
        
        # Decode audio data
        import base64
        audio_data = data.get('audio_data')
        transcript = data.get('transcript')
        
        try:
            # Decode base64 audio
            audio_bytes = base64.b64decode(audio_data)
            
            # Save to temporary file
            temp_dir = tempfile.mkdtemp()
            temp_path = os.path.join(temp_dir, 'stream_segment.wav')
            
            with open(temp_path, 'wb') as f:
                f.write(audio_bytes)
            
            # Load audio
            audio, sr = sf.read(temp_path)
        except Exception as e:
            logger.error(f"Error decoding audio data: {str(e)}")
            return jsonify({
                'success': False,
                'message': f'Error decoding audio data: {str(e)}'
            }), 400
        
        # Perform streamlined emotion analysis
        # For streaming, we focus on speed over comprehensive analysis
        analysis_result = emotion_analyzer.analyze_audio_emotion(
            audio=audio,
            sr=sr,
            transcript=transcript,
            segment_duration=1.0  # Use shorter segments for faster analysis
        )
        
        # Clean up
        try:
            os.remove(temp_path)
            os.rmdir(temp_dir)
        except:
            pass
        
        # Return streamlined result
        return jsonify({
            'success': True,
            'segment_analysis': {
                'dominant_emotion': analysis_result['dominant_emotions'][0]['emotion'] 
                    if analysis_result['dominant_emotions'] else 'neutral',
                'emotion_scores': {e['emotion']: e['score'] for e in analysis_result['dominant_emotions']},
                'sentiment_score': analysis_result['average_sentiment_score'],
                'confidence': analysis_result['analysis_confidence']
            }
        }), 200
    
    except Exception as e:
        logger.error(f"Error in stream emotion analysis: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Error processing stream analysis: {str(e)}'
        }), 500

@emotion_bp.route('/emotions', methods=['GET'])
def get_emotions():
    """
    Get the list of emotions that can be detected.
    
    This endpoint returns information about the emotions that
    the system can detect, including descriptions.
    
    Response:
    - JSON with emotion information
    """
    emotions = emotion_analyzer.emotion_categories
    
    return jsonify({
        'success': True,
        'emotions': emotions
    }), 200