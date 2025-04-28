import os
import json
import time
import uuid
import logging
import datetime
from flask import Blueprint, request, jsonify, g
from werkzeug.security import check_password_hash
import jwt

from database import get_db, get_session, UserSubscription, SubscriptionPlan, User

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create the subscription blueprint
subscription_bp = Blueprint('subscription', __name__)

# Subscription plans configuration with GBP pricing
SUBSCRIPTION_PLANS = {
    'basic': {
        'name': 'Basic',
        'price': 9.99,
        'currency': 'GBP',
        'description': 'Basic audio enhancement and Auracast blocker',
        'features': [
            'Voice enhancement',
            'Basic audio splitting',
            'Auracast blocker',
            'Basic transcription'
        ],
        'trial_days': 3
    },
    'professional': {
        'name': 'Professional',
        'price': 19.99,
        'currency': 'GBP',
        'description': 'Advanced audio processing and enhanced detection',
        'features': [
            'All Basic features',
            'Advanced AI noise separation',
            'Multi-speaker detection',
            'Real-time monitoring',
            'Enhanced transcription accuracy'
        ],
        'trial_days': 3
    },
    'enterprise': {
        'name': 'Ultimate',
        'price': 29.99,
        'currency': 'GBP',
        'description': 'Complete audio suite with unlimited features',
        'features': [
            'All Professional features',
            'Dolby Atmos spatial audio encoding',
            'Unlimited audio processing',
            'Priority support',
            'Batch processing',
            'API access'
        ],
        'trial_days': 3
    }
}

# Initialize subscription plans in the database if they don't exist
def initialize_subscription_plans():
    """Create or update subscription plans in the database"""
    session = get_session()
    try:
        # Check if we have any plans
        plans_count = session.query(SubscriptionPlan).count()
        
        if plans_count == 0:
            logger.info("Initializing subscription plans in the database")
            
            # Basic plan
            basic_plan = SubscriptionPlan(
                name="Basic",
                description="Basic audio enhancement and Auracast blocker",
                price=9.99,
                currency="GBP",
                duration_days=30,
                features=json.dumps([
                    'Voice enhancement',
                    'Basic audio splitting',
                    'Auracast blocker',
                    'Basic transcription'
                ]),
                trial_period_days=3
            )
            session.add(basic_plan)
            
            # Professional plan
            pro_plan = SubscriptionPlan(
                name="Professional",
                description="Advanced audio processing and enhanced detection",
                price=19.99,
                currency="GBP",
                duration_days=30,
                features=json.dumps([
                    'All Basic features',
                    'Advanced AI noise separation',
                    'Multi-speaker detection',
                    'Real-time monitoring',
                    'Enhanced transcription accuracy'
                ]),
                trial_period_days=3
            )
            session.add(pro_plan)
            
            # Enterprise plan
            enterprise_plan = SubscriptionPlan(
                name="Ultimate",
                description="Complete audio suite with unlimited features",
                price=29.99,
                currency="GBP",
                duration_days=30,
                features=json.dumps([
                    'All Professional features',
                    'Dolby Atmos spatial audio encoding',
                    'Unlimited audio processing',
                    'Priority support',
                    'Batch processing',
                    'API access'
                ]),
                trial_period_days=3
            )
            session.add(enterprise_plan)
            
            session.commit()
            logger.info("Successfully initialized subscription plans")
    except Exception as e:
        session.rollback()
        logger.error(f"Error initializing subscription plans: {str(e)}")
    finally:
        session.close()

# Initialize plans when module is loaded
initialize_subscription_plans()

