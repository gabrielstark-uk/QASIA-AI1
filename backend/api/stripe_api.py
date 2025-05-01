"""
Stripe API Module for Audify AI Platform

This module handles all Stripe payment processing functionality for the Audify AI platform,
including creating payment sessions, managing subscriptions, and processing webhooks.
"""

import os
import json
import stripe
from flask import Blueprint, request, jsonify
from datetime import datetime

# Initialize Stripe with the secret key
stripe.api_key = os.environ.get('STRIPE_SECRET_KEY')
stripe_publishable_key = os.environ.get('STRIPE_PUBLISHABLE_KEY')

# Define the blueprint
stripe_bp = Blueprint('stripe_api', __name__)

# Define the pricing tiers and their corresponding Stripe price IDs
# Note: You'll need to create these products and prices in your Stripe dashboard
# and replace these IDs with your actual Stripe price IDs
SUBSCRIPTION_TIERS = {
    'basic': {
        'name': 'Basic',
        'price_id': 'price_basic',
        'price': 9.99,
        'currency': 'GBP',
        'features': [
            'Voice Enhancement',
            'Basic Audio Processing',
            'Simple Transcription',
            '3-Day Free Trial'
        ]
    },
    'pro': {
        'name': 'Pro',
        'price_id': 'price_pro',
        'price': 19.99,
        'currency': 'GBP',
        'features': [
            'All Basic Features',
            'Advanced Audio Processing',
            'Spatial Audio',
            'Speaker Recognition',
            'AuraCast Detection',
            '3-Day Free Trial'
        ]
    },
    'ultimate': {
        'name': 'Ultimate',
        'price_id': 'price_ultimate',
        'price': 29.99,
        'currency': 'GBP',
        'features': [
            'All Pro Features',
            'AuraCast Blocker',
            'Audio Restoration Suite',
            'Environmental Sound Removal',
            'Unlimited Processing',
            '3-Day Free Trial'
        ]
    }
}

@stripe_bp.route('/config', methods=['GET'])
def get_stripe_config():
    """Return the Stripe publishable key and subscription tiers."""
    return jsonify({
        'publishableKey': stripe_publishable_key,
        'subscriptionTiers': SUBSCRIPTION_TIERS
    })

@stripe_bp.route('/create-checkout-session', methods=['POST'])
def create_checkout_session():
    """Create a Stripe checkout session for subscription purchase."""
    try:
        data = request.json
        tier_id = data.get('tierId')
        
        # Validate tier ID
        if tier_id not in SUBSCRIPTION_TIERS:
            return jsonify({'error': 'Invalid subscription tier'}), 400
            
        tier = SUBSCRIPTION_TIERS[tier_id]
        
        # Create a new Checkout Session for the order
        checkout_session = stripe.checkout.Session.create(
            payment_method_types=['card'],
            line_items=[
                {
                    'price': tier['price_id'],  # The actual Stripe price ID
                    'quantity': 1,
                },
            ],
            mode='subscription',
            success_url=data.get('successUrl', 'https://audifyai.com/subscription/success'),
            cancel_url=data.get('cancelUrl', 'https://audifyai.com/subscription/cancel'),
            metadata={
                'tier_id': tier_id,
                'user_id': data.get('userId', 'anonymous')  # You should include actual user ID
            }
        )
        
        return jsonify({'id': checkout_session.id})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@stripe_bp.route('/create-subscription', methods=['POST'])
