import os
import json
import logging
import secrets
import pyotp
import jwt
import bcrypt
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify, current_app, redirect, url_for, session
from werkzeug.security import generate_password_hash, check_password_hash
import database
from functools import wraps

# Set up logging
logger = logging.getLogger(__name__)

# Constants
JWT_SECRET = os.environ.get('JWT_SECRET', 'audify-ai-supersecret-key')
JWT_EXPIRATION = int(os.environ.get('JWT_EXPIRATION', '3600'))  # 1 hour default

# Create blueprint
auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

# Helper functions
def generate_token(user_id, username, email, is_admin=False):
    """Generate a JWT token."""
    payload = {
        'user_id': user_id,
        'username': username,
        'email': email,
        'is_admin': is_admin,
        'exp': datetime.utcnow() + timedelta(seconds=JWT_EXPIRATION)
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm='HS256')
    return token

def token_required(f):
    """Decorator to validate JWT token."""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        auth_header = request.headers.get('Authorization')
        
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header[7:]  # Remove 'Bearer ' prefix
        
        if not token:
            return jsonify({'message': 'Authentication token is missing!', 'authenticated': False}), 401
        
        try:
            data = jwt.decode(token, JWT_SECRET, algorithms=['HS256'])
            # Get current user from database
            db_session = database.get_session()
            current_user = db_session.query(database.User).filter_by(id=data['user_id']).first()
            db_session.close()
            
            if current_user is None:
                return jsonify({'message': 'Invalid token!', 'authenticated': False}), 401
            
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token has expired!', 'authenticated': False}), 401
        except (jwt.InvalidTokenError, jwt.DecodeError):
            return jsonify({'message': 'Invalid token!', 'authenticated': False}), 401
        except Exception as e:
            logger.error(f"Error in token_required: {str(e)}")
            return jsonify({'message': 'Internal server error', 'authenticated': False}), 500
        
        return f(current_user, *args, **kwargs)
    
    return decorated

def admin_required(f):
    """Decorator to validate admin access."""
    @wraps(f)
    def decorated(current_user, *args, **kwargs):
        if not current_user.is_admin:
            return jsonify({'message': 'Admin access required!', 'authenticated': True, 'authorized': False}), 403
        return f(current_user, *args, **kwargs)
    
    return decorated

def twofa_verify(user_id, twofa_code):
    """Verify the 2FA code."""
    db_session = database.get_session()
    user = db_session.query(database.User).filter_by(id=user_id).first()
    
    if not user or not user.twofa_enabled or not user.twofa_secret:
        db_session.close()
        return False
    
    totp = pyotp.TOTP(user.twofa_secret)
    is_valid = totp.verify(twofa_code)
    db_session.close()
    
    return is_valid

