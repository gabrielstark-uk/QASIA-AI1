import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageHeader = styled.div`
  text-align: center;
  padding: 2rem 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(245,245,247,0.8) 100%);
  border-radius: 16px;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.h3`
  font-weight: 400;
  color: #86868b;
  margin-bottom: 0;
`;

const Card = styled.div`
  background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
`;

const Transcription = () => {
  return (
    <Container>
      <PageHeader>
        <Title>Transcription</Title>
        <Subtitle>Transcribe audio with high accuracy, even for distant voices</Subtitle>
      </PageHeader>
      
      <Card>
        <h2>Transcription Feature</h2>
        <p>This feature is under development. It will include:</p>
        <ul>
          <li>High-accuracy audio transcription</li>
          <li>Distant voice recognition</li>
          <li>Speaker identification</li>
          <li>Timestamp generation</li>
          <li>Export options for transcripts</li>
        </ul>
      </Card>
    </Container>
  );
};

export default Transcription;