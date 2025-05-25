"""
Session Management API for Quantum Security Platform
Maintains active security states across page navigation
"""

import uuid
import json
import logging
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify, session
from database import get_db_connection
import psycopg2.extras

logger = logging.getLogger(__name__)

session_bp = Blueprint('session_manager', __name__, url_prefix='/api/session')

def get_or_create_session():
    """Get existing session or create new one"""
    session_id = session.get('security_session_id')
    
    if not session_id:
        session_id = str(uuid.uuid4())
        session['security_session_id'] = session_id
    
    conn = get_db_connection()
    cur = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
    
    try:
        # Check if session exists
        cur.execute("""
            SELECT * FROM security_sessions 
            WHERE session_id = %s AND is_active = TRUE
        """, (session_id,))
        
        existing_session = cur.fetchone()
        
        if not existing_session:
            # Create new session
            user_agent = request.headers.get('User-Agent', '')
            cur.execute("""
                INSERT INTO security_sessions 
                (session_id, user_agent, monitoring_systems, threat_data)
                VALUES (%s, %s, %s, %s)
                RETURNING *
            """, (session_id, user_agent, '{}', '{}'))
            
            new_session = cur.fetchone()
            conn.commit()
            logger.info(f"Created new security session: {session_id}")
            return dict(new_session)
        else:
            # Update last activity
            cur.execute("""
                UPDATE security_sessions 
                SET last_activity = CURRENT_TIMESTAMP
                WHERE session_id = %s
            """, (session_id,))
            conn.commit()
            return dict(existing_session)
            
    except Exception as e:
        logger.error(f"Session management error: {e}")
        conn.rollback()
        return None
    finally:
        cur.close()
        conn.close()

@session_bp.route('/status', methods=['GET'])
def get_session_status():
    """Get current session status and active systems"""
    try:
        session_data = get_or_create_session()
        
        if not session_data:
            return jsonify({
                'success': False,
                'error': 'Failed to retrieve session'
            }), 500
        
        return jsonify({
            'success': True,
            'session_id': session_data['session_id'],
            'neutralization_active': session_data['neutralization_active'],
            'auracast_active': session_data['auracast_active'],
            'monitoring_systems': session_data['monitoring_systems'],
            'threat_data': session_data['threat_data'],
            'last_activity': session_data['last_activity'].isoformat() if session_data['last_activity'] else None
        })
        
    except Exception as e:
        logger.error(f"Error getting session status: {e}")
        return jsonify({
            'success': False,
            'error': 'Failed to get session status'
        }), 500

@session_bp.route('/update', methods=['POST'])
def update_session():
    """Update session with current security states"""
    try:
        data = request.get_json()
        session_data = get_or_create_session()
        
        if not session_data:
            return jsonify({
                'success': False,
                'error': 'Failed to retrieve session'
            }), 500
        
        session_id = session_data['session_id']
        
        conn = get_db_connection()
        cur = conn.cursor()
        
        # Build update query dynamically based on provided data
        update_fields = []
        update_values = []
        
        if 'neutralization_active' in data:
            update_fields.append('neutralization_active = %s')
            update_values.append(data['neutralization_active'])
        
        if 'auracast_active' in data:
            update_fields.append('auracast_active = %s')
            update_values.append(data['auracast_active'])
        
        if 'monitoring_systems' in data:
            update_fields.append('monitoring_systems = %s')
            update_values.append(json.dumps(data['monitoring_systems']))
        
        if 'threat_data' in data:
            update_fields.append('threat_data = %s')
            update_values.append(json.dumps(data['threat_data']))
        
        # Always update last activity
        update_fields.append('last_activity = CURRENT_TIMESTAMP')
        update_values.append(session_id)
        
        if update_fields:
            query = f"""
                UPDATE security_sessions 
                SET {', '.join(update_fields)}
                WHERE session_id = %s
            """
            
            cur.execute(query, update_values)
            conn.commit()
            
            logger.info(f"Updated session {session_id} with new security states")
        
        cur.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'message': 'Session updated successfully'
        })
        
    except Exception as e:
        logger.error(f"Error updating session: {e}")
        return jsonify({
            'success': False,
            'error': 'Failed to update session'
        }), 500

@session_bp.route('/restore', methods=['POST'])
def restore_session():
    """Restore active security systems from session"""
    try:
        session_data = get_or_create_session()
        
        if not session_data:
            return jsonify({
                'success': False,
                'error': 'Failed to retrieve session'
            }), 500
        
        # Return current session state for frontend to restore
        return jsonify({
            'success': True,
            'restore_data': {
                'neutralization_active': session_data['neutralization_active'],
                'auracast_active': session_data['auracast_active'],
                'monitoring_systems': session_data['monitoring_systems'],
                'threat_data': session_data['threat_data']
            }
        })
        
    except Exception as e:
        logger.error(f"Error restoring session: {e}")
        return jsonify({
            'success': False,
            'error': 'Failed to restore session'
        }), 500

@session_bp.route('/cleanup', methods=['POST'])
def cleanup_expired_sessions():
    """Clean up expired sessions (older than 24 hours)"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        # Mark sessions as inactive if no activity for 24 hours
        cur.execute("""
            UPDATE security_sessions 
            SET is_active = FALSE
            WHERE last_activity < %s AND is_active = TRUE
        """, (datetime.now() - timedelta(hours=24),))
        
        expired_count = cur.rowcount
        conn.commit()
        
        cur.close()
        conn.close()
        
        logger.info(f"Cleaned up {expired_count} expired sessions")
        
        return jsonify({
            'success': True,
            'cleaned_sessions': expired_count
        })
        
    except Exception as e:
        logger.error(f"Error cleaning up sessions: {e}")
        return jsonify({
            'success': False,
            'error': 'Failed to cleanup sessions'
        }), 500

logger.info("Session Manager API initialized - Persistent security states enabled")