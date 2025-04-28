import React from 'react';
import styled from 'styled-components';
import AuracastBlockerControl from '../components/AuracastBlockerControl';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PageContainer = styled.div`
  padding: 30px;
  max-width: 1400px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  margin-bottom: 30px;
`;

const HeaderTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #e00;
  margin: 0 0 10px 0;
  display: flex;
  align-items: center;
`;

const BackLink = styled(Link)`
  color: #333;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 15px;
  font-size: 14px;
  
  &:hover {
    text-decoration: underline;
  }
  
  svg {
    font-size: 12px;
  }
`;

const HeaderDescription = styled.p`
  color: #666;
  max-width: 800px;
  line-height: 1.6;
  font-size: 16px;
`;

const AuracastBlockerPage = () => {
  return (
    <PageContainer>
      <PageHeader>
        <BackLink to="/"><FaArrowLeft /> Back to Dashboard</BackLink>
        <HeaderTitle>Auracast Blocker & Sound Cannon Disabler</HeaderTitle>
        <HeaderDescription>
          Advanced detection and neutralization of audio transmitters, featuring real-time monitoring 
          and automatic sound cannon disabling technology with UNPRECEDENTED protection capabilities.
        </HeaderDescription>
      </PageHeader>
      
      <AuracastBlockerControl />
    </PageContainer>
  );
};

export default AuracastBlockerPage;