import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import { usePrice } from '../contexts/PriceContext';
import { getSubscriptionPlans, createSubscription } from '../api/subscriptionApi';

// Styled components
const PageContainer = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 3rem 1rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
  text-align: center;
`;

const PageDescription = styled.p`
  font-size: 1.1rem;
  color: var(--light-text);
  text-align: center;
  max-width: 700px;
  margin: 0 auto 3rem auto;
  line-height: 1.6;
`;

const PlansContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.4);
  }
  70% {
    box-shadow: 0 0 0 20px rgba(255, 51, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0);
  }
`;

const highlightAnimation = keyframes`
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0);
  }
`;

const PlanCard = styled.div`
  background: rgba(20, 20, 30, 0.8);
  border-radius: 12px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  ${props => props.$popular && `
    border: 1px solid rgba(255, 51, 102, 0.3);
    transform: translateY(-10px) scale(1.05);
    z-index: 2;
    animation: ${css`${pulseAnimation} 2s infinite`};
    
    &:before {
      content: 'MOST POPULAR';
      position: absolute;
      top: 12px;
      right: 12px;
      background: linear-gradient(90deg, #FF3366, #FF9500);
      color: white;
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.3rem 0.8rem;
      border-radius: 20px;
      letter-spacing: 0.5px;
    }
  `}
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
    border-color: rgba(255, 51, 102, 0.3);
  }
`;

const PlanName = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  color: white;
  font-weight: 700;
`;

const PlanPrice = styled.div`
  margin: 1.5rem 0;
  
  span.price {
    font-size: 2.5rem;
    font-weight: 700;
    color: #FF3366;
  }
  
  span.period {
    font-size: 1rem;
    color: var(--light-text);
    margin-left: 0.3rem;
  }
`;

const TrialNotice = styled.div`
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  
  strong {
    color: white;
  }
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
  flex-grow: 1;
`;

const Feature = styled.li`
  padding: 0.8rem 0;
  color: var(--light-text);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:before {
    content: '✓';
    color: #FF3366;
    margin-right: 0.8rem;
    font-weight: bold;
  }
`;

const PlanButton = styled.button`
  background: ${props => props.$popular 
    ? 'linear-gradient(90deg, #FF3366, #FF9500)'
    : 'rgba(255, 255, 255, 0.1)'};
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.$popular 
      ? 'linear-gradient(90deg, #FF3366, #FF9500)'
      : 'rgba(255, 255, 255, 0.2)'};
    transform: translateY(-3px);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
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
  ${css`animation: ${css`${spinAnimation} 1s linear infinite`};`}
  margin-bottom: 1.5rem;
`;

const LoadingText = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
`;

const ErrorMessage = styled.div`
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  padding: 1rem;
  border-radius: 8px;
  color: #FF3366;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const ComparisonTable = styled.div`
  background: rgba(20, 20, 30, 0.7);
  border-radius: 12px;
  margin-top: 3rem;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  background: rgba(0, 0, 0, 0.2);
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  
  @media (max-width: 768px) {
    grid-template-columns: 2fr repeat(3, 1fr);
  }
  
  @media (max-width: 576px) {
    display: none;
  }
`;

const TableHeaderCell = styled.div`
  font-weight: 600;
  color: white;
  text-align: center;
  
  &:first-child {
    text-align: left;
  }
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 2fr repeat(3, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 0.5rem;
    
    &:not(:last-child) {
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      padding-bottom: 1.5rem;
      margin-bottom: 1.5rem;
    }
  }
`;

const FeatureLabel = styled.div`
  color: var(--light-text);
  
  @media (max-width: 576px) {
    font-weight: 600;
    color: white;
    margin-bottom: 0.5rem;
  }
`;

const FeatureStatus = styled.div`
  text-align: center;
  
  svg {
    width: 20px;
    height: 20px;
  }
  
  svg.check {
    color: #4CAF50;
  }
  
  svg.cross {
    color: rgba(255, 255, 255, 0.3);
  }
  
  @media (max-width: 576px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
    
    div {
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 0.5rem;
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 0.8rem;
      
      span {
        display: block;
        margin-top: 0.3rem;
        color: var(--light-text);
      }
    }
  }
`;

const MobilePlanLabel = styled.span`
  display: none;
  
  @media (max-width: 576px) {
    display: block;
    font-size: 0.8rem;
    color: var(--light-text);
    margin-top: 0.3rem;
  }
