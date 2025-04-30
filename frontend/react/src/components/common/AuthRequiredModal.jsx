import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate } from 'react-router-dom';

const AuthRequiredModal = ({ isOpen, onClose, requiredPlan, featureName }) => {
  const navigate = useNavigate();
  
  if (!isOpen) return null;
  
  const handleSubscribeClick = () => {
    navigate('/subscription-plans');
    onClose();
  };
  
  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <LockIcon>🔒</LockIcon>
          <ModalTitle>Premium Feature</ModalTitle>
        </ModalHeader>
        
        <ModalBody>
          <FeatureName>{featureName || 'This feature'}</FeatureName>
          <Description>
            requires a{' '}
            <PlanHighlight>{requiredPlan.charAt(0).toUpperCase() + requiredPlan.slice(1)}</PlanHighlight>{' '}
            subscription or higher to access.
          </Description>
          
          <BenefitsList>
            <BenefitItem>✓ Access to all professional-grade features</BenefitItem>
            <BenefitItem>✓ Unlimited processing time</BenefitItem>
            <BenefitItem>✓ Advanced AI algorithms</BenefitItem>
            <BenefitItem>✓ Priority customer support</BenefitItem>
          </BenefitsList>
        </ModalBody>
        
        <ModalFooter>
          <ActionButton onClick={handleSubscribeClick} $primary>
            View Plans
          </ActionButton>
          <ActionButton onClick={onClose}>
            Close
          </ActionButton>
        </ModalFooter>
      </ModalContent>
    </ModalOverlay>
  );
};

// Animations
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideIn = keyframes`
  from { transform: translateY(-20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

// Styled Components
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${fadeIn} 0.3s ease-out;
`;

const ModalContent = styled.div`
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  animation: ${slideIn} 0.3s ease-out;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const ModalHeader = styled.div`
  background: linear-gradient(135deg, #16213e, #0f3460);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const LockIcon = styled.div`
  font-size: 2rem;
`;

const ModalTitle = styled.h2`
  margin: 0;
  color: #fff;
  font-size: 1.5rem;
  font-weight: 600;
`;

const ModalBody = styled.div`
  padding: 1.5rem;
`;

const FeatureName = styled.h3`
  margin: 0 0 0.5rem 0;
  color: #FFD700;
  font-size: 1.2rem;
  font-weight: 600;
`;

const Description = styled.p`
  margin: 0 0 1.5rem 0;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
  font-size: 1rem;
`;

const PlanHighlight = styled.span`
  color: #FFD700;
  font-weight: 600;
`;

const BenefitsList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.8rem;
`;

const BenefitItem = styled.li`
  color: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
`;

const ModalFooter = styled.div`
  padding: 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

const ActionButton = styled.button`
  padding: 0.7rem 1.2rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  background: ${props => props.$primary 
    ? 'linear-gradient(135deg, #FFD700, #FFA500)' 
    : 'rgba(255, 255, 255, 0.1)'};
  color: ${props => props.$primary ? '#1a1a2e' : '#fff'};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.$primary 
      ? '0 5px 15px rgba(255, 215, 0, 0.3)' 
      : '0 5px 15px rgba(255, 255, 255, 0.1)'};
  }
  
  &:active {
    transform: translateY(1px);
  }
`;

export default AuthRequiredModal;