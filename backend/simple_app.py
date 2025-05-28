#!/usr/bin/env python3
"""
Simplified backend startup for port 3000
"""

import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from flask import Flask, jsonify
from flask_cors import CORS
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create Flask app
app = Flask(__name__)
CORS(app, origins="*")

# Basic health check
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "port": 3000})

# Defense endpoints for frontend
@app.route('/api/defense/system-status', methods=['GET'])
def defense_system_status():
    return jsonify({
        "status": "operational",
        "active_threats": 2,
        "threats_neutralized": 3845,
        "system_health": "optimal",
        "last_scan": "2025-05-28T19:20:00Z"
    })

@app.route('/api/defense/threat-history', methods=['GET'])
def defense_threat_history():
    return jsonify({
        "active_threats": 2,
        "total_threats": 3847,
        "threats_neutralized": 3845,
        "success_rate": 99.9,
        "recent_threats": [
            {"id": 1, "type": "wireless", "severity": "medium", "status": "neutralized"},
            {"id": 2, "type": "network", "severity": "low", "status": "active"}
        ]
    })

@app.route('/api/defense/activate-monitoring', methods=['POST'])
def activate_monitoring():
    return jsonify({
        "success": True,
        "message": "Monitoring activated successfully",
        "status": "active"
    })

if __name__ == '__main__':
    logger.info("Starting simplified backend on port 3000...")
    app.run(host='0.0.0.0', port=3000, debug=True)