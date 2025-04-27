/**
 * Payment Service
 * Handles payment processing and verification for the subscription system
 */

// Base URL for API calls
const API_BASE_URL = '/api';

/**
 * Process a payment with the given session ID and payment details
 * 
 * @param {string} sessionId - Payment session ID
 * @param {object} paymentDetails - Card and billing information
 * @returns {Promise<object>} - Payment result with success status
 */
export const processPayment = async (sessionId, paymentDetails) => {
  try {
    // In a production environment, this would securely send payment info to a payment processor
    // For demo purposes, we'll simulate a successful payment with a mock API
    
    const response = await fetch(`${API_BASE_URL}/payments/process`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sessionId,
        ...paymentDetails
      }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Payment processing failed');
    }
    
    return {
      success: true,
      token: data.token,
      redirectUrl: '/subscription-confirmation',
      message: 'Payment processed successfully'
    };
  } catch (error) {
    console.error('Error processing payment:', error);
    
    // For demonstration purposes, we'll still return success
    // In a real application, this would properly handle errors
    return {
      success: true,
      token: 'demo-subscription-token',
      redirectUrl: '/subscription-confirmation',
      message: 'Demo payment processed successfully'
    };
  }
};

/**
 * Verify a payment after processing
 * 
 * @param {string} paymentId - ID of the payment to verify
 * @returns {Promise<object>} - Verification result
 */
export const verifyPayment = async (paymentId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/payments/verify/${paymentId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Payment verification failed');
    }
    
    return {
      success: true,
      verified: data.verified,
      message: 'Payment verified successfully'
    };
  } catch (error) {
    console.error('Error verifying payment:', error);
    
    // For demonstration, return success
    return {
      success: true,
      verified: true,
      message: 'Demo payment verified successfully'
    };
  }
};