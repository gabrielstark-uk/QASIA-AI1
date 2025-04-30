#!/usr/bin/env python3
"""
Proxy Setup for Audify AI

This script configures the Flask backend to proxy requests to the React frontend
development server, ensuring that all ports display the same content.
"""

import os
import logging
import requests
from flask import Flask, Response, request

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

def setup_proxy(app):
    """
    Set up a proxy to the React development server
    
    Args:
        app: The Flask application
    """
    frontend_url = "http://localhost:3000"
    
    @app.route('/', defaults={'path': ''})
    @app.route('/<path:path>')
    def proxy(path):
        """
        Proxy requests to the React development server
        """
        # Skip API routes
        if path.startswith('api/'):
            return None
            
        # Forward request to the React development server
        url = f"{frontend_url}/{path}"
        logger.info(f"Proxying request to: {url}")
        
        # Forward the request including headers and data
        resp = requests.request(
            method=request.method,
            url=url,
            headers={key: value for (key, value) in request.headers if key != 'Host'},
            data=request.get_data(),
            cookies=request.cookies,
            allow_redirects=False,
            stream=True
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

def main():
    """Main function to set up the proxy server"""
    app = Flask(__name__)
    setup_proxy(app)
    
    # Run the app
    app.run(host='0.0.0.0', port=5000)

if __name__ == '__main__':
    main()