import os
import logging
import uuid
import json
from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request, current_app
import jwt

# Set up logging
logger = logging.getLogger(__name__)

# Create the subscription blueprint
subscription_bp = Blueprint('subscription_api', __name__)

# Define subscription plans
SUBSCRIPTION_PLANS = {
    'starter': {
        'id': 'starter',
        'name': 'Starter',
        'price': 9.99,
        'trialDays': 3,
        'features': [
            'Basic voice enhancement',
            '5 hours of processing per month',
            'Standard transcription',
            'Basic audio file conversion'
        ],
        'limits': {
            'processingHours': 5,
            'maxFileSize': 200 * 1024 * 1024,  # 200 MB
            'maxConcurrentJobs': 1
        }
    },
    'professional': {
        'id': 'professional',
        'name': 'Professional',
        'price': 24.99,
        'trialDays': 3,
        'features': [
            'Advanced voice enhancement',
            '20 hours of processing per month',
            'Advanced transcription with speaker labels',
            'All audio format conversion',
            'Advanced spectrum decomposition',
            'Basic spatial audio processing'
        ],
        'limits': {
            'processingHours': 20,
            'maxFileSize': 1024 * 1024 * 1024,  # 1 GB
            'maxConcurrentJobs': 3
        }
    },
    'enterprise': {
        'id': 'enterprise',
        'name': 'Enterprise',
        'price': 49.99,
        'trialDays': 3,
        'features': [
            'State-of-the-art voice enhancement',
            'Unlimited processing hours',
            'Premium transcription with time codes',
            'All audio format conversion',
            'Premium spectrum decomposition',
            'Advanced Dolby Atmos spatial audio',
            'AI-powered speaker identification & profiles'
        ],
        'limits': {
            'processingHours': float('inf'),  # Unlimited
            'maxFileSize': 5 * 1024 * 1024 * 1024,  # 5 GB
            'maxConcurrentJobs': 10
        }
    }
}

# Path to store subscription data
SUBSCRIPTION_DATA_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'subscriptions')

# Ensure the subscription data path exists
os.makedirs(SUBSCRIPTION_DATA_PATH, exist_ok=True)

