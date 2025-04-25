from flask import Blueprint, request, jsonify, send_file
import os
import logging
import numpy as np
import soundfile as sf
import json
import pickle
import sys
from datetime import datetime

# Add the root directory to the path so we can import our modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from transcription import AudioTranscriber

# Configure logging
logger = logging.getLogger(__name__)

# Create blueprint
transcription_bp = Blueprint('transcription', __name__)

# Initialize components
audio_transcriber = AudioTranscriber()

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
        logger.error(f"Error loading sessions in transcription endpoints: {str(e)}")
        return {}

# Save sessions
def save_sessions(sessions):
    try:
        with open(SESSIONS_FILE, 'wb') as f:
            pickle.dump(sessions, f)
        logger.info(f"Saved {len(sessions)} sessions to disk after transcription")
    except Exception as e:
        logger.error(f"Error saving sessions after transcription: {str(e)}")

@transcription_bp.route('/transcribe/<session_id>', methods=['POST'])
def transcribe_audio(session_id):
    """
    Transcribe audio from a session, detecting voice segments and providing timing information.
    This endpoint uses AI-powered voice detection with advanced options for distant voice enhancement.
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
        data = request.json or {}
        
        # Transcription parameters
        sensitivity = float(data.get('sensitivity', 0.5))
        min_silence_len = int(data.get('min_silence_len', 500))
        silence_thresh = int(data.get('silence_thresh', -40))  # Convert to int since transcribe_audio expects an int
        max_keywords = int(data.get('max_keywords', 5))
        
        # Load the audio file
        audio, sr = sf.read(converted_file)
        
        # Create directory for transcription results
        transcription_dir = os.path.join(TEMP_DIR, session_id, "transcription")
        os.makedirs(transcription_dir, exist_ok=True)
        
        # Generate file paths
        transcript_file_path = os.path.join(transcription_dir, "transcript")
        
        # 1. Generate transcript with voice segments
        logger.info(f"Transcribing audio for session {session_id} (sensitivity={sensitivity})")
        transcript = audio_transcriber.transcribe_audio(
            audio, sr, 
            sensitivity=sensitivity,
            min_silence_len=min_silence_len,
            silence_thresh=silence_thresh
        )
        
        # 2. Align transcript with audio waveform for more precise timing
        logger.info(f"Aligning transcript with audio for session {session_id}")
        transcript = audio_transcriber.align_transcript_with_audio(transcript, audio, sr)
        
        # 3. Analyze sentiment of transcript segments
        logger.info(f"Analyzing transcript sentiment for session {session_id}")
        transcript_with_sentiment = audio_transcriber.analyze_transcript_sentiment(transcript)
        
        # 4. Extract keywords from transcript
        logger.info(f"Extracting keywords from transcript for session {session_id}")
        keywords = audio_transcriber.extract_keywords(transcript, max_keywords=max_keywords)
        
        # 5. Save transcript to files
        logger.info(f"Saving transcript to files for session {session_id}")
        transcript_files = audio_transcriber.save_transcript_to_file(transcript, transcript_file_path)
        
        # 6. Generate enhanced audio with special focus on distant voices
        logger.info(f"Enhancing distant voices for session {session_id}")
        enhanced_audio = audio_transcriber.enhance_distant_voices(audio, sr, transcript)
        
        # Save enhanced audio
        enhanced_path = os.path.join(transcription_dir, "enhanced_voices.wav")
        sf.write(enhanced_path, enhanced_audio, sr)
        
        # Prepare transcript data for storage (convert numpy bool to Python bool)
        clean_storage_transcript = []
        for segment in transcript:
            clean_segment = {}
            for key, value in segment.items():
                # Skip audio_chunk path to reduce storage size
                if key == 'audio_chunk':
                    continue
                # Convert numpy bool to Python bool if needed
                elif isinstance(value, np.bool_):
                    clean_segment[key] = bool(value)
                else:
                    clean_segment[key] = value
            clean_storage_transcript.append(clean_segment)
            
        # Similarly for transcript with sentiment
        clean_transcript_with_sentiment = []
        for segment in transcript_with_sentiment:
            clean_segment = {}
            for key, value in segment.items():
                if key == 'audio_chunk':
                    continue
                elif isinstance(value, np.bool_):
                    clean_segment[key] = bool(value)
                else:
                    clean_segment[key] = value
            clean_transcript_with_sentiment.append(clean_segment)
            
        # Save results to session
        session["transcription_results"] = {
            "timestamp": datetime.now().isoformat(),
            "transcript": clean_storage_transcript,
            "transcript_with_sentiment": clean_transcript_with_sentiment,
            "keywords": keywords,
            "transcript_files": transcript_files,
            "enhanced_audio_path": enhanced_path,
            "parameters": {
                "sensitivity": sensitivity,
                "min_silence_len": min_silence_len,
                "silence_thresh": silence_thresh
            }
        }
        
        # Save sessions to disk
        save_sessions(sessions)
        
        # Prepare data for JSON serialization
        # Need to convert any non-serializable types like boolean numpy arrays
        clean_transcript = []
        for segment in transcript:
            clean_segment = {}
            for key, value in segment.items():
                # Skip audio_chunk path to reduce response size
                if key == 'audio_chunk':
                    continue
                # Convert numpy bool to Python bool if needed
                elif isinstance(value, np.bool_):
                    clean_segment[key] = bool(value)
                else:
                    clean_segment[key] = value
            clean_transcript.append(clean_segment)
        
        # Create clean sentiment analysis dictionary
        sentiment_analysis = {}
        for seg in transcript_with_sentiment:
            if "sentiment" in seg:
                # First convert any numpy booleans in the sentiment dictionary
                clean_sentiment = {}
                for k, v in seg["sentiment"].items():
                    if isinstance(v, np.bool_):
                        clean_sentiment[k] = bool(v)
                    else:
                        clean_sentiment[k] = v
                sentiment_analysis[seg["segment"]] = clean_sentiment
        
        # Return the transcription results
        return jsonify({
            "session_id": session_id,
            "segments": clean_transcript,
            "sentiment_analysis": sentiment_analysis,
            "keywords": keywords,
            "transcript_files": {os.path.basename(file_path): file_path for file_path in transcript_files.values()},
            "full_text": audio_transcriber.get_transcript_text(transcript),
            "distant_voice_enhancement": True
        })
    
    except Exception as e:
        logger.error(f"Error in audio transcription: {str(e)}")
        return jsonify({"error": str(e)}), 500

@transcription_bp.route('/file/<session_id>/<file_type>', methods=['GET'])
def get_transcription_file(session_id, file_type):
    """Get a specific transcription file"""
    sessions = get_sessions()
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        
        # Check if transcription results exist
        if "transcription_results" not in session:
            return jsonify({"error": "No transcription results available"}), 404
        
        transcription_results = session["transcription_results"]
        
        # Check for specific file types
        if file_type == "enhanced_audio":
            file_path = transcription_results["enhanced_audio_path"]
            return send_file(file_path, download_name="enhanced_voices.wav", as_attachment=True)
        elif file_type == "text":
            file_path = transcription_results["transcript_files"]["text"]
            return send_file(file_path, download_name="transcript.txt", as_attachment=True)
        elif file_type == "json":
            file_path = transcription_results["transcript_files"]["json"]
            return send_file(file_path, download_name="transcript.json", as_attachment=True)
        elif file_type == "srt":
            file_path = transcription_results["transcript_files"]["srt"]
            return send_file(file_path, download_name="transcript.srt", as_attachment=True)
        else:
            return jsonify({"error": f"File type '{file_type}' not found in transcription results"}), 404
        
    except Exception as e:
        logger.error(f"Error getting transcription file: {str(e)}")
        return jsonify({"error": str(e)}), 500

@transcription_bp.route('/enhanced/<session_id>', methods=['GET'])
def get_enhanced_audio(session_id):
    """Get the enhanced audio with distant voices amplified"""
    sessions = get_sessions()
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        
        # Check if transcription results exist
        if "transcription_results" not in session:
            return jsonify({"error": "No transcription results available"}), 404
        
        # Get enhanced audio path
        enhanced_path = session["transcription_results"]["enhanced_audio_path"]
        
        # Return the file
        return send_file(enhanced_path, download_name="enhanced_voices.wav", as_attachment=False)
    
    except Exception as e:
        logger.error(f"Error getting enhanced audio: {str(e)}")
        return jsonify({"error": str(e)}), 500

@transcription_bp.route('/summary/<session_id>', methods=['POST'])
def generate_summary(session_id):
    """
    Generate a summary of the transcribed content.
    Uses keyword extraction and segment analysis to create a concise summary.
    """
    sessions = get_sessions()
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        
        # Check if transcription results exist
        if "transcription_results" not in session:
            return jsonify({"error": "No transcription results available"}), 404
        
        transcription_results = session["transcription_results"]
        transcript = transcription_results["transcript"]
        
        # Get summary parameters
        data = request.json or {}
        max_length = int(data.get('max_length', 200))
        
        # Extract keywords and sentiment information
        keywords = transcription_results["keywords"]
        transcript_with_sentiment = transcription_results["transcript_with_sentiment"]
        
        # Create a basic summary using segment information
        # In a real system, this would use a proper summarization model
        # For now, we'll create a rules-based summary based on:
        # 1. Keywords identified
        # 2. Sentiment analysis
        # 3. Most important segments (distant voice segments given priority)
        
        # Start with a base summary
        summary = "Audio contains "
        
        # Count segments and distant voice segments
        total_segments = len(transcript)
        # Convert numpy bool_ to Python bool if needed
        distant_segments = sum(1 for seg in transcript if bool(seg.get("is_distant", False)))
        
        summary += f"{total_segments} voice segments"
        if distant_segments > 0:
            summary += f", of which {distant_segments} are distant voices"
        
        # Add duration
        try:
            first_start = float(transcript[0]["start_time"].replace("s", ""))
            last_end = float(transcript[-1]["end_time"].replace("s", ""))
            duration = last_end - first_start
            summary += f". Total duration is approximately {duration:.1f} seconds"
        except (IndexError, ValueError):
            pass
        
        # Add keyword information
        if keywords:
            summary += ". Main topics include: "
            summary += ", ".join(kw["word"] for kw in keywords[:3])
        
        # Add sentiment overview - safe handling of possible numpy types
        if transcript_with_sentiment:
            # Count different sentiment categories with safe conversion
            pos_count = 0
            neutral_count = 0
            neg_count = 0
            
            for seg in transcript_with_sentiment:
                sentiment = seg.get("sentiment", {})
                category = sentiment.get("category", "")
                if category == "positive":
                    pos_count += 1
                elif category == "neutral":
                    neutral_count += 1
                elif category == "negative":
                    neg_count += 1
            
            sentiment_counts = {
                "positive": pos_count,
                "neutral": neutral_count,
                "negative": neg_count
            }
            
            # Determine overall sentiment
            max_sentiment = max(sentiment_counts.items(), key=lambda x: x[1])
            if max_sentiment[1] > 0:
                summary += f". The overall tone is {max_sentiment[0]}"
        
        # Ensure the summary doesn't exceed max_length
        if len(summary) > max_length:
            summary = summary[:max_length-3] + "..."

        # Prepare a clean keywords list without numpy types
        clean_keywords = []
        for kw in keywords:
            clean_kw = {}
            for k, v in kw.items():
                if isinstance(v, np.bool_):
                    clean_kw[k] = bool(v)
                elif isinstance(v, np.integer):
                    clean_kw[k] = int(v)
                elif isinstance(v, np.floating):
                    clean_kw[k] = float(v)
                else:
                    clean_kw[k] = v
            clean_keywords.append(clean_kw)
            
        return jsonify({
            "session_id": session_id,
            "summary": summary,
            "keywords": clean_keywords,
            "sentiment_overview": {
                "positive": pos_count,
                "neutral": neutral_count,
                "negative": neg_count
            }
        })
        
    except Exception as e:
        logger.error(f"Error generating summary: {str(e)}")
        return jsonify({"error": str(e)}), 500