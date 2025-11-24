import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaKey, FaShieldAlt, FaCopy, FaCheck, FaExclamationTriangle, FaTerminal } from 'react-icons/fa';

const Container = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid rgba(138, 43, 226, 0.5);
`;

const Title = styled.h1`
  color: #8a2be2;
  font-size: 2rem;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
`;

const Section = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(138, 43, 226, 0.3);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  color: #8a2be2;
  font-size: 1.5rem;
  margin: 0 0 1rem 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const InfoBox = styled.div`
  background: rgba(138, 43, 226, 0.1);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
`;

const WarningBox = styled.div`
  background: rgba(255, 165, 0, 0.1);
  border: 1px solid rgba(255, 165, 0, 0.5);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  color: #ffa500;
  display: flex;
  align-items: start;
  gap: 0.75rem;
`;

const Button = styled.button`
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #8a2be2, #6a1bb2);
  border: 2px solid rgba(138, 43, 226, 0.8);
  border-radius: 8px;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(138, 43, 226, 0.5);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ApiKeyDisplay = styled.div`
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid rgba(0, 255, 0, 0.5);
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1rem 0;
  font-family: 'Courier New', monospace;
  word-break: break-all;
  color: #00ff00;
  position: relative;
`;

const CopyButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.5rem 1rem;
  background: rgba(138, 43, 226, 0.3);
  border: 1px solid rgba(138, 43, 226, 0.5);
  border-radius: 4px;
  color: #fff;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(138, 43, 226, 0.5);
  }