# Helper function to get subscription data from database using direct SQL
def get_user_subscription(user_id):
    session = get_session()
    try:
        from sqlalchemy import text
        
        # First, try to get from user_subscriptions table (preferred method)
        sql = text("""
            SELECT 
                us.id, us.user_id, us.plan_id, us.start_date, us.end_date, 
                us.is_active, us.is_trial, us.trial_end_date, 
                us.auto_renew, us.cancel_requested, us.canceled_at,
                sp.name as plan_name, sp.price, sp.currency, sp.features
            FROM user_subscriptions us
            LEFT JOIN subscription_plans sp ON us.plan_id = sp.id
            WHERE us.user_id = :user_id 
              AND us.is_active = true
        """)
        
        result = session.execute(sql, {'user_id': user_id})
        row = result.fetchone()
        
        # If found in user_subscriptions, format and return
        if row:
            # Convert to dictionary
            subscription_dict = {
                'id': row[0],
                'user_id': row[1],
                'plan_id': row[2],
                'start_date': row[3].isoformat() if row[3] else None,
                'end_date': row[4].isoformat() if row[4] else None,
                'is_active': row[5],
                'is_trial': row[6],
                'trial_end_date': row[7].isoformat() if row[7] else None,
                'auto_renew': row[8],
                'cancel_requested': row[9],
                'canceled_at': row[10].isoformat() if row[10] else None
            }
            
            # Add plan tier information
            plan_name = None
            if row[11]:  # plan_name from join
                plan_name = row[11].lower()
            
            # If we couldn't get a plan name from the join,
            # try to determine it from the plan_id
            if not plan_name:
                if row[2] == 1:  # plan_id
                    plan_name = 'basic'
                elif row[2] == 2:
                    plan_name = 'professional'
                elif row[2] == 3:
                    plan_name = 'enterprise'
                else:
                    plan_name = 'basic'  # Default to basic
            
            # Normalize plan name to match our configuration
            if plan_name == 'ultimate':
                plan_name = 'enterprise'
                
            # Add plan details from our configuration
            if plan_name in SUBSCRIPTION_PLANS:
                subscription_dict['plan'] = plan_name
                subscription_dict['plan_details'] = SUBSCRIPTION_PLANS[plan_name]
            
            # Determine status
            if row[6]:  # is_trial
                subscription_dict['status'] = 'trial'
            else:
                subscription_dict['status'] = 'active'
                
            return subscription_dict
            
        # If not found in user_subscriptions, try the legacy subscriptions table
        sql = text("""
            SELECT 
                id, user_id, plan, status, start_date, end_date, 
                trial_end_date, canceled_at
            FROM subscriptions
            WHERE user_id = :user_id 
              AND status IN ('active', 'trial')
            ORDER BY created_at DESC
            LIMIT 1
        """)
        
        result = session.execute(sql, {'user_id': user_id})
        row = result.fetchone()
        
        if row:
            # Convert row to dictionary
            subscription_dict = {
                'id': row[0],
                'user_id': row[1],
                'plan': row[2],
                'status': row[3],
                'start_date': row[4].isoformat() if row[4] else None,
                'end_date': row[5].isoformat() if row[5] else None,
                'trial_end_date': row[6].isoformat() if row[6] else None,
                'canceled_at': row[7].isoformat() if row[7] else None
            }
            
            # Add plan details from our configuration
            plan_name = row[2]  # plan from the table
            if plan_name in SUBSCRIPTION_PLANS:
                subscription_dict['plan_details'] = SUBSCRIPTION_PLANS[plan_name]
                
            return subscription_dict
        
        # No subscription found in either table
        return None
    except Exception as e:
        logger.error(f"Error fetching user subscription: {str(e)}")
        return None
    finally:
        session.close()

