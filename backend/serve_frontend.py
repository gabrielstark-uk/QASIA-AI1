"""
Frontend Serving Module for Audify AI

This module defines the Flask routes needed to serve the React frontend application.
"""

import os
import logging
from flask import send_from_directory, jsonify

logger = logging.getLogger(__name__)

def register_frontend_routes(app):
    """
    Register routes for serving the frontend application
    
    Args:
        app: Flask application instance
    """
    # Define the path to the React build directory
    frontend_dist_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'frontend/react/dist')
    backend_static_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static')
    
    # Choose the best available path
    if os.path.exists(frontend_dist_path) and os.path.isfile(os.path.join(frontend_dist_path, 'index.html')):
        static_path = frontend_dist_path
        logger.info(f"Serving frontend from frontend/react/dist")
    elif os.path.exists(backend_static_path) and os.path.isfile(os.path.join(backend_static_path, 'index.html')):
        static_path = backend_static_path
        logger.info(f"Serving frontend from backend/static")
    else:
        static_path = None
        logger.warning("No frontend build directory found. Frontend will not be served.")
    
    @app.route('/')
    def serve_frontend():
        """Serve the frontend application"""
        try:
            if static_path:
                return send_from_directory(static_path, 'index.html')
            else:
                # Fall back to redirecting to the Vite development server
                return jsonify({
                    "status": "development",
                    "message": "Audify AI API is running in development mode, frontend is available at port 3000"
                })
        except Exception as e:
            logger.error(f"Error serving frontend: {str(e)}")
            return jsonify({"error": str(e)}), 500
    
    @app.route('/<path:path>')
    def serve_static_assets(path):
        """Serve static files from the frontend build directory"""
        try:
            if static_path and os.path.exists(os.path.join(static_path, path)):
                # For JavaScript files, ensure proper content type
                if path.endswith('.js'):
                    response = send_from_directory(static_path, path)
                    response.headers['Content-Type'] = 'application/javascript'
                    return response
                # For CSS files
                elif path.endswith('.css'):
                    response = send_from_directory(static_path, path)
                    response.headers['Content-Type'] = 'text/css'
                    return response
                # For all other files
                return send_from_directory(static_path, path)
            else:
                # If not found, it might be an API route, so pass control to the next handler
                # instead of returning a 404 error
                pass
        except Exception as e:
            logger.error(f"Error serving static file {path}: {str(e)}")
    
    # Route for handling assets directory
    @app.route('/assets/<path:filename>')
    def serve_assets(filename):
        """Serve files from the assets directory"""
        try:
            if static_path:
                assets_path = os.path.join(static_path, 'assets')
                if os.path.exists(os.path.join(assets_path, filename)):
                    if filename.endswith('.js'):
                        response = send_from_directory(assets_path, filename)
                        response.headers['Content-Type'] = 'application/javascript'
                        return response
                    elif filename.endswith('.css'):
                        response = send_from_directory(assets_path, filename)
                        response.headers['Content-Type'] = 'text/css'
                        return response
                    return send_from_directory(assets_path, filename)
            return jsonify({"error": f"Asset not found: {filename}"}), 404
        except Exception as e:
            logger.error(f"Error serving asset {filename}: {str(e)}")
            return jsonify({"error": str(e)}), 500
    
    # Special route for SPA navigation - serves index.html for all client-side routes
    @app.route('/<path:path>')
    def serve_spa_routes(path):
        """
        Serve index.html for all client-side routes
        This ensures proper handling of React Router paths
        """
        # Skip API routes and files that actually exist
        if path.startswith('api/') or (static_path and os.path.exists(os.path.join(static_path, path))):
            return None
        
        # For all other routes, serve the index.html file
        try:
            if static_path:
                return send_from_directory(static_path, 'index.html')
            else:
                return jsonify({
                    "status": "development",
                    "message": "Audify AI API is running in development mode, frontend is available at port 3000"
                })
        except Exception as e:
            logger.error(f"Error serving SPA route {path}: {str(e)}")
            return jsonify({"error": str(e)}), 500

    # Return information about the serving configuration
    return {
        "static_path": static_path
    }