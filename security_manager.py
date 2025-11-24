"""
QASIA - Quantum Audio & Security Intelligence AI
Comprehensive Security Manager
Handles authentication, authorization, rate limiting, and intrusion detection
Uses PostgreSQL database for secure hashed API key storage and security event logging
"""

import jwt
import hashlib
import secrets
import time
import logging
from datetime import datetime, timedelta
from functools import wraps
from flask import request, jsonify, g
from typing import Dict, List, Optional, Tuple
import json
import os
from collections import defaultdict
import threading
import re

logger = logging.getLogger(__name__)

# Import database manager for secure storage
try:
    from db_manager import DatabaseManager
    db = DatabaseManager()
    DB_AVAILABLE = True
    logger.info("SecurityManager: PostgreSQL database connected for secure storage")
except Exception as e:
    DB_AVAILABLE = False
    db = None
    logger.warning(f"SecurityManager: Database not available, using fallback: {e}")

# Security configuration
SECRET_KEY = os.getenv('QASIA_SECRET_KEY', secrets.token_hex(32))
JWT_ALGORITHM = 'HS256'
JWT_EXPIRATION_HOURS = 24
API_KEY_LENGTH = 64

# Rate limiting configuration
RATE_LIMIT_WINDOW = 60  # seconds
RATE_LIMIT_MAX_REQUESTS = 100  # requests per window
RATE_LIMIT_BAN_DURATION = 300  # seconds

def hash_api_key(api_key: str) -> str:
    """Hash an API key using SHA-256 with salt"""
    salt = "qasia_secure_salt_2024"
    return hashlib.sha256(f"{salt}{api_key}".encode()).hexdigest()

def get_key_preview(api_key: str) -> str:
    """Get a preview of the API key for display (first 8 chars...last 4 chars)"""
    if len(api_key) < 16:
        return api_key[:4] + "..."
    return f"{api_key[:8]}...{api_key[-4:]}"