`;

const CurrentKeyStatus = styled.div`
  background: ${props => props.hasKey ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)'};
  border: 1px solid ${props => props.hasKey ? 'rgba(0, 255, 0, 0.3)' : 'rgba(255, 0, 0, 0.3)'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  color: ${props => props.hasKey ? '#00ff00' : '#ff0000'};
  font-weight: 600;
`;

const InputField = styled.input`
  width: 100%;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid rgba(138, 43, 226, 0.5);
  border-radius: 8px;
  color: #fff;
  font-family: 'Courier New', monospace;
  font-size: 0.95rem;
  margin: 1rem 0;

  &:focus {
    outline: none;
    border-color: rgba(138, 43, 226, 0.8);
    box-shadow: 0 0 10px rgba(138, 43, 226, 0.3);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }
`;

const SuccessMessage = styled.div`
  background: rgba(0, 255, 0, 0.1);
  border: 1px solid rgba(0, 255, 0, 0.5);
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  color: #00ff00;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const InstructionBox = styled.div`
  background: rgba(138, 43, 226, 0.05);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1rem 0;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;

  h3 {
    color: #8a2be2;
    margin: 0 0 1rem 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  ol {
    margin: 0.5rem 0 0 1.5rem;
  }

  li {
    margin: 0.5rem 0;
  }

  code {
    background: rgba(0, 0, 0, 0.5);
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    color: #00ff00;
    font-family: 'Courier New', monospace;
  }
`;

const SecuritySettings = () => {
  const [inputKey, setInputKey] = useState('');
  const [keyStatus, setKeyStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  
  const currentApiKey = localStorage.getItem('api_key');

  useEffect(() => {
    fetchKeyStatus();
  }, []);

  const fetchKeyStatus = async () => {
    try {
      const response = await fetch('http://localhost:5003/api/security/key-status');
      const data = await response.json();
      if (response.ok) {
        setKeyStatus(data);
      }
    } catch (err) {
      console.error('Failed to fetch key status:', err);
    }
  };

  const saveApiKey = () => {
    const trimmedKey = inputKey.trim();
    
    if (!trimmedKey) {
      setError('Please enter an API key');
      return;
    }

    if (trimmedKey.length !== 64) {
      setError('API key should be 64 characters long');
      return;
    }

    localStorage.setItem('api_key', trimmedKey);
    setSuccess('✓ API key saved successfully!');
    setError('');
    setInputKey('');
    
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  const testApiKey = async () => {
    const keyToTest = currentApiKey || inputKey.trim();
    
    if (!keyToTest) {
      setError('No API key to test');
      return;
    }

    setTesting(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:5003/api/security/system-status', {
        headers: {
          'X-API-Key': keyToTest
        }
      });

      if (response.ok) {
        setSuccess('✓ API key is valid and working!');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('✗ API key is invalid or rejected');
      }
    } catch (err) {
      setError(`Network error: ${err.message}`);
    } finally {
      setTesting(false);
    }
  };

  const clearApiKey = () => {
    localStorage.removeItem('api_key');
    setSuccess('');
    setError('');
    window.location.reload();
  };

  return (
    <Container>
      <Header>
        <Title>
          <FaShieldAlt />
          Security Settings
        </Title>
        <Subtitle>Configure API authentication for the QASIA security platform</Subtitle>
      </Header>

      <Section>
        <SectionTitle>
          <FaKey />
          API Key Management
        </SectionTitle>

        <CurrentKeyStatus hasKey={!!currentApiKey}>
          {currentApiKey 
            ? `✓ API Key Configured (${currentApiKey.substring(0, 12)}...${currentApiKey.substring(60)})`
            : '✗ No API Key Configured'}
        </CurrentKeyStatus>

        {keyStatus && keyStatus.configured && (
          <InfoBox>
            <strong>Server Status:</strong> Master API key is configured<br />
            <strong>Key Preview:</strong> <code>{keyStatus.key_preview}</code><br />
            <strong>User:</strong> {keyStatus.user_id}<br />
            <strong>Permissions:</strong> {keyStatus.permissions.join(', ')}
          </InfoBox>
        )}

        {!currentApiKey && (
          <>
            <InstructionBox>
              <h3><FaTerminal /> How to Get Your API Key</h3>
              <ol>
                <li>Open the <strong>Quantum Backend</strong> workflow logs in Replit</li>
                <li>Look for the banner with <code>🔐 QASIA MASTER API KEY GENERATED</code> (appears on first startup)</li>
                <li>Copy the 64-character API key from the console output</li>
                <li>Paste it into the field below and click "Save API Key"</li>
              </ol>
              <div style={{ marginTop: '1rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                <strong>Alternative:</strong> Check the <code>security_config.json</code> file in the project root for the <code>master_api_key</code> field.
              </div>
            </InstructionBox>

            <WarningBox>
              <FaExclamationTriangle size={24} />
              <div>
                <strong>Authentication Required</strong><br />
                You need to configure your API key to use protected features like music broadcasting 
                and live transmission. Enter the key from the server console logs below.
              </div>
            </WarningBox>

            <InputField
              type="text"
              placeholder="Paste your 64-character API key here..."
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              maxLength={64}
            />

            <div style={{ display: 'flex', gap: '1rem' }}>
              <Button onClick={saveApiKey} disabled={loading}>
                <FaKey />
                Save API Key
              </Button>
              <Button 
                onClick={testApiKey} 
                disabled={testing || !inputKey}
                style={{ background: 'linear-gradient(135deg, #00aa00, #007700)' }}
              >
                <FaCheck />
                {testing ? 'Testing...' : 'Test API Key'}
              </Button>
            </div>
          </>
        )}

        {currentApiKey && (
          <>
            <SuccessMessage>
              <FaCheck size={24} />
              <div>
                <strong>API Key Active</strong><br />
                Your API key is configured and ready to use. All protected features are now accessible.
              </div>
            </SuccessMessage>

            <ApiKeyDisplay>
              {currentApiKey}
            </ApiKeyDisplay>

            <div style={{ color: 'rgba(255, 255, 255, 0.7)', marginTop: '1rem', marginBottom: '1rem' }}>
              ✓ API key saved to browser storage<br />
              ✓ Music broadcasting enabled<br />
              ✓ Live transmission enabled<br />
              ✓ All protected endpoints accessible
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <Button 
                onClick={testApiKey} 
                disabled={testing}
                style={{ background: 'linear-gradient(135deg, #00aa00, #007700)' }}
              >
                <FaCheck />
                {testing ? 'Testing...' : 'Test API Key'}
              </Button>
              <Button 
                onClick={clearApiKey} 
                style={{ background: 'linear-gradient(135deg, #ff6600, #cc4400)' }}
              >
                Clear API Key
              </Button>
            </div>
          </>
        )}

        {success && (
          <SuccessMessage style={{ marginTop: '1rem' }}>
            <FaCheck />
            {success}
          </SuccessMessage>
        )}

        {error && (
          <div style={{ 
            background: 'rgba(255, 0, 0, 0.1)', 
            border: '1px solid rgba(255, 0, 0, 0.5)',
            borderRadius: '8px',
            padding: '1rem',
            marginTop: '1rem',
            color: '#ff0000',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <FaExclamationTriangle />
            <strong>{error}</strong>
          </div>
        )}
      </Section>

      <Section>
        <SectionTitle>Security Information</SectionTitle>
        <InfoBox>
          <strong>API Key Security Best Practices:</strong><br />
          • Never share your API key with others<br />
          • Store it securely (saved in browser localStorage)<br />
          • The key is auto-generated on server startup and persists in security_config.json<br />
          • To regenerate: delete security_config.json and restart the Quantum Backend<br />
          • API keys have full admin permissions - handle with care<br />
          • Keys are validated on every protected request with rate limiting
        </InfoBox>
      </Section>
    </Container>
  );
};

export default SecuritySettings;
