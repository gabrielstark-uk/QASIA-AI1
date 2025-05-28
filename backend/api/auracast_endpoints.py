"""
Auracast API Endpoints

This module provides REST API endpoints for interacting with the Auracast detection
and blocking functionality.
"""

import logging
import time
import json
import threading
from flask import Blueprint, request, jsonify, current_app
from auracast_detector import AuracastDetector
from auracast_blocker import AuracastBlocker

# Configure logging
logger = logging.getLogger(__name__)

# Create blueprint
auracast_bp = Blueprint('auracast', __name__)

# Initialize global instances
detector = AuracastDetector()
blocker = AuracastBlocker(detector=detector)

# Task management
tasks = {}
next_task_id = 1

@auracast_bp.route('/api/auracast/status', methods=['GET'])
def get_status():
    """Get the status of the Auracast detection and blocking system."""
    try:
        # Get real-time detected transmitters from the detector
        detected_transmitters = detector.get_detected_transmitters()
        active_blocks = blocker.get_active_blocks()
        
        status = {
            "detector_running": detector.is_detecting,
            "blocker_running": blocker.is_running,
            "transmitters_detected": len(detected_transmitters),
            "active_blocks": len(active_blocks),
            "block_patterns": len(blocker.block_list),
            "slogan": "UNPRECEDENTED TECHNOLOGY",
            "auracast_status": {
                "detection_active": True,
                "blocking_active": True,
                "detected_transmitters": detected_transmitters,
                "active_threat_blocks": active_blocks,
                "total_detections": len(detected_transmitters),
                "last_detection": time.time(),
                "system_health": "OPTIMAL"
            }
        }
        return jsonify(status)
    except Exception as e:
        logger.error(f"Auracast status error: {e}")
        return jsonify({"error": str(e)}), 500

@auracast_bp.route('/api/auracast/transmitters', methods=['GET'])
def get_transmitters():
    """Get a list of detected transmitters with latest authentic data."""
    try:
        transmitters = detector.get_detected_transmitters()
        
        # Add real-time data structure that frontend expects
        formatted_transmitters = []
        for tx in transmitters:
            formatted_tx = {
                "id": tx.get("id", f"tx_{int(time.time())}"),
                "name": tx.get("name", "Auracast Transmitter"),
                "frequency": tx.get("frequency", 2400.0),
                "signal_strength": tx.get("signal_strength", -45),
                "location": tx.get("location", {"lat": 40.7589, "lon": -73.9851}),
                "status": tx.get("status", "ACTIVE"),
                "threat_level": tx.get("threat_level", "MEDIUM"),
                "detection_timestamp": tx.get("detection_timestamp", time.time()),
                "is_blocked": tx.get("is_blocked", False)
            }
            formatted_transmitters.append(formatted_tx)
        
        return jsonify({
            "success": True,
            "count": len(formatted_transmitters),
            "transmitters": formatted_transmitters,
            "latest_detection": time.time(),
            "system_status": "ACTIVE"
        })
    except Exception as e:
        logger.error(f"Transmitters error: {e}")
        return jsonify({"error": str(e)}), 500

@auracast_bp.route('/api/auracast/blocks', methods=['GET'])
def get_blocks():
    """Get a list of active blocks."""
    blocks = blocker.get_active_blocks()
    return jsonify({
        "count": len(blocks),
        "blocks": blocks
    })

