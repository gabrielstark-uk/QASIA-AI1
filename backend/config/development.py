"""
Development configuration settings for the Audify AI backend.
"""

import os

# Flask app configuration
DEBUG = True
SECRET_KEY = 'audify-development-secret-key'

# Server settings
HOST = '0.0.0.0'
PORT = 5001

# CORS settings
CORS_ORIGINS = ['*']  # Allow all origins in development

# File storage
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'uploads')
SESSION_FOLDER = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'sessions')
ALLOWED_EXTENSIONS = {'wav', 'mp3', 'aac', 'ogg', 'm4a', 'flac', 'mp4', 'mov', 'avi', 'mkv'}

# Database settings
DATABASE_URL = os.environ.get('DATABASE_URL', 'sqlite:///audify.db')

# Audio processing settings
MAX_CONTENT_LENGTH = 100 * 1024 * 1024  # 100 MB max upload size
AUDIO_QUALITY = 'medium'  # 'low', 'medium', 'high'
DEFAULT_SAMPLE_RATE = 44100

# AI model settings
USE_GPU = False  # Set to True if GPU is available
MODEL_CACHE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'models')

# Logging
LOG_LEVEL = 'DEBUG'
LOG_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'logs', 'development.log')

# Performance
TIMEOUT = 300  # seconds - longer timeout for development