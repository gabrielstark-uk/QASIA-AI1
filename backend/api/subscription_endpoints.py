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
                trial_period_days=3,
                is_active=True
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
                trial_period_days=3,
                is_active=True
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
                trial_period_days=3,
                is_active=True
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

# Helper function to get subscription data from database using SQLAlchemy
def get_user_subscription(user_id):
    session = get_session()
    try:
        # Query using SQLAlchemy
        user_subscription = session.query(UserSubscription).filter(
            UserSubscription.user_id == user_id,
            UserSubscription.is_active == True
        ).first()
        
        if not user_subscription:
            return None
        
        # Convert to dictionary
        subscription_dict = user_subscription.to_dict()
        
        # Add plan tier information
        plan_name = None
        if user_subscription.plan:
            try:
                # Try to get the plan name from the relationship
                plan_name = user_subscription.plan.name.lower()
            except:
                plan_name = None
                
        # If we couldn't get a plan name from the relationship,
        # try to determine it from the plan_id
        if not plan_name:
            if user_subscription.plan_id == 1:
                plan_name = 'basic'
            elif user_subscription.plan_id == 2:
                plan_name = 'professional'
            elif user_subscription.plan_id == 3:
                plan_name = 'enterprise'
            else:
                plan_name = 'basic'  # Default to basic
        
        # Add plan details from our configuration
        if plan_name in SUBSCRIPTION_PLANS:
            subscription_dict['plan'] = plan_name
            subscription_dict['plan_details'] = SUBSCRIPTION_PLANS[plan_name]
        
        # Determine status
        is_trial = user_subscription.is_trial
        if is_trial:
            subscription_dict['status'] = 'trial'
        else:
            subscription_dict['status'] = 'active'
            
        return subscription_dict
    except Exception as e:
        logger.error(f"Error fetching user subscription: {str(e)}")
        return None
    finally:
        session.close()

# Routes
@subscription_bp.route('/check', methods=['GET'])
def check_subscription():
    """Get current user subscription status"""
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
    
    # Check if trial or subscription is valid
    now = datetime.datetime.now()
    is_trial = subscription.get('status') == 'trial'
    trial_valid = is_trial and subscription.get('trial_end_date') and datetime.datetime.fromisoformat(subscription.get('trial_end_date')) > now
    subscription_valid = subscription.get('status') == 'active' and subscription.get('end_date') and datetime.datetime.fromisoformat(subscription.get('end_date')) > now
    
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
        
        # Get plans from database
        plans = session.query(SubscriptionPlan).filter(
            SubscriptionPlan.is_active == True
        ).all()
        
        # Format plans for response in a way that matches the SUBSCRIPTION_PLANS structure
        plans_response = {}
        
        for i, plan in enumerate(plans):
            plan_dict = plan.to_dict()
            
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
            user_id = payload.get('user_id')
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
        # Check if user exists
        user = session.query(User).filter(User.id == user_id).first()
        
        if not user:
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
        
        # Check for existing subscription
        existing_subscription = session.query(UserSubscription).filter(
            UserSubscription.user_id == user_id,
            UserSubscription.is_active == True
        ).first()
        
        if existing_subscription:
            # Update existing subscription
            existing_subscription.plan_id = plan_id
            existing_subscription.is_trial = True
            existing_subscription.start_date = start_date
            existing_subscription.trial_end_date = trial_end_date
            existing_subscription.end_date = end_date
            existing_subscription.updated_at = now
        else:
            # Create new subscription
            new_subscription = UserSubscription(
                user_id=user_id,
                plan_id=plan_id,
                is_active=True,
                is_trial=True,
                start_date=start_date,
                end_date=end_date,
                trial_end_date=trial_end_date,
                auto_renew=True,
                created_at=now,
                updated_at=now
            )
            session.add(new_subscription)
            
            # Update user has_subscription field
            user.has_subscription = True
        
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
            user_id = payload.get('user_id')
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
        # Check if user exists
        user = session.query(User).filter(User.id == user_id).first()
        
        if not user:
            return jsonify({
                'success': False,
                'message': 'User not found'
            }), 404
        
        # Check for existing subscription
        subscription = session.query(UserSubscription).filter(
            UserSubscription.user_id == user_id,
            UserSubscription.is_active == True
        ).first()
        
        if not subscription:
            return jsonify({
                'success': False,
                'message': 'No active subscription found'
            }), 404
        
        # Get the plan name
        plan_name = 'basic'  # Default
        if subscription.plan_id == 2:
            plan_name = 'professional'
        elif subscription.plan_id == 3:
            plan_name = 'enterprise'
        
        # Cancel subscription
        now = datetime.datetime.now()
        subscription.is_active = False
        subscription.cancel_requested = True
        subscription.canceled_at = now
        subscription.updated_at = now
        
        # Update user subscription status
        user.has_subscription = False
        
        session.commit()
        
        return jsonify({
            'success': True,
            'message': f'Successfully canceled {SUBSCRIPTION_PLANS.get(plan_name, {}).get("name", "subscription")}'
        }), 200
    except Exception as e:
        session.rollback()
        logger.error(f"Error canceling subscription: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Error canceling subscription: {str(e)}'
        }), 500
    finally:
        session.close()