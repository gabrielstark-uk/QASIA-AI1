import React from 'react';
import styled from 'styled-components';
import AuracastBlockerControl from '../components/AuracastBlockerControl';
import PageContainer from '../components/PageContainer';
import PageHeader from '../components/PageHeader';
import AccessControl from '../components/AccessControl';

const BlockerPageContainer = styled(PageContainer)`
  padding-bottom: 60px;
`;

const Heading = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #FF3B30 0%, #FF2D55 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
  margin-top: 0;
`;

const SubHeading = styled.p`
  font-size: 1.1rem;
  line-height: 1.5;
  text-align: center;
  max-width: 800px;
  margin: 0 auto 40px;
  color: rgba(255, 255, 255, 0.7);
`;

const AuracastBlockerPage = () => {
  return (
    <AccessControl requiredPlan="basic" featureName="Auracast Blocker" description="The Auracast Blocker provides comprehensive protection against unauthorized transmitters and sound cannons.">
      <BlockerPageContainer>

        <PageHeader
          title="AURACAST BLOCKER & SOUND CANNON DISABLER"
          subtitle="Block unwanted Auracast transmissions and disable sound cannons with adaptive shielding."
          centered
          gradient="red"
        />

        <Heading>UNPRECEDENTED PROTECTION</Heading>
        <SubHeading>
          Change with unrivalled precision how your devices interact with Auracast and sound cannon technology. 
          Our advanced blocker uses AI-powered algorithms to detect, analyze, and block unwanted transmissions
          at their source, providing complete protection against unauthorized sound transmitters.
        </SubHeading>

        <AuracastBlockerControl />
      </BlockerPageContainer>
    </AccessControl>
  );
};

export default AuracastBlockerPage;