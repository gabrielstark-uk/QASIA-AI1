"""
Security Analyzer Subscription Plans API
3-tier subscription plans with lifetime options for Security Analyzer
"""

import logging
from typing import Dict, List, Any, Optional
from flask import Blueprint, request, jsonify
from datetime import datetime, timedelta
import json

# Configure logging
logger = logging.getLogger(__name__)

class SecurityAnalyzerSubscriptionPlans:
    """
    Security Analyzer subscription plans management
    """
    
    def __init__(self):
        self.plans = {
            "security_basic": {
                "name": "Security Analyzer Basic",
                "product": "security_analyzer",
                "tier": "basic",
                "price_monthly": 29.99,
                "price_yearly": 299.99,
                "price_lifetime": 999.99,
                "features": [
                    "Voice-to-Skull Threat Detection",
                    "Basic Network Monitoring", 
                    "Spyware Detection & Removal",
                    "EMP Detection & Alerts",
                    "Basic Threat Intelligence",
                    "Email Support",
                    "Standard Protection Radius: 500m"
                ],
                "limits": {
                    "scans_per_month": 100,
                    "threat_history_days": 30,
                    "real_time_monitoring": False,
                    "advanced_neutralization": False
                }
            },
            "security_professional": {
                "name": "Security Analyzer Professional", 
                "product": "security_analyzer",
                "tier": "professional",
                "price_monthly": 59.99,
                "price_yearly": 599.99,
                "price_lifetime": 1999.99,
                "features": [
                    "All Basic Features",
                    "Non-Lethal Weapons Detection",
                    "Quantum Jamming Protection",
                    "Biometric Protection Shield",
                    "IoT Security Auditing",
                    "Real-Time Threat Intelligence",
                    "Predictive AI Analysis",
                    "Priority Support",
                    "Enhanced Protection Radius: 1km"
                ],
                "limits": {
                    "scans_per_month": 500,
                    "threat_history_days": 90,
                    "real_time_monitoring": True,
                    "advanced_neutralization": True
                }
            },
            "security_enterprise": {
                "name": "Security Analyzer Enterprise",
                "product": "security_analyzer", 
                "tier": "enterprise",
                "price_monthly": 149.99,
                "price_yearly": 1499.99,
                "price_lifetime": 4999.99,
                "features": [
                    "All Professional Features",
                    "Counter-Dazzler Protection System",
                    "Universal Neutralization System",
                    "Multi-Language Security Engine",
                    "Advanced Cryptographic Analysis",
                    "Quantum Threat Detection",
                    "Custom Threat Signatures",
                    "API Access & Integration",
                    "24/7 Dedicated Support",
                    "Maximum Protection Radius: 2km"
                ],
                "limits": {
                    "scans_per_month": "unlimited",
                    "threat_history_days": 365,
                    "real_time_monitoring": True,
                    "advanced_neutralization": True,
                    "custom_integrations": True
                }
            }
        }
        
        logger.info("Security Analyzer subscription plans initialized")
    
    def get_all_plans(self) -> Dict:
        """Get all Security Analyzer subscription plans"""
        return {
            "product": "security_analyzer",
            "product_name": "Quantum Security Analyzer",
            "description": "Advanced AI-powered quantum security platform with comprehensive digital protection",
            "plans": self.plans,
            "billing_options": ["monthly", "yearly", "lifetime"],
            "currency": "USD",
            "last_updated": datetime.now().isoformat()
        }
    
    def get_plan_details(self, plan_id: str) -> Optional[Dict]:
        """Get specific plan details"""
        return self.plans.get(plan_id)
    
    def calculate_savings(self, plan_id: str) -> Dict:
        """Calculate savings for yearly and lifetime plans"""
        plan = self.plans.get(plan_id)
        if not plan:
            return {}
        
        monthly_price = plan["price_monthly"]
        yearly_price = plan["price_yearly"] 
        lifetime_price = plan["price_lifetime"]
        
        # Calculate savings
        yearly_monthly_total = monthly_price * 12
        yearly_savings = yearly_monthly_total - yearly_price
        yearly_savings_percent = (yearly_savings / yearly_monthly_total) * 100
        
        # Lifetime vs 5 years of monthly
        lifetime_monthly_total = monthly_price * 60  # 5 years
        lifetime_savings = lifetime_monthly_total - lifetime_price
        lifetime_savings_percent = (lifetime_savings / lifetime_monthly_total) * 100
        
        return {
            "yearly_savings": {
                "amount": yearly_savings,
                "percentage": round(yearly_savings_percent, 1)
            },
            "lifetime_savings": {
                "amount": lifetime_savings, 
                "percentage": round(lifetime_savings_percent, 1),
                "comparison_period": "5 years"
            }
        }

