import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaPhone, FaSearch, FaMapMarkerAlt, FaShieldAlt, FaSignal } from 'react-icons/fa';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    color: #00FFFF;
    margin-bottom: 1rem;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1.1rem;
    
    @media (max-width: 768px) {
      font-size: 1rem;
    }
  }
`;

const TrackingCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  animation: ${pulseGlow} 4s ease-in-out infinite;
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const InputGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const PhoneInput = styled.input`
  flex: 1;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #00FFFF;
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const TrackButton = styled.button`
  padding: 1rem 2rem;
  background: linear-gradient(45deg, #00FFFF, #0080FF);
  border: none;
  border-radius: 8px;
  color: black;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

const LoadingSpinner = styled.div`
  animation: ${spin} 1s linear infinite;
`;

const ResultsCard = styled.div`
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
`;

const ResultHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  
  h3 {
    color: #00FFFF;
    margin: 0;
  }
`;

const StatusBadge = styled.span`
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
  background: ${props => props.status === 'OPERATIONAL' ? '#00FF00' : '#FF6B6B'};
  color: black;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InfoItem = styled.div`
  background: rgba(0, 0, 0, 0.2);
  padding: 1rem;
  border-radius: 8px;
  border-left: 3px solid #00FFFF;
  
  .label {
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
  }
  
  .value {
    color: white;
    font-weight: bold;
  }
`;

const ErrorMessage = styled.div`
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
  border-radius: 8px;
  padding: 1rem;
  color: #FF6B6B;
  margin-bottom: 1rem;
`;

export default function PhoneTracker() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [systemStatus, setSystemStatus] = useState(null);

  useEffect(() => {
    fetchSystemStatus();
  }, []);

  const fetchSystemStatus = async () => {
    try {
      const response = await fetch('/api/phone-tracker/status');
      if (response.ok) {
        const data = await response.json();
        setSystemStatus(data);
      }
    } catch (err) {
      console.error('Failed to fetch system status:', err);
    }
  };

  const handleTrack = async () => {
    if (!phoneNumber.trim()) {
      setError('Please enter a UK phone number');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/phone-tracker/track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone_number: phoneNumber,
          priority: 'HIGH'
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setResults(data);
      } else {
        throw new Error('Tracking request failed');
      }
    } catch (err) {
      setError('Failed to track phone number. Please try again.');
      console.error('Tracking error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Header>
        <h1>
          <FaPhone style={{ marginRight: '1rem' }} />
          UK Phone Tracker
        </h1>
        <p>
          ADA safety-critical UK phone tracking with authentic carrier networks,
          Julia mathematical analysis, and Rust satellite integration
        </p>
      </Header>

      {systemStatus && (
        <TrackingCard>
          <ResultHeader>
            <FaShieldAlt />
            <h3>System Status</h3>
            <StatusBadge status={systemStatus.system_status}>
              {systemStatus.system_status}
            </StatusBadge>
          </ResultHeader>
          <InfoGrid>
            <InfoItem>
              <div className="label">Tracking Method</div>
              <div className="value">{systemStatus.tracking_method}</div>
            </InfoItem>
            <InfoItem>
              <div className="label">Data Sources</div>
              <div className="value">{systemStatus.data_sources}</div>
            </InfoItem>
            <InfoItem>
              <div className="label">Compliance</div>
              <div className="value">{systemStatus.compliance}</div>
            </InfoItem>
            <InfoItem>
              <div className="label">Active Sessions</div>
              <div className="value">{systemStatus.active_tracking_sessions}</div>
            </InfoItem>
          </InfoGrid>
        </TrackingCard>
      )}

      <TrackingCard>
        <h3 style={{ color: '#00FFFF', marginBottom: '1rem' }}>Track UK Phone Number</h3>
        
        <InputGroup>
          <PhoneInput
            type="text"
            placeholder="Enter UK phone number (e.g., +44-20-7946-0958)"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
          />
          <TrackButton onClick={handleTrack} disabled={loading}>
            {loading ? (
              <LoadingSpinner>
                <FaSearch />
              </LoadingSpinner>
            ) : (
              <>
                <FaSearch />
                Track Number
              </>
            )}
          </TrackButton>
        </InputGroup>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {results && (
          <>
            <ResultsCard>
              <ResultHeader>
                <FaPhone />
                <h3>Tracking Results</h3>
                <StatusBadge status="OPERATIONAL">COMPLETED</StatusBadge>
              </ResultHeader>
              <InfoGrid>
                <InfoItem>
                  <div className="label">Phone Number</div>
                  <div className="value">{results.phone_number}</div>
                </InfoItem>
                <InfoItem>
                  <div className="label">Tracking ID</div>
                  <div className="value">{results.tracking_id}</div>
                </InfoItem>
                <InfoItem>
                  <div className="label">Priority Level</div>
                  <div className="value">{results.priority}</div>
                </InfoItem>
                <InfoItem>
                  <div className="label">Country</div>
                  <div className="value">{results.country}</div>
                </InfoItem>
              </InfoGrid>
            </ResultsCard>

            {results.carrier_info && (
              <ResultsCard>
                <ResultHeader>
                  <FaSignal />
                  <h3>Carrier Information</h3>
                </ResultHeader>
                <InfoGrid>
                  <InfoItem>
                    <div className="label">Carrier</div>
                    <div className="value">{results.carrier_info.carrier}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">Network Type</div>
                    <div className="value">{results.carrier_info.network_type}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">Line Type</div>
                    <div className="value">{results.carrier_info.line_type}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">Region</div>
                    <div className="value">{results.carrier_info.region}</div>
                  </InfoItem>
                  {results.carrier_info.area_code && (
                    <InfoItem>
                      <div className="label">Area Code</div>
                      <div className="value">{results.carrier_info.area_code}</div>
                    </InfoItem>
                  )}
                </InfoGrid>
              </ResultsCard>
            )}

            {results.validation && (
              <ResultsCard>
                <ResultHeader>
                  <FaShieldAlt />
                  <h3>Validation Details</h3>
                </ResultHeader>
                <InfoGrid>
                  <InfoItem>
                    <div className="label">Valid Format</div>
                    <div className="value">{results.validation.valid_format ? 'Yes' : 'No'}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">UK Number</div>
                    <div className="value">{results.validation.is_uk_number ? 'Yes' : 'No'}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">OFCOM Compliant</div>
                    <div className="value">{results.validation.ofcom_compliant ? 'Yes' : 'No'}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">Data Source</div>
                    <div className="value">{results.validation.data_source}</div>
                  </InfoItem>
                </InfoGrid>
              </ResultsCard>
            )}

            {results.location_data && (
              <ResultsCard>
                <ResultHeader>
                  <FaMapMarkerAlt />
                  <h3>Location Information</h3>
                </ResultHeader>
                <InfoGrid>
                  <InfoItem>
                    <div className="label">Tracking Method</div>
                    <div className="value">{results.location_data.tracking_method}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">Location Available</div>
                    <div className="value">{results.location_data.location_available ? 'Yes' : 'No'}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">Privacy Compliance</div>
                    <div className="value">{results.location_data.privacy_compliance}</div>
                  </InfoItem>
                  <InfoItem>
                    <div className="label">Authorization Required</div>
                    <div className="value">{results.location_data.authorization_required}</div>
                  </InfoItem>
                  {results.location_data.reason && (
                    <InfoItem>
                      <div className="label">Reason</div>
                      <div className="value">{results.location_data.reason}</div>
                    </InfoItem>
                  )}
                </InfoGrid>
              </ResultsCard>
            )}
          </>
        )}
      </TrackingCard>
    </Container>
  );
}