# Routes
@subscription_bp.route('/check', methods=['GET'])
def check_subscription():
    """Get current user subscription status"""
    # TEMPORARY OVERRIDE: Return full Enterprise subscription regardless of user status
    # This override is for development and testing to give access to all features
    logger.info("SUBSCRIPTION CHECK: Temporarily overridden to return Enterprise subscription")
    return jsonify({
        'active': True,
        'plan': 'enterprise',
        'planName': 'Ultimate',
        'status': 'active',
        'startDate': datetime.datetime.now().strftime('%Y-%m-%d'),
        'endDate': (datetime.datetime.now() + datetime.timedelta(days=365)).strftime('%Y-%m-%d'),
        'message': 'Enterprise subscription active (TEMPORARY OVERRIDE)',
        'features': [
            'All Professional features',
            'Dolby Atmos spatial audio encoding',
            'Unlimited audio processing',
            'Priority support',
            'Batch processing',
            'API access',
            'All language technologies'
        ]
    }), 200
    
    """
    # ORIGINAL CODE TEMPORARILY DISABLED
    # Get user ID from auth token
    auth_header = request.headers.get('Authorization')
    
    user_id = None
    
    # If we have an auth token, verify it and get the user ID
    if auth_header and auth_header.startswith('Bearer '):
        token = auth_header.split(' ')[1]
        try:
            # JWT verification (assuming SECRET_KEY is defined elsewhere)
            SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'development_secret')
            payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            user_id = payload.get('user_id')
        except jwt.InvalidTokenError:
            # Invalid token
            return jsonify({
                'active': False,
                'plan': None,
                'status': 'none',
                'message': 'Invalid authentication token'
            }), 401
    
    # If no user_id from token, return not subscribed
    if not user_id:
        return jsonify({
            'active': False,
            'plan': None,
            'status': 'none',
            'message': 'Not authenticated'
        }), 200

    # Get subscription from database
    subscription = get_user_subscription(user_id)
    
    if not subscription:
        return jsonify({
            'active': False,
            'plan': None,
            'status': 'none',
            'message': 'No active subscription'
        }), 200
    """
    
    # Check if trial or subscription is valid
    now = datetime.datetime.now()
    is_trial = subscription.get('status') == 'trial'
    
    # Safely handle date conversion with error checking
    trial_end_date = subscription.get('trial_end_date')
    end_date = subscription.get('end_date')
    
    trial_valid = False
    subscription_valid = False
    
    # Safely parse trial end date
    if is_trial and trial_end_date:
        try:
            # Handle both string and datetime objects
            if isinstance(trial_end_date, str):
                trial_end_datetime = datetime.datetime.fromisoformat(trial_end_date)
            else:
                trial_end_datetime = trial_end_date
                
            trial_valid = trial_end_datetime > now
        except (ValueError, TypeError) as e:
            logger.error(f"Error parsing trial_end_date: {e}")
            trial_valid = False
    
    # Safely parse subscription end date
    if subscription.get('status') == 'active' and end_date:
        try:
            # Handle both string and datetime objects
            if isinstance(end_date, str):
                end_datetime = datetime.datetime.fromisoformat(end_date)
            else:
                end_datetime = end_date
                
            subscription_valid = end_datetime > now
        except (ValueError, TypeError) as e:
            logger.error(f"Error parsing end_date: {e}")
            subscription_valid = False
    
    if trial_valid or subscription_valid:
        return jsonify({
            'active': True,
            'plan': subscription.get('plan'),
            'status': subscription.get('status'),
            'expiresAt': subscription.get('trial_end_date' if is_trial else 'end_date'),
            'plan_details': subscription.get('plan_details')
        }), 200
    else:
        return jsonify({
            'active': False,
            'plan': subscription.get('plan'),
            'status': 'expired',
            'message': 'Subscription has expired'
        }), 200

