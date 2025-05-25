import os
import sys
import json
import logging
import tempfile
from flask import Blueprint, request, jsonify
import numpy as np
import soundfile as sf

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Import our custom modules
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))
import julia_bridge
import r_bridge
from audio_converter import AudioConverter
from security_fixes import safe_float_conversion

# Create blueprint for advanced processing API
advanced_processing_bp = Blueprint('advanced_processing', __name__, url_prefix='/api/advanced')

# Initialize other components
audio_converter = AudioConverter()

@advanced_processing_bp.route('/capabilities', methods=['GET'])
def get_capabilities():
    """Get available advanced processing capabilities"""
    julia_status = julia_bridge.check_julia_available()
    r_status = r_bridge.check_r_available()
    
    return jsonify({
        'julia': {
            'available': julia_status['available'],
            'version': julia_status.get('version', 'N/A'),
            'capabilities': [
                'Military-grade spectrum decomposition',
                'Advanced distant voice isolation',
                'Multi-component audio separation',
                'Spatial audio processing',
                'Real-time signal enhancement'
            ] if julia_status['available'] else []
        },
        'r': {
            'available': r_status['available'],
            'version': r_status.get('version', 'N/A'),
            'capabilities': [
                'Advanced statistical analysis',
                'Spectral pattern recognition',
                'Rhythm and tempo detection',
                'Anomaly detection in audio',
                'Time series analysis'
            ] if r_status['available'] else []
        }
    })

@advanced_processing_bp.route('/julia/decompose', methods=['POST'])
def julia_decompose():
    """Decompose audio using Julia's advanced spectrum decomposition algorithm"""
    if not julia_bridge.check_julia_available()['available']:
        return jsonify({'error': 'Julia processing is not available'}), 503
    
    if 'file' not in request.files:
        return jsonify({'error': 'No audio file provided'}), 400
        
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Empty file'}), 400
        
    # Get parameters
    try:
        num_components = int(request.form.get('components', '5'))
        sensitivity = safe_float_conversion(request.form.get('sensitivity', ''), '0.7')
    except ValueError:
        return jsonify({'error': 'Invalid parameters'}), 400
    
    # Create a temporary file to store the uploaded file
    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
    file.save(temp_file.name)
    temp_file.close()
    
    try:
        # Convert to WAV for processing
        audio, sr, _ = audio_converter.convert_to_wav_from_path(temp_file.name)
        
        # Process with Julia
        result = julia_bridge.spectrum_decomposition(audio, sr, num_components, sensitivity)
        
        # Remove large matrices for the API response that might be too big
        # Keep the metadata and categories which are more useful for the frontend
        if 'components' in result:
            for comp_key in result['components']:
                # Keep spectral centroid and bandwidth but remove large arrays
                comp = result['components'][comp_key]
                if 'spectral_profile' in comp:
                    # Just keep a statistics summary instead of the full array
                    comp['spectral_profile_stats'] = {
                        'mean': float(np.mean(comp['spectral_profile'])),
                        'max': float(np.max(comp['spectral_profile'])),
                        'min': float(np.min(comp['spectral_profile'])),
                        'std': float(np.std(comp['spectral_profile']))
                    }
                    del comp['spectral_profile']
                    
                if 'activation' in comp:
                    # Just keep a statistics summary instead of the full array
                    comp['activation_stats'] = {
                        'mean': float(np.mean(comp['activation'])),
                        'max': float(np.max(comp['activation'])),
                        'min': float(np.min(comp['activation'])),
                        'std': float(np.std(comp['activation']))
                    }
                    del comp['activation']
        
        return jsonify(result)
        
    except Exception as e:
        logger.exception("Error in Julia decomposition")
        return jsonify({'error': str(e)}), 500
    
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file.name):
            os.unlink(temp_file.name)

@advanced_processing_bp.route('/julia/enhance', methods=['POST'])
def julia_enhance():
    """Enhance audio using Julia's advanced audio enhancement algorithm"""
    if not julia_bridge.check_julia_available()['available']:
        return jsonify({'error': 'Julia processing is not available'}), 503
    
    if 'file' not in request.files:
        return jsonify({'error': 'No audio file provided'}), 400
        
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Empty file'}), 400
        
    # Get parameters
    try:
        amplification = safe_float_conversion(request.form.get('amplification', ''), '2.0')
        sensitivity = safe_float_conversion(request.form.get('sensitivity', ''), '0.7')
    except ValueError:
        return jsonify({'error': 'Invalid parameters'}), 400
    
    # Create a temporary file to store the uploaded file
    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
    file.save(temp_file.name)
    temp_file.close()
    
    try:
        # Convert to WAV for processing
        audio, sr, _ = audio_converter.convert_to_wav_from_path(temp_file.name)
        
        # Detect voice regions using Julia
        voice_mask = julia_bridge.detect_distant_voices(audio, sr, sensitivity)
        
        # Enhance audio using Julia
        enhanced_audio = julia_bridge.enhance_audio(audio, sr, voice_mask, amplification)
        
        # Save enhanced audio to a temporary file
        output_file = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
        output_file.close()
        sf.write(output_file.name, enhanced_audio, sr)
        
        # Return the path to the enhanced audio file
        # In a real application, you would return the file directly or a URL to download it
        return jsonify({
            'enhanced_file': output_file.name,
            'sample_rate': sr,
            'duration': len(enhanced_audio) / sr,
            'enhancement_params': {
                'amplification': amplification,
                'sensitivity': sensitivity,
                'voice_regions_percentage': float(np.mean(voice_mask) * 100)
            }
        })
        
    except Exception as e:
        logger.exception("Error in Julia enhancement")
        return jsonify({'error': str(e)}), 500
    
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file.name):
            os.unlink(temp_file.name)

