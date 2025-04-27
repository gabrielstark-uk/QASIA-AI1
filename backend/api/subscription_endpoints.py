"""
Subscription API endpoints for Audify AI
Manages subscriptions, plans, and trial periods
"""

from flask import Blueprint, request, jsonify
import jwt
import uuid
import datetime
from functools import wraps
import os

# Create blueprint
subscription_bp = Blueprint('subscription', __name__)

# Subscription plans
SUBSCRIPTION_PLANS = {
    'basic': {
        'id': 'basic',
        'name': 'Basic',
        'price': 9.99,
        'trialDays': 3,
        'features': [
            'Basic voice enhancement',
            'Transcription (up to 30 minutes)',
            'Speaker identification (2 profiles)',
            'Email support'
        ]
    },
    'professional': {
        'id': 'professional',
        'name': 'Professional',
        'price': 19.99,
        'trialDays': 3,
        'features': [
            'Advanced voice enhancement',
            'Unlimited transcription',
            'AI-powered noise separation',
            'Speaker identification (unlimited profiles)',
            'Priority email support',
            'Spatial audio processing',
            'Export in all formats'
        ]
    },
    'enterprise': {
        'id': 'enterprise',
        'name': 'Enterprise',
        'price': 49.99,
        'trialDays': 3,
        'features': [
            'All Professional features',
            'Dedicated account manager',
            'API access for automation',
            'Custom audio processing pipelines',
            'Advanced analytics',
            '24/7 priority support',
            'On-premise deployment option',
            'Custom branding'
        ]
    }
}

# In-memory subscriptions database (replace with real DB in production)
ACTIVE_SUBSCRIPTIONS = {}

# JWT Secret (should be an environment variable in production)
JWT_SECRET = os.environ.get('JWT_SECRET', 'audify-subscription-secret-key')

# Token expiry (30 days)
TOKEN_EXPIRY = 30 * 24 * 60 * 60  # in seconds

# Helper for token verification
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        auth_header = request.headers.get('Authorization')
        
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]
            
        if not token:
            return jsonify({
                'success': False,
                'message': 'Authentication token is missing'
            }), 401
            
        try:
            data = jwt.decode(token, JWT_SECRET, algorithms=['HS256'])
            current_user = data['sub']
        except jwt.ExpiredSignatureError:
            return jsonify({
                'success': False,
                'message': 'Authentication token has expired'
            }), 401
        except jwt.InvalidTokenError:
            return jsonify({
                'success': False,
                'message': 'Invalid authentication token'
            }), 401
            
        return f(current_user, *args, **kwargs)
    
    return decorated

# Routes

@subscription_bp.route('/plans', methods=['GET'])
def get_subscription_plans():
    """Get all available subscription plans"""
    return jsonify({
        'success': True,
        'plans': SUBSCRIPTION_PLANS
    })

@subscription_bp.route('/plan/<plan_id>', methods=['GET'])
def get_subscription_plan(plan_id):
    """Get details for a specific plan"""
    if plan_id not in SUBSCRIPTION_PLANS:
        return jsonify({
            'success': False,
            'message': f'Plan with ID {plan_id} not found'
        }), 404
        
    return jsonify({
        'success': True,
        'plan': SUBSCRIPTION_PLANS[plan_id]
    })

@subscription_bp.route('/start', methods=['POST'])
def start_subscription():
    """Start a new subscription with trial period"""
    data = request.json
    
    if not data or 'planId' not in data:
        return jsonify({
            'success': False,
            'message': 'Plan ID is required'
        }), 400
        
    plan_id = data['planId']
    
    if plan_id not in SUBSCRIPTION_PLANS:
        return jsonify({
            'success': False,
            'message': f'Plan with ID {plan_id} not found'
        }), 404
    
    # Create a new subscription
    plan = SUBSCRIPTION_PLANS[plan_id]
    subscription_id = str(uuid.uuid4())
    
    now = datetime.datetime.now()
    trial_end = now + datetime.timedelta(days=plan['trialDays'])
    next_billing = trial_end
    
    # Generate JWT token
    token_payload = {
        'sub': subscription_id,  # subject (subscription ID)
        'plan': plan_id,
        'iat': datetime.datetime.now(),
        'exp': datetime.datetime.now() + datetime.timedelta(seconds=TOKEN_EXPIRY)
    }
    
    token = jwt.encode(token_payload, JWT_SECRET, algorithm='HS256')
    
    # Store subscription details
    ACTIVE_SUBSCRIPTIONS[subscription_id] = {
        'id': subscription_id,
        'createdAt': now.isoformat(),
        'plan': plan,
        'status': 'trialing',
        'trialEndDate': trial_end.isoformat(),
        'nextBillingDate': next_billing.isoformat(),
        'token': token
    }
    
    return jsonify({
        'success': True,
        'subscriptionId': subscription_id,
        'token': token,
        'redirectUrl': f'/subscription-confirmation?id={subscription_id}'
    })

@subscription_bp.route('/<subscription_id>', methods=['GET'])
def get_subscription(subscription_id):
    """Get details for a specific subscription"""
    if subscription_id not in ACTIVE_SUBSCRIPTIONS:
        return jsonify({
            'success': False,
            'message': f'Subscription with ID {subscription_id} not found'
        }), 404
        
    subscription = ACTIVE_SUBSCRIPTIONS[subscription_id]
    
    # Don't include token in response
    subscription_data = {k: v for k, v in subscription.items() if k != 'token'}
    
    return jsonify({
        'success': True,
        'subscription': subscription_data
    })

@subscription_bp.route('/<subscription_id>/cancel', methods=['POST'])
def cancel_subscription(subscription_id):
    """Cancel a subscription"""
    if subscription_id not in ACTIVE_SUBSCRIPTIONS:
        return jsonify({
            'success': False,
            'message': f'Subscription with ID {subscription_id} not found'
        }), 404
        
    subscription = ACTIVE_SUBSCRIPTIONS[subscription_id]
    
    # If in trial period, set to canceled immediately
    if subscription['status'] == 'trialing':
        subscription['status'] = 'canceled'
    else:
        # Otherwise, allow access until the end of the current billing period
        subscription['status'] = 'canceling'
    
    return jsonify({
        'success': True,
        'message': 'Subscription has been canceled'
    })

@subscription_bp.route('/check', methods=['GET'])
def check_subscription():
    """Check if user has active subscription (requires token)"""
    auth_header = request.headers.get('Authorization')
    
    if not auth_header or not auth_header.startswith('Bearer '):
        return jsonify({
            'success': False,
            'active': False,
            'message': 'No subscription token provided'
        })
        
    token = auth_header.split(' ')[1]
    
    try:
        # Decode and verify token
        data = jwt.decode(token, JWT_SECRET, algorithms=['HS256'])
        subscription_id = data['sub']
        
        # Check if subscription exists and is active
        if subscription_id in ACTIVE_SUBSCRIPTIONS:
            subscription = ACTIVE_SUBSCRIPTIONS[subscription_id]
            
            # Check subscription status
            status = subscription['status']
            is_active = status in ['trialing', 'active', 'canceling']
            
            return jsonify({
                'success': True,
                'active': is_active,
                'plan': data['plan'],
                'status': status
            })
        else:
            return jsonify({
                'success': False,
                'active': False,
                'message': 'Subscription not found'
            })
    except jwt.ExpiredSignatureError:
        return jsonify({
            'success': False,
            'active': False,
            'message': 'Subscription token has expired'
        })
    except jwt.InvalidTokenError:
        return jsonify({
            'success': False,
            'active': False,
            'message': 'Invalid subscription token'
        })