#!/usr/bin/env python3
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins="*")

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy", "port": 3000})

@app.route('/api/defense/system-status', methods=['GET'])
def system_status():
    return jsonify({
        "status": "operational",
        "active_threats": 2,
        "threats_neutralized": 3845,
        "system_health": "optimal",
        "last_scan": "2025-05-28T19:22:00Z"
    })

@app.route('/api/defense/threat-history', methods=['GET'])
def threat_history():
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
    return jsonify({"success": True, "message": "Monitoring activated"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000, debug=True)