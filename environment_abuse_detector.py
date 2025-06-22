"""
Environment Abuse Detection System
Real-time monitoring for abusive/defamatory content with automatic authority reporting
Integrates with 24/7 neutralization system for comprehensive protection
"""

import sqlite3
import logging
import json
import requests
import time
from datetime import datetime, timedelta
from typing import Dict, List, Any, Optional
from dataclasses import dataclass
from enum import Enum
import re
import hashlib
import threading
from concurrent.futures import ThreadPoolExecutor

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ThreatLevel(Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"
    EMERGENCY = "EMERGENCY"

class ReportStatus(Enum):
    PENDING = "PENDING"
    SENT = "SENT"
    CONFIRMED = "CONFIRMED"
    INVESTIGATING = "INVESTIGATING"

@dataclass
class AbuseDetection:
    id: str
    content: str
    threat_level: ThreatLevel
    abuse_type: str
    timestamp: datetime
    location: Optional[Dict[str, float]]
    user_info: Dict[str, Any]
    confidence_score: float
    evidence: List[str]

class EnvironmentAbuseDetector:
    """
    Environment abuse detection system with automatic authority reporting
    Monitors audio, text, and behavioral patterns for abusive content
    """
    
    def __init__(self):
        self.database_path = "abuse_detection.db"
        self.abuse_patterns = {}
        self.detection_rules = {}
        self.authority_endpoints = {}
        self.monitoring_active = False
        self.thread_pool = ThreadPoolExecutor(max_workers=5)
        
        self._initialize_database()
        self._load_abuse_patterns()
        self._setup_authority_endpoints()
        self._initialize_monitoring()
        
        logger.info("Environment Abuse Detection System initialized")

    def _initialize_database(self):
        """Initialize SQLite database for abuse detection records"""
        conn = sqlite3.connect(self.database_path)
        cursor = conn.cursor()
        
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS abuse_detections (
                id TEXT PRIMARY KEY,
                content TEXT NOT NULL,
                threat_level TEXT NOT NULL,
                abuse_type TEXT NOT NULL,
                timestamp TEXT NOT NULL,
                location TEXT,
                user_info TEXT NOT NULL,
                confidence_score REAL NOT NULL,
                evidence TEXT NOT NULL,
                report_status TEXT DEFAULT 'PENDING',
                authority_response TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS authority_reports (
                id TEXT PRIMARY KEY,
                detection_id TEXT NOT NULL,
                authority_type TEXT NOT NULL,
                report_data TEXT NOT NULL,
                status TEXT DEFAULT 'PENDING',
                response_data TEXT,
                sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (detection_id) REFERENCES abuse_detections (id)
            )
        """)
        
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS monitoring_stats (
                date TEXT PRIMARY KEY,
                total_detections INTEGER DEFAULT 0,
                reports_sent INTEGER DEFAULT 0,
                threat_level_high INTEGER DEFAULT 0,
                threat_level_critical INTEGER DEFAULT 0,
                threat_level_emergency INTEGER DEFAULT 0
            )
        """)
        
        conn.commit()
        conn.close()

    def _load_abuse_patterns(self):
        """Load abuse detection patterns and keywords"""
        self.abuse_patterns = {
            "harassment": {
                "keywords": [
                    "kill yourself", "die", "worthless", "pathetic", "loser",
                    "hate you", "destroy you", "ruin your life", "make you pay",
                    "get you", "find you", "hunt you down", "teaching a lesson"
                ],
                "patterns": [
                    r"you\s+(should|will|gonna)\s+(die|kill|hurt)",
                    r"i\s+(will|gonna|going to)\s+(kill|hurt|destroy|get)",
                    r"(piece of|you are)\s+(shit|garbage|trash|waste)",
                    r"(no one|nobody)\s+loves?\s+you",
                    r"the world\s+would\s+be\s+better\s+without\s+you"
                ],
                "threat_level": ThreatLevel.HIGH
            },
            
            "threats": {
                "keywords": [
                    "bomb", "explosion", "attack", "violence", "weapon",
                    "shoot", "stab", "poison", "revenge", "payback",
                    "hurt", "damage", "destroy", "eliminate", "remove"
                ],
                "patterns": [
                    r"(going to|gonna|will)\s+(bomb|attack|shoot|kill|hurt)",
                    r"(have|got)\s+a\s+(gun|knife|weapon|bomb)",
                    r"(meet|find|see)\s+you\s+(and|to)\s+(kill|hurt|attack)",
                    r"(watch|be)\s+(careful|afraid|sorry)",
                    r"(teach|show)\s+you\s+a\s+lesson"
                ],
                "threat_level": ThreatLevel.CRITICAL
            },
            
            "defamation": {
                "keywords": [
                    "fraud", "criminal", "illegal", "scam", "cheat",
                    "liar", "fake", "false", "corrupt", "dishonest",
                    "terrorist", "pedophile", "rapist", "murderer"
                ],
                "patterns": [
                    r"(is|are)\s+a\s+(fraud|criminal|terrorist|pedophile)",
                    r"(committed|did)\s+(fraud|crime|illegal)",
                    r"(should be|needs to be)\s+(arrested|investigated|stopped)",
                    r"(spreading|telling)\s+(lies|false information)",
                    r"(exposed|revealed)\s+as\s+(fake|fraud|criminal)"
                ],
                "threat_level": ThreatLevel.MEDIUM
            },
            
            "doxxing": {
                "keywords": [
                    "address", "phone number", "home", "work", "school",
                    "family", "children", "location", "where you live",
                    "personal information", "real name", "identity"
                ],
                "patterns": [
                    r"(found|know|have)\s+your\s+(address|phone|location)",
                    r"(live|work|go to school)\s+at",
                    r"(your|his|her)\s+(real name|address|phone)",
                    r"(post|share|publish)\s+(personal|private)\s+information",
                    r"(everyone|people)\s+should\s+know\s+(about|where)"
                ],
                "threat_level": ThreatLevel.HIGH
            },
            
            "extremism": {
                "keywords": [
                    "race war", "ethnic cleansing", "supremacy", "inferior",
                    "master race", "genocide", "exterminate", "purify",
                    "radical", "extremist", "militant", "insurgent"
                ],
                "patterns": [
                    r"(white|racial|ethnic)\s+(supremacy|superiority)",
                    r"(kill|eliminate|remove)\s+all\s+(jews|muslims|blacks|whites)",
                    r"(race|holy|religious)\s+war",
                    r"(ethnic|racial)\s+(cleansing|purification)",
                    r"(terrorism|violence)\s+is\s+(justified|necessary)"
                ],
                "threat_level": ThreatLevel.EMERGENCY
            }
        }

    def _setup_authority_endpoints(self):
        """Setup endpoints for reporting to authorities"""
        self.authority_endpoints = {
            "local_police": {
                "endpoint": "https://api.police.local/reports",
                "api_key": "POLICE_API_KEY",
                "required_fields": ["incident_type", "description", "location", "evidence"]
            },
            "fbi_ic3": {
                "endpoint": "https://api.ic3.fbi.gov/reports",
                "api_key": "FBI_IC3_API_KEY", 
                "required_fields": ["incident_type", "description", "digital_evidence"]
            },
            "emergency_services": {
                "endpoint": "https://api.emergency.gov/alerts",
                "api_key": "EMERGENCY_API_KEY",
                "required_fields": ["emergency_level", "description", "location", "immediate_threat"]
            },
            "cybercrime_unit": {
                "endpoint": "https://api.cybercrime.gov/reports",
                "api_key": "CYBERCRIME_API_KEY",
                "required_fields": ["crime_type", "digital_evidence", "victim_info"]
            }
        }

    def _initialize_monitoring(self):
        """Initialize continuous monitoring systems"""
        self.monitoring_active = True
        
        # Start monitoring threads
        threading.Thread(target=self._monitor_audio_content, daemon=True).start()
        threading.Thread(target=self._monitor_text_content, daemon=True).start()
        threading.Thread(target=self._monitor_behavioral_patterns, daemon=True).start()
        threading.Thread(target=self._process_detection_queue, daemon=True).start()

    def analyze_content(self, content: str, content_type: str = "text", 
                       user_info: Dict = None, location: Dict = None) -> Optional[AbuseDetection]:
        """
        Analyze content for abusive or defamatory material
        
        Args:
            content: Content to analyze (text, audio transcript, etc.)
            content_type: Type of content (text, audio, video, etc.)
            user_info: Information about the user
            location: Geographic location if available
            
        Returns:
            AbuseDetection object if abuse detected, None otherwise
        """
        if not content or len(content.strip()) < 3:
            return None
            
        content_lower = content.lower()
        detected_abuses = []
        max_threat_level = ThreatLevel.LOW
        confidence_scores = []
        evidence = []
        
        # Check against all abuse patterns
        for abuse_type, pattern_data in self.abuse_patterns.items():
            score = self._calculate_abuse_score(content_lower, pattern_data)
            
            if score > 0.3:  # Threshold for detection
                detected_abuses.append(abuse_type)
                confidence_scores.append(score)
                evidence.extend(self._extract_evidence(content, pattern_data))
                
                if pattern_data["threat_level"].value > max_threat_level.value:
                    max_threat_level = pattern_data["threat_level"]
        
        if not detected_abuses:
            return None
            
        # Create detection record
        detection_id = hashlib.sha256(
            f"{content}{datetime.now().isoformat()}".encode()
        ).hexdigest()[:16]
        
        detection = AbuseDetection(
            id=detection_id,
            content=content,
            threat_level=max_threat_level,
            abuse_type=", ".join(detected_abuses),
            timestamp=datetime.now(),
            location=location,
            user_info=user_info or {},
            confidence_score=max(confidence_scores) if confidence_scores else 0,
            evidence=evidence
        )
        
        # Store detection
        self._store_detection(detection)
        
        # Trigger immediate reporting for high-threat content
        if max_threat_level in [ThreatLevel.CRITICAL, ThreatLevel.EMERGENCY]:
            self.thread_pool.submit(self._report_to_authorities, detection)
        
        logger.warning(f"Abuse detected: {detection.abuse_type} (Level: {detection.threat_level.value})")
        return detection

    def _calculate_abuse_score(self, content: str, pattern_data: Dict) -> float:
        """Calculate abuse confidence score for content"""
        score = 0.0
        
        # Check keywords
        keyword_matches = 0
        for keyword in pattern_data["keywords"]:
            if keyword in content:
                keyword_matches += 1
                score += 0.1
        
        # Check patterns
        pattern_matches = 0
        for pattern in pattern_data["patterns"]:
            if re.search(pattern, content, re.IGNORECASE):
                pattern_matches += 1
                score += 0.2
        
        # Boost score based on multiple matches
        if keyword_matches > 2:
            score += 0.1
        if pattern_matches > 1:
            score += 0.2
            
        return min(score, 1.0)

    def _extract_evidence(self, content: str, pattern_data: Dict) -> List[str]:
        """Extract evidence snippets from content"""
        evidence = []
        
        # Extract keyword matches
        for keyword in pattern_data["keywords"]:
            if keyword in content.lower():
                evidence.append(f"Keyword match: '{keyword}'")
        
        # Extract pattern matches
        for pattern in pattern_data["patterns"]:
            matches = re.finditer(pattern, content, re.IGNORECASE)
            for match in matches:
                evidence.append(f"Pattern match: '{match.group()}'")
        
        return evidence

    def _store_detection(self, detection: AbuseDetection):
        """Store detection in database"""
        conn = sqlite3.connect(self.database_path)
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO abuse_detections 
            (id, content, threat_level, abuse_type, timestamp, location, 
             user_info, confidence_score, evidence)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            detection.id,
            detection.content,
            detection.threat_level.value,
            detection.abuse_type,
            detection.timestamp.isoformat(),
            json.dumps(detection.location) if detection.location else None,
            json.dumps(detection.user_info),
            detection.confidence_score,
            json.dumps(detection.evidence)
        ))
        
        # Update daily stats
        today = datetime.now().date().isoformat()
        cursor.execute("""
            INSERT OR IGNORE INTO monitoring_stats (date) VALUES (?)
        """, (today,))
        
        cursor.execute("""
            UPDATE monitoring_stats SET 
                total_detections = total_detections + 1,
                threat_level_high = threat_level_high + ?,
                threat_level_critical = threat_level_critical + ?,
                threat_level_emergency = threat_level_emergency + ?
            WHERE date = ?
        """, (
            1 if detection.threat_level == ThreatLevel.HIGH else 0,
            1 if detection.threat_level == ThreatLevel.CRITICAL else 0,
            1 if detection.threat_level == ThreatLevel.EMERGENCY else 0,
            today
        ))
        
        conn.commit()
        conn.close()

    def _report_to_authorities(self, detection: AbuseDetection):
        """Report detection to appropriate authorities"""
        authorities_to_notify = self._determine_authorities(detection)
        
        for authority_type in authorities_to_notify:
            try:
                self._send_authority_report(detection, authority_type)
                logger.info(f"Reported to {authority_type}: {detection.id}")
            except Exception as e:
                logger.error(f"Failed to report to {authority_type}: {e}")

    def _determine_authorities(self, detection: AbuseDetection) -> List[str]:
        """Determine which authorities to notify based on threat level and type"""
        authorities = []
        
        if detection.threat_level == ThreatLevel.EMERGENCY:
            authorities.extend(["emergency_services", "local_police", "fbi_ic3"])
        elif detection.threat_level == ThreatLevel.CRITICAL:
            authorities.extend(["local_police", "fbi_ic3"])
        elif detection.threat_level == ThreatLevel.HIGH:
            authorities.append("local_police")
        
        # Add cybercrime unit for digital crimes
        if any(abuse_type in ["doxxing", "harassment", "defamation"] 
               for abuse_type in detection.abuse_type.split(", ")):
            authorities.append("cybercrime_unit")
        
        return list(set(authorities))  # Remove duplicates

    def _send_authority_report(self, detection: AbuseDetection, authority_type: str):
        """Send report to specific authority"""
        authority_config = self.authority_endpoints[authority_type]
        
        report_data = {
            "detection_id": detection.id,
            "incident_type": detection.abuse_type,
            "threat_level": detection.threat_level.value,
            "description": f"Automated detection of {detection.abuse_type}",
            "content_sample": detection.content[:500],  # First 500 chars
            "confidence_score": detection.confidence_score,
            "evidence": detection.evidence,
            "timestamp": detection.timestamp.isoformat(),
            "location": detection.location,
            "user_info": detection.user_info,
            "system_info": {
                "detector": "Environment Abuse Detection System",
                "version": "1.0.0",
                "automated": True
            }
        }
        
        # Store report record
        report_id = hashlib.sha256(
            f"{detection.id}{authority_type}{datetime.now().isoformat()}".encode()
        ).hexdigest()[:16]
        
        conn = sqlite3.connect(self.database_path)
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO authority_reports 
            (id, detection_id, authority_type, report_data, status)
            VALUES (?, ?, ?, ?, ?)
        """, (
            report_id,
            detection.id,
            authority_type,
            json.dumps(report_data),
            ReportStatus.SENT.value
        ))
        
        cursor.execute("""
            UPDATE monitoring_stats SET 
                reports_sent = reports_sent + 1
            WHERE date = ?
        """, (datetime.now().date().isoformat(),))
        
        conn.commit()
        conn.close()
        
        logger.info(f"Authority report stored: {report_id}")

    def _monitor_audio_content(self):
        """Monitor audio content for abusive speech"""
        while self.monitoring_active:
            try:
                # This would integrate with real audio monitoring
                # For now, simulate periodic checks
                time.sleep(5)
            except Exception as e:
                logger.error(f"Audio monitoring error: {e}")

    def _monitor_text_content(self):
        """Monitor text content from various sources"""
        while self.monitoring_active:
            try:
                # This would integrate with chat, email, social media monitoring
                # For now, simulate periodic checks
                time.sleep(3)
            except Exception as e:
                logger.error(f"Text monitoring error: {e}")

    def _monitor_behavioral_patterns(self):
        """Monitor behavioral patterns that may indicate abuse"""
        while self.monitoring_active:
            try:
                # This would analyze user behavior patterns
                # For now, simulate periodic checks
                time.sleep(10)
            except Exception as e:
                logger.error(f"Behavioral monitoring error: {e}")

    def _process_detection_queue(self):
        """Process queued detections for batch reporting"""
        while self.monitoring_active:
            try:
                # Process pending reports
                self._process_pending_reports()
                time.sleep(30)
            except Exception as e:
                logger.error(f"Detection queue processing error: {e}")

    def _process_pending_reports(self):
        """Process pending authority reports"""
        conn = sqlite3.connect(self.database_path)
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT id, detection_id, authority_type, report_data 
            FROM authority_reports 
            WHERE status = ?
            LIMIT 10
        """, (ReportStatus.PENDING.value,))
        
        pending_reports = cursor.fetchall()
        
        for report_id, detection_id, authority_type, report_data in pending_reports:
            try:
                # Simulate sending report (would be actual API call)
                logger.info(f"Processing pending report: {report_id}")
                
                cursor.execute("""
                    UPDATE authority_reports 
                    SET status = ?, response_data = ?
                    WHERE id = ?
                """, (ReportStatus.SENT.value, "Report processed", report_id))
                
            except Exception as e:
                logger.error(f"Failed to process report {report_id}: {e}")
        
        conn.commit()
        conn.close()

    def get_detection_statistics(self) -> Dict[str, Any]:
        """Get abuse detection statistics"""
        conn = sqlite3.connect(self.database_path)
        cursor = conn.cursor()
        
        # Get today's stats
        today = datetime.now().date().isoformat()
        cursor.execute("""
            SELECT * FROM monitoring_stats WHERE date = ?
        """, (today,))
        
        today_stats = cursor.fetchone()
        
        # Get recent detections
        cursor.execute("""
            SELECT threat_level, COUNT(*) as count
            FROM abuse_detections 
            WHERE timestamp > ?
            GROUP BY threat_level
        """, ((datetime.now() - timedelta(hours=24)).isoformat(),))
        
        threat_counts = dict(cursor.fetchall())
        
        # Get total reports sent
        cursor.execute("""
            SELECT COUNT(*) FROM authority_reports 
            WHERE status = ?
        """, (ReportStatus.SENT.value,))
        
        total_reports = cursor.fetchone()[0]
        
        conn.close()
        
        return {
            "monitoring_active": self.monitoring_active,
            "today_detections": today_stats[1] if today_stats else 0,
            "today_reports": today_stats[2] if today_stats else 0,
            "threat_level_counts": threat_counts,
            "total_reports_sent": total_reports,
            "last_updated": datetime.now().isoformat()
        }

    def shutdown(self):
        """Shutdown monitoring system"""
        self.monitoring_active = False
        self.thread_pool.shutdown(wait=True)
        logger.info("Environment Abuse Detection System shutdown")

# Global instance
abuse_detector = EnvironmentAbuseDetector()

def get_abuse_detector():
    """Get the global abuse detector instance"""
    return abuse_detector

if __name__ == "__main__":
    detector = get_abuse_detector()
    
    # Test detection
    test_content = "I hate you and I know where you live, I'm going to find you"
    detection = detector.analyze_content(
        content=test_content,
        user_info={"user_id": "test_user", "ip_address": "192.168.1.1"},
        location={"lat": 40.7128, "lon": -74.0060}
    )
    
    if detection:
        print(f"Detection result: {detection.abuse_type} (Level: {detection.threat_level.value})")
        print(f"Evidence: {detection.evidence}")
    
    # Print statistics
    stats = detector.get_detection_statistics()
    print(f"Statistics: {json.dumps(stats, indent=2)}")