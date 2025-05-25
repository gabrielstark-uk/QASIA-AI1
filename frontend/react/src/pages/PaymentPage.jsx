import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { keyframes, css  } from 'styled-components';
import { processPayment, verifyPayment } from '../utils/paymentService';
import { usePrice } from '../contexts/PriceContext';
import { useSubscription } from '../contexts/SubscriptionContext';
import { getSubscriptionPlan } from '../api/subscriptionApi';

// Styled components
const PageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 3rem 1rem;
`;

const PaymentContainer = styled.div`
  background: rgba(20, 20, 30, 0.8);
  border-radius: 12px;
  padding: 2.5rem;
  border: 1px solid rgba(255, 51, 102, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const OrderSummary = styled.div`
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  
  &:last-child {
    border-bottom: none;
    font-weight: bold;
  }
`;

const SummaryLabel = styled.span`
  color: rgba(255, 255, 255, 0.7);
`;

const SummaryValue = styled.span`
  color: white;
  font-weight: 500;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: rgba(255, 51, 102, 0.5);
    box-shadow: 0 0 0 2px rgba(255, 51, 102, 0.2);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.3);
  }
`;

const Row = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 568px) {
    flex-direction: column;
  }
`;

const InputGroupHalf = styled.div`
  flex: 1;
`;

const ErrorMessage = styled.div`
  color: #FF3366;
  font-size: 0.9rem;
  margin-top: 0.5rem;
`;

const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(255, 51, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0);
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${css`${pulseAnimation} 2s infinite`};
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-3px);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    animation: none;
  }
`;

const SecureText = styled.p`
  text-align: center;
  margin-top: 1rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.5);
  
  &::before {
    content: '🔒 ';
  }
`;

const BackLink = styled.a`
  display: inline-block;
  margin-top: 1rem;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
  text-decoration: none;
  cursor: pointer;
  
  &:hover {
    color: rgba(255, 255, 255, 0.9);
    text-decoration: underline;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
`;

const spinAnimation = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const LoadingSpinner = styled.div`
  width: 50px;
  height: 50px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top: 3px solid #FF3366;
  border-radius: 50%;
  animation: ${css`${spinAnimation} 1s linear infinite`};
  margin-bottom: 1.5rem;
`;

