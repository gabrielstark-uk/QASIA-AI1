"""
Django integration with the multilingual architecture
This module bridges Django with the Java Core and C# desktop components
"""

import sys
import os
import logging
import json
from typing import Dict, List, Any, Optional
from pathlib import Path

logger = logging.getLogger(__name__)

# Make sure the backend directory is in the Python path
backend_path = Path(__file__).parents[2] / 'backend'
if str(backend_path.resolve()) not in sys.path:
    sys.path.append(str(backend_path.resolve()))

# Import the bridge module
try:
    from bridge import get_bridge, JavaBridge
except ImportError:
    logger.error("Could not import bridge module. Make sure backend/bridge is in the Python path.")
    
    # Define fallback bridge classes for Django to use when the actual bridge is not available
    class JavaBridge:
        def start_detection(self, interval=1.0, auto_disable=True):
            logger.warning("Using fallback bridge implementation")
            return True
            
        def stop_detection(self):
            return True
            
        def get_transmitters(self):
            return []
            
        def get_jammers(self):
            return []
            
        def disable_sound_cannon(self, sound_cannon_id):
            return True
            
        def stop_transmitter(self, transmitter_id):
            return True
            
        def simulate_transmitter(self, band=None, sound_cannon=False):
            return {}
            
        def process_audio(self, audio_data):
            return {}
    
    def get_bridge():
        return JavaBridge()


class DjangoJavaBridge:
    """
    A Django-specific wrapper for the Java Bridge
    This class handles integration between Django and Java components
    """
    
    def __init__(self):
        """
        Initialize the Django-Java bridge
        """
        self.bridge = get_bridge()
        logger.info("Django-Java bridge initialized")
    
    def start_detection(self, interval: float = 1.0, auto_disable: bool = True) -> bool:
        """
        Start Auracast transmitter detection
        
        Args:
            interval: Detection interval in seconds
            auto_disable: Whether to automatically disable sound cannons
            
        Returns:
            True if detection was started successfully
        """
        try:
            success = self.bridge.start_detection(interval, auto_disable)
            if success:
                logger.info(f"Started Auracast detection (interval={interval}s, auto_disable={auto_disable})")
            else:
                logger.error("Failed to start Auracast detection")
            return success
        except Exception as e:
            logger.error(f"Error starting detection: {e}")
            return False
    
    def stop_detection(self) -> bool:
        """
        Stop Auracast transmitter detection
        
        Returns:
            True if detection was stopped successfully
        """
        try:
            success = self.bridge.stop_detection()
            if success:
                logger.info("Stopped Auracast detection")
            else:
                logger.error("Failed to stop Auracast detection")
            return success
        except Exception as e:
            logger.error(f"Error stopping detection: {e}")
            return False
    
    def get_transmitters(self) -> List[Dict[str, Any]]:
        """
        Get detected transmitters
        
        Returns:
            List of transmitter dictionaries
        """
        try:
            transmitters = self.bridge.get_transmitters()
            return transmitters
        except Exception as e:
            logger.error(f"Error getting transmitters: {e}")
            return []
    
    def get_jammers(self) -> List[Dict[str, Any]]:
        """
        Get active jammers
        
        Returns:
            List of jammer dictionaries
        """
        try:
            jammers = self.bridge.get_jammers()
            return jammers
        except Exception as e:
            logger.error(f"Error getting jammers: {e}")
            return []
    
    def disable_sound_cannon(self, sound_cannon_id: str) -> bool:
        """
        Disable a sound cannon
        
        Args:
            sound_cannon_id: ID of the sound cannon to disable
            
        Returns:
            True if the sound cannon was disabled successfully
        """
        try:
            success = self.bridge.disable_sound_cannon(sound_cannon_id)
            if success:
                logger.info(f"Disabled sound cannon: {sound_cannon_id}")
            else:
                logger.error(f"Failed to disable sound cannon: {sound_cannon_id}")
            return success
        except Exception as e:
            logger.error(f"Error disabling sound cannon: {e}")
            return False
    
    def stop_transmitter(self, transmitter_id: str) -> bool:
        """
        Stop a transmitter
        
        Args:
            transmitter_id: ID of the transmitter to stop
            
        Returns:
            True if the transmitter was stopped successfully
        """
        try:
            success = self.bridge.stop_transmitter(transmitter_id)
            if success:
                logger.info(f"Stopped transmitter: {transmitter_id}")
            else:
                logger.error(f"Failed to stop transmitter: {transmitter_id}")
            return success
        except Exception as e:
            logger.error(f"Error stopping transmitter: {e}")
            return False
    
    def simulate_transmitter(self, band: Optional[str] = None, sound_cannon: bool = False) -> Dict[str, Any]:
        """
        Simulate a transmitter
        
        Args:
            band: Optional band name
            sound_cannon: Whether to simulate a sound cannon
            
        Returns:
            Simulated transmitter dictionary
        """
        try:
            transmitter = self.bridge.simulate_transmitter(band, sound_cannon)
            if transmitter:
                logger.info(f"Simulated {'sound cannon' if sound_cannon else 'transmitter'}")
            else:
                logger.error("Failed to simulate transmitter")
            return transmitter
        except Exception as e:
            logger.error(f"Error simulating transmitter: {e}")
            return {}
    
    def process_audio(self, audio_data: bytes) -> Dict[str, Any]:
        """
        Process audio data
        
        Args:
            audio_data: Raw audio data
            
        Returns:
            Processing results
        """
        try:
            result = self.bridge.process_audio(audio_data)
            return result
        except Exception as e:
            logger.error(f"Error processing audio: {e}")
            return {}


# Singleton instance
_django_bridge_instance = None

def get_django_bridge() -> DjangoJavaBridge:
    """
    Get the singleton Django bridge instance
    
    Returns:
        DjangoJavaBridge instance
    """
    global _django_bridge_instance
    if _django_bridge_instance is None:
        _django_bridge_instance = DjangoJavaBridge()
    return _django_bridge_instance