def create_subscription():
    """Create a subscription directly."""
    try:
        data = request.json
        tier_id = data.get('tierId')
        customer_id = data.get('customerId')
        payment_method_id = data.get('paymentMethodId')
        
        # Validate inputs
        if not all([tier_id, customer_id, payment_method_id]):
            return jsonify({'error': 'Missing required parameters'}), 400
            
        if tier_id not in SUBSCRIPTION_TIERS:
            return jsonify({'error': 'Invalid subscription tier'}), 400
        
        # Attach payment method to customer
        stripe.PaymentMethod.attach(
            payment_method_id,
            customer=customer_id,
        )
        
        # Set the default payment method on the customer
        stripe.Customer.modify(
            customer_id,
            invoice_settings={
                'default_payment_method': payment_method_id,
            },
        )
        
        # Create the subscription
        subscription = stripe.Subscription.create(
            customer=customer_id,
            items=[
                {
                    'price': SUBSCRIPTION_TIERS[tier_id]['price_id'],
                },
            ],
            trial_period_days=3,  # 3-day free trial
            expand=['latest_invoice.payment_intent'],
        )
        
        return jsonify({
            'subscriptionId': subscription.id,
            'clientSecret': subscription.latest_invoice.payment_intent.client_secret,
            'status': subscription.status
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@stripe_bp.route('/customer', methods=['POST'])
def create_customer():
    """Create a new Stripe customer."""
    try:
        data = request.json
        email = data.get('email')
        name = data.get('name', '')
        
        if not email:
            return jsonify({'error': 'Email is required'}), 400
        
        # Create a new customer
        customer = stripe.Customer.create(
            email=email,
            name=name,
            metadata={
                'user_id': data.get('userId', 'anonymous')
            }
        )
        
        return jsonify({
            'customerId': customer.id
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@stripe_bp.route('/setup-intent', methods=['POST'])
def create_setup_intent():
    """Create a setup intent for saving card details."""
    try:
        data = request.json
        customer_id = data.get('customerId')
        
        if not customer_id:
            return jsonify({'error': 'Customer ID is required'}), 400
        
        # Create a setup intent
        setup_intent = stripe.SetupIntent.create(
            customer=customer_id,
            payment_method_types=['card'],
        )
        
        return jsonify({
            'clientSecret': setup_intent.client_secret
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@stripe_bp.route('/webhook', methods=['POST'])
def webhook():
    """Handle Stripe webhook events."""
    payload = request.data
    sig_header = request.headers.get('Stripe-Signature')
    endpoint_secret = os.environ.get('STRIPE_WEBHOOK_SECRET', '')
    
    event = None
    
    try:
        if endpoint_secret:
            event = stripe.Webhook.construct_event(
                payload, sig_header, endpoint_secret
            )
        else:
            # If we don't have a webhook secret, just parse the payload
            data = json.loads(payload)
            event = stripe.Event.construct_from(
                data, stripe.api_key
            )
    except ValueError as e:
        # Invalid payload
        return jsonify({'error': 'Invalid payload'}), 400
    except stripe.error.SignatureVerificationError as e:
        # Invalid signature
        return jsonify({'error': 'Invalid signature'}), 400
    
    # Handle the event
    if event.type == 'checkout.session.completed':
        session = event.data.object
        # Fulfill the purchase
        handle_checkout_session_completed(session)
    elif event.type == 'invoice.payment_succeeded':
        invoice = event.data.object
        # Continue access to the product
        handle_invoice_payment_succeeded(invoice)
    elif event.type == 'invoice.payment_failed':
        invoice = event.data.object
        # The payment failed or the customer does not have a valid payment method
        handle_invoice_payment_failed(invoice)
    elif event.type == 'customer.subscription.deleted':
        subscription = event.data.object
        # Revoke access to the product
        handle_subscription_deleted(subscription)
    
    return jsonify({'status': 'success'})

# Helper functions for webhook handlers
def handle_checkout_session_completed(session):
    """Process a completed checkout session."""
    # Here you would update your database to record the subscription
    # and grant the user access to their subscription tier
    tier_id = session.metadata.get('tier_id')
    user_id = session.metadata.get('user_id')
    
    # For now, just log the event
    print(f"User {user_id} subscribed to {tier_id} tier")

def handle_invoice_payment_succeeded(invoice):
    """Process a successful invoice payment."""
    # Continue access to the subscription
    subscription_id = invoice.subscription
    customer_id = invoice.customer
    
    # For now, just log the event
    print(f"Payment succeeded for subscription {subscription_id} from customer {customer_id}")

def handle_invoice_payment_failed(invoice):
    """Process a failed invoice payment."""
    # The payment failed; notify the user and possibly limit access
    subscription_id = invoice.subscription
    customer_id = invoice.customer
    
    # For now, just log the event
    print(f"Payment failed for subscription {subscription_id} from customer {customer_id}")

def handle_subscription_deleted(subscription):
    """Process a deleted subscription."""
    # Revoke access to the subscription
    subscription_id = subscription.id
    customer_id = subscription.customer
    
    # For now, just log the event
    print(f"Subscription {subscription_id} for customer {customer_id} was deleted")

# Register the blueprint with the main app in the application's entry point
# This blueprint will be registered in the main app.py file