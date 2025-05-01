import React, { useState } from 'react';
import styled from 'styled-components';
import { FiLock, FiUser, FiMail, FiKey } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';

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

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Tab = styled.button`
  background: transparent;
  border: none;
  color: ${({ active }) => (active ? 'white' : 'rgba(255, 255, 255, 0.5)')};
  padding: 0.75rem 1rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: ${({ active }) => (active ? '100%' : '0')};
    height: 2px;
    background: var(--color-primary);
    transition: width 0.3s ease;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const InputGroup = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 2px rgba(255, 59, 48, 0.2);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.3);
  }
`;

const InputIcon = styled.div`
  position: absolute;
  top: 50%;
  left: 0.75rem;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.5);
  font-size: 1rem;
`;

const Button = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  
  &:hover {
    background: var(--color-primary-dark);
  }
  
  &:disabled {
    background: rgba(255, 59, 48, 0.5);
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  color: #FF3B30;
  font-size: 0.9rem;
  margin-top: 1rem;
  text-align: center;
`;

const SwitchText = styled.div`
  text-align: center;
  margin-top: 1rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.5);
  
  span {
    color: var(--color-primary);
    cursor: pointer;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const AuthRequiredModal = ({ isOpen, onClose }) => {
  const { login, register, error, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [formError, setFormError] = useState('');
  
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setFormError('');
  };
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!formData.email.trim() || !formData.password.trim()) {
      setFormError('Please enter both email and password');
      return;
    }
    
    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        onClose();
      }
    } catch (error) {
      setFormError(error.message || 'Login failed');
    }
  };
  
  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
      setFormError('Please fill in all fields');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }
    
    try {
      const result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      
      if (result.success) {
        onClose();
      }
    } catch (error) {
      setFormError(error.message || 'Registration failed');
    }
  };
  
  return (
    <ModalOverlay isOpen={isOpen} onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <FiLock />
          <ModalTitle>Authentication Required</ModalTitle>
        </ModalHeader>
        
        <TabContainer>
          <Tab 
            active={activeTab === 'login'} 
            onClick={() => handleTabChange('login')}
          >
            Login
          </Tab>
          <Tab 
            active={activeTab === 'register'} 
            onClick={() => handleTabChange('register')}
          >
            Register
          </Tab>
        </TabContainer>
        
        {activeTab === 'login' ? (
          <Form onSubmit={handleLogin}>
            <InputGroup>
              <InputIcon>
                <FiMail />
              </InputIcon>
              <Input 
                type="email" 
                placeholder="Email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </InputGroup>
            
            <InputGroup>
              <InputIcon>
                <FiKey />
              </InputIcon>
              <Input 
                type="password" 
                placeholder="Password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </InputGroup>
            
            <Button type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
            
            {(formError || error) && (
              <ErrorMessage>
                {formError || error}
              </ErrorMessage>
            )}
            
            <SwitchText>
              Don't have an account? <span onClick={() => handleTabChange('register')}>Register</span>
            </SwitchText>
          </Form>
        ) : (
          <Form onSubmit={handleRegister}>
            <InputGroup>
              <InputIcon>
                <FiUser />
              </InputIcon>
              <Input 
                type="text" 
                placeholder="Full Name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </InputGroup>
            
            <InputGroup>
              <InputIcon>
                <FiMail />
              </InputIcon>
              <Input 
                type="email" 
                placeholder="Email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </InputGroup>
            
            <InputGroup>
              <InputIcon>
                <FiKey />
              </InputIcon>
              <Input 
                type="password" 
                placeholder="Password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </InputGroup>
            
            <InputGroup>
              <InputIcon>
                <FiKey />
              </InputIcon>
              <Input 
                type="password" 
                placeholder="Confirm Password" 
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </InputGroup>
            
            <Button type="submit" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </Button>
            
            {(formError || error) && (
              <ErrorMessage>
                {formError || error}
              </ErrorMessage>
            )}
            
            <SwitchText>
              Already have an account? <span onClick={() => handleTabChange('login')}>Login</span>
            </SwitchText>
          </Form>
        )}
      </ModalContainer>
    </ModalOverlay>
  );
};

export default AuthRequiredModal;