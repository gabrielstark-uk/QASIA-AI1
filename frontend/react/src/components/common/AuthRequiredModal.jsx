import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FiUser, FiX } from 'react-icons/fi';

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
  border: 1px solid rgba(255, 59, 48, 0.3);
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
  background: linear-gradient(135deg, #FF3B30, #FF2D55);
  width: 70px;
  height: 70px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  box-shadow: 0 5px 15px rgba(255, 59, 48, 0.3);
  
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
  background: linear-gradient(135deg, #FF3B30, #FF2D55);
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
    box-shadow: 0 5px 15px rgba(255, 59, 48, 0.4);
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

const AuthRequiredModal = ({ isOpen, onClose }) => {
  return (
    <ModalOverlay $isOpen={isOpen} onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <FiX />
        </CloseButton>
        
        <Icon>
          <FiUser />
        </Icon>
        
        <Title>Authentication Required</Title>
        
        <Description>
          Please sign in to access this feature. If you don't have an account, you can create one for free.
        </Description>
        
        <ButtonGroup>
          <Button to="/login">Sign In</Button>
          <Button to="/register" style={{ background: 'transparent', border: '1px solid #FF3B30', color: '#FF3B30' }}>
            Create Account
          </Button>
          <CancelButton onClick={onClose}>
            Cancel
          </CancelButton>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};

export default AuthRequiredModal;