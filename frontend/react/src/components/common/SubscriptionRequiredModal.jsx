import React from 'react';
import styled from 'styled-components';
import { FiCreditCard, FiLock, FiAward } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  z-index: 1000;
  display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  padding: 1rem;
`;

const ModalContainer = styled.div`
  background: rgba(20, 20, 30, 0.95);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 0, 51, 0.3);
  max-width: 500px;
  width: 100%;
  padding: 2rem;
  color: white;
  border: 1px solid rgba(255, 51, 102, 0.3);
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 100px;
    height: 100px;
    background: linear-gradient(45deg, transparent, rgba(255, 59, 48, 0.3));
    border-radius: 0 0 0 100%;
    z-index: -1;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  
  svg {
    font-size: 1.8rem;
    color: var(--color-primary);
    margin-right: 1rem;
  }
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  background: linear-gradient(90deg, #FFF, #FF3B30);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const ModalContent = styled.div`
  margin-bottom: 1.5rem;
`;

const Message = styled.p`
  font-size: 1.1rem;
  line-height: 1.5;
  margin-bottom: 1.5rem;
`;

const FeaturesList = styled.ul`
  margin: 1.5rem 0;
  padding-left: 1rem;
`;

const FeatureItem = styled.li`
  margin-bottom: 0.75rem;
  display: flex;
  align-items: flex-start;
  
  &:before {
    content: '✓';
    margin-right: 0.75rem;
    color: ${({ tier }) => {
      switch(tier) {
        case 'basic': return 'var(--color-tier-basic)';
        case 'pro': return 'var(--color-tier-pro)';
        case 'professional': return 'var(--color-tier-pro)';
        case 'ultimate': return 'var(--color-tier-ultimate)';
        default: return 'var(--color-primary)';
      }
    }};
  }
`;

const TierBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-left: 0.5rem;
  background: ${({ tier }) => {
    switch(tier.toLowerCase()) {
      case 'basic': return 'var(--color-tier-basic)';
      case 'pro': return 'var(--color-tier-pro)';
      case 'professional': return 'var(--color-tier-pro)';
      case 'ultimate': return 'var(--color-tier-ultimate)';
      default: return 'var(--color-primary)';
    }
  }};
  color: white;
`;

const Button = styled(Link)`
  display: inline-block;
  background: var(--color-primary);
  color: white;
  text-decoration: none;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  
  &:hover {
    background: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 59, 48, 0.3);
  }
`;

const SecondaryButton = styled.button`
  background: transparent;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  width: 100%;
  
  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SubscriptionRequiredModal = ({ isOpen, onClose, requiredTier = 'pro' }) => {
  // Format tier name for display
  const formatTierName = (tier) => {
    if (!tier) return 'Pro';
    
    const formattedTier = tier.charAt(0).toUpperCase() + tier.slice(1).toLowerCase();
    return formattedTier === 'Professional' ? 'Pro' : formattedTier;
  };
  
  // Get features based on required tier
  const getTierFeatures = (tier) => {
    switch(tier.toLowerCase()) {
      case 'basic':
        return [
          'High-Quality Voice Enhancement',
          'Noise Reduction',
          'Basic Audio Decomposition',
          'Essential Audio Restoration'
        ];
      case 'pro':
      case 'professional':
        return [
          'Advanced Audio Decomposition',
          'Professional Audio Restoration',
          'Spatial Audio Processing',
          'Enhanced Environmental Sound Removal',
          'Real-time Audio Monitoring'
        ];
      case 'ultimate':
        return [
          'AI-Powered Audio Processing',
          'Premium Audio Restoration Tools',
          'Advanced Auracast Protection',
          'Emotion and Sentiment Analysis',
          'Unlimited High-Resolution Processing'
        ];
      default:
        return [
          'Advanced Audio Processing Features',
          'Premium Restoration Tools',
          'Higher Processing Quotas',
          'Priority Support'
        ];
    }
  };
  
  return (
    <ModalOverlay isOpen={isOpen} onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <FiLock />
          <ModalTitle>Premium Feature</ModalTitle>
        </ModalHeader>
        
        <ModalContent>
          <Message>
            This feature requires a {formatTierName(requiredTier)} or higher subscription.
            <TierBadge tier={requiredTier}>{formatTierName(requiredTier)}</TierBadge>
          </Message>
          
          <FeaturesList>
            {getTierFeatures(requiredTier).map((feature, index) => (
              <FeatureItem key={index} tier={requiredTier}>
                {feature}
              </FeatureItem>
            ))}
          </FeaturesList>
          
          <ButtonsContainer>
            <Button to="/subscription-plans">
              <FiCreditCard style={{ marginRight: '0.5rem' }} />
              Upgrade to {formatTierName(requiredTier)}
            </Button>
            
            <SecondaryButton onClick={onClose}>
              Maybe Later
            </SecondaryButton>
          </ButtonsContainer>
        </ModalContent>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default SubscriptionRequiredModal;