@subscription_bp.route('/plans', methods=['GET'])
def get_plans():
    """Get available subscription plans"""
    session = get_session()
    try:
        # Initialize plans if needed
        initialize_subscription_plans()
        
        # Get plans from database - note we're not filtering by is_active since it might not exist
        plans_response = {}
        try:
            plans = session.query(SubscriptionPlan).all()
            
            # Format plans for response in a way that matches the SUBSCRIPTION_PLANS structure
            for i, plan in enumerate(plans):
                # Manual conversion to dict since to_dict method might not exist on the model
                plan_dict = {
                    'id': getattr(plan, 'id', None),
                    'name': getattr(plan, 'name', ''),
                    'description': getattr(plan, 'description', ''),
                    'price': getattr(plan, 'price', 0.0),
                    'currency': getattr(plan, 'currency', 'GBP'),
                    'duration_days': getattr(plan, 'duration_days', 30),
                    'features': getattr(plan, 'features', ''),
                    'trial_period_days': getattr(plan, 'trial_period_days', 3),
                    'is_active': getattr(plan, 'is_active', True)
                }
                
                # Determine plan key based on name or position
                plan_key = None
                if plan.name and plan.name.lower() in ['basic', 'professional', 'ultimate', 'enterprise']:
                    plan_key = plan.name.lower()
                    if plan_key == 'ultimate':
                        plan_key = 'enterprise'  # Normalize 'Ultimate' to 'enterprise' key
                else:
                    # Fall back to position-based keys
                    if i == 0:
                        plan_key = 'basic'
                    elif i == 1:
                        plan_key = 'professional'
                    elif i == 2:
                        plan_key = 'enterprise'
                    else:
                        plan_key = f'plan_{i+1}'
                
                # Extract features as list
                features = []
                if plan_dict.get('features'):
                    if isinstance(plan_dict['features'], list):
                        features = plan_dict['features']
                    elif isinstance(plan_dict['features'], str):
                        try:
                            features = json.loads(plan_dict['features'])
                        except:
                            features = [plan_dict['features']]
                
                # Construct the plan response
                plans_response[plan_key] = {
                    'name': plan_dict.get('name', ''),
                    'price': plan_dict.get('price', 0),
                    'currency': plan_dict.get('currency', 'GBP'),
                    'description': plan_dict.get('description', ''),
                    'features': features,
                    'trial_days': plan_dict.get('trial_period_days', 3)
                }
                
        except Exception as e:
            logger.error(f"Error processing subscription plans from database: {str(e)}")
            # Fallback to hardcoded plans
            plans_response = SUBSCRIPTION_PLANS
        
        # If no plans in database, use the hardcoded ones
        if not plans_response:
            plans_response = SUBSCRIPTION_PLANS
        
        return jsonify({
            'plans': plans_response
        }), 200
    except Exception as e:
        logger.error(f"Error fetching subscription plans: {str(e)}")
        # Fall back to hardcoded plans if database query fails
        return jsonify({
            'plans': SUBSCRIPTION_PLANS
        }), 200
    finally:
        session.close()

