/**
 * API functions for subscription management
 */
import axios from 'axios';
import { API_BASE_URL } from './config';

const SUBSCRIPTION_URL = `${API_BASE_URL}/subscriptions`;

/**
 * Get all available subscription plans
 * @returns {Promise} A promise resolving to the subscription plans
 */
export const getSubscriptionPlans = async () => {
  try {
    const response = await axios.get(`${SUBSCRIPTION_URL}/plans`);
    return response.data;
  } catch (error) {
    console.error('Error fetching subscription plans:', error);
    throw error;
  }
};

/**
 * Get details for a specific subscription plan
 * @param {string} planId - The plan ID
 * @returns {Promise} A promise resolving to the plan details
 */
export const getSubscriptionPlan = async (planId) => {
  try {
    const response = await axios.get(`${SUBSCRIPTION_URL}/plans/${planId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching plan ${planId}:`, error);
    throw error;
  }
};

/**
 * Start a new subscription or trial
 * @param {Object} subscriptionData - The subscription information
 * @returns {Promise} A promise resolving to the subscription details
 */
export const startSubscription = async (subscriptionData) => {
  try {
    const response = await axios.post(`${SUBSCRIPTION_URL}/start`, subscriptionData);
    return response.data;
  } catch (error) {
    console.error('Error starting subscription:', error);
    throw error;
  }
};

/**
 * Get details for a specific subscription
 * @param {string} subscriptionId - The subscription ID
 * @returns {Promise} A promise resolving to the subscription details
 */
export const getSubscription = async (subscriptionId) => {
  try {
    const response = await axios.get(`${SUBSCRIPTION_URL}/${subscriptionId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching subscription ${subscriptionId}:`, error);
    throw error;
  }
};

/**
 * Cancel a subscription
 * @param {string} subscriptionId - The subscription ID
 * @returns {Promise} A promise resolving to the cancellation result
 */
export const cancelSubscription = async (subscriptionId) => {
  try {
    const response = await axios.post(`${SUBSCRIPTION_URL}/${subscriptionId}/cancel`);
    return response.data;
  } catch (error) {
    console.error(`Error canceling subscription ${subscriptionId}:`, error);
    throw error;
  }
};

/**
 * Check if user has an active subscription
 * @returns {Promise} A promise resolving to the active subscription status
 */
export const checkActiveSubscription = async () => {
  try {
    const response = await axios.get(`${SUBSCRIPTION_URL}/active`);
    return response.data;
  } catch (error) {
    console.error('Error checking active subscription:', error);
    throw error;
  }
};