@subscription_bp.route('/api/subscriptions/plans', methods=['GET'])
def get_subscription_plans():
    """Get all available subscription plans"""
    try:
        return jsonify({
            "success": True,
            "plans": SUBSCRIPTION_PLANS
        })
    except Exception as e:
        logger.error(f"Error getting subscription plans: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@subscription_bp.route('/api/subscriptions/plan/<plan_id>', methods=['GET'])
def get_subscription_plan(plan_id):
    """Get details for a specific subscription plan"""
    try:
        if plan_id not in SUBSCRIPTION_PLANS:
            return jsonify({"success": False, "error": "Invalid plan ID"}), 404
            
        return jsonify({
            "success": True,
            "plan": SUBSCRIPTION_PLANS[plan_id]
        })
    except Exception as e:
        logger.error(f"Error getting subscription plan {plan_id}: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@subscription_bp.route('/api/subscriptions/start', methods=['POST'])
def start_subscription():
    """Start a new subscription or trial"""
    try:
        data = request.json
        plan_id = data.get('planId')
        
        if not plan_id or plan_id not in SUBSCRIPTION_PLANS:
            return jsonify({"success": False, "error": "Invalid plan ID"}), 400
            
        # In a real implementation, you would:
        # 1. Create a subscription in your payment provider (Stripe, etc.)
        # 2. Save the subscription details in your database
        # 3. Create a user record if it doesn't exist
        
        # For this demo, we'll create a simple subscription record
        subscription_id = str(uuid.uuid4())
        user_id = request.headers.get('X-User-ID', 'demo-user')  # In a real app, get this from auth token
        
        plan = SUBSCRIPTION_PLANS[plan_id]
        trial_days = plan['trialDays']
        
        now = datetime.now()
        trial_end = now + timedelta(days=trial_days)
        
        subscription = {
            'id': subscription_id,
            'userId': user_id,
            'planId': plan_id,
            'status': 'trialing',
            'createdAt': now.isoformat(),
            'trialStart': now.isoformat(),
            'trialEnd': trial_end.isoformat(),
            'nextBillingDate': trial_end.isoformat(),
            'canceledAt': None
        }
        
        # Save subscription to file (in a real app, save to database)
        subscription_file = os.path.join(SUBSCRIPTION_DATA_PATH, f"{subscription_id}.json")
        with open(subscription_file, 'w') as f:
            json.dump(subscription, f, indent=2)
            
        # Generate a token with subscription info for redirection
        token = jwt.encode({
            'sub': user_id,
            'plan': plan_id,
            'exp': int((now + timedelta(hours=1)).timestamp())
        }, current_app.config.get('SECRET_KEY', 'audify-secret'), algorithm='HS256')
        
        return jsonify({
            "success": True,
            "subscription": subscription,
            "redirectUrl": f"/subscription-confirmation?plan={plan_id}&token={token}"
        })
    except Exception as e:
        logger.error(f"Error starting subscription: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@subscription_bp.route('/api/subscriptions/<subscription_id>', methods=['GET'])
def get_subscription(subscription_id):
    """Get details for a specific subscription"""
    try:
        subscription_file = os.path.join(SUBSCRIPTION_DATA_PATH, f"{subscription_id}.json")
        
        if not os.path.exists(subscription_file):
            return jsonify({"success": False, "error": "Subscription not found"}), 404
            
        with open(subscription_file, 'r') as f:
            subscription = json.load(f)
            
        # Add plan details to the response
        plan_id = subscription.get('planId')
        if plan_id in SUBSCRIPTION_PLANS:
            subscription['plan'] = SUBSCRIPTION_PLANS[plan_id]
            
        return jsonify({
            "success": True,
            "subscription": subscription
        })
    except Exception as e:
        logger.error(f"Error getting subscription {subscription_id}: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@subscription_bp.route('/api/subscriptions/<subscription_id>/cancel', methods=['POST'])
def cancel_subscription(subscription_id):
    """Cancel a subscription"""
    try:
        subscription_file = os.path.join(SUBSCRIPTION_DATA_PATH, f"{subscription_id}.json")
        
        if not os.path.exists(subscription_file):
            return jsonify({"success": False, "error": "Subscription not found"}), 404
            
        # Load existing subscription
        with open(subscription_file, 'r') as f:
            subscription = json.load(f)
            
        # Update subscription status
        subscription['status'] = 'canceled'
        subscription['canceledAt'] = datetime.now().isoformat()
        
        # Save updated subscription
        with open(subscription_file, 'w') as f:
            json.dump(subscription, f, indent=2)
            
        return jsonify({
            "success": True,
            "subscription": subscription
        })
    except Exception as e:
        logger.error(f"Error canceling subscription {subscription_id}: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@subscription_bp.route('/api/subscriptions/user/<user_id>', methods=['GET'])
def get_user_subscriptions(user_id):
    """Get all subscriptions for a user"""
    try:
        # In a real app, query database for user's subscriptions
        # For this demo, scan the subscription files
        subscriptions = []
        
        if os.path.exists(SUBSCRIPTION_DATA_PATH):
            for filename in os.listdir(SUBSCRIPTION_DATA_PATH):
                if filename.endswith('.json'):
                    file_path = os.path.join(SUBSCRIPTION_DATA_PATH, filename)
                    with open(file_path, 'r') as f:
                        subscription = json.load(f)
                        if subscription.get('userId') == user_id:
                            # Add plan details to each subscription
                            plan_id = subscription.get('planId')
                            if plan_id in SUBSCRIPTION_PLANS:
                                subscription['plan'] = SUBSCRIPTION_PLANS[plan_id]
                            subscriptions.append(subscription)
        
        return jsonify({
            "success": True,
            "subscriptions": subscriptions
        })
    except Exception as e:
        logger.error(f"Error getting subscriptions for user {user_id}: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@subscription_bp.route('/api/subscriptions/check', methods=['GET'])
def check_active_subscription():
    """Check if user has an active subscription and return their plan details"""
    try:
        user_id = request.headers.get('X-User-ID', 'demo-user')  # In a real app, get this from auth token
        
        # Find active subscription for user
        active_subscription = None
        
        if os.path.exists(SUBSCRIPTION_DATA_PATH):
            for filename in os.listdir(SUBSCRIPTION_DATA_PATH):
                if filename.endswith('.json'):
                    file_path = os.path.join(SUBSCRIPTION_DATA_PATH, filename)
                    with open(file_path, 'r') as f:
                        subscription = json.load(f)
                        if (subscription.get('userId') == user_id and 
                            subscription.get('status') in ['active', 'trialing']):
                            active_subscription = subscription
                            break
        
        if not active_subscription:
            return jsonify({
                "success": True,
                "hasActiveSubscription": False
            })
            
        # Add plan details to the response
        plan_id = active_subscription.get('planId')
        if plan_id in SUBSCRIPTION_PLANS:
            active_subscription['plan'] = SUBSCRIPTION_PLANS[plan_id]
            
        return jsonify({
            "success": True,
            "hasActiveSubscription": True,
            "subscription": active_subscription
        })
    except Exception as e:
        logger.error(f"Error checking active subscription: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500