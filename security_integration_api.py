#!/usr/bin/env python3
"""
Security Integration API
Integrates legitimate cybersecurity monitoring with the existing defense systems
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import logging
from datetime import datetime
from network_security_monitor import NetworkSecurityMonitor

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize security monitor
security_monitor = NetworkSecurityMonitor()

@app.route('/api/security/comprehensive-scan', methods=['POST'])
def comprehensive_security_scan():
    """Perform comprehensive security scan"""
    try:
        logger.info("Executing comprehensive security scan")
        
        # Run all security checks
        result = security_monitor.generate_security_report()
        
        return jsonify({
            "status": "SUCCESS",
            "scan_type": "COMPREHENSIVE_SECURITY_SCAN",
            "timestamp": datetime.now().isoformat(),
            "results": result
        })
        
    except Exception as e:
        logger.error(f"Security scan error: {e}")
        return jsonify({"status": "ERROR", "error": str(e)}), 500

@app.route('/api/security/connection-monitoring', methods=['GET'])
def monitor_connections():
    """Monitor active network connections"""
    try:
        result = security_monitor.scan_active_connections()
        return jsonify(result)
    except Exception as e:
        return jsonify({"status": "ERROR", "error": str(e)}), 500

@app.route('/api/security/process-monitoring', methods=['GET'])
def monitor_processes():
    """Monitor running processes for security threats"""
    try:
        result = security_monitor.scan_running_processes()
        return jsonify(result)
    except Exception as e:
        return jsonify({"status": "ERROR", "error": str(e)}), 500

@app.route('/api/security/port-scanning', methods=['GET'])
def scan_ports():
    """Scan for open ports and listening services"""
    try:
        result = security_monitor.check_open_ports()
        return jsonify(result)
    except Exception as e:
        return jsonify({"status": "ERROR", "error": str(e)}), 500

@app.route('/api/security/resource-monitoring', methods=['GET'])
def monitor_resources():
    """Monitor system resources for anomalies"""
    try:
        result = security_monitor.monitor_system_resources()
        return jsonify(result)
    except Exception as e:
        return jsonify({"status": "ERROR", "error": str(e)}), 500

@app.route('/api/security/block-connections', methods=['POST'])
def block_suspicious_connections():
    """Block suspicious network connections"""
    try:
        data = request.get_json()
        suspicious_ips = data.get('suspicious_ips', [])
        
        result = security_monitor.implement_connection_blocking(suspicious_ips)
        return jsonify(result)
        
    except Exception as e:
        return jsonify({"status": "ERROR", "error": str(e)}), 500

@app.route('/api/security/threat-assessment', methods=['GET'])
def assess_threats():
    """Assess current threat level"""
    try:
        report = security_monitor.generate_security_report()
        
        threat_summary = {
            "threat_level": report["threat_level"],
            "threat_indicators": report["threat_indicators"],
            "recommendations": report["recommendations"],
            "timestamp": report["report_timestamp"]
        }
        
        return jsonify(threat_summary)
        
    except Exception as e:
        return jsonify({"status": "ERROR", "error": str(e)}), 500

@app.route('/api/security/status', methods=['GET'])
def security_status():
    """Get security system status"""
    return jsonify({
        "status": "ACTIVE",
        "monitoring_systems": [
            "Network Connection Monitoring",
            "Process Security Scanning", 
            "Port Security Analysis",
            "Resource Monitoring",
            "Connection Blocking System"
        ],
        "compliance": "LEGITIMATE_CYBERSECURITY_OPERATIONS",
        "last_updated": datetime.now().isoformat()
    })

if __name__ == "__main__":
    logger.info("Starting Security Integration API")
    app.run(host="0.0.0.0", port=5018, debug=True)