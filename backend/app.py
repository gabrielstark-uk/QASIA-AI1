from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import tempfile
import time
import json
import numpy as np
import soundfile as sf
import io
import sys

# Add parent directory to path for importing our audio modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Import our audio modules
from audio_processor import AudioProcessor
from voice_detector import VoiceDetector
from audio_converter import AudioConverter
from audio_splitter import AudioSplitter
from transcription import AudioTranscriber

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configure upload folder
UPLOAD_FOLDER = os.path.join(tempfile.gettempdir(), 'audio_uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 1024 * 1024 * 1024  # 1 GB max upload size

# Initialize audio components
audio_processor = AudioProcessor()
voice_detector = VoiceDetector()
audio_converter = AudioConverter()
audio_splitter = AudioSplitter()
audio_transcriber = AudioTranscriber()

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "Voice Enhancer API is running"})

@app.route('/api/formats', methods=['GET'])
def get_formats():
    """Get supported audio formats"""
    formats = audio_converter.get_supported_formats()
    return jsonify({"formats": formats})

@app.route('/api/upload', methods=['POST'])
def upload_file():
    """Upload and convert audio file"""
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    filename = secure_filename(file.filename)
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(file_path)
    
    try:
        # Convert the file to WAV
        audio_data, sample_rate, temp_path = audio_converter.convert_to_wav_from_path(file_path)
        
        # Create a unique session ID
        session_id = str(int(time.time()))
        
        # Save session data
        session_data = {
            'audio_path': temp_path,
            'original_path': file_path,
            'sample_rate': sample_rate,
            'filename': filename
        }
        
        # Store in a temporary JSON file
        session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
        with open(session_file, 'w') as f:
            json.dump(session_data, f)
        
        # Return preview data
        duration = len(audio_data) / sample_rate
        
        return jsonify({
            "success": True,
            "message": "File uploaded and converted successfully",
            "session_id": session_id,
            "filename": filename,
            "duration": duration,
            "sample_rate": sample_rate
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/preview/<session_id>', methods=['GET'])
def get_preview(session_id):
    """Get audio preview (5 seconds)"""
    session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
    
    if not os.path.exists(session_file):
        return jsonify({"error": "Session not found"}), 404
    
    with open(session_file, 'r') as f:
        session_data = json.load(f)
    
    audio_path = session_data['audio_path']
    sample_rate = session_data['sample_rate']
    
    # Read audio file
    audio_data, _ = sf.read(audio_path)
    
    # Get a preview (first 5 seconds)
    preview_length = min(len(audio_data), 5 * sample_rate)
    preview_data = audio_data[:preview_length]
    
    # Save to a temporary file
    with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
        preview_path = f.name
        sf.write(preview_path, preview_data, sample_rate)
    
    # Return the file
    return send_file(preview_path, as_attachment=True, 
                     download_name="preview.wav", mimetype="audio/wav")

@app.route('/api/enhance', methods=['POST'])
def enhance_audio():
    """Enhance audio with voice detection and processing"""
    data = request.get_json()
    
    session_id = data.get('session_id')
    voice_threshold = float(data.get('voice_threshold', 0.5))
    amplification_factor = float(data.get('amplification_factor', 2.0))
    noise_reduction = float(data.get('noise_reduction', 0.7))
    distant_focus = float(data.get('distant_focus', 0.7))
    
    session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
    
    if not os.path.exists(session_file):
        return jsonify({"error": "Session not found"}), 404
    
    with open(session_file, 'r') as f:
        session_data = json.load(f)
    
    audio_path = session_data['audio_path']
    sample_rate = session_data['sample_rate']
    
    # Read audio file
    audio_data, _ = sf.read(audio_path)
    
    try:
        # Detect voice segments
        voice_mask = voice_detector.detect_voice(
            audio_data, sample_rate, threshold=voice_threshold
        )
        
        # Process audio
        enhanced_audio = audio_processor.process_audio(
            audio_data, 
            voice_mask, 
            amplification_factor=amplification_factor * (1 + distant_focus*0.5),
            noise_reduction=noise_reduction
        )
        
        # Save to a temporary file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
            enhanced_path = f.name
            sf.write(enhanced_path, enhanced_audio, sample_rate)
        
        # Update session data
        session_data['enhanced_path'] = enhanced_path
        with open(session_file, 'w') as f:
            json.dump(session_data, f)
        
        return jsonify({
            "success": True,
            "message": "Audio enhanced successfully",
            "session_id": session_id
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/enhanced/<session_id>', methods=['GET'])
def get_enhanced(session_id):
    """Get enhanced audio file"""
    session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
    
    if not os.path.exists(session_file):
        return jsonify({"error": "Session not found"}), 404
    
    with open(session_file, 'r') as f:
        session_data = json.load(f)
    
    enhanced_path = session_data.get('enhanced_path')
    
    if not enhanced_path or not os.path.exists(enhanced_path):
        return jsonify({"error": "Enhanced audio not found"}), 404
    
    # Return the file
    return send_file(enhanced_path, as_attachment=True, 
                     download_name="enhanced.wav", mimetype="audio/wav")

@app.route('/api/split', methods=['POST'])
def split_audio():
    """Split audio using different methods"""
    data = request.get_json()
    
    session_id = data.get('session_id')
    split_type = data.get('split_type', 'voice_background')
    params = data.get('params', {})
    
    session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
    
    if not os.path.exists(session_file):
        return jsonify({"error": "Session not found"}), 404
    
    with open(session_file, 'r') as f:
        session_data = json.load(f)
    
    audio_path = session_data['audio_path']
    sample_rate = session_data['sample_rate']
    
    # Read audio file
    audio_data, _ = sf.read(audio_path)
    
    try:
        # Initialize audio splitter
        splitter = AudioSplitter()
        split_results = {}
        
        if split_type == 'stereo_mono':
            if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
                left_channel, right_channel, sr = splitter.split_stereo_to_mono(audio_data, sample_rate)
                
                # Save results to temporary files
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                    left_path = f.name
                    sf.write(left_path, left_channel, sr)
                    split_results['left_channel'] = left_path
                
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                    right_path = f.name
                    sf.write(right_path, right_channel, sr)
                    split_results['right_channel'] = right_path
            else:
                return jsonify({"error": "Audio is not stereo"}), 400
        
        elif split_type == 'frequency_bands':
            bands = params.get('bands', 3)
            band_results, sr = splitter.split_by_frequency_bands(audio_data, sample_rate, bands=bands)
            
            band_names = ["low", "mid", "high"] if bands == 3 else ["low", "low_mid", "high_mid", "high"]
            for i, band in enumerate(band_results):
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                    band_path = f.name
                    sf.write(band_path, band, sr)
                    split_results[band_names[i]] = band_path
        
        elif split_type == 'voice_background':
            voice_threshold = float(params.get('voice_threshold', 0.5))
            
            # Detect voice
            voice_mask = voice_detector.detect_voice(audio_data, sample_rate, threshold=voice_threshold)
            
            # Split voice from background
            voice_only, background_only, sr = splitter.split_voice_from_background(audio_data, sample_rate, voice_mask)
            
            with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                voice_path = f.name
                sf.write(voice_path, voice_only, sr)
                split_results['voice_only'] = voice_path
            
            with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                background_path = f.name
                sf.write(background_path, background_only, sr)
                split_results['background_only'] = background_path
        
        elif split_type == 'audio_stems':
            # Detect voice for better stem separation
            voice_mask = voice_detector.detect_voice(audio_data, sample_rate, threshold=0.5)
            
            # Split audio to stems
            stems, sr = splitter.split_audio_to_stems(audio_data, sample_rate, voice_mask)
            
            for stem_name, stem_audio in stems.items():
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                    stem_path = f.name
                    sf.write(stem_path, stem_audio, sr)
                    split_results[stem_name] = stem_path
        
        elif split_type == 'ai_noise_separator':
            num_components = int(params.get('num_components', 3))
            sensitivity = float(params.get('sensitivity', 0.7))
            
            # Use AI to separate noise components
            components = splitter.ai_separate_noise_components(
                audio_data, sample_rate, num_components=num_components, sensitivity=sensitivity
            )
            
            for comp_name, comp_audio in components.items():
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                    comp_path = f.name
                    sf.write(comp_path, comp_audio, sample_rate)
                    split_results[comp_name] = comp_path
        
        # Update session data
        session_data['split_results'] = split_results
        with open(session_file, 'w') as f:
            json.dump(session_data, f)
        
        return jsonify({
            "success": True,
            "message": f"Audio split successfully using {split_type} method",
            "session_id": session_id,
            "components": list(split_results.keys())
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/split/<session_id>/<component>', methods=['GET'])
def get_split_component(session_id, component):
    """Get a specific split component"""
    session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
    
    if not os.path.exists(session_file):
        return jsonify({"error": "Session not found"}), 404
    
    with open(session_file, 'r') as f:
        session_data = json.load(f)
    
    split_results = session_data.get('split_results', {})
    
    if component not in split_results:
        return jsonify({"error": f"Component {component} not found"}), 404
    
    component_path = split_results[component]
    
    if not os.path.exists(component_path):
        return jsonify({"error": f"Component file not found"}), 404
    
    # Return the file
    return send_file(component_path, as_attachment=True, 
                     download_name=f"{component}.wav", mimetype="audio/wav")

@app.route('/api/transcribe', methods=['POST'])
def transcribe_audio():
    """Transcribe audio file"""
    data = request.get_json()
    
    session_id = data.get('session_id')
    sensitivity = float(data.get('sensitivity', 0.5))
    
    session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
    
    if not os.path.exists(session_file):
        return jsonify({"error": "Session not found"}), 404
    
    with open(session_file, 'r') as f:
        session_data = json.load(f)
    
    audio_path = session_data.get('enhanced_path', session_data['audio_path'])
    sample_rate = session_data['sample_rate']
    
    # Read audio file
    audio_data, _ = sf.read(audio_path)
    
    try:
        # Transcribe audio
        transcript_segments = audio_transcriber.transcribe_audio(
            audio_data, sample_rate, sensitivity=sensitivity
        )
        
        # Get full transcript text
        transcript_text = audio_transcriber.get_transcript_text(transcript_segments)
        
        # Return transcript data
        return jsonify({
            "success": True,
            "transcript_text": transcript_text,
            "segments": transcript_segments
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/cleanup/<session_id>', methods=['DELETE'])
def cleanup_session(session_id):
    """Clean up session files"""
    session_file = os.path.join(app.config['UPLOAD_FOLDER'], f"session_{session_id}.json")
    
    if not os.path.exists(session_file):
        return jsonify({"error": "Session not found"}), 404
    
    with open(session_file, 'r') as f:
        session_data = json.load(f)
    
    # Clean up files
    for key in ['audio_path', 'original_path', 'enhanced_path']:
        if key in session_data and os.path.exists(session_data[key]):
            os.remove(session_data[key])
    
    # Clean up split results
    for path in session_data.get('split_results', {}).values():
        if os.path.exists(path):
            os.remove(path)
    
    # Remove session file
    os.remove(session_file)
    
    return jsonify({
        "success": True,
        "message": "Session cleaned up successfully"
    })

# Add a method to the AudioConverter class for file path conversion
def convert_to_wav_from_path(self, file_path):
    """
    Convert a file at the given path to WAV format.
    
    Args:
        file_path: Path to the file to convert
        
    Returns:
        tuple: (audio_array, sample_rate, temp_path)
    """
    file_extension = os.path.splitext(file_path)[1][1:].lower()
    
    # Process based on file type
    if file_extension == 'wav':
        # Already a WAV file, just read it
        audio, sr = sf.read(file_path)
        return audio, sr, file_path
    
    elif self.is_video_format(file_extension):
        # Use moviepy for video formats
        import moviepy.editor as mp
        
        video = mp.VideoFileClip(file_path)
        audio = video.audio
        
        with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
            temp_path = f.name
        
        audio.write_audiofile(temp_path, verbose=False, logger=None)
        audio_array, sr = sf.read(temp_path)
        return audio_array, sr, temp_path
    
    else:
        # Use pydub for other audio formats
        from pydub import AudioSegment
        
        audio = AudioSegment.from_file(file_path, format=file_extension)
        
        with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
            temp_path = f.name
        
        audio.export(temp_path, format="wav")
        audio_array, sr = sf.read(temp_path)
        return audio_array, sr, temp_path

# Add the method to the AudioConverter class
AudioConverter.convert_to_wav_from_path = convert_to_wav_from_path

if __name__ == '__main__':
    # Run the app
    port = int(os.environ.get('PORT', 5001))  # Use port 5001 to avoid conflict with Streamlit
    app.run(host='0.0.0.0', port=port, debug=True)