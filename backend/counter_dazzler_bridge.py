"""
Python Bridge for Counter-Dazzler Protection System
Integrates Julia high-performance processing with Flask/Django backend
"""

import subprocess
import json
import logging
import numpy as np
import os
import time
from typing import Dict, List, Tuple, Optional
from flask import Blueprint, request, jsonify
import tempfile

# Configure logging
logger = logging.getLogger(__name__)

class CounterDazzlerBridge:
    """
    Bridge class to interface with Julia counter-dazzler system
    """
    
    def __init__(self):
        self.julia_script_path = os.path.join(os.path.dirname(__file__), 'counter_dazzler_system.jl')
        self.system_status = "INITIALIZED"
        self.detection_radius = 2000.0  # 2km radius
        logger.info("Counter-Dazzler Bridge initialized - 2km protection radius active")
    
    def check_julia_availability(self) -> bool:
        """Check if Julia is available on the system"""
        try:
            result = subprocess.run(['julia', '--version'], 
                                  capture_output=True, text=True, timeout=10)
            if result.returncode == 0:
                logger.info(f"Julia detected: {result.stdout.strip()}")
                return True
            else:
                logger.warning("Julia not found on system")
                return False
        except Exception as e:
            logger.error(f"Error checking Julia availability: {e}")
            return False
    
    def process_optical_data(self, optical_data: List[float], 
                           sample_rate: float,
                           center_lat: float, 
                           center_lon: float) -> Dict:
        """
        Process optical sensor data through Julia counter-dazzler system
        
        Args:
            optical_data: Raw optical sensor readings
            sample_rate: Sampling rate of the optical sensors
            center_lat: Center latitude for protection zone
            center_lon: Center longitude for protection zone
            
        Returns:
            Dictionary containing detection results and neutralization commands
        """
        try:
            if not self.check_julia_availability():
                # Fallback to Python-based processing
                return self._python_fallback_processing(optical_data, sample_rate, center_lat, center_lon)
            
            # Prepare data for Julia processing
            data_array = np.array(optical_data)
            
            # Create temporary file for data exchange
            with tempfile.NamedTemporaryFile(mode='w', suffix='.json', delete=False) as temp_file:
                input_data = {
                    'optical_data': data_array.tolist(),
                    'sample_rate': sample_rate,
                    'center_lat': center_lat,
                    'center_lon': center_lon
                }
                json.dump(input_data, temp_file)
                temp_file_path = temp_file.name
            
            # Execute Julia processing
            julia_command = [
                'julia', '-e', 
                f'''
                include("{self.julia_script_path}")
                using JSON
                
                # Load input data
                data = JSON.parsefile("{temp_file_path}")
                optical_data = Float64.(data["optical_data"])
                sample_rate = Float64(data["sample_rate"])
                center_lat = Float64(data["center_lat"])
                center_lon = Float64(data["center_lon"])
                
                # Process through counter-dazzler system
                result = process_counter_dazzler_data(optical_data, sample_rate, center_lat, center_lon)
                println(result)
                '''
            ]
            
            result = subprocess.run(julia_command, capture_output=True, text=True, timeout=30)
            
            # Clean up temp file
            os.unlink(temp_file_path)
            
            if result.returncode == 0:
                # Parse Julia output
                output_lines = result.stdout.strip().split('\n')
                json_output = output_lines[-1]  # Last line should be JSON result
                
                processed_result = json.loads(json_output)
                processed_result['processing_method'] = 'julia_high_performance'
                
                logger.info(f"Counter-dazzler processing completed - {processed_result.get('threat_count', 0)} threats detected")
                return processed_result
            else:
                logger.error(f"Julia processing failed: {result.stderr}")
                return self._python_fallback_processing(optical_data, sample_rate, center_lat, center_lon)
                
        except Exception as e:
            logger.error(f"Error in Julia processing: {e}")
            return self._python_fallback_processing(optical_data, sample_rate, center_lat, center_lon)
    
    def _python_fallback_processing(self, optical_data: List[float], 
                                  sample_rate: float,
                                  center_lat: float, 
                                  center_lon: float) -> Dict:
        """
        Fallback Python-based counter-dazzler processing
        """
        logger.info("Using Python fallback for counter-dazzler processing")
        
        # Basic spectral analysis using numpy
        data_array = np.array(optical_data)
        fft_data = np.fft.fft(data_array)
        frequencies = np.fft.fftfreq(len(data_array), 1/sample_rate)
        power_spectrum = np.abs(fft_data)**2
        
        # Detect potential laser signatures (simplified)
        threshold = np.mean(power_spectrum) + 3 * np.std(power_spectrum)
        peaks = np.where(power_spectrum > threshold)[0]
        
        detected_signatures = {}
        neutralization_commands = []
        
        for i, peak_idx in enumerate(peaks[:5]):  # Limit to top 5 peaks
            freq = frequencies[peak_idx]
            power = power_spectrum[peak_idx]
            
            # Check if in visible spectrum (simplified)
            if 400e12 <= abs(freq) <= 800e12:
                threat_level = "HIGH" if power > threshold * 2 else "MEDIUM"
                
                detected_signatures[f"signature_{i}"] = {
                    "frequency": float(freq),
                    "power": float(power),
                    "threat_level": threat_level,
                    "detected_at": float(time.time())
                }
                
                if threat_level == "HIGH":
                    neutralization_commands.append({
                        "target_frequency": float(freq),
                        "counter_frequency": float(freq + 1000),
                        "power_level": min(float(power * 0.1), 0.001),
                        "mode": "defensive_interference",
                        "duration": 5.0,
                        "priority": threat_level
                    })
        
        # Calculate basic coverage area (simplified circular)
        coverage_points = []
        earth_radius = 6371000.0
        angular_distance = self.detection_radius / earth_radius
        
        for angle in range(0, 360, 10):
            bearing = np.radians(angle)
            lat = np.arcsin(np.sin(np.radians(center_lat)) * np.cos(angular_distance) + 
                          np.cos(np.radians(center_lat)) * np.sin(angular_distance) * np.cos(bearing))
            lon = np.radians(center_lon) + np.arctan2(
                np.sin(bearing) * np.sin(angular_distance) * np.cos(np.radians(center_lat)),
                np.cos(angular_distance) - np.sin(np.radians(center_lat)) * np.sin(lat)
            )
            coverage_points.append([np.degrees(lat), np.degrees(lon)])
        
        return {
            "timestamp": float(time.time()),
            "detection_radius_m": self.detection_radius,
            "center_coordinates": [center_lat, center_lon],
            "coverage_area": coverage_points,
            "detected_signatures": detected_signatures,
            "neutralization_commands": neutralization_commands,
            "system_status": "THREATS_DETECTED" if detected_signatures else "ALL_CLEAR",
            "threat_count": len(detected_signatures),
            "processing_method": "python_fallback"
        }
    
    def get_system_status(self) -> Dict:
        """Get current system status"""
        julia_available = self.check_julia_availability()
        
        return {
            "system_name": "Counter-Dazzler Protection System",
            "status": "OPERATIONAL",
            "detection_radius_m": self.detection_radius,
            "julia_available": julia_available,
            "processing_method": "julia_high_performance" if julia_available else "python_fallback",
            "capabilities": [
                "Laser dazzler detection",
                "2km radius coverage",
                "Real-time spectral analysis",
                "Defensive neutralization",
                "Geographic mapping"
            ]
        }