`;

const CheckIcon = () => (
  <svg className="check" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M0 0h24v24H0V0z" fill="none"/>
    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
  </svg>
);

const CrossIcon = () => (
  <svg className="cross" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M0 0h24v24H0V0z" fill="none"/>
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
  </svg>
);

// Main component
const SubscriptionPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingPlan, setProcessingPlan] = useState(null);
  const [error, setError] = useState(null);
  
  const { formatPrice } = usePrice();
  const navigate = useNavigate();
  
  // Fetch subscription plans
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const plansData = await getSubscriptionPlans();
        setPlans(plansData);
      } catch (err) {
        console.error('Error fetching subscription plans:', err);
        setError('Failed to load subscription plans. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPlans();
  }, []);
  
  // Handle subscription selection
  const handleSelectPlan = async (planId) => {
    try {
      setProcessingPlan(planId);
      setError(null);
      
      const response = await createSubscription(planId);
      
      if (response.success) {
        // Show success message and redirect
        navigate(response.redirectUrl);
      } else if (response.redirectUrl) {
        // Need authentication first
        navigate(response.redirectUrl);
      } else {
        throw new Error(response.message || 'Failed to create subscription');
      }
    } catch (err) {
      console.error('Error selecting plan:', err);
      setError(err.message || 'Failed to process your subscription. Please try again later.');
    } finally {
      setProcessingPlan(null);
    }
  };
  
  // Feature comparison data
  const featureComparison = [
    {
      feature: 'Voice Enhancement',
      basic: true,
      professional: true,
      enterprise: true
    },
    {
      feature: 'Basic Transcription',
      basic: true,
      professional: true,
      enterprise: true
    },
    {
      feature: 'Noise Reduction',
      basic: true,
      professional: true,
      enterprise: true
    },
    {
      feature: 'Speaker Recognition',
      basic: false,
      professional: true,
      enterprise: true
    },
    {
      feature: 'Audio Component Splitting',
      basic: false,
      professional: true,
      enterprise: true
    },
    {
      feature: 'Real-time Processing',
      basic: false,
      professional: false,
      enterprise: true
    },
    {
      feature: 'Spatial Audio',
      basic: false,
      professional: false,
      enterprise: true
    },
    {
      feature: 'API Access',
      basic: false,
      professional: false,
      enterprise: true
    },
    {
      feature: 'Custom Integration Solutions',
      basic: false,
      professional: false,
      enterprise: true
    }
  ];
  
  if (loading) {
    return (
      <PageContainer>
        <LoadingContainer>
          <LoadingSpinner />
          <LoadingText>Loading subscription plans...</LoadingText>
        </LoadingContainer>
      </PageContainer>
    );
  }
  
  return (
    <PageContainer>
      <PageTitle>Choose Your Plan</PageTitle>
      <PageDescription>
        Unlock advanced audio processing capabilities with our premium subscription plans.
        All plans come with a 3-day free trial period.
      </PageDescription>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <PlansContainer>
        {plans.map((plan, index) => (
          <PlanCard key={plan.id} $popular={plan.id === 'professional'}>
            <PlanName>{plan.name}</PlanName>
            <PlanPrice>
              <span className="price">{formatPrice(plan.price)}</span>
              <span className="period">/ month</span>
            </PlanPrice>
            
            <TrialNotice>
              <strong>{plan.trialDays}-day free trial</strong> - No payment needed today
            </TrialNotice>
            
            <FeaturesList>
              {plan.features.map((feature, i) => (
                <Feature key={i}>{feature}</Feature>
              ))}
            </FeaturesList>
            
            <PlanButton
              $popular={plan.id === 'professional'}
              onClick={() => handleSelectPlan(plan.id)}
              disabled={processingPlan === plan.id}
            >
              {processingPlan === plan.id ? 'Processing...' : 'Start Free Trial'}
            </PlanButton>
          </PlanCard>
        ))}
      </PlansContainer>
      
      <ComparisonTable>
        <TableHeader>
          <TableHeaderCell>Feature</TableHeaderCell>
          <TableHeaderCell>Basic</TableHeaderCell>
          <TableHeaderCell>Professional</TableHeaderCell>
          <TableHeaderCell>Enterprise</TableHeaderCell>
        </TableHeader>
        
        {featureComparison.map((item, index) => (
          <TableRow key={index}>
            <FeatureLabel>{item.feature}</FeatureLabel>
            
            <FeatureStatus>
              {item.basic ? <CheckIcon /> : <CrossIcon />}
              <MobilePlanLabel>Basic</MobilePlanLabel>
            </FeatureStatus>
            
            <FeatureStatus>
              {item.professional ? <CheckIcon /> : <CrossIcon />}
              <MobilePlanLabel>Professional</MobilePlanLabel>
            </FeatureStatus>
            
            <FeatureStatus>
              {item.enterprise ? <CheckIcon /> : <CrossIcon />}
              <MobilePlanLabel>Enterprise</MobilePlanLabel>
            </FeatureStatus>
          </TableRow>
        ))}
      </ComparisonTable>
    </PageContainer>
  );
};

export default SubscriptionPlans;