class AuracastBlockerSubscriptionPlans:
    """
    Auracast Blocker subscription plans management
    """
    
    def __init__(self):
        self.plans = {
            "auracast_basic": {
                "name": "Auracast Blocker Basic",
                "product": "auracast_blocker",
                "tier": "basic", 
                "price_monthly": 19.99,
                "price_yearly": 199.99,
                "price_lifetime": 699.99,
                "features": [
                    "Basic Auracast Signal Detection",
                    "Manual Blocking Controls",
                    "Device Connection Monitoring",
                    "Basic Audio Privacy Protection",
                    "Email Support",
                    "Protection Range: 10m"
                ],
                "limits": {
                    "devices_monitored": 10,
                    "blocking_sessions_per_day": 50,
                    "auto_blocking": False,
                    "advanced_filters": False
                }
            },
            "auracast_professional": {
                "name": "Auracast Blocker Professional",
                "product": "auracast_blocker", 
                "tier": "professional",
                "price_monthly": 39.99,
                "price_yearly": 399.99,
                "price_lifetime": 1299.99,
                "features": [
                    "All Basic Features",
                    "Automatic Signal Blocking",
                    "Advanced Filter Management", 
                    "Real-Time Threat Detection",
                    "Custom Blocking Profiles",
                    "Audio Fingerprint Analysis",
                    "Priority Support",
                    "Protection Range: 50m"
                ],
                "limits": {
                    "devices_monitored": 100,
                    "blocking_sessions_per_day": 500,
                    "auto_blocking": True,
                    "advanced_filters": True
                }
            },
            "auracast_enterprise": {
                "name": "Auracast Blocker Enterprise",
                "product": "auracast_blocker",
                "tier": "enterprise",
                "price_monthly": 99.99,
                "price_yearly": 999.99,
                "price_lifetime": 3499.99,
                "features": [
                    "All Professional Features",
                    "Multi-Device Coordination",
                    "Enterprise-Grade Encryption",
                    "Network-Wide Protection",
                    "Advanced Analytics & Reporting",
                    "API Access & Integration",
                    "Custom Development Support",
                    "24/7 Dedicated Support",
                    "Protection Range: 200m"
                ],
                "limits": {
                    "devices_monitored": "unlimited",
                    "blocking_sessions_per_day": "unlimited",
                    "auto_blocking": True,
                    "advanced_filters": True,
                    "enterprise_features": True
                }
            }
        }
        
        logger.info("Auracast Blocker subscription plans initialized")
    
    def get_all_plans(self) -> Dict:
        """Get all Auracast Blocker subscription plans"""
        return {
            "product": "auracast_blocker",
            "product_name": "Auracast Blocker Pro",
            "description": "Advanced Auracast signal detection and blocking system for audio privacy protection",
            "plans": self.plans,
            "billing_options": ["monthly", "yearly", "lifetime"],
            "currency": "USD",
            "last_updated": datetime.now().isoformat()
        }
    
    def get_plan_details(self, plan_id: str) -> Optional[Dict]:
        """Get specific plan details"""
        return self.plans.get(plan_id)
    
    def calculate_savings(self, plan_id: str) -> Dict:
        """Calculate savings for yearly and lifetime plans"""
        plan = self.plans.get(plan_id)
        if not plan:
            return {}
        
        monthly_price = plan["price_monthly"]
        yearly_price = plan["price_yearly"]
        lifetime_price = plan["price_lifetime"]
        
        # Calculate savings
        yearly_monthly_total = monthly_price * 12
        yearly_savings = yearly_monthly_total - yearly_price
        yearly_savings_percent = (yearly_savings / yearly_monthly_total) * 100
        
        # Lifetime vs 5 years of monthly
        lifetime_monthly_total = monthly_price * 60  # 5 years
        lifetime_savings = lifetime_monthly_total - lifetime_price
        lifetime_savings_percent = (lifetime_savings / lifetime_monthly_total) * 100
        
        return {
            "yearly_savings": {
                "amount": yearly_savings,
                "percentage": round(yearly_savings_percent, 1)
            },
            "lifetime_savings": {
                "amount": lifetime_savings,
                "percentage": round(lifetime_savings_percent, 1),
                "comparison_period": "5 years"
            }
        }

