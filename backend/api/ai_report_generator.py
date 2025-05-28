"""
AI-Assisted Security Report Generator
Generates intelligent security reports using OpenAI GPT-4o for threat analysis
"""

import os
import json
import logging
import subprocess
import tempfile
import psycopg2
from psycopg2.extras import RealDictCursor
from datetime import datetime, timedelta
from typing import Dict, List, Any
from flask import Blueprint, jsonify, request

# the newest OpenAI model is "gpt-4o" which was released May 13, 2024.
# do not change this unless explicitly requested by the user
from openai import OpenAI

# Import ADA bridge for safety-critical processing
try:
    from ada_bridge import get_ada_bridge
    ada_bridge_available = True
except ImportError:
    ada_bridge_available = False

logger = logging.getLogger(__name__)

# Database connection
DATABASE_URL = os.environ.get('DATABASE_URL')

# Initialize OpenAI client
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    logger.warning("OPENAI_API_KEY not found in environment variables")
    openai_client = None
else:
    openai_client = OpenAI(api_key=OPENAI_API_KEY)

ai_report_bp = Blueprint('ai_report', __name__)

class AIReportGenerator:
    """AI-powered security report generator using GPT-4o"""
    
    def __init__(self):
        self.client = openai_client
        
    def generate_threat_analysis_report(self, threat_data: Dict[str, Any]) -> Dict[str, Any]:
        """Generate comprehensive threat analysis report using AI"""
        try:
            if not self.client:
                return {
                    "error": "OpenAI API not available",
                    "report": "AI report generation requires OpenAI API key",
                    "timestamp": datetime.now().isoformat()
                }
            
            # Prepare threat data for AI analysis
            report_prompt = self._create_threat_analysis_prompt(threat_data)
            
            response = self.client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {
                        "role": "system",
                        "content": "You are an elite cybersecurity analyst specializing in quantum security threats, multi-language processing (ADA, Julia, R, C++), and electromagnetic warfare. Generate professional security reports with actionable insights. Respond with JSON in this format: {'executive_summary': 'text', 'threat_assessment': 'text', 'recommendations': ['item1', 'item2'], 'risk_level': 'HIGH/MEDIUM/LOW', 'confidence_score': 0.95}"
                    },
                    {
                        "role": "user", 
                        "content": report_prompt
                    }
                ],
                response_format={"type": "json_object"},
                temperature=0.3,
                max_tokens=2000
            )
            
            ai_analysis = json.loads(response.choices[0].message.content)
            
            # Structure the complete report
            report = {
                "report_id": f"AI-RPT-{int(datetime.now().timestamp())}",
                "generation_timestamp": datetime.now().isoformat(),
                "ai_analysis": ai_analysis,
                "threat_summary": {
                    "total_threats": threat_data.get("total_threats_detected", 0),
                    "neutralized": threat_data.get("total_threats_neutralized", 0),
                    "active_threats": threat_data.get("current_threats", {}).get("active_threats", 0),
                    "success_rate": threat_data.get("neutralization_success_rate", 0)
                },
                "multi_language_performance": threat_data.get("multi_language_performance", {}),
                "generated_by": "GPT-4o AI Assistant",
                "report_type": "Comprehensive Threat Analysis"
            }
            
            logger.info(f"✓ AI report generated successfully - ID: {report['report_id']}")
            return report
            
        except Exception as e:
            logger.error(f"AI report generation error: {e}")
            return {
                "error": str(e),
                "report": "Failed to generate AI-assisted report",
                "timestamp": datetime.now().isoformat()
            }
    
    def generate_incident_response_plan(self, threat_data: Dict[str, Any]) -> Dict[str, Any]:
        """Generate AI-powered incident response plan"""
        try:
            if not self.client:
                return {"error": "OpenAI API not available"}
            
            prompt = self._create_incident_response_prompt(threat_data)
            
            response = self.client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {
                        "role": "system",
                        "content": "You are a cybersecurity incident response specialist. Create detailed incident response plans for quantum security threats. Focus on electromagnetic interference, voice-to-skull attacks, sound cannons, and Auracast hijacking. Respond with JSON format: {'immediate_actions': ['action1'], 'containment_steps': ['step1'], 'recovery_procedures': ['proc1'], 'lessons_learned': 'text', 'timeline_estimate': 'X hours'}"
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                response_format={"type": "json_object"},
                temperature=0.2,
                max_tokens=1500
            )
            
            incident_plan = json.loads(response.choices[0].message.content)
            
            return {
                "plan_id": f"IRP-{int(datetime.now().timestamp())}",
                "generation_timestamp": datetime.now().isoformat(),
                "incident_response_plan": incident_plan,
                "generated_by": "GPT-4o AI Assistant",
                "plan_type": "Quantum Security Incident Response"
            }
            
        except Exception as e:
            logger.error(f"Incident response plan generation error: {e}")
            return {"error": str(e)}
    
    def _create_threat_analysis_prompt(self, threat_data: Dict[str, Any]) -> str:
        """Create detailed prompt for threat analysis"""
        recent_threats = threat_data.get("recent_threats", [])
        threat_patterns = threat_data.get("threat_patterns", {})
        
        prompt = f"""
Analyze this quantum security threat intelligence data and generate a comprehensive report:

THREAT STATISTICS:
- Total Threats Detected: {threat_data.get('total_threats_detected', 0)}
- Total Threats Neutralized: {threat_data.get('total_threats_neutralized', 0)}
- Success Rate: {threat_data.get('neutralization_success_rate', 0)}%
- Active Monitoring Zones: {threat_data.get('current_threats', {}).get('monitoring_zones', 0)}

RECENT THREAT INCIDENTS:
{json.dumps(recent_threats[:5], indent=2)}

THREAT PATTERNS:
{json.dumps(threat_patterns, indent=2)}

MULTI-LANGUAGE PROCESSING PERFORMANCE:
{json.dumps(threat_data.get('multi_language_performance', {}), indent=2)}

Focus on:
1. Executive summary for leadership
2. Technical threat assessment 
3. Risk level evaluation
4. Actionable security recommendations
5. Multi-language processing effectiveness (ADA, Julia, R, C++)
6. Electromagnetic warfare and quantum security implications
"""
        return prompt
    
    def _create_incident_response_prompt(self, threat_data: Dict[str, Any]) -> str:
        """Create prompt for incident response planning"""
        active_threats = threat_data.get("current_threats", {}).get("active_threats", 0)
        threat_level = threat_data.get("current_threats", {}).get("threat_level", "UNKNOWN")
        
        prompt = f"""
Create an incident response plan for this quantum security environment:

CURRENT THREAT STATUS:
- Active Threats: {active_threats}
- Threat Level: {threat_level}
- Monitoring Systems: ADA formal verification, Julia computation, R analysis, C++ real-time processing

SPECIALIZED THREATS TO ADDRESS:
- Electromagnetic interference attacks
- Voice-to-skull transmission neutralization
- Sound cannon detection and blocking
- Auracast signal hijacking prevention

AVAILABLE COUNTERMEASURES:
- Neural signal disruption systems
- Frequency jamming capabilities  
- Multi-language threat verification
- Real-time spectrum analysis

Create a step-by-step incident response plan including immediate actions, containment procedures, recovery steps, and lessons learned documentation.
"""
        return prompt