# Create Flask Blueprint for API endpoints
counter_dazzler_bp = Blueprint('counter_dazzler', __name__)

# Initialize the bridge
dazzler_bridge = CounterDazzlerBridge()

@counter_dazzler_bp.route('/api/counter-dazzler/status', methods=['GET'])
def get_counter_dazzler_status():
    """Get counter-dazzler system status"""
    try:
        status = dazzler_bridge.get_system_status()
        return jsonify(status), 200
    except Exception as e:
        logger.error(f"Error getting counter-dazzler status: {e}")
        return jsonify({"error": "Failed to get system status"}), 500

@counter_dazzler_bp.route('/api/counter-dazzler/scan', methods=['POST'])
def perform_dazzler_scan():
    """Perform counter-dazzler scan with optical data"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        # Extract required parameters
        optical_data = data.get('optical_data', [])
        sample_rate = data.get('sample_rate', 1000.0)
        center_lat = data.get('center_lat', 0.0)
        center_lon = data.get('center_lon', 0.0)
        
        if not optical_data:
            return jsonify({"error": "No optical data provided"}), 400
        
        # Process through counter-dazzler system
        result = dazzler_bridge.process_optical_data(
            optical_data, sample_rate, center_lat, center_lon
        )
        
        return jsonify(result), 200
        
    except Exception as e:
        logger.error(f"Error performing counter-dazzler scan: {e}")
        return jsonify({"error": "Failed to perform scan"}), 500

@counter_dazzler_bp.route('/api/counter-dazzler/simulate', methods=['POST'])
def simulate_dazzler_protection():
    """Simulate counter-dazzler protection scenario"""
    try:
        data = request.get_json()
        
        # Get coordinates or use defaults
        center_lat = data.get('center_lat', 40.7128)  # Default: NYC
        center_lon = data.get('center_lon', -74.0060)
        
        # Generate simulated optical sensor data
        duration = data.get('duration', 10.0)  # 10 seconds
        sample_rate = data.get('sample_rate', 1000.0)  # 1kHz
        
        # Create realistic optical sensor simulation
        time_points = int(duration * sample_rate)
        noise = np.random.normal(0, 0.1, time_points)
        
        # Add simulated laser signatures
        if data.get('include_threats', True):
            # Add some laser-like signatures for testing
            for i in range(3):
                freq = 500 + i * 100  # Different frequencies
                phase = np.random.uniform(0, 2*np.pi)
                laser_signal = 0.5 * np.sin(2 * np.pi * freq * np.arange(time_points) / sample_rate + phase)
                noise += laser_signal
        
        optical_data = noise.tolist()
        
        # Process through counter-dazzler system
        result = dazzler_bridge.process_optical_data(
            optical_data, sample_rate, center_lat, center_lon
        )
        
        # Add simulation metadata
        result['simulation'] = True
        result['simulation_parameters'] = {
            'duration': duration,
            'sample_rate': sample_rate,
            'threats_included': data.get('include_threats', True)
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        logger.error(f"Error in counter-dazzler simulation: {e}")
        return jsonify({"error": "Failed to run simulation"}), 500

def register_blueprint(app):
    """Register the counter-dazzler blueprint with Flask app"""
    app.register_blueprint(counter_dazzler_bp)
    logger.info("Counter-Dazzler Protection API registered successfully")