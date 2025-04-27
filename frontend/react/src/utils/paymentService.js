/**
 * Payment service for handling transactions
 * Uses Stripe for processing payments
 */
import axios from 'axios';
import { API_BASE_URL } from '../api/config';

const PAYMENT_URL = `${API_BASE_URL}/payments`;

/**
 * Initialize a payment session for a subscription
 * @param {string} planId - The ID of the subscription plan
 * @param {Object} customerInfo - Customer information for payment
 * @returns {Promise} A promise resolving to the payment session details
 */
export const initializePayment = async (planId, customerInfo) => {
  try {
    const response = await axios.post(`${PAYMENT_URL}/initialize`, {
      planId,
      customer: customerInfo
    });
    
    return response.data;
  } catch (error) {
    console.error('Error initializing payment:', error);
    throw error;
  }
};

/**
 * Process a payment with card details
 * @param {string} sessionId - The payment session ID
 * @param {Object} paymentDetails - The payment card details
 * @returns {Promise} A promise resolving to the payment result
 */
export const processPayment = async (sessionId, paymentDetails) => {
  try {
    const response = await axios.post(`${PAYMENT_URL}/process`, {
      sessionId,
      paymentDetails
    });
    
    return response.data;
  } catch (error) {
    console.error('Error processing payment:', error);
    throw error;
  }
};

/**
 * Verify a payment was successful
 * @param {string} paymentId - The payment ID to verify
 * @returns {Promise} A promise resolving to the verification result
 */
export const verifyPayment = async (paymentId) => {
  try {
    const response = await axios.get(`${PAYMENT_URL}/verify/${paymentId}`);
    return response.data;
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw error;
  }
};

/**
 * Get payment history for the user
 * @returns {Promise} A promise resolving to the payment history
 */
export const getPaymentHistory = async () => {
  try {
    const response = await axios.get(`${PAYMENT_URL}/history`);
    return response.data;
  } catch (error) {
    console.error('Error fetching payment history:', error);
    throw error;
  }
};

/**
 * Update payment method
 * @param {Object} paymentMethodDetails - The new payment method details
 * @returns {Promise} A promise resolving to the updated payment method
 */
export const updatePaymentMethod = async (paymentMethodDetails) => {
  try {
    const response = await axios.put(`${PAYMENT_URL}/method`, paymentMethodDetails);
    return response.data;
  } catch (error) {
    console.error('Error updating payment method:', error);
    throw error;
  }
};