class SecurityManager:
    """Comprehensive security manager for QASIA system"""
    
    def __init__(self):
        self.api_keys: Dict[str, Dict] = {}
        self.jwt_blacklist: set = set()
        self.rate_limit_data: Dict[str, List[float]] = defaultdict(list)
        self.banned_ips: Dict[str, float] = {}
        self.whitelisted_ips: set = set()
        self.audit_log: List[Dict] = []
        self.intrusion_attempts: Dict[str, int] = defaultdict(int)
        self.lock = threading.Lock()
        self.master_api_key: Optional[str] = None
        self._needs_migration = False
        
        # Load persistent data
        self._load_security_config()
        
        # Auto-generate master API key if none exists
        self._ensure_master_api_key()
        
        logger.info("Security Manager initialized")
        logger.info(f"JWT expiration: {JWT_EXPIRATION_HOURS} hours")
        logger.info(f"Rate limit: {RATE_LIMIT_MAX_REQUESTS} requests per {RATE_LIMIT_WINDOW}s")
    
    def _load_security_config(self):
        """Load security configuration from file"""
        try:
            if os.path.exists('security_config.json'):
                with open('security_config.json', 'r') as f:
                    config = json.load(f)
                    
                    # Load whitelisted IPs
                    self.whitelisted_ips = set(config.get('whitelisted_ips', []))
                    logger.info(f"Loaded {len(self.whitelisted_ips)} whitelisted IPs")
                    
                    # Check for legacy plaintext keys (migrate them)
                    if 'api_keys' in config:
                        # Legacy format - migrate to hashed
                        self.api_keys = config.get('api_keys', {})
                        self.master_api_key = config.get('master_api_key')
                        if self.master_api_key:
                            logger.info("Loaded legacy master API key (will be hashed on save)")
                        # Trigger migration save
                        self._needs_migration = True
                    elif 'api_keys_hashed' in config:
                        # New secure format - keys are stored in database
                        # We need to regenerate master key if not in memory
                        self.master_api_key = None
                        logger.info("Loaded hashed config (API keys stored securely in database)")
                        
                        # Try to load keys from database
                        if DB_AVAILABLE and db:
                            try:
                                db_keys = db.get_api_keys(active_only=True)
                                logger.info(f"Found {len(db_keys)} active API keys in database")
                            except Exception as e:
                                logger.warning(f"Could not load API keys from database: {e}")
                    else:
                        self.api_keys = {}
                        self.master_api_key = None
        except Exception as e:
            logger.warning(f"Could not load security config: {e}")
            self.api_keys = {}
            self.master_api_key = None
    
    def _save_security_config(self):
        """Save security configuration to file - ONLY non-sensitive data"""
        try:
            # SECURITY: Do NOT save plaintext API keys
            # Save only hashed key mappings and non-sensitive configuration
            safe_api_keys = {}
            for key, data in self.api_keys.items():
                safe_api_keys[hash_api_key(key)] = {
                    'key_preview': get_key_preview(key),
                    'user_id': data.get('user_id'),
                    'description': data.get('description'),
                    'permissions': data.get('permissions'),
                    'created_at': data.get('created_at'),
                    'key_id': data.get('key_id')
                }
            
            config = {
                'api_keys_hashed': safe_api_keys,
                'whitelisted_ips': list(self.whitelisted_ips),
                'master_api_key_preview': get_key_preview(self.master_api_key) if self.master_api_key else None,
                'master_api_key_hash': hash_api_key(self.master_api_key) if self.master_api_key else None
            }
            with open('security_config.json', 'w') as f:
                json.dump(config, f, indent=2)
        except Exception as e:
            logger.error(f"Could not save security config: {e}")
    
    def _ensure_master_api_key(self):
        """Auto-generate master API key if one doesn't exist"""
        if not self.master_api_key or not self.api_keys:
            # Generate new master key
            master_key = self.generate_api_key(
                user_id='qasia_admin',
                description='Auto-generated Master API Key',
                permissions=['read', 'write', 'admin']
            )
            
            self.master_api_key = master_key
            self._save_security_config()
            
            # Log to console for user retrieval
            print("\n" + "="*80)
            print("🔐 QASIA MASTER API KEY GENERATED")
            print("="*80)
            print(f"API Key: {master_key}")
            print("")
            print("IMPORTANT:")
            print("  • This key has been automatically generated and saved")
            print("  • Copy this key and save it securely")
            print("  • It will be used to authenticate protected endpoints")
            print("  • Stored in: security_config.json")
            print("  • Add to browser localStorage as 'api_key' or use X-API-Key header")
            print("="*80 + "\n")
            
            logger.warning(f"🔐 Master API key generated: {master_key[:16]}...{master_key[-8:]}")
        else:
            logger.info(f"Master API key exists: {self.master_api_key[:16]}...{self.master_api_key[-8:]}")
    
    def get_master_api_key(self) -> Optional[str]:
        """Get the master API key (admin access only)"""
        return self.master_api_key
    
    def generate_api_key(self, user_id: str, description: str = "", permissions: List[str] = None) -> str:
        """Generate a new API key with secure database storage"""
        api_key = secrets.token_hex(API_KEY_LENGTH // 2)
        key_hash = hash_api_key(api_key)
        key_preview = get_key_preview(api_key)
        key_id = secrets.token_hex(16)
        
        # Store in-memory for quick validation
        self.api_keys[api_key] = {
            'key_id': key_id,
            'user_id': user_id,
            'description': description,
            'permissions': permissions or ['read'],
            'created_at': datetime.utcnow().isoformat(),
            'last_used': None,
            'usage_count': 0
        }
        
        # Store hashed version in database for secure persistence
        if DB_AVAILABLE and db:
            try:
                db.insert_api_key({
                    'key_id': key_id,
                    'key_hash': key_hash,
                    'key_preview': key_preview,
                    'user_id': user_id,
                    'key_type': 'admin' if 'admin' in (permissions or []) else 'standard',
                    'permissions': permissions or ['read'],
                    'rate_limit_per_minute': 100 if 'admin' in (permissions or []) else 60,
                    'extra_data': {'description': description}
                })
                logger.info(f"API key stored securely in database for user: {user_id}")
            except Exception as e:
                logger.error(f"Failed to store API key in database: {e}")
        
        # Also save to file as backup (for migration period)
        self._save_security_config()
        logger.info(f"Generated API key for user: {user_id}")
        
        return api_key
    
    def validate_api_key(self, api_key: str) -> Tuple[bool, Optional[Dict]]:
        """Validate an API key and log the security event"""
        valid = False
        key_data = None
        
        # Check in-memory cache first
        if api_key in self.api_keys:
            key_data = self.api_keys[api_key]
            
            # Update usage statistics
            key_data['last_used'] = datetime.utcnow().isoformat()
            key_data['usage_count'] += 1
            
            valid = True
            
            # Update database usage count
            if DB_AVAILABLE and db and 'key_id' in key_data:
                try:
                    db.update_api_key_usage(key_data['key_id'])
                except Exception as e:
                    logger.error(f"Failed to update API key usage in database: {e}")
        
        # Log security event for API key validation
        self._log_security_event('api_key_validation', {
            'success': valid,
            'key_preview': get_key_preview(api_key) if valid else 'INVALID',
            'user_id': key_data.get('user_id') if key_data else None
        })
        
        return valid, key_data
    
    def _log_security_event(self, event_type: str, event_data: dict):
        """Log a security event to the database"""
        if not DB_AVAILABLE or not db:
            return
        
        try:
            ip_address = None
            endpoint = None
            method = None
            
            # Try to get request context info
            try:
                from flask import request
                if request:
                    ip_address = request.remote_addr
                    endpoint = request.path
                    method = request.method
            except:
                pass
            
            db.insert_security_event({
                'event_type': event_type,
                'api_key_preview': event_data.get('key_preview'),
                'user_id': event_data.get('user_id'),
                'ip_address': ip_address,
                'endpoint': endpoint,
                'method': method,
                'status_code': event_data.get('status_code'),
                'success': event_data.get('success', True),
                'error_message': event_data.get('error_message'),
                'extra_data': event_data
            })
        except Exception as e:
            logger.error(f"Failed to log security event: {e}")
    
    def generate_jwt_token(self, user_id: str, permissions: List[str] = None) -> str:
        """Generate a JWT token"""
        payload = {
            'user_id': user_id,
            'permissions': permissions or ['read'],
            'exp': datetime.utcnow() + timedelta(hours=JWT_EXPIRATION_HOURS),
            'iat': datetime.utcnow(),
            'jti': secrets.token_hex(16)
        }
        
        token = jwt.encode(payload, SECRET_KEY, algorithm=JWT_ALGORITHM)
        logger.info(f"Generated JWT token for user: {user_id}")
        
        return token
    
    def validate_jwt_token(self, token: str) -> Tuple[bool, Optional[Dict]]:
        """Validate a JWT token"""
        try:
            # Check if token is blacklisted
            if token in self.jwt_blacklist:
                return False, {'error': 'Token has been revoked'}
            
            # Decode and validate token
            payload = jwt.decode(token, SECRET_KEY, algorithms=[JWT_ALGORITHM])
            
            return True, payload
            
        except jwt.ExpiredSignatureError:
            return False, {'error': 'Token has expired'}
        except jwt.InvalidTokenError:
            return False, {'error': 'Invalid token'}
    
    def revoke_jwt_token(self, token: str):
        """Revoke a JWT token"""
        self.jwt_blacklist.add(token)
        logger.warning(f"JWT token revoked")
    
    def check_rate_limit(self, identifier: str) -> Tuple[bool, int]:
        """
        Check if request should be rate limited
        Returns (allowed, remaining_requests)
        """
        current_time = time.time()
        
        with self.lock:
            # Clean old requests outside the window
            self.rate_limit_data[identifier] = [
                req_time for req_time in self.rate_limit_data[identifier]
                if current_time - req_time < RATE_LIMIT_WINDOW
            ]
            
            # Check current request count
            request_count = len(self.rate_limit_data[identifier])
            
            if request_count >= RATE_LIMIT_MAX_REQUESTS:
                # Rate limit exceeded
                self.intrusion_attempts[identifier] += 1
                
                # Log rate limit violation
                self._log_security_event('rate_limit_exceeded', {
                    'success': False,
                    'ip_address': identifier.split(':')[0],
                    'request_count': request_count,
                    'intrusion_attempts': self.intrusion_attempts[identifier]
                })
                
                # Ban if too many intrusion attempts
                if self.intrusion_attempts[identifier] >= 5:
                    self.banned_ips[identifier] = current_time + RATE_LIMIT_BAN_DURATION
                    logger.critical(f"IP banned for {RATE_LIMIT_BAN_DURATION}s: {identifier}")
                    
                    # Log IP ban
                    self._log_security_event('ip_banned', {
                        'success': False,
                        'ip_address': identifier.split(':')[0],
                        'ban_duration': RATE_LIMIT_BAN_DURATION,
                        'error_message': 'Too many rate limit violations'
                    })
                
                return False, 0
            
            # Add current request
            self.rate_limit_data[identifier].append(current_time)
            remaining = RATE_LIMIT_MAX_REQUESTS - request_count - 1
            
            return True, remaining
    
    def is_ip_banned(self, ip: str) -> bool:
        """Check if an IP is banned"""
        if ip in self.banned_ips:
            if time.time() < self.banned_ips[ip]:
                return True
            else:
                # Ban expired
                del self.banned_ips[ip]
                if ip in self.intrusion_attempts:
                    del self.intrusion_attempts[ip]
        
        return False
    
    def whitelist_ip(self, ip: str):
        """Add IP to whitelist"""
        self.whitelisted_ips.add(ip)
        self._save_security_config()
        logger.info(f"IP whitelisted: {ip}")
    
    def is_ip_whitelisted(self, ip: str) -> bool:
        """Check if IP is whitelisted"""
        return ip in self.whitelisted_ips
    
    def log_security_event(self, event_type: str, details: Dict, severity: str = 'INFO'):
        """Log a security event"""
        event = {
            'timestamp': datetime.utcnow().isoformat(),
            'type': event_type,
            'severity': severity,
            'details': details
        }
        
        self.audit_log.append(event)
        
        # Keep only last 10000 events in memory
        if len(self.audit_log) > 10000:
            self.audit_log = self.audit_log[-10000:]
        
        # Log to file
        log_level = getattr(logging, severity, logging.INFO)
        logger.log(log_level, f"Security Event [{event_type}]: {json.dumps(details)}")
    
    def get_client_identifier(self, req) -> str:
        """Get unique identifier for client (IP + User-Agent hash)"""
        ip = req.remote_addr or 'unknown'
        user_agent = req.headers.get('User-Agent', '')
        identifier = f"{ip}:{hashlib.md5(user_agent.encode()).hexdigest()[:8]}"
        return identifier
    
    def validate_input_safe(self, data: any, max_length: int = 10000, field_name: str = "input") -> None:
        """
        Validate user input to prevent injection attacks.
        REJECTS unsafe input instead of mutating it.
        Raises ValueError if input is unsafe.
        """
        if isinstance(data, str):
            # Limit string length
            if len(data) > max_length:
                raise ValueError(f"{field_name} exceeds maximum length of {max_length}")
            
            # Check for SQL injection patterns
            sql_patterns = [
                r'(\bUNION\b|\bSELECT\b|\bINSERT\b|\bUPDATE\b|\bDELETE\b|\bDROP\b)',
                r'(--|#|/\*|\*/)',
                r'(\bOR\b\s+\d+\s*=\s*\d+)',
            ]
            for pattern in sql_patterns:
                if re.search(pattern, data, re.IGNORECASE):
                    raise ValueError(f"{field_name} contains potential SQL injection pattern")
            
            # Check for command injection patterns
            cmd_patterns = [r'[;&|`$]', r'\$\(', r'`.*`']
            for pattern in cmd_patterns:
                if re.search(pattern, data):
                    raise ValueError(f"{field_name} contains potential command injection pattern")
            
            # Check for XSS patterns
            xss_patterns = [r'<script', r'javascript:', r'onerror=', r'onload=']
            for pattern in xss_patterns:
                if re.search(pattern, data, re.IGNORECASE):
                    raise ValueError(f"{field_name} contains potential XSS pattern")
        
        elif isinstance(data, dict):
            for k, v in data.items():
                self.validate_input_safe(v, max_length, f"{field_name}.{k}")
        
        elif isinstance(data, list):
            for i, item in enumerate(data):
                self.validate_input_safe(item, max_length, f"{field_name}[{i}]")

# Global security manager instance
security_manager = SecurityManager()

# Decorator for requiring authentication
def require_auth(permissions: List[str] = None):
    """Decorator to require authentication for an endpoint"""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            client_id = security_manager.get_client_identifier(request)
            
            # Check if IP is banned
            if security_manager.is_ip_banned(request.remote_addr):
                security_manager.log_security_event(
                    'BANNED_IP_ACCESS_ATTEMPT',
                    {'ip': request.remote_addr, 'endpoint': request.endpoint},
                    'WARNING'
                )
                return jsonify({'error': 'Access forbidden - IP banned'}), 403
            
            # Check rate limit (skip for whitelisted IPs)
            if not security_manager.is_ip_whitelisted(request.remote_addr):
                allowed, remaining = security_manager.check_rate_limit(client_id)
                if not allowed:
                    security_manager.log_security_event(
                        'RATE_LIMIT_EXCEEDED',
                        {'client': client_id, 'endpoint': request.endpoint},
                        'WARNING'
                    )
                    return jsonify({'error': 'Rate limit exceeded'}), 429
            
            # Check for API key in headers
            api_key = request.headers.get('X-API-Key')
            if api_key:
                valid, key_data = security_manager.validate_api_key(api_key)
                if valid:
                    # Check permissions
                    if permissions and not any(p in key_data['permissions'] for p in permissions):
                        security_manager.log_security_event(
                            'INSUFFICIENT_PERMISSIONS',
                            {'user_id': key_data['user_id'], 'required': permissions, 'has': key_data['permissions']},
                            'WARNING'
                        )
                        return jsonify({'error': 'Insufficient permissions'}), 403
                    
                    # Use flask.g for request-scoped data
                    g.user_id = key_data['user_id']
                    g.auth_method = 'api_key'
                    g.permissions = key_data['permissions']
                    return f(*args, **kwargs)
            
            # Check for JWT token in headers
            auth_header = request.headers.get('Authorization')
            if auth_header and auth_header.startswith('Bearer '):
                token = auth_header.split(' ')[1]
                valid, payload = security_manager.validate_jwt_token(token)
                
                if valid:
                    # Check permissions
                    if permissions and not any(p in payload['permissions'] for p in permissions):
                        security_manager.log_security_event(
                            'INSUFFICIENT_PERMISSIONS',
                            {'user_id': payload['user_id'], 'required': permissions, 'has': payload['permissions']},
                            'WARNING'
                        )
                        return jsonify({'error': 'Insufficient permissions'}), 403
                    
                    # Use flask.g for request-scoped data
                    g.user_id = payload['user_id']
                    g.auth_method = 'jwt'
                    g.permissions = payload['permissions']
                    return f(*args, **kwargs)
            
            # No valid authentication
            security_manager.log_security_event(
                'UNAUTHORIZED_ACCESS_ATTEMPT',
                {'client': client_id, 'endpoint': request.endpoint},
                'WARNING'
            )
            return jsonify({'error': 'Authentication required'}), 401
        
        return decorated_function
    return decorator

# Decorator for optional authentication (allows both authenticated and anonymous access)
def optional_auth(f):
    """Decorator for endpoints that work with or without authentication"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        client_id = security_manager.get_client_identifier(request)
        
        # Check if IP is banned
        if security_manager.is_ip_banned(request.remote_addr):
            return jsonify({'error': 'Access forbidden - IP banned'}), 403
        
        # Check rate limit
        if not security_manager.is_ip_whitelisted(request.remote_addr):
            allowed, remaining = security_manager.check_rate_limit(client_id)
            if not allowed:
                return jsonify({'error': 'Rate limit exceeded'}), 429
        
        # Try to authenticate if credentials provided
        api_key = request.headers.get('X-API-Key')
        if api_key:
            valid, key_data = security_manager.validate_api_key(api_key)
            if valid:
                # Use flask.g for request-scoped data
                g.user_id = key_data['user_id']
                g.auth_method = 'api_key'
                g.authenticated = True
                g.permissions = key_data['permissions']
                return f(*args, **kwargs)
        
        auth_header = request.headers.get('Authorization')
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]
            valid, payload = security_manager.validate_jwt_token(token)
            if valid:
                # Use flask.g for request-scoped data
                g.user_id = payload['user_id']
                g.auth_method = 'jwt'
                g.authenticated = True
                g.permissions = payload['permissions']
                return f(*args, **kwargs)
        
        # No authentication, but allow access
        g.user_id = None
        g.auth_method = None
        g.authenticated = False
        g.permissions = []
        return f(*args, **kwargs)
    
    return decorated_function

def validate_request_data(schema: Dict):
    """Decorator to validate request data and store in flask.g"""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            try:
                data = request.get_json() if request.is_json else {}
                
                # Validate input for security threats (rejects instead of mutating)
                security_manager.validate_input_safe(data, field_name="request_body")
                
                # Validate against schema
                for field, field_type in schema.items():
                    if field not in data:
                        return jsonify({'error': f'Missing required field: {field}'}), 400
                    
                    if not isinstance(data[field], field_type):
                        return jsonify({'error': f'Invalid type for field {field}'}), 400
                
                # Store validated data in flask.g instead of request
                g.validated_data = data
                return f(*args, **kwargs)
                
            except ValueError as e:
                security_manager.log_security_event(
                    'VALIDATION_FAILED',
                    {'error': str(e), 'endpoint': request.endpoint},
                    'WARNING'
                )
                return jsonify({'error': str(e)}), 400
            except Exception as e:
                logger.error(f"Request validation error: {e}")
                return jsonify({'error': 'Invalid request data'}), 400
        
        return decorated_function
    return decorator
