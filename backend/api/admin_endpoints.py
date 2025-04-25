from flask import Blueprint, request, jsonify
import logging
import os
import bcrypt
import jwt
from datetime import datetime, timedelta
from functools import wraps

# Import database functions
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from database import (User, get_session)

# Set up logging
logger = logging.getLogger(__name__)

# Create blueprint
admin_bp = Blueprint('admin', __name__)

# JWT configuration
JWT_SECRET = os.environ.get('JWT_SECRET', 'dev_secret_key')  # Use env var in production
JWT_EXPIRATION = 24  # hours

# We'll implement these functions directly in this module
def create_user(username, email, password_hash, first_name=None, last_name=None, is_admin=False):
    """Create a new user."""
    session = get_session()
    try:
        user = User(
            username=username,
            email=email,
            password_hash=password_hash,
            first_name=first_name,
            last_name=last_name,
            is_admin=is_admin
        )
        session.add(user)
        session.commit()
        user_id = user.id
        logger.info(f"Successfully created user '{username}' with ID: {user_id}")
        return user_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error creating user: {str(e)}")
        raise
    finally:
        session.close()

def get_user_by_username(username):
    """Get user by username."""
    session = get_session()
    try:
        user = session.query(User).filter(User.username == username).first()
        if not user:
            logger.warning(f"User not found: {username}")
            return None
            
        # Ensure password_hash is properly included
        user_dict = user.to_dict()
        if not user_dict.get('password_hash') and user.password_hash:
            user_dict['password_hash'] = user.password_hash
            
        return user_dict
    except Exception as e:
        logger.error(f"Error getting user by username: {str(e)}")
        return None
    finally:
        session.close()

def get_user_by_email(email):
    """Get user by email."""
    session = get_session()
    try:
        user = session.query(User).filter(User.email == email).first()
        if not user:
            logger.warning(f"User with email not found: {email}")
            return None
            
        # Ensure password_hash is properly included
        user_dict = user.to_dict()
        if not user_dict.get('password_hash') and user.password_hash:
            user_dict['password_hash'] = user.password_hash
            
        return user_dict
    except Exception as e:
        logger.error(f"Error getting user by email: {str(e)}")
        return None
    finally:
        session.close()

def get_user_by_id(user_id):
    """Get user by ID."""
    session = get_session()
    try:
        user = session.query(User).filter(User.id == user_id).first()
        if not user:
            logger.warning(f"User with ID not found: {user_id}")
            return None
            
        # Ensure password_hash is properly included
        user_dict = user.to_dict()
        if not user_dict.get('password_hash') and user.password_hash:
            user_dict['password_hash'] = user.password_hash
            
        return user_dict
    except Exception as e:
        logger.error(f"Error getting user by ID: {str(e)}")
        return None
    finally:
        session.close()

def update_user_login(user_id):
    """Update user's last login time."""
    session = get_session()
    try:
        user = session.query(User).filter(User.id == user_id).first()
        if not user:
            return False
            
        user.last_login = datetime.utcnow()
        session.commit()
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating user login: {str(e)}")
        return False
    finally:
        session.close()

def get_all_users():
    """Get all users."""
    session = get_session()
    try:
        users = session.query(User).all()
        result = []
        
        for user in users:
            user_dict = user.to_dict()
            # Ensure password_hash is properly included
            if not user_dict.get('password_hash') and user.password_hash:
                user_dict['password_hash'] = user.password_hash
            result.append(user_dict)
            
        return result
    except Exception as e:
        logger.error(f"Error getting all users: {str(e)}")
        return []
    finally:
        session.close()

def update_user(user_id, username=None, email=None, password_hash=None, 
                first_name=None, last_name=None, is_admin=None, is_active=None):
    """Update user information."""
    session = get_session()
    try:
        user = session.query(User).filter(User.id == user_id).first()
        if not user:
            return False
            
        # Update fields if provided
        if username is not None:
            user.username = username
        if email is not None:
            user.email = email
        if password_hash is not None:
            user.password_hash = password_hash
        if first_name is not None:
            user.first_name = first_name
        if last_name is not None:
            user.last_name = last_name
        if is_admin is not None:
            user.is_admin = is_admin
        if is_active is not None:
            user.is_active = is_active
            
        session.commit()
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating user: {str(e)}")
        return False
    finally:
        session.close()

def delete_user(user_id):
    """Delete a user."""
    session = get_session()
    try:
        user = session.query(User).filter(User.id == user_id).first()
        if not user:
            return False
            
        session.delete(user)
        session.commit()
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error deleting user: {str(e)}")
        return False
    finally:
        session.close()

