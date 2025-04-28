"""
Authentication utilities for Audify AI API
"""
import os
import jwt
import logging
from functools import wraps
from flask import request, jsonify

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def require_auth(f):
    """
    Decorator for API endpoints that require authentication.
    
    This checks for a valid JWT token in the Authorization header.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get('Authorization')
        
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({
                'success': False,
                'message': 'Not authenticated'
            }), 401
        
        token = auth_header.split(' ')[1]
        
        try:
            SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'development_secret')
            payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            user_id = payload.get('user_id') or payload.get('sub')  # Try both fields for user ID
            
            if not user_id:
                return jsonify({
                    'success': False,
                    'message': 'Invalid authentication token'
                }), 401
                
        except jwt.InvalidTokenError:
            return jsonify({
                'success': False,
                'message': 'Invalid authentication token'
            }), 401
            
        return f(*args, **kwargs)
    
    return decorated

def get_user_from_token(request):
    """
    Extract user ID from JWT token.
    
    Args:
        request: Flask request object
        
    Returns:
        User ID as string or None if token is invalid
    """
    auth_header = request.headers.get('Authorization')
    
    if not auth_header or not auth_header.startswith('Bearer '):
        return None
    
    token = auth_header.split(' ')[1]
    
    try:
        SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'development_secret')
        payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        user_id = payload.get('user_id') or payload.get('sub')  # Try both fields for user ID
        return user_id
    except jwt.InvalidTokenError:
        logger.error("Invalid token provided")
        return None