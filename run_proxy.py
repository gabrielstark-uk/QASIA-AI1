#!/usr/bin/env python3
"""
Run Proxy Server for Audify AI

This script starts a simple Flask server that proxies all requests to the 
React development server running on port 3000. This ensures that all ports 
(5000, 80, etc.) show the same updated version of the application.

Usage:
    python run_proxy.py
"""

import os
import sys
import logging
import requests
from flask import Flask, Response, request, jsonify, redirect

# Import API blueprints
from backend.api.stripe_api import stripe_bp

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Define the proxy app
app = Flask(__name__)

# Register API blueprints
app.register_blueprint(stripe_bp, url_prefix='/api/stripe')

# Frontend development server URL
FRONTEND_URL = "http://localhost:3000"

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def proxy(path):
    """
    Proxy requests to the React development server, except for API routes
    """
    # Handle API routes - forward to backend API server
    # Note: '/api/stripe' routes are already handled by the stripe_bp blueprint
    if path.startswith('api/') and not path.startswith('api/stripe'):
        # Forward API requests to the backend API running in the same process
        return "API endpoint not implemented in proxy", 501
    
    # Create URL to forward to
    url = f"{FRONTEND_URL}/{path}"
    logger.info(f"Proxying request to: {url}")
    
    try:
        # Forward the request including headers and data
        resp = requests.request(
            method=request.method,
            url=url,
            headers={key: value for (key, value) in request.headers if key != 'Host'},
            data=request.get_data(),
            cookies=request.cookies,
            allow_redirects=False,
            stream=True,
            timeout=5  # Add timeout to prevent hanging
        )
        
        # Create Flask response
        response = Response(
            resp.iter_content(chunk_size=10*1024),
            status=resp.status_code,
            content_type=resp.headers.get('Content-Type', 'text/html')
        )
        
        # Add headers from the proxied response
        for key, value in resp.headers.items():
            if key.lower() not in ('content-encoding', 'content-length', 'transfer-encoding', 'connection'):
                response.headers[key] = value
                
        return response
        
    except requests.exceptions.RequestException as e:
        logger.error(f"Proxy error: {str(e)}")
        return jsonify({
            "error": "Failed to connect to frontend server",
            "message": "The React development server is not available. Please make sure it's running on port 3000.",
            "details": str(e)
        }), 503  # Service Unavailable

def main():
    """Main function to run the proxy server"""
    # Get host and port from environment or use defaults
    host = os.environ.get('HOST', '0.0.0.0')
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'True').lower() == 'true'
    
    # Log startup
    logger.info(f"Starting proxy server on {host}:{port}")
    logger.info(f"Proxying all non-API requests to {FRONTEND_URL}")
    
    # Run the Flask app
    app.run(host=host, port=port, debug=debug)

if __name__ == '__main__':
    main()