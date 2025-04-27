import React, { useState } from 'react';
import styled from 'styled-components';
import { FaCheck, FaTimes, FaArrowRight, FaCrown, FaMicrophone, FaRocket } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  padding: 2rem 1rem 4rem;
  background: var(--gradient-main);
  color: #fff;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #FF9500, #FF2D55);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  
  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  opacity: 0.8;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
`;

const TrialBanner = styled.div`
  background: linear-gradient(90deg, rgba(255, 45, 85, 0.2), rgba(255, 149, 0, 0.2));
  border-radius: 8px;
  padding: 1rem;
  margin: 2rem auto;
  max-width: 900px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  
  p {
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
    padding: 1rem 0.5rem;
  }
`;

const PlansContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const PlanCard = styled.div`
  background: ${props => props.$featured ? 
    'linear-gradient(135deg, rgba(40, 40, 60, 0.9), rgba(30, 30, 45, 0.9))' : 
    'linear-gradient(135deg, rgba(30, 30, 40, 0.7), rgba(20, 20, 30, 0.7))'};
  border-radius: 12px;
  width: 320px;
  padding: 2rem 1.5rem;
  position: relative;
  overflow: hidden;
  box-shadow: ${props => props.$featured ? 
    '0 10px 30px rgba(255, 45, 85, 0.2)' : 
    '0 10px 20px rgba(0, 0, 0, 0.15)'};
  transition: all 0.3s ease;
  
  ${props => props.$featured && `
    transform: scale(1.05);
    z-index: 10;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: linear-gradient(90deg, #FF9500, #FF2D55);
    }
  `}
  
  &:hover {
    transform: ${props => props.$featured ? 'scale(1.08)' : 'scale(1.03)'};
    box-shadow: ${props => props.$featured ? 
      '0 15px 40px rgba(255, 45, 85, 0.3)' : 
      '0 15px 30px rgba(0, 0, 0, 0.2)'};
  }
  
  @media (max-width: 768px) {
    width: 100%;
    max-width: 340px;
    
    ${props => props.$featured && `
      transform: scale(1.03);
      
      &:hover {
        transform: scale(1.05);
      }
    `}
  }
`;

const PlanIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 55px;
  height: 55px;
  margin-bottom: 1.5rem;
  border-radius: 50%;
  background: ${props => props.$color || 'rgba(255, 45, 85, 0.1)'};
  color: ${props => props.$textColor || '#FF2D55'};
  font-size: 1.5rem;
`;

const PlanName = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const Price = styled.div`
  margin: 1.5rem 0;
  
  .amount {
    font-size: 2.5rem;
    font-weight: 700;
  }
  
  .period {
    font-size: 0.9rem;
    opacity: 0.7;
    margin-left: 0.3rem;
  }
`;

const FeaturedTag = styled.span`
  position: absolute;
  top: 12px;
  right: -30px;
  background: linear-gradient(90deg, #FF9500, #FF2D55);
  color: white;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.3rem 2rem;
  transform: rotate(45deg);
  transform-origin: center;
  width: 130px;
  text-align: center;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
  
  li {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 0.8rem;
    font-size: 0.95rem;
    
    .icon {
      color: ${props => props.theme.colors ? props.theme.colors.success : '#4CD964'};
      min-width: 20px;
    }
    
    .cross {
      color: rgba(255, 255, 255, 0.5);
    }
    
    .dim {
      opacity: 0.6;
    }
  }
`;

const SubscribeButton = styled.button`
  width: 100%;
  padding: 0.8rem;
  background: ${props => props.$featured ? 
    'linear-gradient(90deg, #FF9500, #FF2D55)' : 
    'transparent'};
  color: ${props => props.$featured ? '#fff' : 'rgba(255, 255, 255, 0.9)'};
  border: ${props => props.$featured ? 'none' : '1px solid rgba(255, 255, 255, 0.3)'};
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    background: ${props => props.$featured ? 
      'linear-gradient(90deg, #FFB700, #FF4570)' : 
      'rgba(255, 255, 255, 0.1)'};
    transform: translateY(-3px);
    box-shadow: ${props => props.$featured ? 
      '0 8px 15px rgba(255, 45, 85, 0.3)' : 
      'none'};
  }
`;

