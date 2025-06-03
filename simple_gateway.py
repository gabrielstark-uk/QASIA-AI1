#!/usr/bin/env python3
"""
Simple API Gateway for Quantum Security Platform
Direct routing without caching issues
"""

from flask import Flask, request, jsonify, redirect
import requests
import logging

app = Flask(__name__)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Service endpoints
FRONTEND_URL = "http://localhost:5000"
BACKEND_URL = "http://localhost:5002"

@app.route('/')
def home():
    """Redirect root to frontend"""
    return redirect(FRONTEND_URL)

@app.route('/security-analyzer')
def security_analyzer():
    """Redirect security analyzer to frontend"""
    return redirect(f"{FRONTEND_URL}/security-analyzer")

@app.route('/api/<path:path>', methods=['GET', 'POST', 'PUT', 'DELETE'])
def api_proxy(path):
    """Proxy all API requests to hardware backend"""
    try:
        url = f"{BACKEND_URL}/api/{path}"
        
        if request.method == 'GET':
            response = requests.get(url, params=request.args, timeout=10)
        elif request.method == 'POST':
            response = requests.post(url, json=request.get_json(), params=request.args, timeout=10)
        else:
            response = requests.request(request.method, url, json=request.get_json(), params=request.args, timeout=10)
        
        return jsonify(response.json()), response.status_code
    
    except requests.exceptions.RequestException as e:
        logger.error(f"API proxy error: {e}")
        return jsonify({"error": "Service unavailable", "details": str(e)}), 503
    except Exception as e:
        logger.error(f"Unexpected error: {e}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/health')
def health():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "services": {
            "frontend": FRONTEND_URL,
            "backend": BACKEND_URL
        }
    })

if __name__ == "__main__":
    logger.info("Starting Simple API Gateway on port 3002")
    app.run(host="0.0.0.0", port=3002, debug=False)