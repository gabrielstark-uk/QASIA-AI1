"""
Subscription Endpoints
For handling subscription and plan-related operations
"""

import json
import os
import time
from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request
import jwt

# Create Blueprint
subscription_bp = Blueprint('subscription', __name__, url_prefix='/api/subscription')

# Secret key for JWT token generation
JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'audify-subscription-secret-key')

# Subscription plans
SUBSCRIPTION_PLANS = [
    {
        'id': 'basic',
        'name': 'Basic Plan',
        'price': 9.99,
        'trialDays': 3,
        'currency': 'GBP',
        'features': [
            'Voice Enhancement',
            'Basic Transcription',
            'Noise Reduction',
            'Email Support'
        ]
    },
    {
        'id': 'professional',
        'name': 'Professional Plan',
        'price': 19.99,
        'trialDays': 3,
        'currency': 'GBP',
        'features': [
            'All Basic Plan Features',
            'Advanced Transcription',
            'Speaker Recognition',
            'Audio Splitting',
            'Priority Support'
        ]
    },
    {
        'id': 'enterprise',
        'name': 'Enterprise Plan',
        'price': 39.99,
        'trialDays': 3,
        'currency': 'GBP',
        'features': [
            'All Professional Plan Features',
            'Real-time Processing',
            'Spatial Audio Processing',
            'Custom Integration Solutions',
            '24/7 Dedicated Support'
        ]
    }
]

# Get all subscription plans
@subscription_bp.route('/plans', methods=['GET'])
def get_plans():
    """
    Return all available subscription plans
    """
    return jsonify({
        'success': True,
        'plans': SUBSCRIPTION_PLANS
    })

# Get subscription plan by ID
@subscription_bp.route('/plans/<plan_id>', methods=['GET'])
def get_plan(plan_id):
    """
    Return a specific subscription plan by ID
    """
    plan = next((p for p in SUBSCRIPTION_PLANS if p['id'] == plan_id), None)
    
    if not plan:
        return jsonify({
            'success': False,
            'message': f'Plan with ID {plan_id} not found'
        }), 404
    
    return jsonify({
        'success': True,
        'plan': plan
    })

# Create subscription
@subscription_bp.route('/create', methods=['POST'])
def create_subscription():
    """
    Create a new subscription based on selected plan
    """
    data = request.json
    plan_id = data.get('planId')
    
    if not plan_id:
        return jsonify({
            'success': False,
            'message': 'Plan ID is required'
        }), 400
    
    # Find requested plan
    plan = next((p for p in SUBSCRIPTION_PLANS if p['id'] == plan_id), None)
    
    if not plan:
        return jsonify({
            'success': False,
            'message': f'Plan with ID {plan_id} not found'
        }), 404
    
    # Generate session ID (in a real system, this would be stored in a database)
    session_id = f"session_{int(time.time())}"
    
    # Generate JWT token with subscription info
    payload = {
        'plan': plan_id,
        'session': session_id,
        'status': 'pending',
        'created': datetime.utcnow().isoformat(),
        'expires': (datetime.utcnow() + timedelta(hours=24)).isoformat()
    }
    
    token = jwt.encode(payload, JWT_SECRET_KEY, algorithm='HS256')
    
    # Redirect URL for payment
    redirect_url = f"/payment?session={session_id}&plan={plan_id}"
    
    return jsonify({
        'success': True,
        'sessionId': session_id,
        'token': token,
        'redirectUrl': redirect_url
    })

# Verify subscription
@subscription_bp.route('/verify', methods=['POST'])
def verify_subscription():
    """
    Verify a subscription token is valid
    """
    data = request.json
    token = data.get('token')
    
    if not token:
        return jsonify({
            'success': False,
            'message': 'Token is required'
        }), 400
    
    try:
        # Decode token
        payload = jwt.decode(token, JWT_SECRET_KEY, algorithms=['HS256'])
        
        # Check if token is expired
        expires = datetime.fromisoformat(payload['expires'])
        if expires < datetime.utcnow():
            return jsonify({
                'success': False,
                'message': 'Token has expired'
            }), 401
        
        return jsonify({
            'success': True,
            'subscription': payload
        })
    except jwt.PyJWTError as e:
        return jsonify({
            'success': False,
            'message': f'Invalid token: {str(e)}'
        }), 401