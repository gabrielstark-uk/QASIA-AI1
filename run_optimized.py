#!/usr/bin/env python3
"""
Optimized Entry Point for Audify AI

This is the main entry point for the enhanced version of the application
with cross-platform optimizations and compatibility features.

It provides optimized performance for:
- Apple Silicon (M1/M2/M3 chips)
- x86/x64 Intel processors (Windows & macOS)
- ARM-based devices

Usage:
    python run_optimized.py
"""

import os
import sys
import logging
import importlib.util

# Configure logging
logging.basicConfig(level=logging.INFO, 
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def main():
    """Main entry point for the optimized application"""
    # Log startup banner
    logger.info("-" * 70)
    logger.info("Starting Audify AI with cross-platform optimizations")
    logger.info("UNPRECEDENTED TECHNOLOGY for optimal performance on all platforms")
    logger.info("-" * 70)
    
    # Try to import and run the optimized app
    try:
        # Check if backend directory exists
        if os.path.isdir("backend"):
            # Add the backend directory to the path
            sys.path.insert(0, os.path.abspath("backend"))
            
            # Import the app wrapper
            spec = importlib.util.find_spec("app_wrapper")
            if spec is not None:
                # Import the module
                app_wrapper = importlib.util.module_from_spec(spec)
                spec.loader.exec_module(app_wrapper)
                
                # Run the application
                logger.info("Running with platform-specific optimizations")
                app_wrapper.main()
                return
            else:
                logger.warning("Could not find app_wrapper module, falling back to standard app")
        else:
            logger.warning("Backend directory not found, falling back to standard app")
    
    except Exception as e:
        logger.error(f"Error starting optimized app: {e}")
        logger.error("Falling back to standard app")
    
    # Fallback to standard app.py
    try:
        logger.info("Starting with standard configuration")
        import app
        
        # If app has a main function, call it
        if hasattr(app, "main") and callable(app.main):
            app.main()
        # Otherwise assume it's a Flask app and run it
        elif hasattr(app, "app"):
            host = os.environ.get('HOST', '0.0.0.0')
            port = int(os.environ.get('PORT', 3000))
            debug = os.environ.get('DEBUG', 'True').lower() == 'true'
            app.app.run(host=host, port=port, debug=debug)
        else:
            logger.error("Could not determine how to run the app")
    except Exception as e:
        logger.error(f"Error starting standard app: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()