const TrialTag = styled.div`
  background: rgba(76, 217, 100, 0.1);
  color: #4CD964;
  border-radius: 50px;
  padding: 0.3rem 0.8rem;
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  margin-top: 0.5rem;
`;

const ComparisonButton = styled.button`
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: underline;
  margin: 2rem auto 0;
  display: block;
  
  &:hover {
    color: white;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background: linear-gradient(135deg, rgba(30, 30, 40, 0.95), rgba(20, 20, 30, 0.95));
  border-radius: 12px;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  
  h2 {
    text-align: center;
    margin-bottom: 2rem;
    font-size: 1.5rem;
    background: linear-gradient(90deg, #FF9500, #FF2D55);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  table {
    width: 100%;
    border-collapse: collapse;
    
    th, td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    th {
      background: rgba(0, 0, 0, 0.2);
      font-weight: 600;
    }
    
    th:first-child, td:first-child {
      width: 40%;
    }
    
    tr:last-child td {
      border-bottom: none;
    }
    
    .feature-name {
      font-weight: 500;
    }
    
    .included {
      color: #4CD964;
    }
    
    .not-included {
      color: rgba(255, 255, 255, 0.3);
    }
    
    .limited {
      color: #FF9500;
    }
  }
  
  @media (max-width: 768px) {
    padding: 1rem;
    
    table {
      font-size: 0.8rem;
      
      th, td {
        padding: 0.7rem 0.5rem;
      }
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1rem;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const SubscriptionPlans = () => {
  const [showComparison, setShowComparison] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handleSubscribe = async (planId) => {
    try {
      setIsProcessing(true);
      // In a real implementation, this would call a backend endpoint to initiate the subscription process
      const response = await axios.post('/api/subscriptions/start', { planId });
      if (response.data.success) {
        navigate(response.data.redirectUrl || '/subscription-confirmation');
      }
    } catch (error) {
      console.error('Error starting subscription:', error);
      // Display error message to user
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Container>
      <Header>
        <Title>Choose Your Audify AI Plan</Title>
        <Subtitle>
          Select the plan that works best for your audio processing needs. All plans include a 3-day free trial, no credit card required to start.
        </Subtitle>
      </Header>
      
      <TrialBanner>
        <p>All plans include a 3-day trial period with full access to selected tier features</p>
      </TrialBanner>
      
      <PlansContainer>
        <PlanCard>
          <PlanIcon $color="rgba(76, 217, 100, 0.1)" $textColor="#4CD964">
            <FaMicrophone />
          </PlanIcon>
          <PlanName>Starter</PlanName>
          <div>Essential audio enhancing tools for basic needs</div>
          
          <Price>
            <span className="amount">$9.99</span>
            <span className="period">/month</span>
          </Price>
          
          <TrialTag>3-Day Free Trial</TrialTag>
          
          <FeaturesList>
            <li>
              <FaCheck className="icon" />
              <span>Basic voice enhancement</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>5 hours of processing per month</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Standard transcription</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Basic audio file conversion</span>
            </li>
            <li>
              <FaTimes className="cross" />
              <span className="dim">Advanced spectrum decomposition</span>
            </li>
            <li>
              <FaTimes className="cross" />
              <span className="dim">Spatial audio processing</span>
            </li>
            <li>
              <FaTimes className="cross" />
              <span className="dim">Speaker identification</span>
            </li>
          </FeaturesList>
          
          <SubscribeButton onClick={() => handleSubscribe('starter')}>
            Start Trial <FaArrowRight />
          </SubscribeButton>
        </PlanCard>
        
        <PlanCard $featured>
          <FeaturedTag>Most Popular</FeaturedTag>
          <PlanIcon $color="rgba(255, 149, 0, 0.1)" $textColor="#FF9500">
            <FaCrown />
          </PlanIcon>
          <PlanName>Professional</PlanName>
          <div>Enhanced capabilities for serious audio work</div>
          
          <Price>
            <span className="amount">$24.99</span>
            <span className="period">/month</span>
          </Price>
          
          <TrialTag>3-Day Free Trial</TrialTag>
          
          <FeaturesList>
            <li>
              <FaCheck className="icon" />
              <span>Advanced voice enhancement</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>20 hours of processing per month</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Advanced transcription with speaker labels</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>All audio format conversion</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Advanced spectrum decomposition</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Basic spatial audio processing</span>
            </li>
            <li>
              <FaTimes className="cross" />
              <span className="dim">AI-powered speaker identification</span>
            </li>
          </FeaturesList>
          
          <SubscribeButton $featured onClick={() => handleSubscribe('professional')}>
            Start Trial <FaArrowRight />
          </SubscribeButton>
        </PlanCard>
        
        <PlanCard>
          <PlanIcon $color="rgba(255, 45, 85, 0.1)" $textColor="#FF2D55">
            <FaRocket />
          </PlanIcon>
          <PlanName>Enterprise</PlanName>
          <div>Complete solution for advanced audio processing</div>
          
          <Price>
            <span className="amount">$49.99</span>
            <span className="period">/month</span>
          </Price>
          
          <TrialTag>3-Day Free Trial</TrialTag>
          
          <FeaturesList>
            <li>
              <FaCheck className="icon" />
              <span>State-of-the-art voice enhancement</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Unlimited processing hours</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Premium transcription with time codes</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>All audio format conversion</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Premium spectrum decomposition</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>Advanced Dolby Atmos spatial audio</span>
            </li>
            <li>
              <FaCheck className="icon" />
              <span>AI-powered speaker identification & profiles</span>
            </li>
          </FeaturesList>
          
          <SubscribeButton onClick={() => handleSubscribe('enterprise')}>
            Start Trial <FaArrowRight />
          </SubscribeButton>
        </PlanCard>
      </PlansContainer>
      
      <ComparisonButton onClick={() => setShowComparison(true)}>
        View detailed plan comparison
      </ComparisonButton>
      
      {showComparison && (
        <Modal onClick={() => setShowComparison(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <h2>Detailed Plan Comparison</h2>
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Starter</th>
                  <th>Professional</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="feature-name">Monthly Price</td>
                  <td>$9.99</td>
                  <td>$24.99</td>
                  <td>$49.99</td>
                </tr>
                <tr>
                  <td className="feature-name">Processing Hours</td>
                  <td>5 hours</td>
                  <td>20 hours</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td className="feature-name">Voice Enhancement</td>
                  <td>Basic</td>
                  <td>Advanced</td>
                  <td>State-of-the-art</td>
                </tr>
                <tr>
                  <td className="feature-name">Transcription</td>
                  <td>Standard</td>
                  <td>Advanced with speaker labels</td>
                  <td>Premium with time codes</td>
                </tr>
                <tr>
                  <td className="feature-name">Format Conversion</td>
                  <td>Basic formats</td>
                  <td className="included">All formats</td>
                  <td className="included">All formats</td>
                </tr>
                <tr>
                  <td className="feature-name">Spectrum Decomposition</td>
                  <td className="not-included">✕</td>
                  <td className="included">Advanced</td>
                  <td className="included">Premium</td>
                </tr>
                <tr>
                  <td className="feature-name">Spatial Audio Processing</td>
                  <td className="not-included">✕</td>
                  <td className="limited">Basic</td>
                  <td className="included">Advanced Dolby Atmos</td>
                </tr>
                <tr>
                  <td className="feature-name">Speaker Identification</td>
                  <td className="not-included">✕</td>
                  <td className="not-included">✕</td>
                  <td className="included">AI-powered with profiles</td>
                </tr>
                <tr>
                  <td className="feature-name">AuraCast Detection</td>
                  <td className="not-included">✕</td>
                  <td className="limited">Basic detection only</td>
                  <td className="included">Full detection & monitoring</td>
                </tr>
                <tr>
                  <td className="feature-name">Priority Support</td>
                  <td className="not-included">✕</td>
                  <td className="limited">Email support</td>
                  <td className="included">Email + Phone support</td>
                </tr>
                <tr>
                  <td className="feature-name">Desktop Applications</td>
                  <td className="not-included">✕</td>
                  <td className="included">Windows, macOS, Linux</td>
                  <td className="included">Windows, macOS, Linux</td>
                </tr>
              </tbody>
            </table>
            <CloseButton onClick={() => setShowComparison(false)}>✕</CloseButton>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default SubscriptionPlans;