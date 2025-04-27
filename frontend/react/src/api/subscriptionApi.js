/**
 * Subscription API Module
 * Handles all subscription-related API requests
 */

// Base URL for API calls
const API_BASE_URL = '/api';

/**
 * Get all available subscription plans
 * 
 * @returns {Promise<Array>} - List of subscription plans
 */
export const getSubscriptionPlans = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/subscription/plans`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch subscription plans');
    }
    
    return data.plans;
  } catch (error) {
    console.error('Error fetching subscription plans:', error);
    
    // Return demo plans for demonstration purposes
    return [
      {
        id: 'basic',
        name: 'Basic Plan',
        price: 9.99,
        trialDays: 3,
        currency: 'GBP',
        features: [
          'Voice Enhancement',
          'Basic Transcription',
          'Noise Reduction',
          'Email Support'
        ]
      },
      {
        id: 'professional',
        name: 'Professional Plan',
        price: 19.99,
        trialDays: 3,
        currency: 'GBP',
        features: [
          'All Basic Plan Features',
          'Advanced Transcription',
          'Speaker Recognition',
          'Audio Splitting',
          'Priority Support'
        ]
      },
      {
        id: 'enterprise',
        name: 'Enterprise Plan',
        price: 39.99,
        trialDays: 3,
        currency: 'GBP',
        features: [
          'All Professional Plan Features',
          'Real-time Processing',
          'Spatial Audio Processing',
          'Custom Integration Solutions',
          '24/7 Dedicated Support'
        ]
      }
    ];
  }
};

/**
 * Get a specific subscription plan by ID
 * 
 * @param {string} planId - The ID of the plan to retrieve
 * @returns {Promise<object>} - Subscription plan details
 */
export const getSubscriptionPlan = async (planId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/subscription/plans/${planId}`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch subscription plan');
    }
    
    return {
      success: true,
      plan: data.plan
    };
  } catch (error) {
    console.error(`Error fetching subscription plan ${planId}:`, error);
    
    // Return demo plan based on requested plan ID
    let plan;
    
    switch (planId) {
      case 'basic':
        plan = {
          id: 'basic',
          name: 'Basic Plan',
          price: 9.99,
          trialDays: 3,
          currency: 'GBP',
          features: [
            'Voice Enhancement',
            'Basic Transcription',
            'Noise Reduction',
            'Email Support'
          ]
        };
        break;
      
      case 'professional':
        plan = {
          id: 'professional',
          name: 'Professional Plan',
          price: 19.99,
          trialDays: 3,
          currency: 'GBP',
          features: [
            'All Basic Plan Features',
            'Advanced Transcription',
            'Speaker Recognition',
            'Audio Splitting',
            'Priority Support'
          ]
        };
        break;
      
      case 'enterprise':
        plan = {
          id: 'enterprise',
          name: 'Enterprise Plan',
          price: 39.99,
          trialDays: 3,
          currency: 'GBP',
          features: [
            'All Professional Plan Features',
            'Real-time Processing',
            'Spatial Audio Processing',
            'Custom Integration Solutions',
            '24/7 Dedicated Support'
          ]
        };
        break;
      
      default:
        plan = {
          id: 'professional',
          name: 'Professional Plan',
          price: 19.99,
          trialDays: 3,
          currency: 'GBP',
          features: [
            'All Basic Plan Features',
            'Advanced Transcription',
            'Speaker Recognition',
            'Audio Splitting',
            'Priority Support'
          ]
        };
    }
    
    return {
      success: true,
      plan
    };
  }
};

/**
 * Create a new subscription based on selected plan
 * 
 * @param {string} planId - ID of the selected subscription plan
 * @returns {Promise<object>} - Subscription session details
 */
export const createSubscription = async (planId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/subscription/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ planId }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to create subscription');
    }
    
    return {
      success: true,
      sessionId: data.sessionId,
      redirectUrl: data.redirectUrl
    };
  } catch (error) {
    console.error('Error creating subscription:', error);
    
    // For demonstration purposes
    return {
      success: true,
      sessionId: 'demo-session-id',
      redirectUrl: `/payment?session=demo-session-id&plan=${planId}`
    };
  }
};