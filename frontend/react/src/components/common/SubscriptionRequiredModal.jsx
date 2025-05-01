import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import { FaCrown } from 'react-icons/fa';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
`;

const ModalContent = styled.div`
  background: var(--gradient-main);
  border-radius: 12px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 215, 0, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.2s;
  
  &:hover {
    color: white;
  }
`;

const Title = styled.h2`
  color: var(--color-text-light);
  margin-bottom: 1.5rem;
  text-align: center;
`;

const Icon = styled.div`
  background: linear-gradient(135deg, #FFD700, #FFA500);
  width: 70px;
  height: 70px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
  
  svg {
    color: white;
    font-size: 2rem;
  }
`;

const Description = styled.p`
  color: var(--color-text-light-secondary);
  text-align: center;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const Button = styled(Link)`
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 6px;
  border: none;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
  text-align: center;
  display: inline-block;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
  }
`;

const CancelButton = styled.button`
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: var(--color-text-light);
  padding: 0.8rem 2rem;
  border-radius: 6px;
  margin-top: 1rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 300px;
`;

// Function to get proper display name for tier
const getTierDisplayName = (tier) => {
  switch(tier?.toLowerCase()) {
    case 'basic':
      return 'Basic';
    case 'pro':
      return 'Pro';
    case 'professional':
      return 'Pro';
    case 'ultimate':
      return 'Ultimate';
    default:
      return 'Premium';
  }
};

const SubscriptionRequiredModal = ({ isOpen, onClose, requiredTier }) => {
  const tierName = getTierDisplayName(requiredTier);
  
  return (
    <ModalOverlay $isOpen={isOpen} onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <FiX />
        </CloseButton>
        
        <Icon>
          <FaCrown />
        </Icon>
        
        <Title>{tierName} Subscription Required</Title>
        
        <Description>
          This feature requires a {tierName} subscription. Upgrade your account to access all premium features and enjoy enhanced capabilities.
        </Description>
        
        <ButtonGroup>
          <Button to="/subscription-plans">View Subscription Plans</Button>
          <CancelButton onClick={onClose}>
            Maybe Later
          </CancelButton>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};

export default SubscriptionRequiredModal;