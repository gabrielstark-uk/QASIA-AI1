"""
Language Integration Module

This module integrates all the programming languages in our multi-language architecture
into a unified interface for use in the backend API.
"""

import os
import sys
import logging
from typing import Dict, Any, List, Tuple, Optional

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Import Julia bridge
try:
    import julia_bridge
    JULIA_AVAILABLE = True
    logger.info("Julia bridge successfully imported")
except ImportError:
    JULIA_AVAILABLE = False
    logger.warning("Julia bridge not available")

# Import custom language bridges
try:
    # Add language_bridges to the Python path if it's not already there
    language_bridges_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'language_bridges')
    if language_bridges_path not in sys.path:
        sys.path.append(language_bridges_path)

    # Now try to import our custom language bridges
    from language_bridges import get_bridge
    MULTI_LANGUAGE_AVAILABLE = True
    logger.info("Multi-language bridge successfully imported")
except ImportError as e:
    MULTI_LANGUAGE_AVAILABLE = False
    logger.warning(f"Multi-language bridge not available: {e}")

class LanguageIntegration:
    """
    Unified interface for accessing all programming language capabilities.
    
    This class provides a single entry point for the backend API to access
    the unique capabilities of each integrated programming language.
    """
    
    def __init__(self):
        """Initialize language integration and check availability of each language."""
        self.julia_available = JULIA_AVAILABLE
        self.multi_language_available = MULTI_LANGUAGE_AVAILABLE
        
        # Get the multi-language bridge instance if available
        self.bridge = None
        if self.multi_language_available:
            try:
                self.bridge = get_bridge()
                logger.info(f"Multi-language bridge initialized with languages: {self.bridge.get_available_languages()}")
            except Exception as e:
                logger.error(f"Error initializing multi-language bridge: {e}")
                self.multi_language_available = False
        
        logger.info("Language integration initialized")
    
    def get_available_languages(self) -> List[str]:
        """Get a list of all available programming languages."""
        languages = []
        
        # Add Julia if available
        if self.julia_available:
            languages.append("julia")
        
        # Add other languages from the multi-language bridge
        if self.multi_language_available and self.bridge:
            languages.extend(self.bridge.get_available_languages())
        
        return languages
    
    def get_language_status(self) -> Dict[str, Any]:
        """Get status information for all integrated languages."""
        status = {}
        
        # Add Julia status
        if self.julia_available:
            try:
                julia_status = julia_bridge.check_julia_available()
                status["julia"] = {
                    "available": julia_status.get("available", False),
                    "name": "Julia",
                    "description": "High-performance scientific computing for UNPRECEDENTED TECHNOLOGY"
                }
            except Exception as e:
                logger.error(f"Error getting Julia status: {e}")
                status["julia"] = {
                    "available": False,
                    "error": str(e)
                }
        else:
            status["julia"] = {
                "available": False,
                "error": "Julia bridge not imported"
            }
        
        # Add other languages from the multi-language bridge
        if self.multi_language_available and self.bridge:
            try:
                bridge_status = self.bridge.get_language_status()
                # Merge the bridge status with our overall status
                for lang, lang_status in bridge_status.items():
                    status[lang] = lang_status
            except Exception as e:
                logger.error(f"Error getting multi-language bridge status: {e}")
        
        return status
    
    def execute(self, language: str, operation: str, *args, **kwargs) -> Any:
        """
        Execute an operation using a specific programming language.
        
        Args:
            language: The programming language to use (e.g., "julia", "hack", "erlang")
            operation: The operation to perform (e.g., "extract_audio_features")
            *args, **kwargs: Arguments for the operation
            
        Returns:
            Result of the operation
        
        Raises:
            ValueError: If the language or operation is not supported
        """
        # Special case for Julia
        if language == "julia":
            if not self.julia_available:
                raise ValueError(f"Language '{language}' not available")
            
            if operation == "spectrum_decomposition":
                return julia_bridge.spectrum_decomposition(*args, **kwargs)
            elif operation == "detect_distant_voices":
                return julia_bridge.detect_distant_voices(*args, **kwargs)
            elif operation == "enhance_audio":
                return julia_bridge.enhance_audio(*args, **kwargs)
            elif operation == "compute_spatial_coordinates":
                return julia_bridge.compute_spatial_coordinates(*args, **kwargs)
            else:
                raise ValueError(f"Operation '{operation}' not supported for Julia")
        
        # For other languages, use the multi-language bridge
        if not self.multi_language_available or not self.bridge:
            raise ValueError("Multi-language bridge not available")
        
        return self.bridge.execute_with_language(language, operation, *args, **kwargs)

# Create a singleton instance
language_integration = LanguageIntegration()

# Expose a function to get the singleton
def get_language_integration():
    """Get the singleton LanguageIntegration instance."""
    return language_integration

# For convenient direct usage of individual languages
def use_language(language):
    """
    Get a direct interface to a specific language.
    
    This function returns an object that can be used to directly call operations
    in the specified language without having to pass the language name each time.
    
    Example:
        hack = use_language("hack")
        features = hack.extract_audio_features(audio, sr)
    """
    if not language_integration.multi_language_available:
        raise ValueError("Multi-language bridge not available")
    
    # Create a dynamic proxy for the language
    class LanguageProxy:
        def __init__(self, lang):
            self.lang = lang
        
        def __getattr__(self, operation):
            def method_proxy(*args, **kwargs):
                return language_integration.execute(self.lang, operation, *args, **kwargs)
            return method_proxy
    
    return LanguageProxy(language)

if __name__ == "__main__":
    # Test the language integration
    print(f"Available languages: {language_integration.get_available_languages()}")
    print(f"Language status: {language_integration.get_language_status()}")