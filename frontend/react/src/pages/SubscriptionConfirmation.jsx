import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes, css  } from 'styled-components';
import { useSubscription } from '../contexts/SubscriptionContext';
import { usePrice } from '../contexts/PriceContext';
import { getSubscriptionPlan } from '../api/subscriptionApi';

// Styled components
const PageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 3rem 1rem;
`;

const ConfirmationCard = styled.div`
  background: rgba(20, 20, 30, 0.8);
  border-radius: 12px;
  padding: 3rem 2rem;
  text-align: center;
  border: 1px solid rgba(255, 51, 102, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
`;

const checkmarkAnimation = keyframes`
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const SuccessIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #4CAF50, #8BC34A);
  border-radius: 50%;
  margin: 0 auto 2rem auto;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${css`${checkmarkAnimation} 0.5s ease-out`};
  
  svg {
    width: 40px;
    height: 40px;
    color: white;
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  color: white;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: var(--light-text);
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const DetailsContainer = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
`;

const DetailsRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  
  &:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
`;

const DetailsLabel = styled.span`
  color: rgba(255, 255, 255, 0.7);
`;

const DetailsValue = styled.span`
  color: white;
  font-weight: 500;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
  
  @media (max-width: 576px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  color: white;
  text-decoration: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-block;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  text-decoration: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.2);
  }
`;

const NextStepsContainer = styled.div`
  margin-top: 3rem;
`;

const NextStepsTitle = styled.h2`
  font-size: 1.5rem;
  color: white;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const StepsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const Step = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 3px solid #FF3366;
`;

const StepNumber = styled.div`
  display: inline-block;
  width: 30px;
  height: 30px;
  background: #FF3366;
  border-radius: 50%;
  text-align: center;
  line-height: 30px;
  color: white;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const StepTitle = styled.h3`
  font-size: 1.2rem;
  color: white;
  margin-bottom: 0.5rem;
`;

const StepDescription = styled.p`
  font-size: 0.9rem;
  color: var(--light-text);
  line-height: 1.6;
`;

// Main Component
const SubscriptionConfirmation = () => {
  const { plan, status, updateSubscription } = useSubscription();
  const { formatPrice } = usePrice();
  
  // Fetch plan details if needed
  useEffect(() => {
    const fetchPlanDetails = async () => {
      if (plan) {
        try {
          const response = await getSubscriptionPlan(plan);
          
          if (response.success && response.plan) {
            const trialEndDate = new Date();
            trialEndDate.setDate(trialEndDate.getDate() + response.plan.trialDays);
            
            updateSubscription({
              planDetails: response.plan,
              status: 'trialing',
              expiresAt: trialEndDate.toISOString()
            });
          }
        } catch (error) {
          console.error('Error fetching plan details:', error);
        }
      }
    };
    
    fetchPlanDetails();
  }, [plan, updateSubscription]);
  
  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
  };
  
  // Calculate trial end date
  const trialEndDate = new Date();
  trialEndDate.setDate(trialEndDate.getDate() + 3); // Default to 3 days if plan details not loaded yet
  
  return (
    <PageContainer>
      <ConfirmationCard>
        <SuccessIcon>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M0 0h24v24H0V0z" fill="none"/>
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
        </SuccessIcon>
        
        <Title>Subscription Confirmed!</Title>
        <Subtitle>
          Thank you for subscribing to Audify AI. Your trial period has started and you now have
          access to all the premium features.
        </Subtitle>
        
        <DetailsContainer>
          <DetailsRow>
            <DetailsLabel>Plan</DetailsLabel>
            <DetailsValue>{plan === 'basic' ? 'Basic Plan' : plan === 'professional' ? 'Professional Plan' : 'Enterprise Plan'}</DetailsValue>
          </DetailsRow>
          
          <DetailsRow>
            <DetailsLabel>Status</DetailsLabel>
            <DetailsValue>Trial Period</DetailsValue>
          </DetailsRow>
          
          <DetailsRow>
            <DetailsLabel>Trial Ends</DetailsLabel>
            <DetailsValue>{formatDate(trialEndDate)}</DetailsValue>
          </DetailsRow>
          
          <DetailsRow>
            <DetailsLabel>Billing After Trial</DetailsLabel>
            <DetailsValue>
              {plan === 'basic' 
                ? formatPrice(9.99) 
                : plan === 'professional' 
                  ? formatPrice(19.99) 
                  : formatPrice(39.99)
              } / month
            </DetailsValue>
          </DetailsRow>
        </DetailsContainer>
        
        <Subtitle>
          You won't be charged during the trial period. You can cancel anytime before the trial ends.
        </Subtitle>
        
        <ButtonContainer>
          <PrimaryButton to="/merged-audio-processor">Try Advanced Features</PrimaryButton>
          <SecondaryButton to="/">Back to Home</SecondaryButton>
        </ButtonContainer>
      </ConfirmationCard>
      
      <NextStepsContainer>
        <NextStepsTitle>What's Next?</NextStepsTitle>
        
        <StepsList>
          <Step>
            <StepNumber>1</StepNumber>
            <StepTitle>Explore Premium Features</StepTitle>
            <StepDescription>
              Try out all the premium features that are now available with your subscription.
              Dive into advanced audio processing, speaker recognition, and spatial audio tools.
            </StepDescription>
          </Step>
          
          <Step>
            <StepNumber>2</StepNumber>
            <StepTitle>Process Your Audio</StepTitle>
            <StepDescription>
              Upload your audio files to process them with our professional-grade enhancement algorithms.
              Experience the difference in quality with our premium features.
            </StepDescription>
          </Step>
          
          <Step>
            <StepNumber>3</StepNumber>
            <StepTitle>Manage Your Subscription</StepTitle>
            <StepDescription>
              You can manage your subscription settings, update your payment information, or cancel
              anytime from your account dashboard.
            </StepDescription>
          </Step>
        </StepsList>
      </NextStepsContainer>
    </PageContainer>
  );
};

export default SubscriptionConfirmation;