import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaShieldAlt, FaCheck, FaBolt, FaCrown, FaInfinity } from 'react-icons/fa';

const SubscriptionContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  color: #00ff88;
  font-size: 3rem;
  margin-bottom: 1rem;
  text-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
`;

const Subtitle = styled.p`
  color: #ccc;
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto;
`;

const BillingToggle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin: 2rem 0;
`;

const BillingOption = styled.button`
  padding: 0.8rem 1.5rem;
  border: 2px solid ${props => props.active ? '#00ff88' : '#333'};
  background: ${props => props.active ? 'rgba(0, 255, 136, 0.1)' : 'transparent'};
  color: ${props => props.active ? '#00ff88' : '#ccc'};
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: bold;

  &:hover {
    border-color: #00ff88;
    color: #00ff88;
  }
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const PlanCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid ${props => props.featured ? '#FF3366' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 15px;
  padding: 2rem;
  position: relative;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    transform: translateY(-5px);
    border-color: ${props => props.featured ? '#FF3366' : '#00ff88'};
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
`;

const PlanBadge = styled.div`
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(45deg, #FF3366, #FF9500);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 20px;
  font-weight: bold;
  font-size: 0.9rem;
`;

const PlanIcon = styled.div`
  text-align: center;
  margin-bottom: 1rem;
  
  svg {
    font-size: 3rem;
    color: ${props => props.featured ? '#FF3366' : '#00ff88'};
  }
`;

const PlanName = styled.h3`
  color: white;
  font-size: 1.5rem;
  text-align: center;
  margin-bottom: 1rem;
`;

const PlanPrice = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const Price = styled.div`
  color: #00ff88;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const PricePeriod = styled.div`
  color: #888;
  font-size: 1rem;
`;

const SavingsInfo = styled.div`
  background: rgba(0, 255, 136, 0.1);
  border: 1px solid rgba(0, 255, 136, 0.3);
  border-radius: 8px;
  padding: 0.8rem;
  margin: 1rem 0;
  text-align: center;
  color: #00ff88;
  font-weight: bold;
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 2rem;
`;

const Feature = styled.li`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.5rem 0;
  color: #ccc;
  
  svg {
    color: #00ff88;
    font-size: 1.2rem;
  }
`;

const SubscribeButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: ${props => props.featured ? 
    'linear-gradient(45deg, #FF3366, #FF9500)' : 
    'linear-gradient(45deg, #00ff88, #00d4aa)'};
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  }
`;

