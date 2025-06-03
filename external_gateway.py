#!/usr/bin/env python3
"""
External API Gateway for port 3002
Routes requests to appropriate internal services
"""

import json
import logging
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse
import urllib.request
import urllib.error

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class GatewayHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        self._handle_request()
    
    def do_POST(self):
        self._handle_request()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()
    
    def _handle_request(self):
        try:
            # Determine target service based on path
            if self.path.startswith('/api/'):
                # Route API calls to hardware backend
                target_url = f'http://localhost:5002{self.path}'
            elif self.path == '/' or self.path.startswith('/wireless-threat-detection') or self.path.startswith('/security-analyzer'):
                # Route UI requests to frontend
                target_url = f'http://localhost:5000{self.path}'
            else:
                # Default to frontend for static assets
                target_url = f'http://localhost:5000{self.path}'
            
            # Prepare request
            if self.command == 'POST':
                content_length = int(self.headers.get('Content-Length', 0))
                post_data = self.rfile.read(content_length) if content_length > 0 else None
                request = urllib.request.Request(target_url, data=post_data, method='POST')
            else:
                request = urllib.request.Request(target_url, method='GET')
            
            # Copy relevant headers
            for header_name, header_value in self.headers.items():
                if header_name.lower() not in ['host', 'content-length']:
                    request.add_header(header_name, header_value)
            
            # Make the request
            with urllib.request.urlopen(request, timeout=30) as response:
                self.send_response(response.getcode())
                
                # Copy response headers
                for header_name, header_value in response.headers.items():
                    self.send_header(header_name, header_value)
                
                # Add CORS headers
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
                self.end_headers()
                
                # Copy response body
                self.wfile.write(response.read())
                
        except urllib.error.URLError as e:
            logger.error(f"URL error: {e}")
            self._send_error_response(f"Service unavailable: {e}")
        except Exception as e:
            logger.error(f"Gateway error: {e}")
            self._send_error_response(f"Gateway error: {e}")
    
    def _send_error_response(self, error_message):
        self.send_response(500)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        error_response = json.dumps({'error': error_message}).encode()
        self.wfile.write(error_response)
    
    def log_message(self, format, *args):
        # Silent logging to prevent UI display issues
        pass

def main():
    try:
        server = HTTPServer(('0.0.0.0', 3002), GatewayHandler)
        logger.info("External API Gateway starting on port 3002")
        logger.info("Routing API calls to port 5002, UI requests to port 5000")
        server.serve_forever()
    except Exception as e:
        logger.error(f"Failed to start gateway: {e}")
        raise

if __name__ == '__main__':
    main()