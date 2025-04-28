import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useSubscription } from '../contexts/SubscriptionContext';

// Styled components
const RestrictedContainer = styled.div`
  border-radius: 12px;
  padding: 2rem;
  margin: 1rem 0;
  background: rgba(20, 20, 30, 0.9);
  border: 1px solid rgba(255, 51, 102, 0.2);
  text-align: center;
`;

const RestrictedIcon = styled.div`
  width: 60px;
  height: 60px;
  margin: 0 auto 1.5rem;
  
  svg {
    width: 100%;
    height: 100%;
    color: #FF3366;
  }
`;

const RestrictedTitle = styled.h2`
  font-size: 1.6rem;
  color: white;
  margin-bottom: 1rem;
`;

const RestrictedMessage = styled.p`
  font-size: 1rem;
  color: var(--light-text);
  margin-bottom: 1.5rem;
  line-height: 1.5;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const UpgradeButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(90deg, #FF3366, #FF9500);
  color: white;
  text-decoration: none;
  padding: 0.8rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  margin-top: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`;

/**
 * Access Control Component
 * 
 * Controls access to features based on subscription level
 * CURRENTLY DISABLED: All features are accessible regardless of subscription
 * 
 * @param {string} requiredPlan - The subscription plan level required ('basic', 'professional', 'enterprise')
 * @param {string} featureName - The name of the feature being accessed
 * @param {string} description - Description of the feature
 * @param {React.ReactNode} children - The content to render if user has access
 */
const AccessControl = ({ 
  requiredPlan = 'basic',
  featureName = 'Premium Feature',
  description = 'This feature requires a subscription to access.',
  children 
}) => {
  // TEMPORARY OVERRIDE: Always give access to all features regardless of subscription
  // This override provides full access to all features for development and testing
  const userHasAccess = true;
  
  // Always render children since subscriptions are disabled
  return children;
  
  /* SUBSCRIPTION CODE TEMPORARILY DISABLED
  const { hasAccess } = useSubscription();
  
  // Check if user has access to the required plan level
  const userHasAccess = hasAccess(requiredPlan);
  
  // If user has access, render children
  if (userHasAccess) {
    return children;
  }
  
  // Message based on required plan
  let upgradeMessage = '';
  
  switch (requiredPlan) {
    case 'professional':
      upgradeMessage = 'Upgrade to the Professional or Enterprise plan to unlock this feature.';
      break;
    case 'enterprise':
      upgradeMessage = 'Upgrade to the Enterprise plan to unlock this feature.';
      break;
    default:
      upgradeMessage = 'Subscribe to any plan to unlock this feature.';
  }
  
  // If user doesn't have access, render restricted content
  return (
    <RestrictedContainer>
      <RestrictedIcon>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 0h24v24H0V0z" fill="none"/>
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
        </svg>
      </RestrictedIcon>
      
      <RestrictedTitle>{featureName}</RestrictedTitle>
      
      <RestrictedMessage>
        {description}
        <br />
        {upgradeMessage}
      </RestrictedMessage>
      
      <UpgradeButton to="/subscription-plans">
        View Subscription Plans
      </UpgradeButton>
    </RestrictedContainer>
  );
  */
};

export default AccessControl;