# Set up logging
logger = logging.getLogger(__name__)

# Create blueprint
admin_bp = Blueprint('admin', __name__)

# JWT configuration
JWT_SECRET = os.environ.get('JWT_SECRET', 'dev_secret_key')  # Use env var in production
JWT_EXPIRATION = 24  # hours

# Authentication decorator
def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        token = None
        auth_header = request.headers.get('Authorization')
        
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]
            
        if not token:
            return jsonify({'error': 'Authentication required'}), 401
            
        try:
            payload = jwt.decode(token, JWT_SECRET, algorithms=['HS256'])
            user_id = payload['sub']
            is_admin = payload.get('admin', False)
            
            if not is_admin:
                return jsonify({'error': 'Admin privileges required'}), 403
                
            # Add user info to request for use in endpoint functions
            request.user = {'id': user_id, 'is_admin': is_admin}
            
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token expired'}), 401
            
        except jwt.InvalidTokenError:
            return jsonify({'error': 'Invalid token'}), 401
            
        return f(*args, **kwargs)
    
    return decorated_function

# Login endpoint
@admin_bp.route('/login', methods=['POST'])
def login():
    """Login for administrators"""
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        if not username or not password:
            return jsonify({'error': 'Username and password required'}), 400
            
        # Get user from database
        user = get_user_by_username(username)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
            
        if not user['is_admin']:
            return jsonify({'error': 'Admin privileges required'}), 403
            
        # Verify password
        try:
            password_bytes = password.encode('utf-8')
            
            # Check if there's a password_hash in the user record
            if not user.get('password_hash'):
                logger.error(f"No password_hash found for user: {username}")
                return jsonify({'error': 'Invalid user data'}), 500
                
            stored_hash = user['password_hash'].encode('utf-8')
            
            if not bcrypt.checkpw(password_bytes, stored_hash):
                return jsonify({'error': 'Invalid password'}), 401
                
        except Exception as hash_error:
            logger.error(f"Password verification error: {str(hash_error)}")
            return jsonify({'error': 'Authentication error'}), 500
            
        # Update last login time
        update_user_login(user['id'])
        
        # Generate JWT token
        expiration = datetime.utcnow() + timedelta(hours=JWT_EXPIRATION)
        token_payload = {
            'sub': user['id'],
            'username': user['username'],
            'admin': user['is_admin'],
            'exp': expiration
        }
        
        token = jwt.encode(token_payload, JWT_SECRET, algorithm='HS256')
        
        return jsonify({
            'token': token,
            'expires': expiration.isoformat(),
            'user': {
                'id': user['id'],
                'username': user['username'],
                'email': user['email'],
                'first_name': user['first_name'],
                'last_name': user['last_name'],
                'is_admin': user['is_admin']
            }
        })
        
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        return jsonify({'error': 'Login failed: ' + str(e)}), 500

