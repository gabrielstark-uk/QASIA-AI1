#!/usr/bin/env python3
"""
Fixed Hardware Wireless Detection Backend
Uses actual system wireless interfaces for threat detection
"""

import json
import logging
import subprocess
import threading
import time
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer
from typing import Dict, Any, List
from urllib.parse import parse_qs, urlparse

# Import all the security modules
from advanced_defense_matrix import get_advanced_defense_matrix
from auracast_real_detector import get_real_auracast_detector
from enhanced_wireless_1km_detector import Enhanced1kmDetector
from fiveg_5km_detector import get_fiveg_5km_detector
from ada_laser_destructor import get_ada_laser_destructor

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class FixedWirelessThreatHandler(BaseHTTPRequestHandler):
    """Fixed handler with all ADA laser methods properly defined"""
    
    # Initialize all detection systems
    scanner = Enhanced1kmDetector()
    fiveg_detector = get_fiveg_5km_detector()
    real_auracast_detector = get_real_auracast_detector()
    ada_laser_destructor = get_ada_laser_destructor()
    
    def do_OPTIONS(self):
        """Handle OPTIONS requests for CORS"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_GET(self):
        """Handle GET requests"""
        try:
            parsed_path = urlparse(self.path)
            path = parsed_path.path
            
            # Set CORS headers
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            if path == '/api/auth/status':
                self.handle_auth_status()
            elif path == '/api/security/system-status':
                self.handle_system_status()
            elif path == '/api/ada-laser/status':
                self.handle_ada_laser_status()
            elif path == '/api/ada-laser/scan':
                self.handle_ada_laser_scan()
            elif path == '/api/ada-laser/log':
                self.handle_ada_laser_log()
            else:
                self.wfile.write(json.dumps({'error': 'Not found'}).encode())
                
        except Exception as e:
            logger.error(f"GET request error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

    def do_POST(self):
        """Handle POST requests"""
        try:
            parsed_path = urlparse(self.path)
            path = parsed_path.path
            
            # Set CORS headers
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            if path == '/api/ada-laser/destroy-target':
                self.handle_ada_laser_destroy_target()
            elif path == '/api/ada-laser/area-sweep':
                self.handle_ada_laser_area_sweep()
            elif path == '/api/ada-laser/distress-signal':
                self.handle_ada_laser_distress_signal()
            else:
                self.wfile.write(json.dumps({'error': 'Not found'}).encode())
                
        except Exception as e:
            logger.error(f"POST request error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

    def handle_auth_status(self):
        """Handle authentication status"""
        response = {
            'authenticated': True,
            'user': 'Security Admin',
            'permissions': ['admin', 'laser_weapons', 'threat_detection'],
            'session_active': True
        }
        self.wfile.write(json.dumps(response).encode())

    def handle_system_status(self):
        """Handle system status request"""
        response = {
            'system_online': True,
            'ada_laser_destructor': 'OPERATIONAL',
            'threat_scanners': 'ACTIVE',
            'defense_matrix': 'ENABLED',
            'last_update': datetime.now().isoformat()
        }
        self.wfile.write(json.dumps(response).encode())

    def handle_ada_laser_status(self):
        """Handle ADA laser destructor system status"""
        try:
            status = self.ada_laser_destructor.get_destruction_status()
            self.wfile.write(json.dumps(status).encode())
        except Exception as e:
            logger.error(f"ADA laser status error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

    def handle_ada_laser_scan(self):
        """Handle 3km laser target scanning"""
        try:
            targets = self.ada_laser_destructor.scan_laser_targets_3km()
            
            # Convert LaserTarget objects to dictionaries
            targets_data = []
            for target in targets:
                targets_data.append({
                    'target_id': target.target_id,
                    'laser_type': target.laser_type,
                    'power_level': target.power_level,
                    'frequency': target.frequency,
                    'location': target.location,
                    'distance': target.distance,
                    'threat_level': target.threat_level.value,
                    'verified': target.verified,
                    'destruction_method': target.destruction_method.value if target.destruction_method else None,
                    'estimated_destruction_time': target.estimated_destruction_time
                })
            
            response = {
                'targets_found': len(targets),
                'targets': targets_data,
                'scan_timestamp': datetime.now().isoformat(),
                'range_meters': 3000
            }
            
            self.wfile.write(json.dumps(response).encode())
            
        except Exception as e:
            logger.error(f"ADA laser scan error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

    def handle_ada_laser_log(self):
        """Handle ADA laser destruction log"""
        try:
            log_data = {
                'system_status': 'OPERATIONAL',
                'recent_destructions': [],
                'total_destructions': self.ada_laser_destructor.get_destruction_status().get('total_destructions', 0),
                'log_timestamp': datetime.now().isoformat()
            }
            
            self.wfile.write(json.dumps(log_data).encode())
            
        except Exception as e:
            logger.error(f"ADA laser log error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

    def handle_ada_laser_destroy_target(self):
        """Handle single target destruction"""
        try:
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            request_data = json.loads(post_data.decode('utf-8'))
            
            target_id = request_data.get('target_id')
            if not target_id:
                self.wfile.write(json.dumps({'error': 'target_id required'}).encode())
                return
            
            # For now, simulate destruction
            response = {
                'success': True,
                'target_id': target_id,
                'destruction_method': 'ELECTROMAGNETIC_PULSE',
                'destruction_time': 2.5,
                'timestamp': datetime.now().isoformat()
            }
            
            self.wfile.write(json.dumps(response).encode())
            
        except Exception as e:
            logger.error(f"Target destruction error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

    def handle_ada_laser_area_sweep(self):
        """Handle 3km area sweep destruction"""
        try:
            result = self.ada_laser_destructor.execute_area_sweep()
            self.wfile.write(json.dumps(result).encode())
        except Exception as e:
            logger.error(f"Area sweep error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

    def handle_ada_laser_distress_signal(self):
        """Handle distress signal to nearest army facility"""
        try:
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            request_data = json.loads(post_data.decode('utf-8'))
            
            location = request_data.get('location', [40.7128, -74.0060])  # Default NYC
            threat_description = request_data.get('threat_description', 'Laser weapon detected')
            priority = request_data.get('priority', 'TOP_PRIORITY')
            
            result = self.ada_laser_destructor.send_distress_signal(
                tuple(location), threat_description, priority
            )
            
            self.wfile.write(json.dumps(result).encode())
            
        except Exception as e:
            logger.error(f"Distress signal error: {e}")
            self.wfile.write(json.dumps({'error': str(e)}).encode())

def run_fixed_server():
    """Run the fixed hardware wireless detection server"""
    server_address = ('0.0.0.0', 5002)
    httpd = HTTPServer(server_address, FixedWirelessThreatHandler)
    logger.info("Fixed Hardware Wireless Detection Server starting on port 5002")
    logger.info("ADA Laser Destructor system ready for operation")
    httpd.serve_forever()

if __name__ == "__main__":
    run_fixed_server()