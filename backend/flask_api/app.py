from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import sys
import json
import time
import base64
import tempfile
import numpy as np
import soundfile as sf
from werkzeug.utils import secure_filename

# Add parent directory to path to import from sibling modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Import from other modules
from bridge.java_bridge import JavaBridge
import audio_processor
import voice_detector
import audio_splitter

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing

# Initialize Java Bridge
java_bridge = JavaBridge(host='localhost', port=8765)

# Configure upload folder for temporary files
UPLOAD_FOLDER = tempfile.mkdtemp()
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 1024 * 1024 * 1024  # 1GB max upload

# Configure supported audio extensions
ALLOWED_EXTENSIONS = {'wav', 'mp3', 'aac', 'm4a', 'flac', 'ogg', 'mp4', 'mov', 'avi'}

def allowed_file(filename):
    """Check if file has an allowed extension"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'ok',
        'timestamp': int(time.time()),
        'java_bridge_connected': java_bridge.is_connected(),
        'version': '1.0.0'
    })

@app.route('/api/process-audio', methods=['POST'])
def process_audio():
    """
    Process uploaded audio file
    
    This endpoint accepts audio files, performs voice detection, enhancement,
    and returns detailed analysis results.
    """
    # Check if file is in request
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    
    # Check if filename is empty
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    # Check if file has allowed extension
    if not (file and allowed_file(file.filename)):
        return jsonify({'error': 'Invalid file format'}), 400
    
    # Get processing parameters from request
    enhancement_level = float(request.form.get('enhancement_level', 1.0))
    noise_reduction = float(request.form.get('noise_reduction', 0.7))
    detect_speakers = request.form.get('detect_speakers', 'false').lower() == 'true'
    
    try:
        # Save uploaded file
        filename = secure_filename(file.filename)
        temp_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(temp_path)
        
        # Convert to WAV if needed
        from audio_converter import AudioConverter
        converter = AudioConverter()
        audio, sr, wav_path = converter.convert_to_wav_from_path(temp_path)
        
        # Detect voice segments
        voice_detector_instance = voice_detector.VoiceDetector()
        voice_mask = voice_detector_instance.detect_voice(audio, sr)
        
        # Process audio to enhance voices
        processor = audio_processor.AudioProcessor()
        enhanced_audio = processor.process_audio(
            audio, 
            voice_mask, 
            amplification_factor=enhancement_level,
            noise_reduction=noise_reduction
        )
        
        # Save enhanced audio
        output_filename = f"enhanced_{filename.rsplit('.', 1)[0]}.wav"
        output_path = os.path.join(app.config['UPLOAD_FOLDER'], output_filename)
        sf.write(output_path, enhanced_audio, sr)
        
        # Split audio if needed
        splitter = audio_splitter.AudioSplitter()
        voices, background, _ = splitter.split_voice_from_background(
            audio, sr, voice_mask
        )
        
        voices_output_path = os.path.join(app.config['UPLOAD_FOLDER'], f"voices_{filename.rsplit('.', 1)[0]}.wav")
        background_output_path = os.path.join(app.config['UPLOAD_FOLDER'], f"background_{filename.rsplit('.', 1)[0]}.wav")
        
        sf.write(voices_output_path, voices, sr)
        sf.write(background_output_path, background, sr)
        
        # Process with Java core if connected
        java_processing_result = {}
        if java_bridge.is_connected():
            try:
                # Read file as binary for sending to Java
                with open(wav_path, 'rb') as f:
                    audio_data = f.read()
                
                # Send to Java core for processing
                java_processing_result = java_bridge.process_audio(audio_data)
            except Exception as e:
                print(f"Error processing with Java core: {e}")
        
        # Detect speakers if requested
        speaker_data = []
        if detect_speakers:
            try:
                from speaker_recognizer import SpeakerRecognizer
                
                # Initialize speaker recognizer
                recognizer = SpeakerRecognizer()
                
                # Split by speaker turn
                segments = splitter.split_by_speaker_turn(
                    audio, 
                    sr, 
                    voice_detector_instance, 
                    recognizer
                )
                
                # Extract speaker data
                for i, segment in enumerate(segments):
                    speaker_data.append({
                        'id': segment.get('speaker_id', f"speaker_{i}"),
                        'start_time': segment.get('start_time', 0),
                        'end_time': segment.get('end_time', 0),
                        'probability': segment.get('probability', 0),
                        'gender': segment.get('gender', 'unknown')
                    })
            except Exception as e:
                print(f"Error in speaker recognition: {e}")
        
        # Read files as base64 for response
        def file_to_base64(file_path):
            try:
                with open(file_path, 'rb') as f:
                    return base64.b64encode(f.read()).decode('utf-8')
            except Exception as e:
                print(f"Error encoding file {file_path}: {e}")
                return None
        
        # Prepare response
        response = {
            'status': 'success',
            'original_filename': filename,
            'sample_rate': sr,
            'duration': len(audio) / sr,
            'channels': 1 if len(audio.shape) == 1 else audio.shape[1],
            'enhancement_level': enhancement_level,
            'noise_reduction': noise_reduction,
            'voice_detected': voice_mask.any(),
            'voice_segments': int(voice_mask.sum()),
            'speakers': speaker_data,
            'file_urls': {
                'enhanced': f"/api/download/{output_filename}",
                'voices_only': f"/api/download/{os.path.basename(voices_output_path)}",
                'background_only': f"/api/download/{os.path.basename(background_output_path)}"
            },
            'java_processing': java_processing_result
        }
        
        # Include audio data if not too large
        if os.path.getsize(output_path) < 10 * 1024 * 1024:  # Only include if < 10MB
            response['audio_data'] = {
                'enhanced': file_to_base64(output_path),
                'voices_only': file_to_base64(voices_output_path),
                'background_only': file_to_base64(background_output_path)
            }
        
        return jsonify(response)
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500
    finally:
        # Clean up temporary files
        try:
            if os.path.exists(temp_path):
                os.remove(temp_path)
        except:
            pass

@app.route('/api/download/<filename>', methods=['GET'])
def download_file(filename):
    """Download processed audio file"""
    try:
        return send_from_directory(
            app.config['UPLOAD_FOLDER'], 
            filename, 
            as_attachment=True
        )
    except Exception as e:
        return jsonify({'error': str(e)}), 404

@app.route('/api/transmitters', methods=['GET'])
def get_transmitters():
    """Get all detected transmitters from Java core"""
    try:
        if not java_bridge.is_connected():
            return jsonify({'error': 'Java bridge not connected'}), 503
            
        transmitters = java_bridge.get_transmitters()
        return jsonify({'transmitters': transmitters})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/transmitters/<transmitter_id>/disable', methods=['POST'])
def disable_transmitter(transmitter_id):
    """Disable a sound cannon transmitter"""
    try:
        if not java_bridge.is_connected():
            return jsonify({'error': 'Java bridge not connected'}), 503
            
        success = java_bridge.disable_sound_cannon(transmitter_id)
        return jsonify({'success': success})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/detection/start', methods=['POST'])
def start_detection():
    """Start transmitter detection"""
    try:
        if not java_bridge.is_connected():
            return jsonify({'error': 'Java bridge not connected'}), 503
            
        data = request.get_json() or {}
        interval = float(data.get('interval', 1.0))
        auto_disable = data.get('auto_disable', True)
        
        success = java_bridge.start_detection(interval, auto_disable)
        return jsonify({'success': success})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/detection/stop', methods=['POST'])
def stop_detection():
    """Stop transmitter detection"""
    try:
        if not java_bridge.is_connected():
            return jsonify({'error': 'Java bridge not connected'}), 503
            
        success = java_bridge.stop_detection()
        return jsonify({'success': success})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/simulate-transmitter', methods=['POST'])
def simulate_transmitter():
    """Simulate a transmitter (for testing)"""
    try:
        if not java_bridge.is_connected():
            return jsonify({'error': 'Java bridge not connected'}), 503
            
        data = request.get_json() or {}
        band = data.get('band')
        sound_cannon = data.get('sound_cannon', False)
        
        transmitter = java_bridge.simulate_transmitter(band, sound_cannon)
        return jsonify({'transmitter': transmitter})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/speakers/identify', methods=['POST'])
def identify_speakers():
    """
    Identify speakers in an audio file
    
    This endpoint performs speaker diarization and identification
    to tag different speakers in the audio.
    """
    # Check if file is in request
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    
    # Check if filename is empty
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    # Check if file has allowed extension
    if not (file and allowed_file(file.filename)):
        return jsonify({'error': 'Invalid file format'}), 400
    
    try:
        # Save uploaded file
        filename = secure_filename(file.filename)
        temp_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(temp_path)
        
        # Convert to WAV if needed
        from audio_converter import AudioConverter
        converter = AudioConverter()
        audio, sr, wav_path = converter.convert_to_wav_from_path(temp_path)
        
        # Initialize required components
        voice_detector_instance = voice_detector.VoiceDetector()
        voice_mask = voice_detector_instance.detect_voice(audio, sr)
        
        from speaker_recognizer import SpeakerRecognizer
        recognizer = SpeakerRecognizer()
        
        # Split audio by speaker
        splitter = audio_splitter.AudioSplitter()
        segments = splitter.split_by_speaker_turn(
            audio, 
            sr, 
            voice_detector_instance, 
            recognizer
        )
        
        # Save each speaker segment to a separate file
        segment_files = splitter.extract_segments_to_files(
            segments, sr, app.config['UPLOAD_FOLDER']
        )
        
        # Prepare response with speaker data
        speakers = []
        for i, segment in enumerate(segments):
            speakers.append({
                'id': segment.get('speaker_id', f"speaker_{i}"),
                'start_time': segment.get('start_time', 0),
                'end_time': segment.get('end_time', 0),
                'duration': segment.get('end_time', 0) - segment.get('start_time', 0),
                'probability': segment.get('probability', 0),
                'gender': segment.get('gender', 'unknown'),
                'file_url': f"/api/download/{os.path.basename(segment_files[i])}" if i < len(segment_files) else None
            })
        
        return jsonify({
            'status': 'success',
            'speakers': speakers,
            'total_speakers': len(set(s.get('speaker_id', '') for s in segments if 'speaker_id' in s)),
            'duration': len(audio) / sr
        })
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500
    finally:
        # Clean up temporary files
        try:
            if os.path.exists(temp_path):
                os.remove(temp_path)
        except:
            pass

if __name__ == '__main__':
    from flask import send_from_directory
    app.run(host='0.0.0.0', port=5001, debug=True)