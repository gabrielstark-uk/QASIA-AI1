from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import uuid
import json
import tempfile
import sys
import numpy as np
import soundfile as sf
import logging

# Add the root directory to the path so we can import our modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from audio_converter import AudioConverter
from audio_processor import AudioProcessor
from voice_detector import VoiceDetector
from audio_splitter import AudioSplitter
from transcription import AudioTranscriber

# Create the API folder if it doesn't exist
import os
if not os.path.exists(os.path.join(os.path.dirname(__file__), 'api')):
    os.makedirs(os.path.join(os.path.dirname(__file__), 'api'))
    # Create an __init__.py file in the api folder
    with open(os.path.join(os.path.dirname(__file__), 'api', '__init__.py'), 'w') as f:
        f.write('# API package\n')

# Import the real-time monitoring blueprint
from backend.api.real_time_endpoints import real_time_bp

app = Flask(__name__)
# Configure CORS to allow requests from any origin
CORS(app, resources={r"/*": {"origins": "*", "supports_credentials": True, "methods": ["GET", "POST", "OPTIONS"]}})

# Configure logging
logging.basicConfig(level=logging.INFO, 
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Create temp directory for session files
TEMP_DIR = os.path.join(tempfile.gettempdir(), 'voice_enhancer')
os.makedirs(TEMP_DIR, exist_ok=True)

# Initialize our processing classes
audio_converter = AudioConverter()
audio_processor = AudioProcessor()
voice_detector = VoiceDetector(model_type='advanced')  # Initialize with advanced model by default
audio_splitter = AudioSplitter()
audio_transcriber = AudioTranscriber()

# Session data storage
sessions = {}

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "ok",
        "message": "Voice Enhancer Pro API is running"
    })

@app.route('/api/formats', methods=['GET'])
def get_formats():
    """Get supported audio formats"""
    formats = audio_converter.get_supported_formats()
    return jsonify({
        "formats": formats
    })

