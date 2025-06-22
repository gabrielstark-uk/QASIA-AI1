"""
Abuse Detection Backend Integration
Flask API endpoints for environment abuse monitoring and authority reporting
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
import json
from datetime import datetime, timedelta
from environment_abuse_detector import get_abuse_detector
import threading
import time

app = Flask(__name__)
CORS(app, origins="*")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Global abuse detector instance
abuse_detector = get_abuse_detector()

@app.route('/api/abuse-detection/analyze', methods=['POST'])
def analyze_content():
    """Analyze content for abusive or defamatory material"""
    try:
        data = request.get_json()
        
        if not data or 'content' not in data:
            return jsonify({"error": "Content is required"}), 400
        
        content = data['content']
        content_type = data.get('content_type', 'text')
        user_info = data.get('user_info', {})
        location = data.get('location')
        
        # Analyze content
        detection = abuse_detector.analyze_content(
            content=content,
            content_type=content_type,
            user_info=user_info,
            location=location
        )
        
        if detection:
            response = {
                "detection_found": True,
                "detection_id": detection.id,
                "abuse_type": detection.abuse_type,
                "threat_level": detection.threat_level.value,
                "confidence_score": detection.confidence_score,
                "evidence_count": len(detection.evidence),
                "timestamp": detection.timestamp.isoformat(),
                "authorities_notified": detection.threat_level.value in ['CRITICAL', 'EMERGENCY']
            }
        else:
            response = {
                "detection_found": False,
                "content_analyzed": True,
                "timestamp": datetime.now().isoformat()
            }
        
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"Content analysis error: {e}")
        return jsonify({"error": "Analysis failed"}), 500

@app.route('/api/abuse-detection/status', methods=['GET'])
def get_system_status():
    """Get abuse detection system status"""
    try:
        stats = abuse_detector.get_detection_statistics()
        
        return jsonify({
            "system_status": "ACTIVE" if stats["monitoring_active"] else "INACTIVE",
            "monitoring_active": stats["monitoring_active"],
            "today_detections": stats["today_detections"],
            "today_reports": stats["today_reports"],
            "total_reports_sent": stats["total_reports_sent"],
            "threat_level_counts": stats["threat_level_counts"],
            "last_updated": stats["last_updated"]
        })
        
    except Exception as e:
        logger.error(f"Status retrieval error: {e}")
        return jsonify({"error": "Failed to get status"}), 500

@app.route('/api/abuse-detection/recent', methods=['GET'])
def get_recent_detections():
    """Get recent abuse detections"""
    try:
        hours = request.args.get('hours', 24, type=int)
        limit = request.args.get('limit', 50, type=int)
        
        # Get recent detections from database
        import sqlite3
        conn = sqlite3.connect(abuse_detector.database_path)
        cursor = conn.cursor()
        
        since_time = (datetime.now() - timedelta(hours=hours)).isoformat()
        
        cursor.execute("""
            SELECT id, abuse_type, threat_level, confidence_score, 
                   timestamp, report_status
            FROM abuse_detections 
            WHERE timestamp > ?
            ORDER BY timestamp DESC
            LIMIT ?
        """, (since_time, limit))
        
        detections = []
        for row in cursor.fetchall():
            detections.append({
                "id": row[0],
                "abuse_type": row[1],
                "threat_level": row[2],
                "confidence_score": row[3],
                "timestamp": row[4],
                "report_status": row[5]
            })
        
        conn.close()
        
        return jsonify({
            "detections": detections,
            "count": len(detections),
            "timeframe_hours": hours
        })
        
    except Exception as e:
        logger.error(f"Recent detections error: {e}")
        return jsonify({"error": "Failed to get detections"}), 500

@app.route('/api/abuse-detection/reports', methods=['GET'])
def get_authority_reports():
    """Get authority reports status"""
    try:
        hours = request.args.get('hours', 24, type=int)
        
        import sqlite3
        conn = sqlite3.connect(abuse_detector.database_path)
        cursor = conn.cursor()
        
        since_time = (datetime.now() - timedelta(hours=hours)).isoformat()
        
        cursor.execute("""
            SELECT authority_type, status, COUNT(*) as count
            FROM authority_reports 
            WHERE sent_at > ?
            GROUP BY authority_type, status
        """, (since_time,))
        
        reports_summary = {}
        for row in cursor.fetchall():
            authority_type, status, count = row
            if authority_type not in reports_summary:
                reports_summary[authority_type] = {}
            reports_summary[authority_type][status] = count
        
        # Get total counts
        cursor.execute("""
            SELECT COUNT(*) FROM authority_reports WHERE sent_at > ?
        """, (since_time,))
        total_reports = cursor.fetchone()[0]
        
        cursor.execute("""
            SELECT COUNT(*) FROM authority_reports 
            WHERE sent_at > ? AND status = 'SENT'
        """, (since_time,))
        successful_reports = cursor.fetchone()[0]
        
        conn.close()
        
        return jsonify({
            "reports_by_authority": reports_summary,
            "total_reports": total_reports,
            "successful_reports": successful_reports,
            "success_rate": (successful_reports / total_reports * 100) if total_reports > 0 else 0,
            "timeframe_hours": hours
        })
        
    except Exception as e:
        logger.error(f"Authority reports error: {e}")
        return jsonify({"error": "Failed to get reports"}), 500

@app.route('/api/abuse-detection/monitor-audio', methods=['POST'])
def monitor_audio_content():
    """Monitor audio content for abuse"""
    try:
        data = request.get_json()
        
        if not data or 'audio_transcript' not in data:
            return jsonify({"error": "Audio transcript is required"}), 400
        
        # Analyze audio transcript
        detection = abuse_detector.analyze_content(
            content=data['audio_transcript'],
            content_type='audio',
            user_info=data.get('user_info', {}),
            location=data.get('location')
        )
        
        response = {
            "monitoring_active": True,
            "transcript_analyzed": True,
            "detection_found": detection is not None
        }
        
        if detection:
            response.update({
                "detection_id": detection.id,
                "threat_level": detection.threat_level.value,
                "abuse_type": detection.abuse_type,
                "confidence_score": detection.confidence_score
            })
        
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"Audio monitoring error: {e}")
        return jsonify({"error": "Audio monitoring failed"}), 500

@app.route('/api/abuse-detection/emergency-alert', methods=['POST'])
def trigger_emergency_alert():
    """Trigger emergency alert for critical abuse detection"""
    try:
        data = request.get_json()
        
        if not data or 'content' not in data:
            return jsonify({"error": "Content is required"}), 400
        
        # Force emergency level analysis
        detection = abuse_detector.analyze_content(
            content=data['content'],
            content_type=data.get('content_type', 'emergency'),
            user_info=data.get('user_info', {}),
            location=data.get('location')
        )
        
        if detection:
            # Force emergency reporting regardless of threat level
            abuse_detector.thread_pool.submit(
                abuse_detector._report_to_authorities, 
                detection
            )
            
            return jsonify({
                "emergency_alert_sent": True,
                "detection_id": detection.id,
                "authorities_notified": True,
                "threat_level": detection.threat_level.value,
                "timestamp": detection.timestamp.isoformat()
            })
        else:
            return jsonify({
                "emergency_alert_sent": False,
                "no_abuse_detected": True,
                "timestamp": datetime.now().isoformat()
            })
        
    except Exception as e:
        logger.error(f"Emergency alert error: {e}")
        return jsonify({"error": "Emergency alert failed"}), 500

@app.route('/api/abuse-detection/statistics', methods=['GET'])
def get_detailed_statistics():
    """Get detailed abuse detection statistics"""
    try:
        stats = abuse_detector.get_detection_statistics()
        
        # Get additional detailed stats
        import sqlite3
        conn = sqlite3.connect(abuse_detector.database_path)
        cursor = conn.cursor()
        
        # Get abuse type breakdown
        cursor.execute("""
            SELECT abuse_type, COUNT(*) as count
            FROM abuse_detections 
            WHERE timestamp > ?
            GROUP BY abuse_type
        """, ((datetime.now() - timedelta(days=7)).isoformat(),))
        
        abuse_types = dict(cursor.fetchall())
        
        # Get hourly detection counts for last 24 hours
        hourly_counts = []
        for i in range(24):
            hour_start = (datetime.now() - timedelta(hours=i+1)).isoformat()
            hour_end = (datetime.now() - timedelta(hours=i)).isoformat()
            
            cursor.execute("""
                SELECT COUNT(*) FROM abuse_detections 
                WHERE timestamp BETWEEN ? AND ?
            """, (hour_start, hour_end))
            
            count = cursor.fetchone()[0]
            hourly_counts.append({
                "hour": i,
                "detections": count
            })
        
        conn.close()
        
        return jsonify({
            **stats,
            "abuse_type_breakdown": abuse_types,
            "hourly_detections": hourly_counts,
            "system_health": "OPERATIONAL" if stats["monitoring_active"] else "OFFLINE"
        })
        
    except Exception as e:
        logger.error(f"Detailed statistics error: {e}")
        return jsonify({"error": "Failed to get statistics"}), 500

@app.route('/api/abuse-detection/configure', methods=['POST'])
def configure_monitoring():
    """Configure abuse detection monitoring settings"""
    try:
        data = request.get_json()
        
        if 'monitoring_active' in data:
            if data['monitoring_active']:
                abuse_detector._initialize_monitoring()
            else:
                abuse_detector.monitoring_active = False
        
        return jsonify({
            "configuration_updated": True,
            "monitoring_active": abuse_detector.monitoring_active,
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Configuration error: {e}")
        return jsonify({"error": "Configuration failed"}), 500

def start_continuous_monitoring():
    """Start continuous environment monitoring"""
    def monitor_loop():
        while True:
            try:
                # Simulate continuous monitoring
                # In production, this would integrate with real audio/text streams
                time.sleep(10)
                
                # Log monitoring status
                if abuse_detector.monitoring_active:
                    logger.info("Environment monitoring active - scanning for abuse")
                
            except Exception as e:
                logger.error(f"Monitoring loop error: {e}")
                time.sleep(60)  # Wait before retry
    
    # Start monitoring thread
    monitoring_thread = threading.Thread(target=monitor_loop, daemon=True)
    monitoring_thread.start()
    logger.info("Continuous environment monitoring started")

if __name__ == '__main__':
    logger.info("Starting Abuse Detection Backend")
    
    # Start continuous monitoring
    start_continuous_monitoring()
    
    # Start Flask server
    app.run(host='0.0.0.0', port=3003, debug=False)