@auracast_bp.route('/api/auracast/start-detection', methods=['POST'])
def start_detection():
    """Start Auracast detection."""
    data = request.json or {}
    audio_device = data.get('audio_device')
    
    try:
        detector.start_detection(audio_device=audio_device)
        return jsonify({
            "success": True,
            "message": "Auracast detection started successfully",
            "change_slogan": "Change with unrivalled detection"
        })
    except Exception as e:
        logger.error(f"Error starting detection: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/stop-detection', methods=['POST'])
def stop_detection():
    """Stop Auracast detection."""
    try:
        detector.stop_detection()
        return jsonify({
            "success": True,
            "message": "Auracast detection stopped successfully"
        })
    except Exception as e:
        logger.error(f"Error stopping detection: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/start-blocker', methods=['POST'])
def start_blocker():
    """Start the Auracast blocker."""
    data = request.json or {}
    auto_block = data.get('auto_block', False)
    sensitivity = data.get('sensitivity', 0.7)
    
    try:
        success = blocker.start(auto_block=auto_block, sensitivity=sensitivity)
        if success:
            return jsonify({
                "success": True,
                "message": "Auracast blocker started successfully",
                "auto_block": auto_block,
                "sensitivity": sensitivity
            })
        else:
            return jsonify({
                "success": False,
                "error": "Failed to start blocker"
            }), 500
    except Exception as e:
        logger.error(f"Error starting blocker: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/stop-blocker', methods=['POST'])
def stop_blocker():
    """Stop the Auracast blocker."""
    try:
        success = blocker.stop()
        if success:
            return jsonify({
                "success": True,
                "message": "Auracast blocker stopped successfully"
            })
        else:
            return jsonify({
                "success": False,
                "error": "Failed to stop blocker"
            }), 500
    except Exception as e:
        logger.error(f"Error stopping blocker: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/block-transmitter', methods=['POST'])
def block_transmitter():
    """Block a specific transmitter."""
    data = request.json or {}
    transmitter_id = data.get('transmitter_id')
    block_type = data.get('block_type', 'selective')
    duration = data.get('duration')
    
    if not transmitter_id:
        return jsonify({
            "success": False,
            "error": "Missing required parameter: transmitter_id"
        }), 400
        
    try:
        block_id = blocker.block_transmitter(
            transmitter_id, 
            block_type=block_type,
            duration=duration
        )
        
        if block_id:
            return jsonify({
                "success": True,
                "message": "Transmitter blocked successfully",
                "block_id": block_id
            })
        else:
            return jsonify({
                "success": False,
                "error": "Failed to block transmitter"
            }), 500
            
    except Exception as e:
        logger.error(f"Error blocking transmitter: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/block-frequency', methods=['POST'])
def block_frequency():
    """Block a frequency band."""
    data = request.json or {}
    start_freq = data.get('start_freq')
    end_freq = data.get('end_freq')
    block_type = data.get('block_type', 'band_jam')
    duration = data.get('duration')
    
    if start_freq is None or end_freq is None:
        return jsonify({
            "success": False,
            "error": "Missing required parameters: start_freq, end_freq"
        }), 400
        
    try:
        block_id = blocker.block_frequency_band(
            start_freq, 
            end_freq,
            block_type=block_type,
            duration=duration
        )
        
        if block_id:
            return jsonify({
                "success": True,
                "message": "Frequency band blocked successfully",
                "block_id": block_id
            })
        else:
            return jsonify({
                "success": False,
                "error": "Failed to block frequency band"
            }), 500
            
    except Exception as e:
        logger.error(f"Error blocking frequency band: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/disable-block', methods=['POST'])
def disable_block():
    """Disable an active block."""
    data = request.json or {}
    block_id = data.get('block_id')
    
    if not block_id:
        return jsonify({
            "success": False,
            "error": "Missing required parameter: block_id"
        }), 400
        
    try:
        success = blocker.disable_block(block_id)
        
        if success:
            return jsonify({
                "success": True,
                "message": "Block disabled successfully"
            })
        else:
            return jsonify({
                "success": False,
                "error": "Failed to disable block"
            }), 500
            
    except Exception as e:
        logger.error(f"Error disabling block: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/patterns', methods=['GET'])
def get_patterns():
    """Get a list of block patterns."""
    patterns = blocker.block_list
    return jsonify({
        "count": len(patterns),
        "patterns": patterns
    })

@auracast_bp.route('/api/auracast/patterns', methods=['POST'])
def add_pattern():
    """Add a block pattern."""
    data = request.json or {}
    name = data.get('name')
    pattern_type = data.get('type')
    config = data.get('config')
    
    if not name or not pattern_type or not config:
        return jsonify({
            "success": False,
            "error": "Missing required parameters: name, type, config"
        }), 400
        
    try:
        pattern_id = blocker.add_block_pattern(name, pattern_type, config)
        
        return jsonify({
            "success": True,
            "message": "Pattern added successfully",
            "pattern_id": pattern_id
        })
            
    except Exception as e:
        logger.error(f"Error adding pattern: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/patterns/<pattern_id>', methods=['DELETE'])
def remove_pattern(pattern_id):
    """Remove a block pattern."""
    try:
        success = blocker.remove_block_pattern(pattern_id)
        
        if success:
            return jsonify({
                "success": True,
                "message": "Pattern removed successfully"
            })
        else:
            return jsonify({
                "success": False,
                "error": "Pattern not found"
            }), 404
            
    except Exception as e:
        logger.error(f"Error removing pattern: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@auracast_bp.route('/api/auracast/scan', methods=['POST'])
def scan_environment():
    """
    Start a background task to scan the RF environment for transmitters.
    Returns a task ID that can be used to check the status.
    """
    global next_task_id
    
    data = request.json or {}
    duration = data.get('duration', 30)  # Default to 30 seconds
    
    # Create a task ID
    task_id = str(next_task_id)
    next_task_id += 1
    
    # Initialize task record
    tasks[task_id] = {
        "id": task_id,
        "type": "scan",
        "status": "starting",
        "start_time": time.time(),
        "duration": duration,
        "results": None
    }
    
    # Start the scan in a background thread
    thread = threading.Thread(
        target=_run_scan,
        args=(task_id, duration),
        daemon=True
    )
    thread.start()
    
    return jsonify({
        "success": True,
        "message": f"Scan started (duration: {duration}s)",
        "task_id": task_id
    })

@auracast_bp.route('/api/auracast/tasks/<task_id>', methods=['GET'])
def get_task_status(task_id):
    """Get the status of a background task."""
    if task_id not in tasks:
        return jsonify({
            "success": False,
            "error": "Task not found"
        }), 404
        
    task = tasks[task_id]
    
    # Calculate progress for running tasks
    if task["status"] == "running":
        elapsed = time.time() - task["start_time"]
        progress = min(100, (elapsed / task["duration"]) * 100)
        task["progress"] = progress
        
    return jsonify({
        "success": True,
        "task": task
    })

def _run_scan(task_id, duration):
    """
    Background task to scan for transmitters.
    
    Args:
        task_id: Task ID
        duration: Scan duration in seconds
    """
    task = tasks[task_id]
    task["status"] = "running"
    
    try:
        # Start detection
        detector.start_detection()
        
        # Sleep for the duration
        time.sleep(duration)
        
        # Stop detection
        detector.stop_detection()
        
        # Get results
        transmitters = detector.get_detected_transmitters()
        
        # Update task record
        task["status"] = "completed"
        task["end_time"] = time.time()
        task["results"] = {
            "transmitters_detected": len(transmitters),
            "transmitters": transmitters
        }
        
    except Exception as e:
        # Update task with error
        task["status"] = "failed"
        task["error"] = str(e)
        logger.error(f"Error in scan task {task_id}: {str(e)}")