@app.route('/api/upload', methods=['POST'])
def upload_file():
    """Upload and convert audio file"""
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    try:
        # Log file details
        logger.info(f"Received file: {file.filename}")
        
        # Generate session ID
        session_id = str(uuid.uuid4())
        session_dir = os.path.join(TEMP_DIR, session_id)
        os.makedirs(session_dir, exist_ok=True)
        
        # Save original file
        original_filename = secure_filename(file.filename) if file.filename else "uploaded_file.wav"
        original_path = os.path.join(session_dir, original_filename)
        file.save(original_path)
        
        logger.info(f"Saved file to {original_path}")
        
        # Get file extension
        file_extension = ""
        if "." in original_filename:
            file_extension = original_filename.rsplit('.', 1)[1].lower()
        
        # Check if format is supported
        if file_extension not in audio_converter.get_supported_formats():
            return jsonify({"error": f"Unsupported file format: {file_extension}. Supported formats are: {', '.join(audio_converter.get_supported_formats())}"}), 400
        
        # Convert the file using our converter
        audio, sr, temp_path = audio_converter.convert_to_wav_from_path(original_path)
        logger.info(f"Successfully converted file to WAV: {temp_path}, sr={sr}, shape={audio.shape}")
        
        # Save session data
        sessions[session_id] = {
            "original_file": original_path,
            "converted_file": temp_path,
            "sample_rate": sr,
            "duration": len(audio) / sr,
            "processed": False
        }
        
        logger.info(f"File uploaded and converted: {original_filename}, Session ID: {session_id}")
        
        return jsonify({
            "session_id": session_id,
            "filename": original_filename,
            "duration": len(audio) / sr,
            "sample_rate": sr
        })
    
    except Exception as e:
        logger.error(f"Upload error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/preview/<session_id>', methods=['GET'])
def get_preview(session_id):
    """Get audio preview (5 seconds)"""
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        converted_file = session["converted_file"]
        
        # Return the file
        return send_file(converted_file, download_name="preview.wav", as_attachment=True)
    
    except Exception as e:
        logger.error(f"Preview error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/enhance', methods=['POST'])
def enhance_audio():
    """Enhance audio with voice detection and processing"""
    data = request.json
    session_id = data.get('session_id')
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get parameters
        voice_threshold = float(data.get('voice_threshold', 0.5))
        amplification_factor = float(data.get('amplification_factor', 2.0))
        noise_reduction = float(data.get('noise_reduction', 0.7))
        distant_focus = float(data.get('distant_focus', 0.7))
        model_type = data.get('model_type', 'advanced')  # Get model type (basic, cnn, transformer, advanced, ensemble)
        
        # Get session data
        session = sessions[session_id]
        converted_file = session["converted_file"]
        sr = session["sample_rate"]
        
        # Load audio
        audio, sr = sf.read(converted_file)
        
        # Detect voice segments with military-grade precision
        logger.info(f"Detecting voice with threshold: {voice_threshold}, model: {model_type}")
        voice_mask = voice_detector.detect_voice(audio, sr, threshold=voice_threshold, model_type=model_type)
        
        # Enhance audio with professional-grade processing
        logger.info(f"Processing audio with amp factor: {amplification_factor}, noise reduction: {noise_reduction}")
        enhanced_audio = audio_processor.process_audio(audio, voice_mask, 
                                                     amplification_factor=amplification_factor,
                                                     noise_reduction=noise_reduction)
        
        # Save enhanced audio
        enhanced_path = os.path.join(TEMP_DIR, session_id, "enhanced.wav")
        sf.write(enhanced_path, enhanced_audio, sr)
        
        # Update session data
        sessions[session_id]["enhanced_file"] = enhanced_path
        sessions[session_id]["processed"] = True
        sessions[session_id]["voice_mask"] = voice_mask.tolist()
        
        return jsonify({
            "session_id": session_id,
            "message": "Audio enhanced successfully"
        })
    
    except Exception as e:
        logger.error(f"Enhancement error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/enhanced/<session_id>', methods=['GET'])
def get_enhanced(session_id):
    """Get enhanced audio file"""
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    if not sessions[session_id].get("processed", False):
        return jsonify({"error": "Audio not yet processed"}), 400
    
    try:
        # Get session data
        session = sessions[session_id]
        enhanced_file = session["enhanced_file"]
        
        # Return the file
        return send_file(enhanced_file, download_name="enhanced.wav", as_attachment=True)
    
    except Exception as e:
        logger.error(f"Get enhanced error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/split', methods=['POST'])
def split_audio():
    """Split audio using different methods"""
    data = request.json
    session_id = data.get('session_id')
    split_method = data.get('method', 'voice_background')
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        converted_file = session["converted_file"]
        sr = session["sample_rate"]
        
        # Load audio
        audio, sr = sf.read(converted_file)
        
        # Create directory for split components
        split_dir = os.path.join(TEMP_DIR, session_id, "split")
        os.makedirs(split_dir, exist_ok=True)
        
        components = {}
        
        if split_method == 'stereo':
            # Split stereo to mono
            if audio.ndim == 2 and audio.shape[1] == 2:
                left, right, _ = audio_splitter.split_stereo_to_mono(audio, sr)
                
                # Save components
                left_path = os.path.join(split_dir, "left.wav")
                right_path = os.path.join(split_dir, "right.wav")
                
                sf.write(left_path, left, sr)
                sf.write(right_path, right, sr)
                
                components = {
                    "left": left_path,
                    "right": right_path
                }
            else:
                return jsonify({"error": "Audio is not stereo"}), 400
                
        elif split_method == 'frequency':
            # Split by frequency bands
            bands = audio_splitter.split_by_frequency_bands(audio, sr)
            band_names = ['low', 'mid', 'high']
            
            # Save components
            for i, band in enumerate(bands):
                band_path = os.path.join(split_dir, f"{band_names[i]}.wav")
                sf.write(band_path, band, sr)
                components[band_names[i]] = band_path
                
        elif split_method == 'voice_background':
            # Get voice mask or detect it if not available
            voice_mask = np.array(session.get("voice_mask", []))
            if len(voice_mask) == 0:
                # Use the default advanced model
                voice_mask = voice_detector.detect_voice(audio, sr, model_type='advanced')
            
            # Split voice from background
            voice, background, _ = audio_splitter.split_voice_from_background(audio, sr, voice_mask)
            
            # Save components
            voice_path = os.path.join(split_dir, "voice.wav")
            background_path = os.path.join(split_dir, "background.wav")
            
            sf.write(voice_path, voice, sr)
            sf.write(background_path, background, sr)
            
            components = {
                "voice": voice_path,
                "background": background_path
            }
            
        elif split_method == 'stems':
            # Split to stems (simplified version)
            voice_mask = np.array(session.get("voice_mask", []))
            if len(voice_mask) == 0:
                # Use the default advanced model
                voice_mask = voice_detector.detect_voice(audio, sr, model_type='advanced')
                
            stems = audio_splitter.split_audio_to_stems(audio, sr, voice_mask)
            
            # Save components
            for stem_name, stem_audio in stems.items():
                stem_path = os.path.join(split_dir, f"{stem_name}.wav")
                sf.write(stem_path, stem_audio, sr)
                components[stem_name] = stem_path
        
        elif split_method == 'ai_noise':
            # Use AI to separate noise components
            noise_components = audio_splitter.ai_separate_noise_components(audio, sr)
            
            # Save components
            for comp_name, comp_audio in noise_components.items():
                comp_path = os.path.join(split_dir, f"{comp_name}.wav")
                sf.write(comp_path, comp_audio, sr)
                components[comp_name] = comp_path
        
        # Update session data
        if "split_components" not in sessions[session_id]:
            sessions[session_id]["split_components"] = {}
        
        sessions[session_id]["split_components"][split_method] = components
        
        return jsonify({
            "session_id": session_id,
            "method": split_method,
            "components": list(components.keys())
        })
    
    except Exception as e:
        logger.error(f"Split error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/split-component/<session_id>/<component>', methods=['GET'])
def get_split_component(session_id, component):
    """Get a specific split component"""
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        
        # Find the component in any split method
        component_path = None
        
        if "split_components" in session:
            for method, components in session["split_components"].items():
                if component in components:
                    component_path = components[component]
                    break
        
        if component_path is None:
            return jsonify({"error": f"Component {component} not found"}), 404
        
        # Return the file
        return send_file(component_path, download_name=f"{component}.wav", as_attachment=True)
    
    except Exception as e:
        logger.error(f"Get component error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/transcribe', methods=['POST'])
def transcribe_audio():
    """Transcribe audio file"""
    data = request.json
    session_id = data.get('session_id')
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get parameters
        sensitivity = float(data.get('sensitivity', 0.5))
        
        # Get session data
        session = sessions[session_id]
        
        # Choose which file to transcribe (original, enhanced, or a component)
        file_type = data.get('file_type', 'enhanced')
        
        if file_type == 'enhanced' and not session.get("processed", False):
            return jsonify({"error": "Enhanced audio not available"}), 400
        
        if file_type == 'enhanced':
            audio_file = session["enhanced_file"]
        elif file_type == 'original':
            audio_file = session["converted_file"]
        elif file_type.startswith('component:'):
            component = file_type.split(':')[1]
            
            # Find the component
            component_path = None
            if "split_components" in session:
                for method, components in session["split_components"].items():
                    if component in components:
                        component_path = components[component]
                        break
            
            if component_path is None:
                return jsonify({"error": f"Component {component} not found"}), 404
            
            audio_file = component_path
        else:
            return jsonify({"error": "Invalid file type"}), 400
        
        # Load audio
        audio, sr = sf.read(audio_file)
        
        # Transcribe audio
        transcript_segments = audio_transcriber.transcribe_audio(audio, sr, sensitivity=sensitivity)
        
        # Get full text
        full_text = audio_transcriber.get_transcript_text(transcript_segments)
        
        # Update session data
        sessions[session_id]["transcript"] = {
            "segments": transcript_segments,
            "full_text": full_text
        }
        
        return jsonify({
            "session_id": session_id,
            "transcript": full_text,
            "segments": transcript_segments
        })
    
    except Exception as e:
        logger.error(f"Transcription error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/separate-noise', methods=['POST'])
def separate_noise():
    """AI-powered noise separation"""
    data = request.json
    session_id = data.get('session_id')
    
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get parameters
        num_components = int(data.get('num_components', 3))
        sensitivity = float(data.get('sensitivity', 0.7))
        
        # Get session data
        session = sessions[session_id]
        converted_file = session["converted_file"]
        sr = session["sample_rate"]
        
        # Load audio
        audio, sr = sf.read(converted_file)
        
        # Create directory for noise components
        noise_dir = os.path.join(TEMP_DIR, session_id, "noise")
        os.makedirs(noise_dir, exist_ok=True)
        
        # Separate noise components
        noise_components = audio_splitter.ai_separate_noise_components(
            audio, sr, num_components=num_components, sensitivity=sensitivity
        )
        
        component_info = []
        
        # Save components
        for i, (comp_name, comp_audio) in enumerate(noise_components.items()):
            comp_path = os.path.join(noise_dir, f"component_{i}.wav")
            sf.write(comp_path, comp_audio, sr)
            
            # Analyze component
            component_info.append({
                "id": i,
                "name": f"Component {i+1}",
                "path": comp_path,
                "type": comp_name,
                # Simplified component type detection
                "description": "Voice" if "voice" in comp_name.lower() else 
                              "Bass" if "bass" in comp_name.lower() else
                              "Noise" if "noise" in comp_name.lower() else
                              "Unknown sound component"
            })
        
        # Update session data
        sessions[session_id]["noise_components"] = {
            comp["id"]: comp["path"] for comp in component_info
        }
        
        return jsonify({
            "session_id": session_id,
            "components": component_info
        })
    
    except Exception as e:
        logger.error(f"Noise separation error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/noise-component/<session_id>/<component_id>', methods=['GET'])
def get_noise_component(session_id, component_id):
    """Get a specific noise component"""
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Get session data
        session = sessions[session_id]
        
        if "noise_components" not in session:
            return jsonify({"error": "No noise components available"}), 404
        
        component_id = int(component_id)
        if component_id not in session["noise_components"]:
            return jsonify({"error": f"Component {component_id} not found"}), 404
        
        component_path = session["noise_components"][component_id]
        
        # Return the file
        return send_file(component_path, download_name=f"component_{component_id}.wav", as_attachment=True)
    
    except Exception as e:
        logger.error(f"Get noise component error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/cleanup/<session_id>', methods=['POST'])
def cleanup_session(session_id):
    """Clean up session files"""
    if session_id not in sessions:
        return jsonify({"error": "Session not found"}), 404
    
    try:
        # Remove session files
        session_dir = os.path.join(TEMP_DIR, session_id)
        if os.path.exists(session_dir):
            import shutil
            shutil.rmtree(session_dir)
        
        # Remove session data
        del sessions[session_id]
        
        return jsonify({
            "message": "Session cleaned up successfully"
        })
    
    except Exception as e:
        logger.error(f"Cleanup error: {str(e)}")
        return jsonify({"error": str(e)}), 500

# Helper function for AudioConverter
def convert_to_wav_from_path(self, file_path):
    """
    Convert a file at the given path to WAV format.
    
    Args:
        file_path: Path to the file to convert
        
    Returns:
        tuple: (audio_array, sample_rate, temp_path)
    """
    import moviepy.editor as mp
    
    # Extract file extension
    file_extension = os.path.splitext(file_path)[1].lower().replace('.', '')
    
    # Handle video formats
    if self.is_video_format(file_extension):
        # Extract audio from video
        video = mp.VideoFileClip(file_path)
        audio = video.audio
        
        # Save to temporary WAV file
        temp_dir = tempfile.gettempdir()
        temp_path = os.path.join(temp_dir, f"temp_{uuid.uuid4()}.wav")
        audio.write_audiofile(temp_path, codec='pcm_s16le', verbose=False, logger=None)
        
        # Load the audio file
        from pydub import AudioSegment
        sound = AudioSegment.from_wav(temp_path)
        audio_array = np.array(sound.get_array_of_samples()).astype(np.float32) / 32768.0
        
        if sound.channels == 2:
            audio_array = audio_array.reshape((-1, 2))
        
        return audio_array, sound.frame_rate, temp_path
    
    # Handle audio formats
    else:
        # Using soundfile for audio formats
        audio_array, sr = sf.read(file_path)
        
        # Create a temporary WAV file
        temp_dir = tempfile.gettempdir()
        temp_path = os.path.join(temp_dir, f"temp_{uuid.uuid4()}.wav")
        sf.write(temp_path, audio_array, sr)
        
        return audio_array, sr, temp_path

# Add the method to AudioConverter
AudioConverter.convert_to_wav_from_path = convert_to_wav_from_path

# Register the real-time monitoring blueprint
app.register_blueprint(real_time_bp, url_prefix='/api/real-time')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)