# Create Flask Blueprint
security_subscription_bp = Blueprint('security_subscription', __name__)

# Initialize plan managers
security_plans = SecurityAnalyzerSubscriptionPlans()
auracast_plans = AuracastBlockerSubscriptionPlans()

@security_subscription_bp.route('/api/subscriptions/security-analyzer/plans', methods=['GET'])
def get_security_analyzer_plans():
    """Get Security Analyzer subscription plans"""
    try:
        plans_data = security_plans.get_all_plans()
        
        # Add savings calculations for each plan
        for plan_id, plan in plans_data["plans"].items():
            savings = security_plans.calculate_savings(plan_id)
            plan["savings"] = savings
        
        return jsonify(plans_data), 200
        
    except Exception as e:
        logger.error(f"Error getting Security Analyzer plans: {e}")
        return jsonify({"error": "Failed to get subscription plans"}), 500

@security_subscription_bp.route('/api/subscriptions/auracast-blocker/plans', methods=['GET'])
def get_auracast_blocker_plans():
    """Get Auracast Blocker subscription plans"""
    try:
        plans_data = auracast_plans.get_all_plans()
        
        # Add savings calculations for each plan
        for plan_id, plan in plans_data["plans"].items():
            savings = auracast_plans.calculate_savings(plan_id)
            plan["savings"] = savings
        
        return jsonify(plans_data), 200
        
    except Exception as e:
        logger.error(f"Error getting Auracast Blocker plans: {e}")
        return jsonify({"error": "Failed to get subscription plans"}), 500

@security_subscription_bp.route('/api/subscriptions/security-analyzer/plan/<plan_id>', methods=['GET'])
def get_security_analyzer_plan(plan_id):
    """Get specific Security Analyzer plan details"""
    try:
        plan = security_plans.get_plan_details(plan_id)
        if not plan:
            return jsonify({"error": "Plan not found"}), 404
        
        savings = security_plans.calculate_savings(plan_id)
        plan["savings"] = savings
        
        return jsonify(plan), 200
        
    except Exception as e:
        logger.error(f"Error getting Security Analyzer plan {plan_id}: {e}")
        return jsonify({"error": "Failed to get plan details"}), 500

@security_subscription_bp.route('/api/subscriptions/auracast-blocker/plan/<plan_id>', methods=['GET'])
def get_auracast_blocker_plan(plan_id):
    """Get specific Auracast Blocker plan details"""
    try:
        plan = auracast_plans.get_plan_details(plan_id)
        if not plan:
            return jsonify({"error": "Plan not found"}), 404
        
        savings = auracast_plans.calculate_savings(plan_id)
        plan["savings"] = savings
        
        return jsonify(plan), 200
        
    except Exception as e:
        logger.error(f"Error getting Auracast Blocker plan {plan_id}: {e}")
        return jsonify({"error": "Failed to get plan details"}), 500

@security_subscription_bp.route('/api/subscriptions/all-products', methods=['GET'])
def get_all_products():
    """Get subscription plans for all security products"""
    try:
        all_products = {
            "products": {
                "security_analyzer": security_plans.get_all_plans(),
                "auracast_blocker": auracast_plans.get_all_plans()
            },
            "summary": {
                "total_products": 2,
                "billing_options": ["monthly", "yearly", "lifetime"],
                "currency": "USD"
            },
            "last_updated": datetime.now().isoformat()
        }
        
        # Add savings calculations
        for product_name, product_data in all_products["products"].items():
            for plan_id, plan in product_data["plans"].items():
                if product_name == "security_analyzer":
                    savings = security_plans.calculate_savings(plan_id)
                else:
                    savings = auracast_plans.calculate_savings(plan_id)
                plan["savings"] = savings
        
        return jsonify(all_products), 200
        
    except Exception as e:
        logger.error(f"Error getting all products: {e}")
        return jsonify({"error": "Failed to get product information"}), 500

def register_blueprint(app):
    """Register the security subscription blueprint with Flask app"""
    app.register_blueprint(security_subscription_bp)
    logger.info("Security Subscription Plans API registered successfully")