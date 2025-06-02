import React, { useState } from 'react';
import styled from 'styled-components';
import { FaGoogle, FaApple, FaLock, FaUserPlus, FaSignInAlt, FaKey } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import { useDarkMode } from '../../contexts/DarkModeContext';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
`;

const ModalContainer = styled.div`
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--gradient-main)' : 'linear-gradient(135deg, #f8f9fa, #e9ecef)'};
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  border-radius: 12px;
  padding: 2rem;
  width: 90%;
  max-width: 450px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
  border: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
  overflow: hidden;
  position: relative;
`;

const GlowEffect = styled.div`
  position: absolute;
  width: 150px;
  height: 150px;
  background: radial-gradient(circle, var(--color-primary-transparent), transparent 70%);
  top: -75px;
  right: -75px;
  filter: blur(20px);
  opacity: 0.6;
  z-index: -1;
`;

const Title = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 700;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
`;

const Tabs = styled.div`
  display: flex;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
`;

const Tab = styled.button`
  flex: 1;
  padding: 0.75rem;
  background: none;
  border: none;
  color: ${({ active, $$$isDarkMode }) => active ? 'var(--color-$$$primary)' : ($$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)')};
  font-size: 1rem;
  font-weight: ${({ active }) => active ? '700' : '400'};
  cursor: pointer;
  transition: all 0.2s;
  border-bottom: 2px solid ${({ active }) => active ? 'var(--color-$$$primary)' : 'transparent'};
  
  &:hover {
    color: var(--color-primary);
  }
  
  svg {
    margin-right: 0.5rem;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const InputGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.8)'};
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 2px var(--color-primary-transparent);
  }
`;

const Button = styled.button`
  padding: 0.75rem;
  margin-top: 1rem;
  border-radius: 8px;
  border: none;
  background: linear-gradient(to right, var(--color-primary), var(--color-secondary));
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 59, 48, 0.3);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  svg {
    margin-right: 0.5rem;
  }
`;

const SocialButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const SocialButton = styled.button`
  flex: 1;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
  background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.8)'};
  color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'};
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
  
  svg {
    margin-right: 0.5rem;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  
  &::before, &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
  }
  
  span {
    padding: 0 1rem;
    color: ${({ $$$isDarkMode }) => $$$isDarkMode ? 'var(--color-text-light-secondary)' : 'var(--color-text-dark-secondary)'};
    font-size: 0.9rem;
  }
`;

const ErrorMessage = styled.p`
  color: var(--color-error);
  font-size: 0.9rem;
  margin-top: 0.5rem;
`;

const AuthRequiredModal = () => {
  const { showAuthModal, setShowAuthModal, login, signup, googleLogin, appleLogin, twoFactorEnabled, verifyTwoFactor } = useAuth();
  const { darkMode } = useDarkMode();
  
  const [activeTab, setActiveTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleClose = () => {
    setShowAuthModal(false);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      if (twoFactorEnabled) {
        const result = await verifyTwoFactor(twoFactorCode);
        if (result.error) {
          setError(result.error);
        }
      } else if (activeTab === 'login') {
        const result = await login(email, password);
        if (result.error) {
          setError(result.error);
        }
      } else {
        const result = await signup(name, email, password);
        if (result.error) {
          setError(result.error);
        }
      }
    } catch (error) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGoogleLogin = async () => {
    setError('');
    await googleLogin();
  };
  
  const handleAppleLogin = async () => {
    setError('');
    await appleLogin();
  };
  
  if (!showAuthModal) return null;
  
  return (
    <ModalOverlay onClick={handleClose}>
      <ModalContainer $$$isDarkMode={darkMode} onClick={(e) => e.stopPropagation()}>
        <GlowEffect />
        
        <Title $$$isDarkMode={darkMode}>
          {twoFactorEnabled ? 'Two-Factor Authentication' : 'Authentication Required'}
        </Title>
        
        {!twoFactorEnabled && (
          <Tabs>
            <Tab 
              active={activeTab === 'login'} 
              onClick={() => setActiveTab('login')}
              $$$isDarkMode={darkMode}
            >
              <FaSignInAlt /> Login
            </Tab>
            <Tab 
              active={activeTab === 'signup'} 
              onClick={() => setActiveTab('signup')}
              $$$isDarkMode={darkMode}
            >
              <FaUserPlus /> Sign Up
            </Tab>
          </Tabs>
        )}
        
        <Form onSubmit={handleSubmit}>
          {twoFactorEnabled ? (
            <InputGroup>
              <Label $$$isDarkMode={darkMode}>Authentication Code</Label>
              <Input
                type="text"
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value)}
                placeholder="Enter 6-digit code"
                required
                $$$isDarkMode={darkMode}
              />
            </InputGroup>
          ) : (
            <>
              {activeTab === 'signup' && (
                <InputGroup>
                  <Label $$$isDarkMode={darkMode}>Name</Label>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    $$$isDarkMode={darkMode}
                  />
                </InputGroup>
              )}
              
              <InputGroup>
                <Label $$$isDarkMode={darkMode}>Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  $$$isDarkMode={darkMode}
                />
              </InputGroup>
              
              <InputGroup>
                <Label $$$isDarkMode={darkMode}>Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  required
                  $$$isDarkMode={darkMode}
                />
              </InputGroup>
            </>
          )}
          
          {error && <ErrorMessage>{error}</ErrorMessage>}
          
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              'Processing...'
            ) : twoFactorEnabled ? (
              <>
                <FaKey /> Verify
              </>
            ) : activeTab === 'login' ? (
              <>
                <FaSignInAlt /> Login
              </>
            ) : (
              <>
                <FaUserPlus /> Sign Up
              </>
            )}
          </Button>
        </Form>
        
        {!twoFactorEnabled && (
          <>
            <Divider $$$isDarkMode={darkMode}>
              <span>OR</span>
            </Divider>
            
            <SocialButtons>
              <SocialButton onClick={handleGoogleLogin} $$$isDarkMode={darkMode}>
                <FaGoogle /> Google
              </SocialButton>
              <SocialButton onClick={handleAppleLogin} $$$isDarkMode={darkMode}>
                <FaApple /> Apple
              </SocialButton>
            </SocialButtons>
          </>
        )}
      </ModalContainer>
    </ModalOverlay>
  );
};

export default AuthRequiredModal;