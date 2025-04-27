"""
Subscription Endpoints
For handling subscription and plan-related operations
"""

import json
import os
import time
import logging
from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request
import jwt

# Import database functions
import sys
sys.path.append('..')
from database import (
    get_subscription_plans, 
    get_subscription_plan_by_id,
    create_user_subscription,
    get_user_subscription,
    cancel_subscription
)

# Configure logging
logger = logging.getLogger(__name__)

# Create Blueprint
subscription_bp = Blueprint('subscription', __name__, url_prefix='/api/subscription')

# Secret key for JWT token generation
JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'audify-subscription-secret-key')

# Get all subscription plans
@subscription_bp.route('/plans', methods=['GET'])
def get_plans():
    """
    Return all available subscription plans from the database
    """
    try:
        plans = get_subscription_plans(active_only=True)
        return jsonify({
            'success': True,
            'plans': plans
        })
    except Exception as e:
        logger.error(f"Error retrieving subscription plans: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to retrieve subscription plans'
        }), 500

# Get subscription plan by ID
@subscription_bp.route('/plans/<plan_id>', methods=['GET'])
def get_plan(plan_id):
    """
    Return a specific subscription plan by ID from the database
    """
    try:
        plan = get_subscription_plan_by_id(int(plan_id))
        
        if not plan:
            return jsonify({
                'success': False,
                'message': f'Plan with ID {plan_id} not found'
            }), 404
        
        return jsonify({
            'success': True,
            'plan': plan
        })
    except Exception as e:
        logger.error(f"Error retrieving subscription plan: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to retrieve subscription plan'
        }), 500

# Create subscription
@subscription_bp.route('/create', methods=['POST'])
def create_subscription_endpoint():
    """
    Create a new subscription based on selected plan
    """
    data = request.json
    user_id = data.get('userId')
    plan_id = data.get('planId')
    is_trial = data.get('isTrial', False)
    
    if not user_id or not plan_id:
        return jsonify({
            'success': False,
            'message': 'User ID and Plan ID are required'
        }), 400
    
    try:
        # Get plan details
        plan = get_subscription_plan_by_id(int(plan_id))
        
        if not plan:
            return jsonify({
                'success': False,
                'message': f'Plan with ID {plan_id} not found'
            }), 404
        
        # Create subscription in database
        subscription_id = create_user_subscription(
            user_id=int(user_id),
            plan_id=int(plan_id),
            is_trial=is_trial,
            auto_renew=True
        )
        
        if not subscription_id:
            return jsonify({
                'success': False,
                'message': 'Failed to create subscription'
            }), 500
        
        # Generate JWT token with subscription info
        payload = {
            'user_id': user_id,
            'plan_id': plan_id,
            'subscription_id': subscription_id,
            'is_trial': is_trial,
            'created': datetime.utcnow().isoformat(),
            'expires': (datetime.utcnow() + timedelta(days=30)).isoformat()
        }
        
        token = jwt.encode(payload, JWT_SECRET_KEY, algorithm='HS256')
        
        return jsonify({
            'success': True,
            'subscriptionId': subscription_id,
            'token': token,
            'plan': plan
        })
    except Exception as e:
        logger.error(f"Error creating subscription: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to create subscription'
        }), 500

# Get user's subscription
@subscription_bp.route('/user/<user_id>', methods=['GET'])
def get_user_subscription_endpoint(user_id):
    """
    Get a user's current subscription
    """
    try:
        subscription = get_user_subscription(int(user_id))
        
        if not subscription:
            return jsonify({
                'success': False,
                'message': 'No active subscription found for this user'
            }), 404
        
        return jsonify({
            'success': True,
            'subscription': subscription
        })
    except Exception as e:
        logger.error(f"Error retrieving user subscription: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to retrieve subscription'
        }), 500

# Cancel subscription
@subscription_bp.route('/cancel', methods=['POST'])
def cancel_subscription_endpoint():
    """
    Cancel a user's subscription
    """
    data = request.json
    subscription_id = data.get('subscriptionId')
    immediate = data.get('immediate', False)
    
    if not subscription_id:
        return jsonify({
            'success': False,
            'message': 'Subscription ID is required'
        }), 400
    
    try:
        result = cancel_subscription(int(subscription_id), immediate=immediate)
        
        if not result:
            return jsonify({
                'success': False,
                'message': f'Failed to cancel subscription with ID {subscription_id}'
            }), 404
        
        return jsonify({
            'success': True,
            'message': 'Subscription cancelled successfully' if immediate else 'Subscription marked for cancellation at the end of billing period'
        })
    except Exception as e:
        logger.error(f"Error cancelling subscription: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to cancel subscription'
        }), 500

# Verify subscription token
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
        
        # Verify subscription in database
        user_id = payload.get('user_id')
        if user_id:
            subscription = get_user_subscription(int(user_id))
            if not subscription or not subscription.get('is_active'):
                return jsonify({
                    'success': False,
                    'message': 'Subscription is not active'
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