const SecuritySubscriptionPlans = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const [plans, setPlans] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await fetch('/api/subscriptions/security-analyzer/plans');
      const data = await response.json();
      setPlans(data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (plan, period) => {
    if (period === 'monthly') return plan.price_monthly;
    if (period === 'yearly') return plan.price_yearly;
    return plan.price_lifetime;
  };

  const getPeriodText = (period) => {
    if (period === 'monthly') return '/month';
    if (period === 'yearly') return '/year';
    return 'one-time';
  };

  const getSavingsInfo = (plan, period) => {
    if (!plan.savings) return null;
    
    if (period === 'yearly' && plan.savings.yearly_savings) {
      return `Save ${plan.savings.yearly_savings.percentage}% annually!`;
    }
    if (period === 'lifetime' && plan.savings.lifetime_savings) {
      return `Save ${plan.savings.lifetime_savings.percentage}% vs 5 years!`;
    }
    return null;
  };

  if (loading) {
    return (
      <SubscriptionContainer>
        <Header>
          <Title>Loading Plans...</Title>
        </Header>
      </SubscriptionContainer>
    );
  }

  return (
    <SubscriptionContainer>
      <Header>
        <Title>🛡️ Security Analyzer Plans</Title>
        <Subtitle>
          Choose your quantum security protection level with advanced threat detection and neutralization capabilities
        </Subtitle>
      </Header>

      <BillingToggle>
        <BillingOption 
          active={billingPeriod === 'monthly'} 
          onClick={() => setBillingPeriod('monthly')}
        >
          Monthly
        </BillingOption>
        <BillingOption 
          active={billingPeriod === 'yearly'} 
          onClick={() => setBillingPeriod('yearly')}
        >
          Yearly <span style={{ color: '#00ff88' }}>Save up to 17%</span>
        </BillingOption>
        <BillingOption 
          active={billingPeriod === 'lifetime'} 
          onClick={() => setBillingPeriod('lifetime')}
        >
          <FaInfinity /> Lifetime <span style={{ color: '#FF3366' }}>Best Value</span>
        </BillingOption>
      </BillingToggle>

      {plans && (
        <PlansGrid>
          {/* Basic Plan */}
          <PlanCard>
            <PlanIcon>
              <FaShieldAlt />
            </PlanIcon>
            <PlanName>{plans.plans.security_basic.name}</PlanName>
            <PlanPrice>
              <Price>${formatPrice(plans.plans.security_basic, billingPeriod)}</Price>
              <PricePeriod>{getPeriodText(billingPeriod)}</PricePeriod>
            </PlanPrice>
            
            {getSavingsInfo(plans.plans.security_basic, billingPeriod) && (
              <SavingsInfo>
                {getSavingsInfo(plans.plans.security_basic, billingPeriod)}
              </SavingsInfo>
            )}

            <FeaturesList>
              {plans.plans.security_basic.features.map((feature, index) => (
                <Feature key={index}>
                  <FaCheck />
                  {feature}
                </Feature>
              ))}
            </FeaturesList>
            
            <SubscribeButton>
              Get Basic Protection
            </SubscribeButton>
          </PlanCard>

          {/* Professional Plan */}
          <PlanCard featured>
            <PlanBadge>MOST POPULAR</PlanBadge>
            <PlanIcon featured>
              <FaBolt />
            </PlanIcon>
            <PlanName>{plans.plans.security_professional.name}</PlanName>
            <PlanPrice>
              <Price>${formatPrice(plans.plans.security_professional, billingPeriod)}</Price>
              <PricePeriod>{getPeriodText(billingPeriod)}</PricePeriod>
            </PlanPrice>
            
            {getSavingsInfo(plans.plans.security_professional, billingPeriod) && (
              <SavingsInfo>
                {getSavingsInfo(plans.plans.security_professional, billingPeriod)}
              </SavingsInfo>
            )}

            <FeaturesList>
              {plans.plans.security_professional.features.map((feature, index) => (
                <Feature key={index}>
                  <FaCheck />
                  {feature}
                </Feature>
              ))}
            </FeaturesList>
            
            <SubscribeButton featured>
              Get Professional Protection
            </SubscribeButton>
          </PlanCard>

          {/* Enterprise Plan */}
          <PlanCard>
            <PlanIcon>
              <FaCrown />
            </PlanIcon>
            <PlanName>{plans.plans.security_enterprise.name}</PlanName>
            <PlanPrice>
              <Price>${formatPrice(plans.plans.security_enterprise, billingPeriod)}</Price>
              <PricePeriod>{getPeriodText(billingPeriod)}</PricePeriod>
            </PlanPrice>
            
            {getSavingsInfo(plans.plans.security_enterprise, billingPeriod) && (
              <SavingsInfo>
                {getSavingsInfo(plans.plans.security_enterprise, billingPeriod)}
              </SavingsInfo>
            )}

            <FeaturesList>
              {plans.plans.security_enterprise.features.map((feature, index) => (
                <Feature key={index}>
                  <FaCheck />
                  {feature}
                </Feature>
              ))}
            </FeaturesList>
            
            <SubscribeButton>
              Get Enterprise Protection
            </SubscribeButton>
          </PlanCard>
        </PlansGrid>
      )}
    </SubscriptionContainer>
  );
};

export default SecuritySubscriptionPlans;