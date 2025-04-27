import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { getSubscription } from '../api/subscriptionApi';

// Styled Components
const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 3rem 1rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
`;

const ConfirmationCard = styled.div`
  background: rgba(20, 20, 30, 0.8);
  border-radius: 12px;
  padding: 2.5rem;
  margin: 2rem 0;
  border: 1px solid rgba(255, 51, 102, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
`;

const SubscriptionDetails = styled.div`
  margin: 2rem 0;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  text-align: left;
`;

const DetailItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  
  &:last-child {
    border-bottom: none;
  }
`;

const DetailLabel = styled.span`
  color: rgba(255, 255, 255, 0.7);
`;

const DetailValue = styled.span`
  color: white;
  font-weight: 500;
`;

const Message = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--light-text);
  margin: 1.5rem 0;
`;

const Button = styled.button`
  background: linear-gradient(90deg, #FF3366, #FF9500);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-3px);
    box-shadow: 0 7px 15px rgba(255, 51, 102, 0.4);
  }
`;

const pulseAnimation = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.9;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const SuccessIcon = styled.div`
  width: 80px;
  height: 80px;
  background: rgba(0, 255, 100, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem auto;
  animation: ${pulseAnimation} 2s infinite;
  
  &::before {
    content: '✓';
    color: #00FF64;
    font-size: 2.5rem;
    font-weight: bold;
  }
`;

const ErrorIcon = styled.div`
  width: 80px;
  height: 80px;
  background: rgba(255, 50, 50, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem auto;
  
  &::before {
    content: '×';
    color: #FF3232;
    font-size: 2.5rem;
    font-weight: bold;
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
  animation: ${spinAnimation} 1s linear infinite;
  margin-bottom: 1.5rem;
`;

// Main Component
const SubscriptionConfirmation = () => {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchSubscriptionDetails = async () => {
      try {
        const params = new URLSearchParams(location.search);
        const subscriptionId = params.get('id');
        
        if (!subscriptionId) {
          throw new Error('No subscription ID provided');
        }
        
        setLoading(true);
        const response = await getSubscription(subscriptionId);
        
        if (response.success && response.subscription) {
          setSubscription(response.subscription);
        } else {
          throw new Error(response.message || 'Failed to fetch subscription details');
        }
      } catch (err) {
        console.error('Error fetching subscription details:', err);
        setError(err.message || 'An error occurred while fetching subscription details');
      } finally {
        setLoading(false);
      }
    };
    
    fetchSubscriptionDetails();
  }, [location.search]);
  
  const handleGoHome = () => {
    navigate('/');
  };
  
  if (loading) {
    return (
      <Container>
        <LoadingContainer>
          <LoadingSpinner />
          <Message>Loading subscription details...</Message>
        </LoadingContainer>
      </Container>
    );
  }
  
  if (error) {
    return (
      <Container>
        <ErrorIcon />
        <Title>Subscription Error</Title>
        <ConfirmationCard>
          <Message>{error}</Message>
          <Message>Please try again or contact our support team for assistance.</Message>
          <Button onClick={handleGoHome}>Return to Home</Button>
        </ConfirmationCard>
      </Container>
    );
  }
  
  // Format date to a user-friendly string
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric'
    });
  };
  
  return (
    <Container>
      <SuccessIcon />
      <Title>Subscription Confirmed!</Title>
      <ConfirmationCard>
        <Message>
          Thank you for subscribing to Audify AI. Your subscription has been successfully activated
          and your trial period has begun. You now have access to all premium features.
        </Message>
        
        <SubscriptionDetails>
          <DetailItem>
            <DetailLabel>Plan:</DetailLabel>
            <DetailValue>{subscription.plan.name}</DetailValue>
          </DetailItem>
          <DetailItem>
            <DetailLabel>Price:</DetailLabel>
            <DetailValue>£{subscription.plan.price} / month</DetailValue>
          </DetailItem>
          <DetailItem>
            <DetailLabel>Trial Period:</DetailLabel>
            <DetailValue>{subscription.plan.trialDays} days</DetailValue>
          </DetailItem>
          <DetailItem>
            <DetailLabel>Trial Ends:</DetailLabel>
            <DetailValue>{formatDate(subscription.trialEndDate)}</DetailValue>
          </DetailItem>
          <DetailItem>
            <DetailLabel>First Billing Date:</DetailLabel>
            <DetailValue>{formatDate(subscription.nextBillingDate)}</DetailValue>
          </DetailItem>
        </SubscriptionDetails>
        
        <Message>
          During your trial period, you can cancel at any time without being charged.
          After the trial period, your subscription will automatically continue at the regular price.
        </Message>
        
        <Button onClick={handleGoHome}>Start Using Premium Features</Button>
      </ConfirmationCard>
    </Container>
  );
};

export default SubscriptionConfirmation;