import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import { getSubscriptionPlans, startSubscription } from '../api/subscriptionApi';

// Styled Components
const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  text-align: center;
`;

const PageDescription = styled.p`
  font-size: 1.1rem;
  color: var(--light-text);
  text-align: center;
  max-width: 800px;
  margin: 0 auto 3rem auto;
  line-height: 1.6;
`;

const PlansContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// Animation keyframes
const glow = keyframes`
  0% {
    box-shadow: 0 0 10px rgba(255, 51, 102, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 51, 102, 0.8), 0 0 30px rgba(255, 51, 102, 0.3);
  }
  100% {
    box-shadow: 0 0 10px rgba(255, 51, 102, 0.5);
  }
`;

const floatAnimation = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const PlanCard = styled.div`
  background: rgba(20, 20, 30, 0.8);
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid rgba(255, 51, 102, 0.2);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  ${props => props.$featured && css`
    background: linear-gradient(135deg, rgba(30, 30, 45, 0.9), rgba(40, 40, 60, 0.9));
    transform: scale(1.03);
    z-index: 1;
    border: 1px solid rgba(255, 51, 102, 0.5);
    animation: ${floatAnimation} 6s ease-in-out infinite;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #FF3366, #FF9500);
    }
  `}
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
    border-color: rgba(255, 51, 102, 0.6);
    animation: ${glow} 2s infinite;
    
    ${props => props.$featured && css`
      transform: translateY(-15px) scale(1.05);
    `}
  }
`;

const PlanName = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  color: white;
  
  ${props => props.$featured && css`
    background: linear-gradient(90deg, #FF3366, #FF9500);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  `}
`;

const PlanPrice = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
  display: flex;
  align-items: center;
  
  span {
    font-size: 1rem;
    opacity: 0.7;
    margin-left: 0.5rem;
  }
`;

const PlanTrial = styled.div`
  padding: 0.5rem 1rem;
  background: rgba(255, 51, 102, 0.2);
  border-radius: 20px;
  display: inline-block;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: #FF3366;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
`;

const Feature = styled.li`
  margin-bottom: 0.8rem;
  display: flex;
  align-items: center;
  color: var(--light-text);
  
  &:before {
    content: '✓';
    margin-right: 0.8rem;
    color: #FF3366;
    font-weight: bold;
  }
`;

const PlanButton = styled.button`
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  margin-top: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => props.$featured 
    ? css`
      background: linear-gradient(90deg, #FF3366, #FF9500);
      color: white;
      
      &:hover {
        opacity: 0.9;
        transform: translateY(-3px);
        box-shadow: 0 7px 15px rgba(255, 51, 102, 0.4);
      }
    `
    : css`
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.2);
      
      &:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: translateY(-3px);
      }
    `}
    
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
  color: var(--light-text);
  font-size: 1.2rem;
`;

const ErrorContainer = styled.div`
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  padding: 1rem;
  border-radius: 8px;
  color: #FF3366;
  text-align: center;
  margin: 2rem 0;
`;

// Main Component
const SubscriptionPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subscribing, setSubscribing] = useState(false);
  const navigate = useNavigate();
  
  // Fetch all subscription plans
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const response = await getSubscriptionPlans();
        
        if (response.success && response.plans) {
          // Convert object to array and sort plans by price
          const plansArray = Object.values(response.plans).sort((a, b) => a.price - b.price);
          setPlans(plansArray);
        } else {
          throw new Error('Failed to fetch plans');
        }
      } catch (err) {
        console.error('Error fetching subscription plans:', err);
        setError('Unable to load subscription plans. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPlans();
  }, []);
  
  // Start a subscription
  const handleSubscribe = async (planId) => {
    try {
      setSubscribing(true);
      const response = await startSubscription({ planId });
      
      if (response.success && response.redirectUrl) {
        // Redirect to confirmation page
        navigate(response.redirectUrl);
      } else {
        throw new Error('Failed to start subscription');
      }
    } catch (err) {
      console.error('Error starting subscription:', err);
      setError('Unable to start subscription. Please try again later.');
    } finally {
      setSubscribing(false);
    }
  };
  
  if (loading) {
    return (
      <PageContainer>
        <LoadingContainer>Loading subscription plans...</LoadingContainer>
      </PageContainer>
    );
  }
  
  return (
    <PageContainer>
      <PageTitle>Choose Your Subscription Plan</PageTitle>
      <PageDescription>
        Unlock the full potential of Audify AI with our premium subscription plans. 
        All plans include a 3-day trial period, so you can experience the advanced features before committing.
      </PageDescription>
      
      {error && <ErrorContainer>{error}</ErrorContainer>}
      
      <PlansContainer>
        {plans.map((plan, index) => {
          const isProfessional = plan.id === 'professional';
          
          return (
            <PlanCard key={plan.id} $featured={isProfessional}>
              <PlanName $featured={isProfessional}>{plan.name}</PlanName>
              <PlanPrice>£{plan.price} <span>/ month</span></PlanPrice>
              <PlanTrial>{plan.trialDays}-Day Free Trial</PlanTrial>
              
              <FeatureList>
                {plan.features.map((feature, i) => (
                  <Feature key={i}>{feature}</Feature>
                ))}
              </FeatureList>
              
              <PlanButton 
                $featured={isProfessional}
                onClick={() => handleSubscribe(plan.id)}
                disabled={subscribing}
              >
                {subscribing ? 'Processing...' : 'Start Free Trial'}
              </PlanButton>
            </PlanCard>
          );
        })}
      </PlansContainer>
    </PageContainer>
  );
};

export default SubscriptionPlans;