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
            
            # Copy relevant headers (excluding problematic ones)
            for header_name, header_value in self.headers.items():
                if header_name.lower() not in ['host', 'content-length', 'connection', 'if-none-match', 'if-modified-since']:
                    try:
                        request.add_header(header_name, header_value)
                    except Exception:
                        pass  # Skip problematic headers
            
            # Make the request
            try:
                with urllib.request.urlopen(request, timeout=10) as response:
                    status_code = response.getcode()
                    
                    # Handle 304 Not Modified responses gracefully
                    if status_code == 304:
                        self.send_response(200)
                        self.send_header('Content-Type', 'application/json')
                        self.send_header('Access-Control-Allow-Origin', '*')
                        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
                        self.end_headers()
                        self.wfile.write(b'{"status": "success", "message": "Not modified"}')
                        return
                    
                    self.send_response(status_code)
                    
                    # Copy response headers (excluding problematic ones)
                    for header_name, header_value in response.headers.items():
                        if header_name.lower() not in ['connection', 'transfer-encoding']:
                            try:
                                self.send_header(header_name, header_value)
                            except Exception:
                                pass
                    
                    # Add CORS headers
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                    self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
                    self.end_headers()
                    
                    # Copy response body safely
                    try:
                        response_data = response.read()
                        self.wfile.write(response_data)
                    except BrokenPipeError:
                        # Client disconnected, ignore
                        pass
                        
            except urllib.error.HTTPError as e:
                if e.code == 304:
                    # Handle 304 Not Modified
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    self.wfile.write(b'{"status": "success", "message": "Not modified"}')
                else:
                    raise
                
        except BrokenPipeError:
            # Client disconnected, ignore silently
            pass
        except urllib.error.URLError as e:
            # Only log actual errors, not client disconnections
            if "Broken pipe" not in str(e):
                logger.error(f"URL error: {e}")
            try:
                self._send_error_response(f"Service unavailable")
            except BrokenPipeError:
                pass
        except Exception as e:
            # Only log actual errors, not client disconnections
            if "Broken pipe" not in str(e):
                logger.error(f"Gateway error: {e}")
            try:
                self._send_error_response(f"Gateway error")
            except BrokenPipeError:
                pass
    
    def _send_error_response(self, error_message):
        try:
            self.send_response(500)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
            self.end_headers()
            error_response = json.dumps({'error': error_message}).encode()
            self.wfile.write(error_response)
        except BrokenPipeError:
            # Client disconnected during error response, ignore
            pass
        except Exception:
            # Ignore other connection errors during error response
            pass
    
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