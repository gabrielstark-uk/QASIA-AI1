"""
Configuration module for the Audify AI backend.
"""

import os
import importlib

# Default to development configuration
ENV = os.environ.get('FLASK_ENV', 'development')

# Import the appropriate configuration module based on environment
try:
    config_module = importlib.import_module(f'config.{ENV}')
    config = config_module.__dict__
except ImportError:
    # Fall back to development configuration if the specified one doesn't exist
    import config.development as dev_config
    config = dev_config.__dict__