# Auth Routes
@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user."""
    db_session = None
    try:
        data = request.get_json()
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')
        first_name = data.get('first_name', '')
        last_name = data.get('last_name', '')
        
        # Validate required fields
        if not all([username, email, password]):
            return jsonify({
                'message': 'Username, email, and password are required!',
                'success': False
            }), 400
        
        # Validate email format (simple check)
        if '@' not in email or '.' not in email:
            return jsonify({
                'message': 'Invalid email format!',
                'success': False
            }), 400
        
        # Check if username or email already exists
        db_session = database.get_session()
        existing_user = db_session.query(database.User).filter(
            (database.User.username == username) | (database.User.email == email)
        ).first()
        
        if existing_user:
            db_session.close()
            return jsonify({
                'message': 'Username or email already exists!',
                'success': False
            }), 409
        
        # Create verification token
        verification_token = secrets.token_urlsafe(32)
        
        # Hash password
        password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        
        # Create new user
        new_user = database.User(
            username=username,
            email=email,
            password_hash=password_hash,
            first_name=first_name,
            last_name=last_name,
            is_admin=False,
            is_active=True,
            email_verified=False,
            verification_token=verification_token,
            verification_sent_at=datetime.utcnow()
        )
        
        logger.info(f"Creating new user: {username} ({email})")
        db_session.add(new_user)
        db_session.commit()
        user_id = new_user.id
        logger.info(f"User created successfully with ID: {user_id}")
        
        # TODO: Send verification email
        
        # Generate JWT token
        token = generate_token(user_id, username, email)
        
        return jsonify({
            'message': 'User registered successfully!',
            'token': token,
            'user': {
                'id': user_id,
                'username': username,
                'email': email,
                'first_name': first_name,
                'last_name': last_name,
                'email_verified': False,
                'twofa_enabled': False,
                'has_subscription': False
            },
            'success': True
        }), 201
        
    except Exception as e:
        if db_session:
            db_session.rollback()
        logger.error(f"Error registering user: {str(e)}")
        return jsonify({
            'message': 'Registration failed due to an internal error!',
            'error': str(e),
            'success': False
        }), 500
    finally:
        if db_session:
            db_session.close()

@auth_bp.route('/login', methods=['POST'])
def login():
    """Login a user."""
    try:
        data = request.get_json()
        username_or_email = data.get('username')  # Can be username or email
        password = data.get('password')
        
        # Validate required fields
        if not all([username_or_email, password]):
            return jsonify({
                'message': 'Username/email and password are required!',
                'success': False
            }), 400
        
        # Check if user exists
        db_session = database.get_session()
        user = db_session.query(database.User).filter(
            (database.User.username == username_or_email) | (database.User.email == username_or_email)
        ).first()
        
        if not user:
            db_session.close()
            return jsonify({
                'message': 'Invalid credentials!',
                'success': False
            }), 401
        
        # Check if account is locked
        if user.locked_until and user.locked_until > datetime.utcnow():
            db_session.close()
            return jsonify({
                'message': 'Account is locked. Please try again later.',
                'locked_until': user.locked_until.isoformat(),
                'success': False
            }), 403
        
        # Verify password
        if not bcrypt.checkpw(password.encode('utf-8'), user.password_hash.encode('utf-8')):
            # Update failed login attempts
            user.failed_login_attempts = (user.failed_login_attempts or 0) + 1
            
            # Lock account after 5 failed attempts
            if user.failed_login_attempts >= 5:
                user.locked_until = datetime.utcnow() + timedelta(minutes=15)
                
            db_session.commit()
            db_session.close()
            
            return jsonify({
                'message': 'Invalid credentials!',
                'success': False
            }), 401
        
        # Reset failed login attempts on successful login
        user.failed_login_attempts = 0
        user.last_login = datetime.utcnow()
        db_session.commit()
        
        # Check if 2FA is enabled
        twofa_enabled = user.twofa_enabled
        
        if twofa_enabled:
            # Create temporary session token for 2FA verification
            twofa_token = generate_token(user.id, user.username, user.email)
            db_session.close()
            
            return jsonify({
                'message': 'Two-factor authentication required!',
                'twofa_required': True,
                'twofa_token': twofa_token,
                'success': True
            }), 200
        
        # Generate JWT token
        token = generate_token(user.id, user.username, user.email, user.is_admin)
        
        # User info for response
        user_info = {
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_admin': user.is_admin,
            'email_verified': user.email_verified,
            'twofa_enabled': twofa_enabled,
            'has_subscription': user.has_subscription
        }
        db_session.close()
        
        return jsonify({
            'message': 'Login successful!',
            'token': token,
            'user': user_info,
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error logging in user: {str(e)}")
        return jsonify({
            'message': 'Login failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/verify-twofa', methods=['POST'])
def verify_twofa():
    """Verify 2FA code and complete login."""
    try:
        data = request.get_json()
        twofa_token = data.get('twofa_token')
        twofa_code = data.get('twofa_code')
        
        # Validate required fields
        if not all([twofa_token, twofa_code]):
            return jsonify({
                'message': '2FA token and code are required!',
                'success': False
            }), 400
        
        # Decode the temporary token
        try:
            decoded_token = jwt.decode(twofa_token, JWT_SECRET, algorithms=['HS256'])
            user_id = decoded_token.get('user_id')
        except:
            return jsonify({
                'message': 'Invalid 2FA token!',
                'success': False
            }), 401
        
        # Verify 2FA code
        if not twofa_verify(user_id, twofa_code):
            return jsonify({
                'message': 'Invalid 2FA code!',
                'success': False
            }), 401
        
        # Get user info
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(id=user_id).first()
        
        if not user:
            db_session.close()
            return jsonify({
                'message': 'User not found!',
                'success': False
            }), 404
        
        # Update last login
        user.last_login = datetime.utcnow()
        db_session.commit()
        
        # Generate JWT token
        token = generate_token(user.id, user.username, user.email, user.is_admin)
        
        # User info for response
        user_info = {
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_admin': user.is_admin,
            'email_verified': user.email_verified,
            'twofa_enabled': True,
            'has_subscription': user.has_subscription
        }
        db_session.close()
        
        return jsonify({
            'message': '2FA verification successful!',
            'token': token,
            'user': user_info,
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error verifying 2FA: {str(e)}")
        return jsonify({
            'message': '2FA verification failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/setup-twofa', methods=['POST'])
@token_required
def setup_twofa(current_user):
    """Set up 2FA for a user."""
    try:
        # Generate new secret key
        secret = pyotp.random_base32()
        
        # Create provisioning URI for QR code
        totp = pyotp.TOTP(secret)
        provisioning_uri = totp.provisioning_uri(
            name=current_user.email,
            issuer_name="Audify AI"
        )
        
        # Save secret temporarily (will be confirmed later)
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(id=current_user.id).first()
        user.twofa_secret = secret
        db_session.commit()
        db_session.close()
        
        return jsonify({
            'message': '2FA setup initiated!',
            'secret': secret,
            'provisioning_uri': provisioning_uri,
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error setting up 2FA: {str(e)}")
        return jsonify({
            'message': '2FA setup failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/confirm-twofa', methods=['POST'])
@token_required
def confirm_twofa(current_user):
    """Confirm 2FA setup with a valid code."""
    try:
        data = request.get_json()
        code = data.get('code')
        
        if not code:
            return jsonify({
                'message': 'Verification code is required!',
                'success': False
            }), 400
        
        # Verify the code against the stored secret
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(id=current_user.id).first()
        
        if not user.twofa_secret:
            db_session.close()
            return jsonify({
                'message': '2FA has not been set up!',
                'success': False
            }), 400
        
        totp = pyotp.TOTP(user.twofa_secret)
        if not totp.verify(code):
            db_session.close()
            return jsonify({
                'message': 'Invalid verification code!',
                'success': False
            }), 400
        
        # Enable 2FA
        user.twofa_enabled = True
        db_session.commit()
        db_session.close()
        
        return jsonify({
            'message': '2FA has been enabled successfully!',
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error confirming 2FA: {str(e)}")
        return jsonify({
            'message': '2FA confirmation failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/disable-twofa', methods=['POST'])
@token_required
def disable_twofa(current_user):
    """Disable 2FA for a user."""
    try:
        data = request.get_json()
        code = data.get('code')
        
        if not code:
            return jsonify({
                'message': 'Verification code is required!',
                'success': False
            }), 400
        
        # Verify the code against the stored secret
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(id=current_user.id).first()
        
        if not user.twofa_enabled or not user.twofa_secret:
            db_session.close()
            return jsonify({
                'message': '2FA is not enabled!',
                'success': False
            }), 400
        
        totp = pyotp.TOTP(user.twofa_secret)
        if not totp.verify(code):
            db_session.close()
            return jsonify({
                'message': 'Invalid verification code!',
                'success': False
            }), 400
        
        # Disable 2FA
        user.twofa_enabled = False
        user.twofa_secret = None
        db_session.commit()
        db_session.close()
        
        return jsonify({
            'message': '2FA has been disabled successfully!',
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error disabling 2FA: {str(e)}")
        return jsonify({
            'message': '2FA disable failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/verify-token', methods=['POST'])
def verify_token():
    """Verify if a token is valid."""
    try:
        data = request.get_json()
        token = data.get('token')
        
        if not token:
            return jsonify({
                'valid': False,
                'message': 'Token is required!'
            }), 400
        
        try:
            decoded_token = jwt.decode(token, JWT_SECRET, algorithms=['HS256'])
            
            # Check if token is expired
            exp_timestamp = decoded_token.get('exp')
            if not exp_timestamp:
                return jsonify({'valid': False, 'message': 'Invalid token format!'}), 400
            
            # Convert to datetime
            exp_date = datetime.fromtimestamp(exp_timestamp)
            if exp_date < datetime.utcnow():
                return jsonify({'valid': False, 'message': 'Token has expired!'}), 401
            
            # Get user from database
            user_id = decoded_token.get('user_id')
            db_session = database.get_session()
            user = db_session.query(database.User).filter_by(id=user_id).first()
            db_session.close()
            
            if not user:
                return jsonify({'valid': False, 'message': 'User not found!'}), 401
            
            return jsonify({
                'valid': True,
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'is_admin': user.is_admin,
                    'has_subscription': user.has_subscription
                }
            }), 200
            
        except jwt.ExpiredSignatureError:
            return jsonify({'valid': False, 'message': 'Token has expired!'}), 401
        except (jwt.InvalidTokenError, jwt.DecodeError):
            return jsonify({'valid': False, 'message': 'Invalid token!'}), 401
        
    except Exception as e:
        logger.error(f"Error verifying token: {str(e)}")
        return jsonify({
            'valid': False,
            'message': 'Token verification failed due to an internal error!'
        }), 500

@auth_bp.route('/reset-password', methods=['POST'])
def reset_password_request():
    """Request a password reset."""
    try:
        data = request.get_json()
        email = data.get('email')
        
        if not email:
            return jsonify({
                'message': 'Email is required!',
                'success': False
            }), 400
        
        # Check if user with email exists
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(email=email).first()
        
        if not user:
            db_session.close()
            # Don't reveal if email exists or not for security
            return jsonify({
                'message': 'If the email exists, a reset link has been sent.',
                'success': True
            }), 200
        
        # Generate reset token
        reset_token = secrets.token_urlsafe(32)
        reset_expires = datetime.utcnow() + timedelta(hours=24)
        
        # Save token to database
        user.reset_token = reset_token
        user.reset_token_expires_at = reset_expires
        db_session.commit()
        db_session.close()
        
        # TODO: Send reset email
        
        return jsonify({
            'message': 'If the email exists, a reset link has been sent.',
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error requesting password reset: {str(e)}")
        return jsonify({
            'message': 'Password reset request failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/reset-password/<token>', methods=['POST'])
def reset_password_confirm(token):
    """Confirm a password reset with token."""
    try:
        data = request.get_json()
        new_password = data.get('new_password')
        
        if not new_password:
            return jsonify({
                'message': 'New password is required!',
                'success': False
            }), 400
        
        # Check if token exists and is valid
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(reset_token=token).first()
        
        if not user or not user.reset_token_expires_at or user.reset_token_expires_at < datetime.utcnow():
            db_session.close()
            return jsonify({
                'message': 'Invalid or expired reset token!',
                'success': False
            }), 400
        
        # Update password
        password_hash = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        user.password_hash = password_hash
        
        # Clear reset token
        user.reset_token = None
        user.reset_token_expires_at = None
        
        db_session.commit()
        db_session.close()
        
        return jsonify({
            'message': 'Password has been reset successfully!',
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error confirming password reset: {str(e)}")
        return jsonify({
            'message': 'Password reset failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/verify-email/<token>', methods=['GET'])
def verify_email(token):
    """Verify user email with token."""
    try:
        # Check if token exists and is valid
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(verification_token=token).first()
        
        if not user:
            db_session.close()
            return jsonify({
                'message': 'Invalid verification token!',
                'success': False
            }), 400
        
        # Update email verification status
        user.email_verified = True
        user.verification_token = None
        
        db_session.commit()
        db_session.close()
        
        # Redirect to frontend
        return redirect('/email-verified')
        
    except Exception as e:
        logger.error(f"Error verifying email: {str(e)}")
        return jsonify({
            'message': 'Email verification failed due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/profile', methods=['GET'])
@token_required
def get_profile(current_user):
    """Get user profile."""
    try:
        user_info = {
            'id': current_user.id,
            'username': current_user.username,
            'email': current_user.email,
            'first_name': current_user.first_name,
            'last_name': current_user.last_name,
            'is_admin': current_user.is_admin,
            'email_verified': current_user.email_verified,
            'twofa_enabled': current_user.twofa_enabled,
            'has_subscription': current_user.has_subscription,
            'created_at': current_user.created_at.isoformat() if current_user.created_at else None,
            'last_login': current_user.last_login.isoformat() if current_user.last_login else None
        }
        
        return jsonify({
            'user': user_info,
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting user profile: {str(e)}")
        return jsonify({
            'message': 'Failed to get user profile due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/profile', methods=['PUT'])
@token_required
def update_profile(current_user):
    """Update user profile."""
    try:
        data = request.get_json()
        
        # Fields that are allowed to be updated
        allowed_fields = ['first_name', 'last_name', 'username']
        
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(id=current_user.id).first()
        
        # Check if username is being changed and if it's already taken
        if 'username' in data and data['username'] != user.username:
            existing_user = db_session.query(database.User).filter_by(username=data['username']).first()
            if existing_user:
                db_session.close()
                return jsonify({
                    'message': 'Username already taken!',
                    'success': False
                }), 409
        
        # Update fields
        for field in allowed_fields:
            if field in data:
                setattr(user, field, data[field])
        
        db_session.commit()
        
        # Get updated user info
        user_info = {
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_admin': user.is_admin,
            'email_verified': user.email_verified,
            'twofa_enabled': user.twofa_enabled,
            'has_subscription': user.has_subscription
        }
        db_session.close()
        
        return jsonify({
            'message': 'Profile updated successfully!',
            'user': user_info,
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error updating user profile: {str(e)}")
        return jsonify({
            'message': 'Failed to update profile due to an internal error!',
            'success': False
        }), 500

@auth_bp.route('/change-password', methods=['POST'])
@token_required
def change_password(current_user):
    """Change user password."""
    try:
        data = request.get_json()
        current_password = data.get('current_password')
        new_password = data.get('new_password')
        
        if not all([current_password, new_password]):
            return jsonify({
                'message': 'Current password and new password are required!',
                'success': False
            }), 400
        
        # Verify current password
        db_session = database.get_session()
        user = db_session.query(database.User).filter_by(id=current_user.id).first()
        
        if not bcrypt.checkpw(current_password.encode('utf-8'), user.password_hash.encode('utf-8')):
            db_session.close()
            return jsonify({
                'message': 'Current password is incorrect!',
                'success': False
            }), 401
        
        # Update password
        password_hash = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        user.password_hash = password_hash
        
        db_session.commit()
        db_session.close()
        
        return jsonify({
            'message': 'Password changed successfully!',
            'success': True
        }), 200
        
    except Exception as e:
        logger.error(f"Error changing password: {str(e)}")
        return jsonify({
            'message': 'Failed to change password due to an internal error!',
            'success': False
        }), 500

# OAuth routes
@auth_bp.route('/oauth/<provider>/login')
def oauth_login(provider):
    """Redirect to OAuth provider login."""
    if provider not in ['google', 'apple', 'github', 'facebook']:
        return jsonify({
            'message': f'Provider {provider} not supported!',
            'success': False
        }), 400
    
    # TODO: Implement OAuth provider specific logic
    # For now, just return a message
    return jsonify({
        'message': f'OAuth login with {provider} is not yet implemented.',
        'success': False
    }), 501

@auth_bp.route('/oauth/<provider>/callback')
def oauth_callback(provider):
    """Handle OAuth callback."""
    if provider not in ['google', 'apple', 'github', 'facebook']:
        return jsonify({
            'message': f'Provider {provider} not supported!',
            'success': False
        }), 400
    
    # TODO: Implement OAuth provider specific logic
    # For now, just return a message
    return jsonify({
        'message': f'OAuth callback for {provider} is not yet implemented.',
        'success': False
    }), 501

def register_blueprint(app):
    """Register the auth blueprint with the Flask app."""
    app.register_blueprint(auth_bp)
    logger.info("Registered Auth API blueprint")