"""
QASIA - Quantum Audio & Security Intelligence AI
Authentication Backend
Handles user authentication, API key management, and security administration
"""

from flask import Flask, request, jsonify, g
from flask_cors import CORS
import logging
from security_manager import security_manager, require_auth, optional_auth, validate_request_data
import hashlib
import secrets
from datetime import datetime

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# In-memory user database (in production, use proper database)
users_db = {}

def hash_password(password: str) -> str:
    """Hash a password using SHA-256"""
    return hashlib.sha256(password.encode()).hexdigest()

@app.route('/api/auth/register', methods=['POST'])
@validate_request_data({'username': str, 'password': str})
def register():
    """Register a new user"""
    try:
        data = g.validated_data
        username = data['username']
        password = data['password']
        
        if username in users_db:
            return jsonify({'error': 'Username already exists'}), 400
        
        # Hash password and store user
        users_db[username] = {
            'password_hash': hash_password(password),
            'created_at': datetime.utcnow().isoformat(),
            'permissions': ['read', 'write'],  # Default permissions
            'user_id': secrets.token_hex(16)
        }
        
        user_id = users_db[username]['user_id']
        
        # Generate JWT token and API key
        jwt_token = security_manager.generate_jwt_token(user_id, users_db[username]['permissions'])
        api_key = security_manager.generate_api_key(user_id, f"API key for {username}", users_db[username]['permissions'])
        
        security_manager.log_security_event(
            'USER_REGISTERED',
            {'username': username, 'user_id': user_id},
            'INFO'
        )
        
        return jsonify({
            'success': True,
            'user_id': user_id,
            'jwt_token': jwt_token,
            'api_key': api_key,
            'message': 'User registered successfully'
        }), 201
        
    except Exception as e:
        logger.error(f"Registration error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/login', methods=['POST'])
@validate_request_data({'username': str, 'password': str})
def login():
    """Login and get JWT token"""
    try:
        data = g.validated_data
        username = data['username']
        password = data['password']
        
        if username not in users_db:
            security_manager.log_security_event(
                'LOGIN_FAILED',
                {'username': username, 'reason': 'user_not_found'},
                'WARNING'
            )
            return jsonify({'error': 'Invalid credentials'}), 401
        
        user = users_db[username]
        
        if user['password_hash'] != hash_password(password):
            security_manager.log_security_event(
                'LOGIN_FAILED',
                {'username': username, 'reason': 'invalid_password'},
                'WARNING'
            )
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Generate JWT token
        jwt_token = security_manager.generate_jwt_token(user['user_id'], user['permissions'])
        
        security_manager.log_security_event(
            'USER_LOGIN',
            {'username': username, 'user_id': user['user_id']},
            'INFO'
        )
        
        return jsonify({
            'success': True,
            'jwt_token': jwt_token,
            'user_id': user['user_id'],
            'permissions': user['permissions']
        }), 200
        
    except Exception as e:
        logger.error(f"Login error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/validate', methods=['GET'])
@require_auth()
def validate_token():
    """Validate current authentication"""
    return jsonify({
        'valid': True,
        'user_id': g.user_id,
        'auth_method': g.auth_method
    }), 200

@app.route('/api/auth/api-key/generate', methods=['POST'])
@require_auth(['admin'])
def generate_api_key():
    """Generate a new API key (admin only)"""
    try:
        data = request.get_json() or {}
        description = data.get('description', 'Generated API key')
        permissions = data.get('permissions', ['read'])
        
        api_key = security_manager.generate_api_key(
            g.user_id,
            description,
            permissions
        )
        
        return jsonify({
            'success': True,
            'api_key': api_key,
            'description': description,
            'permissions': permissions
        }), 201
        
    except Exception as e:
        logger.error(f"API key generation error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/api-key/list', methods=['GET'])
@require_auth(['admin'])
def list_api_keys():
    """List all API keys (admin only)"""
    try:
        keys_info = []
        for key, data in security_manager.api_keys.items():
            keys_info.append({
                'key_prefix': key[:16] + '...',
                'user_id': data['user_id'],
                'description': data['description'],
                'permissions': data['permissions'],
                'created_at': data['created_at'],
                'last_used': data['last_used'],
                'usage_count': data['usage_count']
            })
        
        return jsonify({
            'total_keys': len(keys_info),
            'keys': keys_info
        }), 200
        
    except Exception as e:
        logger.error(f"List API keys error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/security/whitelist', methods=['POST'])
@require_auth(['admin'])
def whitelist_ip():
    """Add IP to whitelist (admin only)"""
    try:
        data = request.get_json()
        ip = data.get('ip')
        
        if not ip:
            return jsonify({'error': 'IP address required'}), 400
        
        security_manager.whitelist_ip(ip)
        
        return jsonify({
            'success': True,
            'message': f'IP {ip} whitelisted'
        }), 200
        
    except Exception as e:
        logger.error(f"Whitelist error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/security/audit-log', methods=['GET'])
@require_auth(['admin'])
def get_audit_log():
    """Get security audit log (admin only)"""
    try:
        limit = int(request.args.get('limit', 100))
        severity = request.args.get('severity', None)
        
        logs = security_manager.audit_log[-limit:]
        
        if severity:
            logs = [log for log in logs if log['severity'] == severity]
        
        return jsonify({
            'total_events': len(logs),
            'events': logs
        }), 200
        
    except Exception as e:
        logger.error(f"Audit log error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/security/status', methods=['GET'])
@optional_auth
def security_status():
    """Get security system status"""
    try:
        status = {
            'authenticated': getattr(g, 'authenticated', False),
            'rate_limiting_enabled': True,
            'intrusion_detection_enabled': True,
            'total_api_keys': len(security_manager.api_keys),
            'whitelisted_ips': len(security_manager.whitelisted_ips),
            'banned_ips': len(security_manager.banned_ips),
            'active_rate_limits': len(security_manager.rate_limit_data),
            'jwt_algorithm': 'HS256',
            'jwt_expiration_hours': 24
        }
        
        if getattr(g, 'authenticated', False):
            status['user_id'] = g.user_id
            status['auth_method'] = g.auth_method
        
        return jsonify(status), 200
        
    except Exception as e:
        logger.error(f"Security status error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/security/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'QASIA Authentication Service',
        'timestamp': datetime.utcnow().isoformat()
    }), 200

if __name__ == '__main__':
    logger.info("Starting QASIA Authentication Backend")
    logger.info("Security features: JWT tokens, API keys, rate limiting, intrusion detection")
    logger.info("Creating default admin user...")
    
    # Create default admin user
    admin_password = secrets.token_hex(16)
    users_db['admin'] = {
        'password_hash': hash_password(admin_password),
        'created_at': datetime.utcnow().isoformat(),
        'permissions': ['read', 'write', 'admin'],
        'user_id': 'admin-' + secrets.token_hex(8)
    }
    
    # Generate admin API key
    admin_api_key = security_manager.generate_api_key(
        users_db['admin']['user_id'],
        'Default admin API key',
        ['read', 'write', 'admin']
    )
    
    logger.info("=" * 60)
    logger.info("DEFAULT ADMIN CREDENTIALS (SAVE THESE SECURELY):")
    logger.info(f"Username: admin")
    logger.info(f"Password: {admin_password}")
    logger.info(f"API Key: {admin_api_key}")
    logger.info("=" * 60)
    logger.warning("CHANGE THE DEFAULT PASSWORD IMMEDIATELY IN PRODUCTION!")
    logger.info("=" * 60)
    
    app.run(host='0.0.0.0', port=5015, debug=False)