@subscription_bp.route('/activate', methods=['POST'])
def activate_subscription():
    """Activate a subscription for the current user"""
    # Get request data
    data = request.json
    plan = data.get('plan')
    payment_id = data.get('payment_id')
    
    # Validate plan
    if not plan or plan not in SUBSCRIPTION_PLANS:
        return jsonify({
            'success': False,
            'message': 'Invalid subscription plan'
        }), 400
    
    # Get user ID from auth token
    auth_header = request.headers.get('Authorization')
    user_id = None
    
    if auth_header and auth_header.startswith('Bearer '):
        token = auth_header.split(' ')[1]
        try:
            SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'development_secret')
            payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            user_id = payload.get('user_id') or payload.get('sub')  # Try both fields for user ID
        except jwt.InvalidTokenError:
            return jsonify({
                'success': False,
                'message': 'Invalid authentication token'
            }), 401
    
    if not user_id:
        return jsonify({
            'success': False,
            'message': 'Authentication required'
        }), 401
    
    session = get_session()
    try:
        from sqlalchemy import text
        
        # Check if user exists
        user_check_sql = text("""
            SELECT id, has_subscription FROM users WHERE id = :user_id
        """)
        
        user_result = session.execute(user_check_sql, {'user_id': user_id})
        user_row = user_result.fetchone()
        
        if not user_row:
            return jsonify({
                'success': False,
                'message': 'User not found'
            }), 404
        
        # Map plan string to plan_id
        plan_id = 1  # Default to basic plan
        if plan == 'professional':
            plan_id = 2
        elif plan == 'enterprise':
            plan_id = 3
        
        # Calculate dates
        now = datetime.datetime.now()
        start_date = now
        trial_end_date = now + datetime.timedelta(days=SUBSCRIPTION_PLANS[plan]['trial_days'])
        end_date = now + datetime.timedelta(days=30)  # Assume monthly subscription
        
        # Check for existing subscription in user_subscriptions table
        existing_sub_sql = text("""
            SELECT id FROM user_subscriptions 
            WHERE user_id = :user_id AND is_active = true
        """)
        
        existing_result = session.execute(existing_sub_sql, {'user_id': user_id})
        existing_sub = existing_result.fetchone()
        
        if existing_sub:
            # Update existing subscription in user_subscriptions table
            update_sub_sql = text("""
                UPDATE user_subscriptions
                SET plan_id = :plan_id,
                    is_trial = true,
                    start_date = :start_date,
                    trial_end_date = :trial_end_date,
                    end_date = :end_date,
                    updated_at = :now
                WHERE id = :sub_id
            """)
            
            session.execute(update_sub_sql, {
                'plan_id': plan_id,
                'start_date': start_date,
                'trial_end_date': trial_end_date,
                'end_date': end_date,
                'now': now,
                'sub_id': existing_sub[0]
            })
        else:
            # Create new subscription in user_subscriptions table
            insert_sub_sql = text("""
                INSERT INTO user_subscriptions (
                    user_id, plan_id, is_active, is_trial, 
                    start_date, end_date, trial_end_date, 
                    auto_renew, created_at, updated_at
                ) VALUES (
                    :user_id, :plan_id, true, true,
                    :start_date, :end_date, :trial_end_date,
                    true, :now, :now
                )
            """)
            
            session.execute(insert_sub_sql, {
                'user_id': user_id,
                'plan_id': plan_id,
                'start_date': start_date,
                'end_date': end_date,
                'trial_end_date': trial_end_date,
                'now': now
            })
            
            # Update user has_subscription field
            update_user_sql = text("""
                UPDATE users
                SET has_subscription = true
                WHERE id = :user_id
            """)
            
            session.execute(update_user_sql, {'user_id': user_id})
        
        # Also update or create entry in the legacy subscriptions table for backward compatibility
        check_legacy_sub_sql = text("""
            SELECT id FROM subscriptions 
            WHERE user_id = :user_id AND status IN ('active', 'trial')
        """)
        
        legacy_result = session.execute(check_legacy_sub_sql, {'user_id': user_id})
        legacy_sub = legacy_result.fetchone()
        
        if legacy_sub:
            # Update legacy subscription
            update_legacy_sql = text("""
                UPDATE subscriptions
                SET plan = :plan,
                    status = 'trial',
                    start_date = :start_date,
                    trial_end_date = :trial_end_date,
                    end_date = :end_date,
                    updated_at = :now
                WHERE id = :sub_id
            """)
            
            session.execute(update_legacy_sql, {
                'plan': plan,
                'start_date': start_date,
                'trial_end_date': trial_end_date,
                'end_date': end_date,
                'now': now,
                'sub_id': legacy_sub[0]
            })
        else:
            # Create new legacy subscription
            insert_legacy_sql = text("""
                INSERT INTO subscriptions (
                    user_id, plan, status, 
                    start_date, end_date, trial_end_date, 
                    created_at, updated_at
                ) VALUES (
                    :user_id, :plan, 'trial',
                    :start_date, :end_date, :trial_end_date,
                    :now, :now
                )
            """)
            
            # Only execute if the subscriptions table exists
            try:
                session.execute(insert_legacy_sql, {
                    'user_id': user_id,
                    'plan': plan,
                    'start_date': start_date,
                    'end_date': end_date,
                    'trial_end_date': trial_end_date,
                    'now': now
                })
            except:
                # If this fails (table doesn't exist), just continue
                pass
        
        session.commit()
        
        # Return updated subscription
        return jsonify({
            'success': True,
            'active': True,
            'plan': plan,
            'status': 'trial',
            'message': f'Successfully activated {SUBSCRIPTION_PLANS[plan]["name"]} plan',
            'expiresAt': trial_end_date.isoformat(),
            'plan_details': SUBSCRIPTION_PLANS[plan]
        }), 200
    except Exception as e:
        session.rollback()
        logger.error(f"Error activating subscription: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Error activating subscription: {str(e)}'
        }), 500
    finally:
        session.close()

