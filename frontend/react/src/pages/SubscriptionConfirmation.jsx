import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaCheckCircle, FaRegClock, FaArrowRight } from 'react-icons/fa';
import axios from 'axios';

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  padding: 3rem 1rem;
  background: var(--gradient-main);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ConfirmationCard = styled.div`
  background: linear-gradient(135deg, rgba(40, 40, 60, 0.8), rgba(30, 30, 45, 0.8));
  border-radius: 12px;
  padding: 3rem 2rem;
  width: 100%;
  max-width: 600px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  text-align: center;
  
  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

const SuccessIcon = styled.div`
  font-size: 5rem;
  color: #4CD964;
  margin-bottom: 1.5rem;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 1.7rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  opacity: 0.8;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const TrialInfo = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1.5rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 1rem;
`;

const TrialTime = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
  
  .icon {
    color: #FF9500;
  }
`;

const PlanInfo = styled.div`
  margin-top: 0.5rem;
  font-size: 1rem;
  
  .name {
    font-weight: 600;
    color: #FF2D55;
  }
`;

const ActionButton = styled.button`
  background: linear-gradient(90deg, #FF9500, #FF2D55);
  color: white;
  border: none;
  border-radius: 50px;
  padding: 0.9rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  margin-top: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 15px rgba(255, 45, 85, 0.3);
  }
`;

const SubscriptionDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 1.5rem;
  text-align: left;
  margin-top: 2rem;
  
  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }
  
  .detail-row {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: 0.5rem;
    
    &:last-child {
      border-bottom: none;
    }
    
    .label {
      opacity: 0.7;
    }
    
    .value {
      font-weight: 600;
    }
  }
`;

const SubscriptionConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Extract the subscription plan from query parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const planId = searchParams.get('plan') || 'professional'; // default to professional if no plan specified
    
    const fetchSubscriptionDetails = async () => {
      try {
        setLoading(true);
        // In a real implementation, this would fetch the subscription details from the backend
        // For demo purposes, we're simulating this with a timeout and predefined data
        
        // Simulated API call
        // const response = await axios.get(`/api/subscriptions/${planId}`);
        // setSubscription(response.data);
        
        // Simulated response based on plan ID
        setTimeout(() => {
          const plans = {
            starter: {
              name: 'Starter',
              price: '$9.99',
              trialDays: 3,
              nextBillingDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
              features: [
                'Basic voice enhancement',
                '5 hours of processing per month',
                'Standard transcription',
                'Basic audio file conversion'
              ]
            },
            professional: {
              name: 'Professional',
              price: '$24.99',
              trialDays: 3,
              nextBillingDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
              features: [
                'Advanced voice enhancement',
                '20 hours of processing per month',
                'Advanced transcription with speaker labels',
                'All audio format conversion',
                'Advanced spectrum decomposition',
                'Basic spatial audio processing'
              ]
            },
            enterprise: {
              name: 'Enterprise',
              price: '$49.99',
              trialDays: 3,
              nextBillingDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
              features: [
                'State-of-the-art voice enhancement',
                'Unlimited processing hours',
                'Premium transcription with time codes',
                'All audio format conversion',
                'Premium spectrum decomposition',
                'Advanced Dolby Atmos spatial audio',
                'AI-powered speaker identification & profiles'
              ]
            }
          };
          
          setSubscription(plans[planId] || plans.professional);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching subscription details:', error);
        setLoading(false);
      }
    };
    
    fetchSubscriptionDetails();
  }, [location.search]);
  
  if (loading) {
    return (
      <Container>
        <ConfirmationCard>
          <div>Loading subscription details...</div>
        </ConfirmationCard>
      </Container>
    );
  }
  
  if (!subscription) {
    return (
      <Container>
        <ConfirmationCard>
          <div>Error loading subscription details. Please try again.</div>
          <ActionButton onClick={() => navigate('/subscription-plans')}>
            Back to Plans
          </ActionButton>
        </ConfirmationCard>
      </Container>
    );
  }
  
  return (
    <Container>
      <ConfirmationCard>
        <SuccessIcon>
          <FaCheckCircle />
        </SuccessIcon>
        
        <Title>Your Trial Has Started!</Title>
        <Subtitle>
          Thank you for starting your free trial of Audify AI. You now have full access to all features included in your selected plan.
        </Subtitle>
        
        <TrialInfo>
          <TrialTime>
            <FaRegClock className="icon" />
            <span>{subscription.trialDays}-Day Free Trial</span>
          </TrialTime>
          
          <PlanInfo>
            <div>You've selected the <span className="name">{subscription.name} Plan</span></div>
            <div>{subscription.price}/month after trial</div>
          </PlanInfo>
        </TrialInfo>
        
        <SubscriptionDetails>
          <h3>Subscription Details</h3>
          
          <div className="detail-row">
            <div className="label">Plan</div>
            <div className="value">{subscription.name}</div>
          </div>
          
          <div className="detail-row">
            <div className="label">Trial Period</div>
            <div className="value">{subscription.trialDays} Days</div>
          </div>
          
          <div className="detail-row">
            <div className="label">Next Billing Date</div>
            <div className="value">{subscription.nextBillingDate}</div>
          </div>
          
          <div className="detail-row">
            <div className="label">Monthly Price</div>
            <div className="value">{subscription.price}</div>
          </div>
        </SubscriptionDetails>
        
        <ActionButton onClick={() => navigate('/merged-audio-processor')}>
          Start Using Audify AI <FaArrowRight />
        </ActionButton>
      </ConfirmationCard>
    </Container>
  );
};

export default SubscriptionConfirmation;