@advanced_processing_bp.route('/r/analyze', methods=['POST'])
def r_analyze():
    """Analyze audio using R's advanced statistical analysis capabilities"""
    if not r_bridge.check_r_available()['available']:
        return jsonify({'error': 'R processing is not available'}), 503
    
    if 'file' not in request.files:
        return jsonify({'error': 'No audio file provided'}), 400
        
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Empty file'}), 400
    
    # Get analysis type
    analysis_type = request.form.get('analysis_type', 'basic')
    if analysis_type not in ['basic', 'time_series', 'rhythm', 'anomalies']:
        return jsonify({'error': 'Invalid analysis type'}), 400
    
    # Create a temporary file to store the uploaded file
    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
    file.save(temp_file.name)
    temp_file.close()
    
    try:
        # Convert to WAV for processing
        audio, sr, _ = audio_converter.convert_to_wav_from_path(temp_file.name)
        
        # Perform the requested analysis using R
        if analysis_type == 'basic':
            result = r_bridge.compute_audio_statistics(audio, sr)
        elif analysis_type == 'time_series':
            result = r_bridge.analyze_time_series(audio, sr)
        elif analysis_type == 'rhythm':
            result = r_bridge.analyze_rhythm(audio, sr)
        elif analysis_type == 'anomalies':
            # Get anomaly detection method
            method = request.form.get('method', 'mad')
            if method not in ['mad', 'iqr']:
                return jsonify({'error': 'Invalid anomaly detection method'}), 400
            result = r_bridge.detect_audio_anomalies(audio, method)
        
        # Process the result to ensure JSON serializable
        # Convert numpy arrays to lists, etc.
        result = make_json_serializable(result)
        
        return jsonify(result)
        
    except Exception as e:
        logger.exception("Error in R analysis")
        return jsonify({'error': str(e)}), 500
    
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file.name):
            os.unlink(temp_file.name)

@advanced_processing_bp.route('/r/compare', methods=['POST'])
def r_compare():
    """Compare two audio segments using R's statistical tests"""
    if not r_bridge.check_r_available()['available']:
        return jsonify({'error': 'R processing is not available'}), 503
    
    if 'file1' not in request.files or 'file2' not in request.files:
        return jsonify({'error': 'Two audio files required'}), 400
        
    file1 = request.files['file1']
    file2 = request.files['file2']
    
    if file1.filename == '' or file2.filename == '':
        return jsonify({'error': 'Empty file'}), 400
    
    # Get test type
    test_type = request.form.get('test_type', 't.test')
    if test_type not in ['t.test', 'wilcox.test', 'ks.test']:
        return jsonify({'error': 'Invalid test type'}), 400
    
    # Create temporary files
    temp_file1 = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
    temp_file2 = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
    file1.save(temp_file1.name)
    file2.save(temp_file2.name)
    temp_file1.close()
    temp_file2.close()
    
    try:
        # Convert to WAV for processing
        audio1, sr1, _ = audio_converter.convert_to_wav_from_path(temp_file1.name)
        audio2, sr2, _ = audio_converter.convert_to_wav_from_path(temp_file2.name)
        
        # Ensure same sample rate
        if sr1 != sr2:
            return jsonify({'error': 'Audio segments must have the same sample rate'}), 400
        
        # Compare audio segments using R
        result = r_bridge.compare_audio_segments(audio1, audio2, test_type)
        
        # Process the result to ensure JSON serializable
        result = make_json_serializable(result)
        
        return jsonify(result)
        
    except Exception as e:
        logger.exception("Error in R comparison")
        return jsonify({'error': str(e)}), 500
    
    finally:
        # Clean up the temporary files
        for temp_file in [temp_file1, temp_file2]:
            if os.path.exists(temp_file.name):
                os.unlink(temp_file.name)

# Helper function to make results JSON serializable
def make_json_serializable(obj):
    """Convert numpy arrays and other non-serializable objects to standard Python types"""
    if isinstance(obj, dict):
        return {k: make_json_serializable(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [make_json_serializable(x) for x in obj]
    elif isinstance(obj, np.ndarray):
        return obj.tolist()
    elif isinstance(obj, np.integer):
        return int(obj)
    elif isinstance(obj, np.floating):
        return float(obj)
    elif isinstance(obj, np.bool_):
        return bool(obj)
    else:
        return obj