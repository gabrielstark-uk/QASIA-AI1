"""
Application Wrapper for Audify AI

This module wraps the main application to apply platform-specific optimizations
and ensure compatibility across different hardware platforms including:
- Apple Silicon (M1/M2/M3 chips)
- x86/x64 Intel processors on Windows and macOS
- ARM-based devices

It provides platform-specific configurations and fallbacks to ensure optimal
performance on all supported hardware.
"""

import os
import sys
import logging
import platform
import importlib
import traceback
from typing import Dict, Any, Optional, List

# Configure logging
logging.basicConfig(level=logging.INFO, 
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Ensure the backend directory is in the Python path
backend_dir = os.path.dirname(os.path.abspath(__file__))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

# Import platform compatibility utilities
try:
    # Try importing the fixed version first
    from utils.platform_compatibility_fixed import (
        detect_platform,
        detect_architecture,
        report_system_info,
        get_optimized_parameters,
        PLATFORM_MACOS,
        PLATFORM_WINDOWS,
        PLATFORM_LINUX,
        ARCH_APPLE_SILICON,
        ARCH_ARM64,
        ARCH_ARM,
        ARCH_X64,
        ARCH_X86,
    )
    logger.info("Using fixed platform compatibility module")
except ImportError:
    # If the fixed version is not available, try the original
    try:
        from utils.platform_compatibility import (
            detect_platform,
            detect_architecture,
            report_system_info,
            get_optimized_parameters,
            PLATFORM_MACOS,
            PLATFORM_WINDOWS,
            PLATFORM_LINUX,
            ARCH_APPLE_SILICON,
            ARCH_ARM64,
            ARCH_ARM,
            ARCH_X64,
            ARCH_X86,
        )
        logger.info("Using original platform compatibility module")
    except ImportError as e:
        logger.error(f"Failed to import platform compatibility module: {e}")
        # Define fallback constants for platforms
        PLATFORM_MACOS = "macos"
        PLATFORM_WINDOWS = "windows"
        PLATFORM_LINUX = "linux"
        ARCH_APPLE_SILICON = "apple_silicon"
        ARCH_ARM64 = "arm64"
        ARCH_ARM = "arm"
        ARCH_X64 = "x64"
        ARCH_X86 = "x86"
    
    # Define fallback detection functions
    def detect_platform():
        system = platform.system().lower()
        if system == "darwin":
            return PLATFORM_MACOS
        elif system == "windows":
            return PLATFORM_WINDOWS
        elif system == "linux":
            return PLATFORM_LINUX
        else:
            return "unknown"
    
    def detect_architecture():
        machine = platform.machine().lower()
        if machine in ["x86_64", "amd64"]:
            return ARCH_X64
        elif machine in ["arm64", "aarch64"]:
            if platform.system().lower() == "darwin":
                return ARCH_APPLE_SILICON
            return ARCH_ARM64
        elif machine.startswith("arm"):
            return ARCH_ARM
        elif machine in ["i386", "i686"]:
            return ARCH_X86
        else:
            return "unknown"
    
    def report_system_info():
        return {
            "platform": detect_platform(),
            "architecture": detect_architecture(),
            "cpu_model": platform.processor() or "Unknown",
            "cpu_cores": os.cpu_count() or 1,
        }
    
    def get_optimized_parameters():
        # Safe defaults
        return {
            "audio_processing": {
                "chunk_size_seconds": 10.0,
                "worker_count": max(1, (os.cpu_count() or 2) - 1),
                "use_high_precision": True,
                "parallel_processing": True,
            },
            "ml_models": {
                "precision": "float32",
                "batch_size": 16,
                "use_gpu": False,
                "model_size": "medium",
            },
        }

# Check if we should use the optimized processor
def should_use_optimized_processor():
    """Determine if we should use the optimized processor for this platform"""
    # Get environment flag if it exists
    env_flag = os.environ.get("AUDIFY_USE_OPTIMIZED_PROCESSOR", "auto").lower()
    
    # If explicitly set, respect the setting
    if env_flag == "true":
        return True
    elif env_flag == "false":
        return False
    
    # Otherwise, auto-detect based on platform
    platform_type = detect_platform()
    arch_type = detect_architecture()
    
    # Always use optimized processor for Apple Silicon
    if platform_type == PLATFORM_MACOS and arch_type == ARCH_APPLE_SILICON:
        return True
    
    # Always use optimized processor for ARM devices
    if arch_type in [ARCH_ARM, ARCH_ARM64]:
        return True
    
    # For Intel/AMD, use if it's a recent enough CPU
    if arch_type in [ARCH_X64, ARCH_X86]:
        # Try to detect capabilities that would benefit from optimization
        try:
            # First try with the fixed module
            try:
                from utils.platform_compatibility_fixed import check_capability
                logger.info("Using fixed module for capability check")
                # Use optimized if AVX is available
                return check_capability("avx")
            except ImportError:
                # Fall back to the original module
                from utils.platform_compatibility import check_capability
                logger.info("Using original module for capability check")
                # Use optimized if AVX is available
                return check_capability("avx")
        except Exception as e:
            # If we can't determine, use optimized by default
            logger.warning(f"Could not check capabilities: {e}, using optimized by default")
            return True
    
    # Default to True for all other cases
    return True


def get_processor_class():
    """Get the appropriate audio processor class for this platform"""
    if should_use_optimized_processor():
        try:
            # Import and return the optimized processor
            from utils.optimized_audio_processor import OptimizedAudioProcessor
            logger.info("Using platform-optimized audio processor")
            return OptimizedAudioProcessor
        except ImportError as e:
            logger.warning(f"Failed to import OptimizedAudioProcessor: {e}")
            logger.warning("Falling back to standard AudioProcessor")
            # Import and return the standard processor
            from audio_processor import AudioProcessor
            return AudioProcessor
    else:
        # Import and return the standard processor
        logger.info("Using standard audio processor")
        from audio_processor import AudioProcessor
        return AudioProcessor


def get_audio_processor_instance():
    """Get an instance of the appropriate audio processor for this platform"""
    processor_class = get_processor_class()
    return processor_class()


def report_platform_status():
    """Report platform status and optimizations being applied"""
    try:
        system_info = report_system_info()
        
        platform_type = system_info["platform"]
        arch_type = system_info["architecture"]
        
        logger.info("-" * 50)
        logger.info("PLATFORM COMPATIBILITY REPORT")
        logger.info("-" * 50)
        logger.info(f"Platform: {platform_type}")
        logger.info(f"Architecture: {arch_type}")
        logger.info(f"CPU: {system_info.get('cpu_model', 'Unknown')}")
        logger.info(f"CPU Cores: {system_info.get('cpu_cores', 'Unknown')}")
        
        # Report on capabilities if available
        if "capabilities" in system_info:
            logger.info(f"Capabilities: {system_info['capabilities']}")
        
        # Report on optimizations being applied
        optimized = should_use_optimized_processor()
        logger.info(f"Using optimized processor: {optimized}")
        
        if optimized:
            # Get optimization details
            try:
                params = get_optimized_parameters()
                logger.info(f"Worker count: {params['audio_processing']['worker_count']}")
                logger.info(f"Model size: {params['ml_models']['model_size']}")
                logger.info(f"Using GPU: {params['ml_models']['use_gpu']}")
            except:
                pass
        
        logger.info("-" * 50)
        
    except Exception as e:
        logger.error(f"Error reporting platform status: {e}")
        logger.error(traceback.format_exc())


def wrap_flask_app(flask_app, **kwargs):
    """
    Wrap the Flask app with platform-specific middleware and optimizations.
    
    Args:
        flask_app: The Flask application object
        **kwargs: Additional parameters for customizing the wrapper
        
    Returns:
        The wrapped Flask application
    """
    # Report platform status
    report_platform_status()
    
    # Apply platform-specific configurations
    platform_type = detect_platform()
    arch_type = detect_architecture()
    
    # Set appropriate process title for better system monitoring
    try:
        import setproctitle
        app_name = f"audify-{platform_type}-{arch_type}"
        setproctitle.setproctitle(app_name)
        logger.info(f"Set process title to: {app_name}")
    except ImportError:
        pass
    
    # Apply platform-specific middleware and configurations
    if platform_type == PLATFORM_MACOS:
        # macOS specific configurations
        if arch_type == ARCH_APPLE_SILICON:
            # Apple Silicon optimizations
            logger.info("Applying Apple Silicon optimizations to Flask")
            flask_app.config['PREFERRED_URL_SCHEME'] = 'https'
            # Enable threading model that works better with Apple's Grand Central Dispatch
            flask_app.config['THREADS_PER_PAGE'] = max(2, os.cpu_count() or 4)
        else:
            # Intel Mac optimizations
            logger.info("Applying Intel Mac optimizations to Flask")
            flask_app.config['THREADS_PER_PAGE'] = max(2, (os.cpu_count() or 4) - 1)
    
    elif platform_type == PLATFORM_WINDOWS:
        # Windows-specific configurations
        logger.info("Applying Windows optimizations to Flask")
        # Windows benefits from a more conservative threading model
        flask_app.config['THREADS_PER_PAGE'] = max(2, (os.cpu_count() or 4) - 1)
        # Ensure proper MIME type handling for Windows
        flask_app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 31536000
    
    elif platform_type == PLATFORM_LINUX:
        # Linux-specific configurations
        logger.info("Applying Linux optimizations to Flask")
        # Linux can handle more threads
        flask_app.config['THREADS_PER_PAGE'] = max(2, os.cpu_count() or 4)
    
    # Return the configured app
    return flask_app


def initialize_optimized_components(components_dict=None):
    """
    Initialize optimized versions of core components based on platform.
    
    Args:
        components_dict: Optional dictionary to populate with optimized components
        
    Returns:
        Dictionary of optimized components
    """
    if components_dict is None:
        components_dict = {}
    
    # Get the optimized audio processor
    components_dict['audio_processor'] = get_audio_processor_instance()
    
    # Initialize other optimized components as needed
    # For now, we'll just handle the audio processor
    
    return components_dict


def get_application():
    """
    Get the Flask application with all optimizations applied.
    This is the main entry point for running the application.
    
    Returns:
        The configured and optimized Flask application
    """
    try:
        # Import the main app module
        import app
        
        # Extract the Flask application object
        flask_app = app.app
        
        # Apply wrapper optimizations
        flask_app = wrap_flask_app(flask_app)
        
        # Replace components with optimized versions
        app.audio_processor = get_audio_processor_instance()
        
        logger.info("Successfully initialized optimized application")
        
        return flask_app
    except Exception as e:
        logger.error(f"Error initializing optimized application: {e}")
        logger.error(traceback.format_exc())
        
        # Fall back to the original app
        try:
            import app
            return app.app
        except:
            # If all else fails, raise the original error
            raise


def main():
    """Main entry point for running the application"""
    # Report platform status
    report_platform_status()
    
    # Get the optimized application
    flask_app = get_application()
    
    # Make sure we're serving the frontend correctly
    setup_frontend_routes(flask_app)
    
    # Run the application
    host = os.environ.get('HOST', '0.0.0.0')
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'True').lower() == 'true'
    
    # Log startup message
    logger.info(f"Starting Audify AI on {host}:{port} (debug={debug})")
    
    # Run the Flask application
    flask_app.run(host=host, port=port, debug=debug)


if __name__ == '__main__':
    main()