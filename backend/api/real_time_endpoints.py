from flask import Blueprint, request, jsonify
from .real_time_monitor import monitor_instance
import numpy as np
import base64
import io
import logging
import time
import threading
import soundfile as sf

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Create Blueprint
real_time_bp = Blueprint('real_time', __name__)

# In-memory store for enhancement results
# In a production app, this would use Redis or another distributed cache
enhancement_results_cache = {}
# Cleanup thread for cache entries
cleanup_interval = 300  # 5 minutes

def cleanup_cache():
    """Periodically clean up old cache entries."""
    while True:
        time.sleep(cleanup_interval)
        current_time = time.time()
        keys_to_remove = []
        
        for key, entry in enhancement_results_cache.items():
            # Remove entries older than 30 minutes
            if current_time - entry.get('timestamp', 0) > 1800:
                keys_to_remove.append(key)
                
        for key in keys_to_remove:
            enhancement_results_cache.pop(key, None)
            
        logger.info(f"Cache cleanup: removed {len(keys_to_remove)} entries")

# Start cache cleanup thread
cleanup_thread = threading.Thread(target=cleanup_cache)
cleanup_thread.daemon = True
cleanup_thread.start()

@real_time_bp.route('/start', methods=['POST'])
def start_monitoring():
    """Start real-time monitoring."""
    try:
        result = monitor_instance.start_monitoring()
        return jsonify({
            'success': result,
            'message': 'Monitoring started' if result else 'Monitoring already active',
            'status': monitor_instance.get_monitoring_status()
        })
    except Exception as e:
        logger.error(f"Error starting monitoring: {e}")
        return jsonify({
            'success': False,
            'message': f"Error: {str(e)}"
        }), 500

@real_time_bp.route('/stop', methods=['POST'])
def stop_monitoring():
    """Stop real-time monitoring."""
    try:
        result = monitor_instance.stop_monitoring()
        return jsonify({
            'success': result,
            'message': 'Monitoring stopped' if result else 'Monitoring not active',
            'status': monitor_instance.get_monitoring_status()
        })
    except Exception as e:
        logger.error(f"Error stopping monitoring: {e}")
        return jsonify({
            'success': False,
            'message': f"Error: {str(e)}"
        }), 500

@real_time_bp.route('/status', methods=['GET'])
def get_status():
    """Get current status of the real-time monitoring system."""
    try:
        status = monitor_instance.get_monitoring_status()
        return jsonify({
            'success': True,
            'status': status
        })
    except Exception as e:
        logger.error(f"Error getting status: {e}")
        return jsonify({
            'success': False,
            'message': f"Error: {str(e)}"
        }), 500

@real_time_bp.route('/update-params', methods=['POST'])
def update_params():
    """Update enhancement parameters."""
    try:
        data = request.get_json()
        if not data or not isinstance(data, dict):
            return jsonify({
                'success': False,
                'message': 'Invalid request data'
            }), 400
            
        params = data.get('params', {})
        if not params or not isinstance(params, dict):
            return jsonify({
                'success': False,
                'message': 'Invalid parameters format'
            }), 400
            
        updated_params = monitor_instance.set_enhancement_params(params)
        return jsonify({
            'success': True,
            'message': 'Parameters updated',
            'params': updated_params
        })
    except Exception as e:
        logger.error(f"Error updating parameters: {e}")
        return jsonify({
            'success': False,
            'message': f"Error: {str(e)}"
        }), 500

@real_time_bp.route('/process-chunk', methods=['POST'])
def process_audio_chunk():
    """
    Process an audio chunk in real-time.
    
    Expects a JSON payload with:
    - audio_data: Base64 encoded audio chunk (WAV format)
    - chunk_id: Unique ID for this chunk
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({
                'success': False,
                'message': 'Invalid request data'
            }), 400
            
        audio_data = data.get('audio_data')
        chunk_id = data.get('chunk_id')
        
        if not audio_data or not chunk_id:
            return jsonify({
                'success': False,
                'message': 'Missing required fields: audio_data or chunk_id'
            }), 400
            
        # Decode base64 audio data
        try:
            audio_bytes = base64.b64decode(audio_data)
            with io.BytesIO(audio_bytes) as buf:
                audio_array, sample_rate = sf.read(buf)
                
                # Add the chunk to the monitor
                monitor_instance.add_audio_chunk(audio_array, sample_rate)
                
                # Get current enhancement parameters
                params = monitor_instance.get_current_enhancement_params()
                
                # Apply enhancement with current parameters
                # Note: In a real implementation, this would call the actual enhancement algorithm
                enhanced_audio = enhance_audio_chunk(audio_array, params)
                
                # Encode the enhanced audio
                with io.BytesIO() as out_buf:
                    sf.write(out_buf, enhanced_audio, sample_rate, format='WAV')
                    out_buf.seek(0)
                    enhanced_base64 = base64.b64encode(out_buf.read()).decode('utf-8')
                    
                # Store the result in cache
                result = {
                    'enhanced_audio': enhanced_base64,
                    'params_used': params,
                    'timestamp': time.time(),
                    'environment': monitor_instance.environment_classification,
                    'issues': monitor_instance.detected_issues
                }
                enhancement_results_cache[chunk_id] = result
                
                # Return the result
                return jsonify({
                    'success': True,
                    'chunk_id': chunk_id,
                    'params_used': params,
                    'environment': monitor_instance.environment_classification,
                    'issues': monitor_instance.detected_issues,
                    'enhanced_audio': enhanced_base64
                })
        except Exception as e:
            logger.error(f"Error processing audio: {e}")
            return jsonify({
                'success': False,
                'message': f"Error processing audio: {str(e)}"
            }), 500
    except Exception as e:
        logger.error(f"Error in request: {e}")
        return jsonify({
            'success': False,
            'message': f"Error: {str(e)}"
        }), 500

@real_time_bp.route('/retrieve-enhanced/<chunk_id>', methods=['GET'])
def retrieve_enhanced(chunk_id):
    """
    Retrieve previously enhanced audio chunk.
    
    Args:
        chunk_id: Unique ID for the chunk to retrieve
    """
    try:
        result = enhancement_results_cache.get(chunk_id)
        if not result:
            return jsonify({
                'success': False,
                'message': f'No results found for chunk_id: {chunk_id}'
            }), 404
            
        return jsonify({
            'success': True,
            'chunk_id': chunk_id,
            'result': result
        })
    except Exception as e:
        logger.error(f"Error retrieving enhanced audio: {e}")
        return jsonify({
            'success': False,
            'message': f"Error: {str(e)}"
        }), 500

def enhance_audio_chunk(audio, params):
    """
    Apply enhancement to an audio chunk based on parameters.
    
    Args:
        audio: NumPy array of audio samples
        params: Dictionary of enhancement parameters
        
    Returns:
        Enhanced audio as a NumPy array
    """
    # In a real implementation, this would use the actual audio_processor.py logic
    # This is a simplified placeholder that simulates enhancement
    
    # Extract parameters
    noise_reduction = params.get('noise_reduction', 0.5)
    voice_amplification = params.get('voice_amplification', 1.5)
    clarity_boost = params.get('clarity_boost', 0.3)
    
    # Apply a simple gain as a demonstration
    enhanced = audio * voice_amplification
    
    # Clamp to prevent clipping
    enhanced = np.clip(enhanced, -1.0, 1.0)
    
    return enhanced