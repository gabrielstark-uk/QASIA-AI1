"""
Payment Endpoints
For handling payment processing and verification
"""

import os
import logging
import time
import uuid
import json
from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request, session

# Import database functions
import sys
sys.path.append('..')
from database import (
    get_subscription_plans, 
    get_subscription_plan_by_id,
    create_user_subscription,
    create_transaction, 
    update_transaction_status,
    get_user_transactions
)

# Configure logging
logger = logging.getLogger(__name__)

# Create Blueprint
payment_bp = Blueprint('payment', __name__, url_prefix='/api/payments')

# Initialize payment system
@payment_bp.before_app_request
def init_payment_system():
    """Initialize the payment system"""
    logger.info("Payment system initialized in simulation mode")
    return None

# Get subscription plans
@payment_bp.route('/plans', methods=['GET'])
def get_plans():
    """
    Get available subscription plans
    """
    try:
        plans = get_subscription_plans(active_only=True)
        return jsonify({
            'success': True,
            'plans': plans
        })
    except Exception as e:
        logger.error(f"Error retrieving subscription plans: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to retrieve subscription plans'
        }), 500

# Process payment
@payment_bp.route('/process', methods=['POST'])
def process_payment():
    """
    Process a payment 
    """
    data = request.json
    user_id = data.get('userId')
    plan_id = data.get('planId')
    card_number = data.get('cardNumber')
    expiry_date = data.get('expiryDate')
    cvv = data.get('cvv')
    name = data.get('name')
    is_trial = data.get('isTrial', False)
    
    # Validation
    if not user_id or not plan_id:
        return jsonify({
            'success': False,
            'message': 'User ID and Plan ID are required'
        }), 400
    
    if not card_number or not expiry_date or not cvv or not name:
        return jsonify({
            'success': False,
            'message': 'Payment details are incomplete'
        }), 400
    
    try:
        # Get plan details
        plan = get_subscription_plan_by_id(plan_id)
        if not plan:
            return jsonify({
                'success': False,
                'message': f'Subscription plan with ID {plan_id} not found'
            }), 404
            
        # In a real system, this would make an API call to a payment processor
        # For demo purposes, we'll simulate a successful payment
        
        # Generate payment processor ID
        payment_id = f"pm_{uuid.uuid4().hex[:8]}"
        
        # Create subscription
        subscription_id = create_user_subscription(
            user_id=int(user_id),
            plan_id=int(plan_id),
            is_trial=is_trial,
            auto_renew=True
        )
        
        if not subscription_id:
            return jsonify({
                'success': False,
                'message': 'Failed to create subscription'
            }), 500
            
        # Create transaction
        amount = 0 if is_trial else plan['price']
        transaction_data = {
            'card_last4': card_number[-4:] if card_number else None,
            'payment_method_details': {
                'card': {
                    'brand': 'visa',  # Simulated
                    'last4': card_number[-4:] if card_number else None,
                    'exp_month': expiry_date.split('/')[0] if '/' in expiry_date else None,
                    'exp_year': expiry_date.split('/')[1] if '/' in expiry_date else None
                }
            }
        }
        
        transaction_id = create_transaction(
            user_id=int(user_id),
            amount=amount,
            transaction_type='payment',
            subscription_id=subscription_id,
            currency=plan['currency'],
            status='succeeded',  # For demo, set as succeeded immediately
            payment_method='card',
            payment_id=payment_id,
            description=f"Payment for {plan['name']} plan",
            transaction_data=transaction_data
        )
        
        if not transaction_id:
            return jsonify({
                'success': False,
                'message': 'Failed to record transaction'
            }), 500
        
        logger.info(f"Payment processed successfully: {transaction_id}")
        
        return jsonify({
            'success': True,
            'transactionId': transaction_id,
            'subscriptionId': subscription_id,
            'redirectUrl': '/subscription-confirmation'
        })
    except Exception as e:
        logger.error(f"Error processing payment: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Payment processing failed'
        }), 500

# Verify payment
@payment_bp.route('/verify/<transaction_id>', methods=['GET'])
def verify_payment(transaction_id):
    """
    Verify a payment transaction
    """
    try:
        # In a real implementation, this would verify with the payment processor
        # For demo purposes, return a successful response
        return jsonify({
            'success': True,
            'verified': True,
            'message': 'Payment verified successfully'
        })
    except Exception as e:
        logger.error(f"Error verifying payment: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Payment verification failed'
        }), 500

# Get user transactions
@payment_bp.route('/transactions/<user_id>', methods=['GET'])
def get_transactions(user_id):
    """
    Get a user's transaction history
    """
    try:
        transactions = get_user_transactions(int(user_id))
        return jsonify({
            'success': True,
            'transactions': transactions
        })
    except Exception as e:
        logger.error(f"Error retrieving user transactions: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to retrieve transactions'
        }), 500

# Cancel payment (for demo purposes)
@payment_bp.route('/cancel', methods=['POST'])
def cancel_payment():
    """
    Cancel a pending payment
    """
    data = request.json
    transaction_id = data.get('transactionId')
    
    if not transaction_id:
        return jsonify({
            'success': False,
            'message': 'Transaction ID is required'
        }), 400
    
    try:
        # Update transaction status in the database
        updated = update_transaction_status(
            transaction_id=int(transaction_id),
            new_status='cancelled'
        )
        
        if not updated:
            return jsonify({
                'success': False,
                'message': f'Transaction {transaction_id} not found or could not be updated'
            }), 404
        
        return jsonify({
            'success': True,
            'message': 'Payment cancelled successfully'
        })
    except Exception as e:
        logger.error(f"Error cancelling payment: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'Failed to cancel payment'
        }), 500