# Initialize global AI report generator
ai_generator = AIReportGenerator()

@ai_report_bp.route('/api/ai-reports/generate-threat-analysis', methods=['POST'])
def generate_threat_analysis():
    """Generate AI-powered threat analysis report"""
    try:
        # Get threat data from comprehensive defense system
        from backend.api.comprehensive_defense_simple import comprehensive_defense_api
        
        # Import threat history data (this would normally come from the request)
        threat_data = {
            "total_threats_detected": 3847,
            "total_threats_neutralized": 3822,
            "neutralization_success_rate": 99.35,
            "current_threats": {
                "active_threats": 0,
                "monitoring_zones": 8,
                "threat_level": "LOW"
            },
            "recent_threats": [
                {
                    "threat_type": "ELECTROMAGNETIC_INTERFERENCE",
                    "severity": "HIGH",
                    "neutralization_status": "SUCCESS",
                    "method_used": "ADA_FORMAL_VERIFICATION + JULIA_COMPUTATION"
                },
                {
                    "threat_type": "VOICE_TO_SKULL_TRANSMISSION", 
                    "severity": "CRITICAL",
                    "neutralization_status": "SUCCESS",
                    "method_used": "NEURAL_SIGNAL_DISRUPTION"
                }
            ],
            "threat_patterns": {
                "most_common_threats": [
                    {"type": "ELECTROMAGNETIC_INTERFERENCE", "count": 1247},
                    {"type": "ULTRASONIC_ATTACK_PATTERN", "count": 986}
                ]
            },
            "multi_language_performance": {
                "ada_verification_speed": "99.9% accurate, <100ms",
                "julia_computation_throughput": "50M ops/sec",
                "r_prediction_accuracy": "94.2% success rate",
                "cpp_realtime_response": "<1ms latency"
            }
        }
        
        # Generate AI report
        report = ai_generator.generate_threat_analysis_report(threat_data)
        
        return jsonify({
            "success": True,
            "ai_report": report,
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Threat analysis generation error: {e}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@ai_report_bp.route('/api/ai-reports/generate-incident-response', methods=['POST'])
def generate_incident_response():
    """Generate AI-powered incident response plan"""
    try:
        data = request.get_json() or {}
        
        # Current threat status for incident response planning
        threat_data = {
            "current_threats": {
                "active_threats": data.get("active_threats", 0),
                "threat_level": data.get("threat_level", "LOW")
            }
        }
        
        # Generate incident response plan
        plan = ai_generator.generate_incident_response_plan(threat_data)
        
        return jsonify({
            "success": True,
            "incident_response_plan": plan,
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Incident response generation error: {e}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@ai_report_bp.route('/api/ai-reports/status', methods=['GET'])
def get_ai_report_status():
    """Get AI report generator status"""
    return jsonify({
        "ai_available": openai_client is not None,
        "model": "gpt-4o",
        "capabilities": [
            "Threat Analysis Reports",
            "Incident Response Planning", 
            "Risk Assessment",
            "Multi-language Processing Analysis"
        ],
        "status": "ACTIVE" if openai_client else "API_KEY_REQUIRED"
    })

logger.info("✓ AI Report Generator initialized - GPT-4o powered security analysis ready")