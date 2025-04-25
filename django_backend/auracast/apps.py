"""
Django application configuration for Auracast app
"""

from django.apps import AppConfig
import logging

logger = logging.getLogger(__name__)

class AuracastConfig(AppConfig):
    """
    Configuration for Auracast Django application
    """
    name = 'django_backend.auracast'
    verbose_name = 'Auracast Transmitter Management'
    
    def ready(self):
        """
        Initialize the application
        This method is called when the application is ready
        """
        logger.info("Initializing Auracast Django application")
        
        # Import bridge integration module
        try:
            from . import bridge_integration
            logger.info("Successfully imported bridge integration module")
        except ImportError as e:
            logger.error(f"Failed to import bridge integration module: {e}")
        
        # Additional initialization can be added here