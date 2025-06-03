"""
Comprehensive Multi-Language Bridge module for integrating multiple programming languages
into the audio enhancement platform.

This module provides interoperability between Python and various programming languages,
each chosen for its specific strengths:

- Hack/HHVM: Static typing with dynamic features for high-performance web applications
- Erlang: Concurrency and fault tolerance for distributed processing
- D: Systems programming with C-like performance and modern safety features
- Haskell: Pure functional programming with strong static typing
- Julia: High-performance scientific and numerical computing
"""

import os
import logging
from typing import Dict, Any, List, Optional

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Import language bridges
try:
    from .hack_bridge import HackBridge
except ImportError:
    logger.warning("Hack/HHVM bridge not available")
    HackBridge = None

try:
    from .erlang_bridge import ErlangBridge
except ImportError:
    logger.warning("Erlang bridge not available")
    ErlangBridge = None
    
try:
    from .d_bridge import DBridge
except ImportError:
    logger.warning("D bridge not available")
    DBridge = None
    
try:
    from .haskell_bridge import HaskellBridge
except ImportError:
    logger.warning("Haskell bridge not available")
    HaskellBridge = None

# Try to import existing bridges
try:
    from julia_bridge import check_julia_available
    julia_available = True
except ImportError:
    logger.warning("Julia bridge not available")
    julia_available = False

class MultiLanguageBridge:
    """
    Integrated bridge for accessing capabilities of multiple programming languages.
    
    This class provides a unified interface to interact with various language bridges,
    allowing the system to leverage the strengths of each language as needed.
    """
    
    def __init__(self):
        """Initialize all available language bridges."""
        self.bridges = {}
        
        # Initialize Hack/HHVM bridge
        if HackBridge is not None:
            self.bridges['hack'] = HackBridge()
        
        # Initialize Erlang bridge
        if ErlangBridge is not None:
            self.bridges['erlang'] = ErlangBridge()
        
        # Initialize D bridge
        if DBridge is not None:
            self.bridges['d'] = DBridge()
        
        # Initialize Haskell bridge
        if HaskellBridge is not None:
            self.bridges['haskell'] = HaskellBridge()
        
        # Check if Julia is available
        if julia_available:
            self.bridges['julia'] = {
                'available': check_julia_available().get('available', False),
                'name': 'Julia',
                'description': 'High-performance scientific computing for UNPRECEDENTED TECHNOLOGY'
            }
        
        logger.info(f"Multi-language bridge initialized with {len(self.bridges)} languages")
    
    def get_available_languages(self) -> List[str]:
        """Get a list of available programming languages."""
        return list(self.bridges.keys())
    
    def get_language_status(self, language: str = None) -> Dict[str, Any]:
        """
        Get status information for one or all language bridges.
        
        Args:
            language: Specific language to check, or None for all languages
            
        Returns:
            Dictionary with status information
        """
        if language is not None:
            if language in self.bridges:
                bridge = self.bridges[language]
                if language == 'julia':
                    return bridge
                else:
                    return bridge.get_status()
            else:
                return {'error': f"Language '{language}' not supported or available"}
        
        # Return status for all languages
        status = {}
        for lang, bridge in self.bridges.items():
            if lang == 'julia':
                status[lang] = bridge
            else:
                status[lang] = bridge.get_status()
        
        return status
    
    def execute_with_language(self, language: str, operation: str, *args, **kwargs) -> Any:
        """
        Execute an operation using a specific programming language.
        
        Args:
            language: The programming language to use
            operation: Operation to perform (e.g., 'extract_audio_features')
            *args, **kwargs: Arguments for the operation
            
        Returns:
            Result of the operation
        """
        if language not in self.bridges:
            raise ValueError(f"Language '{language}' not supported or available")
        
        bridge = self.bridges[language]
        
        # Handle special case for Julia
        if language == 'julia':
            import julia_bridge
            if operation == 'spectrum_decomposition':
                return julia_bridge.spectrum_decomposition(*args, **kwargs)
            elif operation == 'detect_distant_voices':
                return julia_bridge.detect_distant_voices(*args, **kwargs)
            elif operation == 'enhance_audio':
                return julia_bridge.enhance_audio(*args, **kwargs)
            elif operation == 'compute_spatial_coordinates':
                return julia_bridge.compute_spatial_coordinates(*args, **kwargs)
            else:
                raise ValueError(f"Operation '{operation}' not supported for Julia")
        
        # For other languages, call the method directly on the bridge
        if not hasattr(bridge, operation):
            raise ValueError(f"Operation '{operation}' not supported for {language}")
        
        method = getattr(bridge, operation)
        return method(*args, **kwargs)

# Create a singleton instance
bridge_instance = MultiLanguageBridge()

# For convenient importing
def get_bridge():
    """Get the singleton MultiLanguageBridge instance."""
    return bridge_instance

__all__ = ['MultiLanguageBridge', 'get_bridge']