# User management endpoints
@admin_bp.route('/users', methods=['GET'])
@admin_required
def get_users():
    """Get all users"""
    try:
        users = get_all_users()
        # Remove password hashes from response
        for user in users:
            if 'password_hash' in user:
                del user['password_hash']
                
        return jsonify({'users': users})
        
    except Exception as e:
        logger.error(f"Get users error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/users/<int:user_id>', methods=['GET'])
@admin_required
def get_user(user_id):
    """Get a specific user"""
    try:
        user = get_user_by_id(user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
            
        # Remove password hash from response
        if 'password_hash' in user:
            del user['password_hash']
            
        return jsonify({'user': user})
        
    except Exception as e:
        logger.error(f"Get user error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/users', methods=['POST'])
@admin_required
def create_new_user():
    """Create a new user"""
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['username', 'email', 'password']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Field {field} is required'}), 400
                
        # Check if username or email already exists
        existing_user = get_user_by_username(data['username'])
        if existing_user:
            return jsonify({'error': 'Username already exists'}), 400
            
        existing_email = get_user_by_email(data['email'])
        if existing_email:
            return jsonify({'error': 'Email already exists'}), 400
            
        # Hash password
        password_bytes = data['password'].encode('utf-8')
        salt = bcrypt.gensalt()
        password_hash = bcrypt.hashpw(password_bytes, salt).decode('utf-8')
        
        # Create user
        user_id = create_user(
            username=data['username'],
            email=data['email'],
            password_hash=password_hash,
            first_name=data.get('first_name'),
            last_name=data.get('last_name'),
            is_admin=data.get('is_admin', False)
        )
        
        return jsonify({
            'success': True,
            'user_id': user_id,
            'message': f"User {data['username']} created successfully"
        }), 201
        
    except Exception as e:
        logger.error(f"Create user error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/users/<int:user_id>', methods=['PUT'])
@admin_required
def update_existing_user(user_id):
    """Update an existing user"""
    try:
        data = request.json
        
        # Check if user exists
        existing_user = get_user_by_id(user_id)
        if not existing_user:
            return jsonify({'error': 'User not found'}), 404
            
        # Check if username or email is already taken by another user
        if 'username' in data and data['username'] != existing_user['username']:
            username_check = get_user_by_username(data['username'])
            if username_check and username_check['id'] != user_id:
                return jsonify({'error': 'Username already exists'}), 400
                
        if 'email' in data and data['email'] != existing_user['email']:
            email_check = get_user_by_email(data['email'])
            if email_check and email_check['id'] != user_id:
                return jsonify({'error': 'Email already exists'}), 400
                
        # Hash new password if provided
        password_hash = None
        if 'password' in data and data['password']:
            password_bytes = data['password'].encode('utf-8')
            salt = bcrypt.gensalt()
            password_hash = bcrypt.hashpw(password_bytes, salt).decode('utf-8')
            
        # Update user
        success = update_user(
            user_id=user_id,
            username=data.get('username'),
            email=data.get('email'),
            password_hash=password_hash,
            first_name=data.get('first_name'),
            last_name=data.get('last_name'),
            is_admin=data.get('is_admin'),
            is_active=data.get('is_active')
        )
        
        if success:
            return jsonify({
                'success': True,
                'message': f"User ID {user_id} updated successfully"
            })
        else:
            return jsonify({'error': 'User update failed'}), 500
            
    except Exception as e:
        logger.error(f"Update user error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@admin_required
def delete_existing_user(user_id):
    """Delete a user"""
    try:
        # Check if user exists
        existing_user = get_user_by_id(user_id)
        if not existing_user:
            return jsonify({'error': 'User not found'}), 404
            
        # Delete user
        success = delete_user(user_id)
        
        if success:
            return jsonify({
                'success': True,
                'message': f"User ID {user_id} deleted successfully"
            })
        else:
            return jsonify({'error': 'User deletion failed'}), 500
            
    except Exception as e:
        logger.error(f"Delete user error: {str(e)}")
        return jsonify({'error': str(e)}), 500

# System statistics endpoints
@admin_bp.route('/stats', methods=['GET'])
@admin_required
def get_system_stats():
    """Get system statistics"""
    try:
        from database import get_session
        from sqlalchemy import func, text
        from database import AudioFile, ProcessedAudio, NoiseComponent, SpatialAudio, Speaker
        
        session = get_session()
        
        # Get file counts
        total_files = session.query(func.count(AudioFile.id)).scalar()
        processed_files = session.query(func.count(ProcessedAudio.id)).scalar()
        
        # Get feature usage
        noise_components = session.query(func.count(NoiseComponent.id)).scalar()
        spatial_audio = session.query(func.count(SpatialAudio.id)).scalar()
        speakers = session.query(func.count(Speaker.id)).scalar()
        
        # Get disk usage (this would need to be implemented based on your storage)
        # For a simple estimate, you could use file counts * average file size
        
        # Get database size 
        # This is PostgreSQL specific - adjust if using a different database
        from sqlalchemy import text
        db_size_query = text("SELECT pg_database_size(current_database());")
        db_size_bytes = session.execute(db_size_query).scalar()
        db_size_mb = db_size_bytes / (1024 * 1024) if db_size_bytes else 0
        
        session.close()
        
        return jsonify({
            'file_stats': {
                'total_files': total_files,
                'processed_files': processed_files,
            },
            'feature_usage': {
                'noise_components': noise_components,
                'spatial_audio': spatial_audio,
                'speakers': speakers,
            },
            'system_stats': {
                'database_size_mb': round(db_size_mb, 2),
            }
        })
        
    except Exception as e:
        logger.error(f"Get stats error: {str(e)}")
        return jsonify({'error': str(e)}), 500

# Register default admin user
def register_default_admin():
    """Register a default admin user if no users exist"""
    try:
        users = get_all_users()
        
        if not users:
            # Create default admin user
            password_bytes = b'admin123'  # Default password, should be changed immediately
            salt = bcrypt.gensalt()
            password_hash = bcrypt.hashpw(password_bytes, salt).decode('utf-8')
            
            create_user(
                username='admin',
                email='admin@example.com',
                password_hash=password_hash,
                first_name='Admin',
                last_name='User',
                is_admin=True
            )
            
            logger.info("Created default admin user")
            
    except Exception as e:
        logger.error(f"Error creating default admin: {str(e)}")