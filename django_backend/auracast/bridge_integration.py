"""
Bridge integration module for Django to communicate with Java core
This module provides functionality to interact with the Java core through Python-Java bridge
"""

import os
import json
import logging
import socket
from typing import Dict, List, Any, Optional, Union
from threading import Lock

# Set up logging
logger = logging.getLogger(__name__)

# Singleton pattern for bridge instance
_bridge_instance = None
_bridge_lock = Lock()

class DjangoBridge:
    """
    Bridge class for Django to communicate with Java core
    Uses socket communication to interact with the Java process
    """
    
    def __init__(self, host='localhost', port=8765):
        """
        Initialize the bridge with connection parameters
        
        Args:
            host: Host where Java bridge is running
            port: Port on which Java bridge is listening
        """
        self.host = host
        self.port = port
        self.socket = None
        self.connected = False
        
        # Try to establish connection
        try:
            self._connect()
        except Exception as e:
            logger.error(f"Failed to initialize Django bridge: {e}")
    
    def _connect(self):
        """
        Establish connection to Java bridge
        """
        try:
            self.socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            self.socket.connect((self.host, self.port))
            self.connected = True
            logger.info(f"Connected to Java bridge at {self.host}:{self.port}")
        except Exception as e:
            logger.error(f"Failed to connect to Java bridge: {e}")
            self.connected = False
            raise
    
    def _ensure_connection(self):
        """
        Ensure that connection to Java bridge is established
        """
        if not self.connected or not self.socket:
            self._connect()
    
    def _send_command(self, command: str, data: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """
        Send command to Java bridge
        
        Args:
            command: Command to send
            data: Data to send with the command
        
        Returns:
            Response from Java bridge
        """
        self._ensure_connection()
        
        # Create command object
        cmd_obj = {
            'command': command,
            'data': data or {}
        }
        
        # Serialize command
        cmd_str = json.dumps(cmd_obj)
        
        try:
            # Send command
            self.socket.sendall((cmd_str + '\n').encode('utf-8'))
            
            # Receive response
            response = b''
            while True:
                chunk = self.socket.recv(4096)
                if not chunk:
                    break
                response += chunk
                if b'\n' in chunk:
                    break
            
            # Parse response
            resp_str = response.decode('utf-8').strip()
            resp_obj = json.loads(resp_str)
            
            # Check for error
            if 'error' in resp_obj:
                logger.error(f"Error from Java bridge: {resp_obj['error']}")
                return {'success': False, 'error': resp_obj['error']}
            
            return resp_obj
        except Exception as e:
            logger.error(f"Error communicating with Java bridge: {e}")
            self.connected = False
            return {'success': False, 'error': str(e)}
    
    # ---- Auracast API Methods ----
    
    def get_transmitters(self) -> List[Dict[str, Any]]:
        """
        Get all detected transmitters
        
        Returns:
            List of transmitters
        """
        response = self._send_command('get_transmitters')
        return response.get('transmitters', [])
    
    def get_jammers(self) -> List[Dict[str, Any]]:
        """
        Get all active jammers
        
        Returns:
            List of jammers
        """
        response = self._send_command('get_jammers')
        return response.get('jammers', [])
    
    def start_detection(self, interval: float = 1.0, auto_disable: bool = True) -> bool:
        """
        Start Auracast transmitter detection
        
        Args:
            interval: Detection interval in seconds
            auto_disable: Whether to auto-disable sound cannons
        
        Returns:
            Success status
        """
        response = self._send_command('start_detection', {
            'interval': interval,
            'auto_disable': auto_disable
        })
        return response.get('success', False)
    
    def stop_detection(self) -> bool:
        """
        Stop Auracast transmitter detection
        
        Returns:
            Success status
        """
        response = self._send_command('stop_detection')
        return response.get('success', False)
    
    def disable_sound_cannon(self, sound_cannon_id: str) -> bool:
        """
        Disable a sound cannon
        
        Args:
            sound_cannon_id: ID of the sound cannon to disable
        
        Returns:
            Success status
        """
        response = self._send_command('disable_sound_cannon', {
            'sound_cannon_id': sound_cannon_id
        })
        return response.get('success', False)
    
    def stop_transmitter(self, transmitter_id: str) -> bool:
        """
        Stop a transmitter
        
        Args:
            transmitter_id: ID of the transmitter to stop
        
        Returns:
            Success status
        """
        response = self._send_command('stop_transmitter', {
            'transmitter_id': transmitter_id
        })
        return response.get('success', False)
    
    def simulate_transmitter(self, band: Optional[str] = None, sound_cannon: bool = False) -> Dict[str, Any]:
        """
        Simulate a transmitter
        
        Args:
            band: Optional band name
            sound_cannon: Whether to simulate a sound cannon
        
        Returns:
            Simulated transmitter data
        """
        response = self._send_command('simulate_transmitter', {
            'band': band,
            'sound_cannon': sound_cannon
        })
        return response.get('transmitter')
    
    def process_audio(self, audio_data: bytes) -> Dict[str, Any]:
        """
        Process audio data
        
        Args:
            audio_data: Audio data to process
        
        Returns:
            Processing results
        """
        import base64
        encoded_data = base64.b64encode(audio_data).decode('utf-8')
        
        response = self._send_command('process_audio', {
            'audio_data': encoded_data
        })
        return response.get('result', {})
    
    def close(self):
        """
        Close connection to Java bridge
        """
        if self.socket:
            try:
                self.socket.close()
            except Exception as e:
                logger.error(f"Error closing bridge socket: {e}")
        self.connected = False


def get_django_bridge() -> DjangoBridge:
    """
    Get or create Django bridge instance (singleton pattern)
    
    Returns:
        DjangoBridge instance
    """
    global _bridge_instance
    
    # Use lock to ensure thread safety
    with _bridge_lock:
        if _bridge_instance is None:
            # Get configuration from environment or default values
            host = os.environ.get('JAVA_BRIDGE_HOST', 'localhost')
            port = int(os.environ.get('JAVA_BRIDGE_PORT', 8765))
            
            # Create new instance
            _bridge_instance = DjangoBridge(host, port)
        
    return _bridge_instance