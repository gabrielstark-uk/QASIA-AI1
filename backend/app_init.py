"""
Application Initialization Module for Audify AI

This module initializes the Flask application and sets up the frontend routing.
"""

import os
import logging
from flask import Flask
from flask_cors import CORS

# Configure logging
logging.basicConfig(level=logging.INFO, 
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def create_app():
    """
    Create and configure the Flask application
    
    Returns:
        The configured Flask application
    """
    # Create the Flask application
    app = Flask(__name__, static_folder=None)  # Disable default static folder
    
    # Configure CORS
    CORS(app, resources={r"/*": {"origins": "*"}})
    
    # Configure application
    app.config['UPLOAD_FOLDER'] = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
    app.config['MAX_CONTENT_LENGTH'] = 100 * 1024 * 1024  # 100 MB max upload size
    
    # Ensure upload folder exists
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    
    # Attempt to load frontend serving module
    try:
        from serve_frontend import register_frontend_routes
        config = register_frontend_routes(app)
        logger.info(f"Frontend routes registered: {config}")
    except ImportError as e:
        logger.warning(f"Could not import frontend serving module: {e}")
    except Exception as e:
        logger.error(f"Error registering frontend routes: {e}")
    
    return app