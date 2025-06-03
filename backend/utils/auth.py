"""
Authentication and authorization utilities for API endpoints.
"""

import os
import json
import jwt
from functools import wraps
from flask import request, jsonify, current_app
import logging

logger = logging.getLogger(__name__)

# Subscription tiers with their features
SUBSCRIPTION_TIERS = {
    'free': {
        'name': 'Free',
        'features': ['basic_processing', 'voice_detection']
    },
    'basic': {
        'name': 'Basic',
        'price': '£9.99',
        'features': ['basic_processing', 'voice_detection', 'voice_enhancement', 'noise_reduction']
    },
    'professional': {
        'name': 'Professional',
        'price': '£19.99',
        'features': [
            'basic_processing', 'voice_detection', 'voice_enhancement', 'noise_reduction',
            'advanced_processing', 'audio_splitting', 'environmental_sound_removal'
        ]
    },
    'ultimate': {
        'name': 'Ultimate',
        'price': '£29.99',
        'features': [
            'basic_processing', 'voice_detection', 'voice_enhancement', 'noise_reduction',
            'advanced_processing', 'audio_splitting', 'environmental_sound_removal',
            'spatial_audio', 'dolby_atmos', 'auracast_blocking', 'real_time_processing'
        ]
    }
}

def get_jwt_secret():
    """Get JWT secret from environment or use a default for development."""
    return os.environ.get('JWT_SECRET', 'audify_development_secret')

def login_required(f):
    """Decorator to require valid JWT token for API access."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        # For development purposes, allow skipping authentication
        if os.environ.get('SKIP_AUTH') == 'true':
            logger.warning("Authentication check bypassed due to SKIP_AUTH=true")
            return f(*args, **kwargs)
            
        token = None
        auth_header = request.headers.get('Authorization')
        
        # Check if token is in header
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]
            
        # Or check if token is in cookies
        if not token and request.cookies.get('token'):
            token = request.cookies.get('token')
            
        # If no token found, return error
        if not token:
            logger.warning("No authentication token provided")
            return jsonify({
                'success': False,
                'error': 'Authentication required',
                'code': 'auth_required'
            }), 401
            
        try:
            # Verify the token
            payload = jwt.decode(
                token, 
                get_jwt_secret(),
                algorithms=['HS256']
            )
            
            # Add user info to request
            request.user = payload
            
            return f(*args, **kwargs)
            
        except jwt.ExpiredSignatureError:
            logger.warning("Expired authentication token")
            return jsonify({
                'success': False,
                'error': 'Token expired',
                'code': 'token_expired'
            }), 401
            
        except jwt.InvalidTokenError:
            logger.warning("Invalid authentication token")
            return jsonify({
                'success': False,
                'error': 'Invalid token',
                'code': 'invalid_token'
            }), 401
    
    return decorated_function


def subscription_required(min_tier):
    """
    Decorator to require minimum subscription tier for access.
    
    Args:
        min_tier: Minimum subscription tier required ('free', 'basic', 'professional', 'ultimate')
    """
    tier_levels = {
        'free': 0,
        'basic': 1,
        'professional': 2,
        'ultimate': 3
    }
    
    min_level = tier_levels.get(min_tier.lower(), 0)
    
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # For development purposes, allow skipping subscription check
            if os.environ.get('SKIP_SUBSCRIPTION_CHECK') == 'true':
                logger.warning("Subscription check bypassed due to SKIP_SUBSCRIPTION_CHECK=true")
                return f(*args, **kwargs)
                
            # Must have user info from login_required
            if not hasattr(request, 'user'):
                logger.error("subscription_required used without login_required")
                return jsonify({
                    'success': False,
                    'error': 'Authentication required',
                    'code': 'auth_required'
                }), 401
                
            # Get user's subscription tier
            user_tier = request.user.get('subscription_tier', 'free').lower()
            user_level = tier_levels.get(user_tier, 0)
            
            # Check if user's tier is sufficient
            if user_level < min_level:
                logger.warning(f"Insufficient subscription tier: {user_tier}, required: {min_tier}")
                return jsonify({
                    'success': False,
                    'error': f'This feature requires a {min_tier.capitalize()} subscription or higher',
                    'required_tier': min_tier,
                    'code': 'subscription_required'
                }), 403
                
            return f(*args, **kwargs)
            
        return decorated_function
    
    return decorator


def generate_token(user_id, email, subscription_tier='free', username=None, expires_in=86400):
    """
    Generate a JWT token for a user.
    
    Args:
        user_id: User ID
        email: User email
        subscription_tier: Subscription tier ('free', 'basic', 'professional', 'ultimate')
        username: Optional username
        expires_in: Token expiration time in seconds (default: 24 hours)
        
    Returns:
        JWT token string
    """
    payload = {
        'user_id': user_id,
        'email': email,
        'subscription_tier': subscription_tier
    }
    
    if username:
        payload['username'] = username
        
    # Set expiration time
    payload['exp'] = int(jwt.datetime.datetime.utcnow().timestamp()) + expires_in
    
    # Generate token
    token = jwt.encode(payload, get_jwt_secret(), algorithm='HS256')
    
    return token


def has_feature_access(user, feature):
    """
    Check if user has access to a specific feature based on their subscription.
    
    Args:
        user: User object from request.user
        feature: Feature name to check
        
    Returns:
        bool: True if user has access to the feature
    """
    user_tier = user.get('subscription_tier', 'free').lower()
    
    # Get available features for user's tier
    tier_features = SUBSCRIPTION_TIERS.get(user_tier, {}).get('features', [])
    
    return feature in tier_features


def require_auth(f):
    """Alias for login_required decorator for compatibility with external modules."""
    return login_required(f)


def get_subscription_tier(request):
    """
    Get the subscription tier of the current user from the request.
    
    Args:
        request: Flask request object
        
    Returns:
        str: Subscription tier ('free', 'basic', 'professional', 'ultimate')
    """
    # For development purposes, allow skipping subscription check
    if os.environ.get('SKIP_SUBSCRIPTION_CHECK') == 'true':
        logger.warning("Returning 'ultimate' tier due to SKIP_SUBSCRIPTION_CHECK=true")
        return 'ultimate'
        
    # If no user info, return free tier
    if not hasattr(request, 'user'):
        return 'free'
        
    # Get user's subscription tier
    user_tier = request.user.get('subscription_tier', 'free').lower()
    
    # Map 'pro' to 'professional' for compatibility
    if user_tier == 'pro':
        user_tier = 'professional'
        
    return user_tier