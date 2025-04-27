"""
Test subscription endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Base URL for API
BASE_URL = 'http://localhost:5001'

def test_get_plans():
    """Test getting all subscription plans"""
    print("Testing GET /api/subscription/plans")
    response = requests.get(f"{BASE_URL}/api/subscription/plans")
    if response.status_code == 200:
        data = response.json()
        print(f"Success! Found {len(data.get('plans', []))} plans")
        return data.get('plans', [])
    else:
        print(f"Error {response.status_code}: {response.text}")
        return []

def test_get_plan(plan_id):
    """Test getting a specific subscription plan"""
    print(f"Testing GET /api/subscription/plans/{plan_id}")
    response = requests.get(f"{BASE_URL}/api/subscription/plans/{plan_id}")
    if response.status_code == 200:
        data = response.json()
        print(f"Success! Found plan: {data.get('plan', {}).get('name')}")
        return data.get('plan')
    else:
        print(f"Error {response.status_code}: {response.text}")
        return None

def test_create_subscription(user_id, plan_id, is_trial=True):
    """Test creating a new subscription"""
    print(f"Testing POST /api/subscription/create")
    
    payload = {
        'userId': user_id,
        'planId': plan_id,
        'isTrial': is_trial
    }
    
    response = requests.post(
        f"{BASE_URL}/api/subscription/create",
        json=payload
    )
    
    if response.status_code == 200:
        data = response.json()
        print(f"Success! Created subscription ID: {data.get('subscriptionId')}")
        return data
    else:
        print(f"Error {response.status_code}: {response.text}")
        return None

def test_process_payment(user_id, plan_id, is_trial=True):
    """Test processing a payment"""
    print(f"Testing POST /api/payments/process")
    
    payload = {
        'userId': user_id,
        'planId': plan_id,
        'isTrial': is_trial,
        'cardNumber': '4242424242424242',
        'expiryDate': '12/28',
        'cvv': '123',
        'name': 'Test User'
    }
    
    response = requests.post(
        f"{BASE_URL}/api/payments/process",
        json=payload
    )
    
    if response.status_code == 200:
        data = response.json()
        print(f"Success! Processed payment transaction ID: {data.get('transactionId')}")
        return data
    else:
        print(f"Error {response.status_code}: {response.text}")
        return None

def test_get_user_subscription(user_id):
    """Test getting a user's subscription"""
    print(f"Testing GET /api/subscription/user/{user_id}")
    
    response = requests.get(f"{BASE_URL}/api/subscription/user/{user_id}")
    
    if response.status_code == 200:
        data = response.json()
        print(f"Success! Found user subscription")
        return data.get('subscription')
    else:
        print(f"Error {response.status_code}: {response.text}")
        return None

def test_verify_subscription_token(token):
    """Test verifying a subscription token"""
    print(f"Testing POST /api/subscription/verify")
    
    payload = {
        'token': token
    }
    
    response = requests.post(
        f"{BASE_URL}/api/subscription/verify",
        json=payload
    )
    
    if response.status_code == 200:
        data = response.json()
        print(f"Success! Token verified")
        return data
    else:
        print(f"Error {response.status_code}: {response.text}")
        return None

def main():
    """Run all tests"""
    # Test user ID
    user_id = 1
    
    # Test getting all plans
    plans = test_get_plans()
    if not plans:
        return
    
    # Test getting a specific plan
    plan_id = plans[0]['id']  # Use first plan
    plan = test_get_plan(plan_id)
    if not plan:
        return
    
    # Test creating a subscription
    subscription_data = test_create_subscription(user_id, plan_id)
    if not subscription_data:
        return
    
    # Test verifying the subscription token
    token = subscription_data.get('token')
    if token:
        verification = test_verify_subscription_token(token)
    
    # Test processing a payment
    payment_data = test_process_payment(user_id, plan_id)
    if not payment_data:
        return
    
    # Test getting a user's subscription
    user_subscription = test_get_user_subscription(user_id)
    
    print("\nAll tests completed!")

if __name__ == "__main__":
    main()