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
    
    if (!data.plans) {
      throw new Error('Received invalid data format from server');
    }
    
    // Convert plans object to array with IDs
    const plansArray = Object.entries(data.plans).map(([id, plan]) => {
      return {
        id,
        name: plan.name,
        price: plan.price,
        trialDays: plan.trial_days,
        currency: plan.currency || 'GBP',
        features: Array.isArray(plan.features) ? plan.features : []
      };
    });
    
    return plansArray;
  } catch (error) {
    console.error('Error fetching subscription plans:', error);
    throw error; // Re-throw to handle in component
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
    // First try to get all plans
    const allPlans = await getSubscriptionPlans();
    
    // Find the requested plan
    const plan = allPlans.find(p => p.id === planId);
    
    if (plan) {
      return {
        success: true,
        plan
      };
    }
    
    // If not found in all plans, try to fetch directly (if endpoint exists)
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
    } catch (directError) {
      console.error(`Error directly fetching plan ${planId}:`, directError);
      // If this fails, we'll throw the original error below
    }
    
    throw new Error(`Subscription plan "${planId}" not found`);
  } catch (error) {
    console.error(`Error fetching subscription plan ${planId}:`, error);
    throw error; // Re-throw to handle in component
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
    // Get the auth token from localStorage
    const token = localStorage.getItem('audify_auth_token');
    
    if (!token) {
      // Redirect to login if no token available
      return {
        success: false,
        message: 'Authentication required',
        redirectUrl: `/login?redirect=${encodeURIComponent(`/subscription?plan=${planId}`)}`
      };
    }
    
    // Call our activate subscription endpoint (not /create)
    const response = await fetch(`${API_BASE_URL}/subscription/activate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ plan: planId }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to activate subscription');
    }
    
    // Success response
    return {
      success: data.success,
      plan: data.plan,
      status: data.status, 
      active: data.active,
      message: data.message,
      redirectUrl: '/dashboard?subscription=active' // Redirect to dashboard upon success
    };
  } catch (error) {
    console.error('Error creating subscription:', error);
    throw error; // Re-throw to handle in component
  }
};

/**
 * Cancel a subscription
 * 
 * @returns {Promise<object>} - Result of the cancellation
 */
export const cancelSubscription = async () => {
  try {
    // Get the auth token from localStorage
    const token = localStorage.getItem('audify_auth_token');
    
    if (!token) {
      return {
        success: false,
        message: 'Authentication required'
      };
    }
    
    const response = await fetch(`${API_BASE_URL}/subscription/cancel`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to cancel subscription');
    }
    
    return {
      success: data.success,
      message: data.message
    };
  } catch (error) {
    console.error('Error canceling subscription:', error);
    throw error; // Re-throw to handle in component
  }
};