@subscription_bp.route('/cancel', methods=['POST'])
def cancel_subscription():
    """Cancel the current user's subscription"""
    # Get user ID from auth token
    auth_header = request.headers.get('Authorization')
    user_id = None
    
    if auth_header and auth_header.startswith('Bearer '):
        token = auth_header.split(' ')[1]
        try:
            SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'development_secret')
            payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            user_id = payload.get('user_id') or payload.get('sub')  # Try both fields for user ID
        except jwt.InvalidTokenError:
            return jsonify({
                'success': False,
                'message': 'Invalid authentication token'
            }), 401
    
    if not user_id:
        return jsonify({
            'success': False,
            'message': 'Authentication required'
        }), 401
    
    session = get_session()
    try:
        from sqlalchemy import text
        
        # Check if user exists
        user_check_sql = text("""
            SELECT id FROM users WHERE id = :user_id
        """)
        
        user_result = session.execute(user_check_sql, {'user_id': user_id})
        user_row = user_result.fetchone()
        
        if not user_row:
            return jsonify({
                'success': False,
                'message': 'User not found'
            }), 404
        
        # Check for existing subscription in user_subscriptions table
        sub_sql = text("""
            SELECT us.id, us.plan_id
            FROM user_subscriptions us
            WHERE us.user_id = :user_id AND us.is_active = true
        """)
        
        result = session.execute(sub_sql, {'user_id': user_id})
        subscription_row = result.fetchone()
        
        plan_name = 'basic'  # Default
        success = False
        
        # Cancel subscription in user_subscriptions if found
        if subscription_row:
            # Get the plan name from plan_id
            if subscription_row[1] == 2:
                plan_name = 'professional'
            elif subscription_row[1] == 3:
                plan_name = 'enterprise'
            
            # Cancel subscription
            now = datetime.datetime.now()
            update_sql = text("""
                UPDATE user_subscriptions
                SET is_active = false,
                    cancel_requested = true,
                    canceled_at = :now,
                    updated_at = :now
                WHERE id = :sub_id
            """)
            
            session.execute(update_sql, {
                'now': now,
                'sub_id': subscription_row[0]
            })
            
            success = True
        
        # Also check legacy subscriptions table
        legacy_sql = text("""
            SELECT s.id, s.plan
            FROM subscriptions s
            WHERE s.user_id = :user_id 
              AND s.status IN ('active', 'trial')
        """)
        
        try:
            result = session.execute(legacy_sql, {'user_id': user_id})
            legacy_row = result.fetchone()
            
            # Cancel legacy subscription if found
            if legacy_row:
                # Get the plan name directly (it's already a string in this table)
                if legacy_row[1]:
                    plan_name = legacy_row[1]
                
                # Cancel subscription
                now = datetime.datetime.now()
                update_legacy_sql = text("""
                    UPDATE subscriptions
                    SET status = 'canceled',
                        canceled_at = :now,
                        updated_at = :now
                    WHERE id = :sub_id
                """)
                
                session.execute(update_legacy_sql, {
                    'now': now,
                    'sub_id': legacy_row[0]
                })
                
                success = True
        except:
            # If legacy table doesn't exist, just continue
            pass
        
        # Update user subscription status
        if success:
            update_user_sql = text("""
                UPDATE users
                SET has_subscription = false
                WHERE id = :user_id
            """)
            
            session.execute(update_user_sql, {'user_id': user_id})
            
            session.commit()
            
            return jsonify({
                'success': True,
                'message': f'Successfully canceled {SUBSCRIPTION_PLANS.get(plan_name, {}).get("name", "subscription")}'
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': 'No active subscription found'
            }), 404
            
    except Exception as e:
        session.rollback()
        logger.error(f"Error canceling subscription: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Error canceling subscription: {str(e)}'
        }), 500
    finally:
        session.close()