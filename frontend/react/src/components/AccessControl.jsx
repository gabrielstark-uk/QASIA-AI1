import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { useSubscription } from '../contexts/SubscriptionContext';

// Styled components
const OverlayContainer = styled.div`
  position: relative;
  width: 100%;
`;

const ContentWrapper = styled.div`
  position: relative;
  width: 100%;
  filter: ${props => props.$blur ? 'blur(5px)' : 'none'};
  pointer-events: ${props => props.$blur ? 'none' : 'auto'};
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

const PremiumOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(20, 20, 30, 0.85);
  backdrop-filter: blur(8px);
  z-index: 10;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
`;

const PremiumTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const PremiumDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--light-text);
  margin-bottom: 2rem;
  max-width: 500px;
`;

const SubscribeButton = styled.button`
  background: linear-gradient(90deg, #FF3366, #FF9500);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${pulseAnimation} 2s infinite;
  
  &:hover {
    transform: translateY(-3px);
    opacity: 0.9;
  }
`;

const PremiumIcon = styled.div`
  width: 80px;
  height: 80px;
  background: rgba(255, 51, 102, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  color: rgba(255, 51, 102, 0.9);
  
  &::before {
    content: '★';
  }
`;

// Main component
const AccessControl = ({ 
  children, 
  requiredPlan = 'basic', 
  showContent = true,
  previewMode = false 
}) => {
  const { subscription, isLoading } = useSubscription();
  const navigate = useNavigate();
  
  // Helper function to determine if user has required access
  const hasRequiredAccess = () => {
    if (!subscription.isActive) return false;
    
    // Simple plan hierarchy: enterprise > professional > basic
    const planHierarchy = {
      'basic': 1,
      'professional': 2,
      'enterprise': 3
    };
    
    const userPlanLevel = planHierarchy[subscription.plan] || 0;
    const requiredPlanLevel = planHierarchy[requiredPlan] || 1;
    
    return userPlanLevel >= requiredPlanLevel;
  };
  
  // Navigate to subscription plans
  const handleSubscribe = () => {
    navigate('/subscription-plans');
  };
  
  // If loading subscription status, don't show anything yet
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  // If user has access, show the children
  if (hasRequiredAccess()) {
    return children;
  }
  
  // If we're not showing restricted content, show CTA only
  if (!showContent) {
    return (
      <PremiumOverlay>
        <PremiumIcon />
        <PremiumTitle>Premium Feature</PremiumTitle>
        <PremiumDescription>
          This feature requires a {requiredPlan === 'professional' ? 'Professional' : 
          requiredPlan === 'enterprise' ? 'Enterprise' : 'Basic'} subscription plan.
          Upgrade now to unlock access to this and other premium features.
        </PremiumDescription>
        <SubscribeButton onClick={handleSubscribe}>
          View Plans
        </SubscribeButton>
      </PremiumOverlay>
    );
  }
  
  // For preview mode with restricted access, show blurred content with overlay
  return (
    <OverlayContainer>
      <ContentWrapper $blur={!previewMode}>
        {children}
      </ContentWrapper>
      
      <PremiumOverlay>
        <PremiumIcon />
        <PremiumTitle>Premium Feature</PremiumTitle>
        <PremiumDescription>
          This feature requires a {requiredPlan === 'professional' ? 'Professional' : 
          requiredPlan === 'enterprise' ? 'Enterprise' : 'Basic'} subscription plan.
          Upgrade now to unlock access to all premium features.
        </PremiumDescription>
        <SubscribeButton onClick={handleSubscribe}>
          View Plans
        </SubscribeButton>
      </PremiumOverlay>
    </OverlayContainer>
  );
};

export default AccessControl;