const LoadingText = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
`;

// Main component
const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { formatPrice } = usePrice();
  const { updateSubscription } = useSubscription();
  
  // State for payment information
  const [plan, setPlan] = useState(null);
  const [sessionId, setSessionId] = useState('');
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  
  // Form state
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [formErrors, setFormErrors] = useState({});
  
  // Parse query parameters
  useEffect(() => {
    const fetchPlanDetails = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams(location.search);
        const sessionParam = params.get('session');
        const planId = params.get('plan');
        
        if (!sessionParam && !planId) {
          throw new Error('Missing session or plan information');
        }
        
        // Set session ID if available
        if (sessionParam) {
          setSessionId(sessionParam);
        }
        
        // Fetch plan details if plan ID is available
        if (planId) {
          const response = await getSubscriptionPlan(planId);
          
          if (response.success && response.plan) {
            setPlan(response.plan);
          } else {
            throw new Error('Failed to fetch plan details');
          }
        }
      } catch (err) {
        console.error('Error loading payment page:', err);
        setError(err.message || 'An error occurred while loading payment details');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPlanDetails();
  }, [location.search]);
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const errors = {};
    
    if (!cardNumber || cardNumber.length < 16) {
      errors.cardNumber = 'Please enter a valid card number';
    }
    
    if (!expiryDate || !expiryDate.match(/^\d{2}\/\d{2}$/)) {
      errors.expiryDate = 'Please enter a valid expiry date (MM/YY)';
    }
    
    if (!cvv || cvv.length < 3) {
      errors.cvv = 'Please enter a valid CVV';
    }
    
    if (!name) {
      errors.name = 'Please enter the cardholder name';
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    // Clear errors
    setFormErrors({});
    
    try {
      setProcessing(true);
      
      // Process payment
      const paymentDetails = {
        cardNumber,
        expiryDate,
        cvv,
        name
      };
      
      const response = await processPayment(sessionId, paymentDetails);
      
      if (response.success) {
        // Update subscription context
        updateSubscription({
          token: response.token,
          plan: plan.id,
          status: 'trialing'
        });
        
        // Redirect to confirmation page
        navigate(response.redirectUrl);
      } else {
        throw new Error(response.message || 'Payment processing failed');
      }
    } catch (err) {
      console.error('Error processing payment:', err);
      setError(err.message || 'An error occurred while processing your payment');
    } finally {
      setProcessing(false);
    }
  };
  
  // Handle card number formatting
  const handleCardNumberChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (input.length > 16) input = input.substr(0, 16);
    setCardNumber(input);
  };
  
  // Handle expiry date formatting
  const handleExpiryChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    
    if (input.length > 2) {
      input = input.substr(0, 2) + '/' + input.substr(2, 2);
    }
    
    setExpiryDate(input);
  };
  
  // Handle CVV formatting
  const handleCvvChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (input.length > 4) input = input.substr(0, 4);
    setCvv(input);
  };
  
  // Go back to plans page
  const handleBackToPlans = () => {
    navigate('/subscription-plans');
  };
  
  if (loading) {
    return (
      <PageContainer>
        <LoadingContainer>
          <LoadingSpinner />
          <LoadingText>Loading payment details...</LoadingText>
        </LoadingContainer>
      </PageContainer>
    );
  }
  
  if (error) {
    return (
      <PageContainer>
        <PaymentContainer>
          <PageTitle>Payment Error</PageTitle>
          <ErrorMessage>{error}</ErrorMessage>
          <BackLink onClick={handleBackToPlans}>Back to Subscription Plans</BackLink>
        </PaymentContainer>
      </PageContainer>
    );
  }
  
  if (!plan) {
    return (
      <PageContainer>
        <PaymentContainer>
          <PageTitle>Missing Plan Information</PageTitle>
          <ErrorMessage>No subscription plan was selected. Please return to the subscription page.</ErrorMessage>
          <BackLink onClick={handleBackToPlans}>Back to Subscription Plans</BackLink>
        </PaymentContainer>
      </PageContainer>
    );
  }
  
  return (
    <PageContainer>
      <PaymentContainer>
        <PageTitle>Complete Your Purchase</PageTitle>
        
        <OrderSummary>
          <SummaryRow>
            <SummaryLabel>Plan:</SummaryLabel>
            <SummaryValue>{plan.name}</SummaryValue>
          </SummaryRow>
          <SummaryRow>
            <SummaryLabel>Trial Period:</SummaryLabel>
            <SummaryValue>{plan.trialDays} days</SummaryValue>
          </SummaryRow>
          <SummaryRow>
            <SummaryLabel>First Billing Date:</SummaryLabel>
            <SummaryValue>
              {new Date(Date.now() + plan.trialDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB')}
            </SummaryValue>
          </SummaryRow>
          <SummaryRow>
            <SummaryLabel>Price After Trial:</SummaryLabel>
            <SummaryValue>{formatPrice(plan.price)} / month</SummaryValue>
          </SummaryRow>
        </OrderSummary>
        
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Cardholder Name</Label>
            <Input 
              type="text" 
              placeholder="John Smith" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={processing}
            />
            {formErrors.name && <ErrorMessage>{formErrors.name}</ErrorMessage>}
          </FormGroup>
          
          <FormGroup>
            <Label>Card Number</Label>
            <Input 
              type="text" 
              placeholder="1234 5678 9012 3456" 
              value={cardNumber}
              onChange={handleCardNumberChange}
              disabled={processing}
            />
            {formErrors.cardNumber && <ErrorMessage>{formErrors.cardNumber}</ErrorMessage>}
          </FormGroup>
          
          <Row>
            <InputGroupHalf>
              <Label>Expiry Date</Label>
              <Input 
                type="text" 
                placeholder="MM/YY" 
                value={expiryDate}
                onChange={handleExpiryChange}
                disabled={processing}
              />
              {formErrors.expiryDate && <ErrorMessage>{formErrors.expiryDate}</ErrorMessage>}
            </InputGroupHalf>
            
            <InputGroupHalf>
              <Label>CVV</Label>
              <Input 
                type="password" 
                placeholder="123" 
                value={cvv}
                onChange={handleCvvChange}
                disabled={processing}
              />
              {formErrors.cvv && <ErrorMessage>{formErrors.cvv}</ErrorMessage>}
            </InputGroupHalf>
          </Row>
          
          <SubmitButton type="submit" disabled={processing}>
            {processing ? 'Processing...' : 'Start Free Trial'}
          </SubmitButton>
        </form>
        
        <SecureText>
          All payments are secure and encrypted. No payment will be taken during the trial period.
        </SecureText>
        
        <BackLink onClick={handleBackToPlans}>Back to Subscription Plans</BackLink>
      </PaymentContainer>
    </PageContainer>
  );
};

export default PaymentPage;