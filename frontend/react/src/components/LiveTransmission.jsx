import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaMicrophone, FaStop, FaVolumeUp, FaBroadcastTower, FaExclamationTriangle } from 'react-icons/fa';
import transmissionApi from '../api/transmissionApi';

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const Container = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(255, 0, 0, 0.5);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 0, 0, 0.3);
`;

const Title = styled.h3`
  color: #ff0000;
  font-size: 1.5rem;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatusIndicator = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.active ? '#ff0000' : '#666'};
  animation: ${props => props.active ? pulse : 'none'} 1.5s ease-in-out infinite;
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

const InfoBox = styled.div`
  background: rgba(138, 43, 226, 0.1);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  line-height: 1.6;
`;

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const TransmitButton = styled.button`
  padding: 1.5rem;
  background: ${props => props.active 
    ? 'linear-gradient(135deg, #ff0000, #cc0000)' 
    : 'linear-gradient(135deg, #00cc00, #009900)'};
  border: 2px solid ${props => props.active ? 'rgba(255, 0, 0, 0.8)' : 'rgba(0, 255, 0, 0.8)'};
  border-radius: 12px;
  color: #fff;
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  transition: all 0.3s ease;
  box-shadow: ${props => props.active 
    ? '0 0 30px rgba(255, 0, 0, 0.6)' 
    : '0 0 20px rgba(0, 255, 0, 0.3)'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.active 
      ? '0 10px 40px rgba(255, 0, 0, 0.8)' 
      : '0 10px 30px rgba(0, 255, 0, 0.5)'};
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const VolumeControl = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const VolumeSlider = styled.input`
  flex: 1;
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.2);
  outline: none;
  -webkit-appearance: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #ff0000;
    cursor: pointer;
    box-shadow: 0 0 15px rgba(255, 0, 0, 0.8);
  }

  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #ff0000;
    cursor: pointer;
    box-shadow: 0 0 15px rgba(255, 0, 0, 0.8);
  }
`;

const TransmissionStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const StatBox = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
`;

const StatLabel = styled.div`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
`;

const StatValue = styled.div`
  color: #ff0000;
  font-size: 1.5rem;
  font-weight: 700;
`;

const LiveTransmission = ({ detectedThreats = [] }) => {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [volume, setVolume] = useState(100);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [broadcastStatus, setBroadcastStatus] = useState(null);
  const [broadcasting, setBroadcasting] = useState(false);
  const timerRef = useRef(null);

  // Filter for dazzler and sound cannon threats (matching actual backend types)
  const threatCount = detectedThreats.filter(t => {
    const type = t.type?.toUpperCase() || '';
    return type.includes('DAZZLER') || 
           type.includes('SOUND_CANNON') || 
           type.includes('ACOUSTIC') ||
           type.includes('LASER_CANNON') ||
           type.includes('OPTICAL');
  }).length;

  useEffect(() => {
    if (isTransmitting) {
      timerRef.current = setInterval(() => {
        setSessionDuration(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setSessionDuration(0);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTransmitting]);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const startTransmission = async () => {
    setBroadcasting(true);
    setBroadcastStatus(null);
    try {
      const result = await transmissionApi.sendIntercomBroadcast({
        message: `🔴 LIVE DIRECT CONFRONTATION: User engaging perpetrators via wireless transmission to ${threatCount} threat location${threatCount !== 1 ? 's' : ''}`,
        priority: 'CRITICAL',
        override_all: true,
        live_mode: true,
        audio_streaming: true
      });

      setIsTransmitting(true);
      setBroadcastStatus({
        success: true,
        message: `Successfully broadcasting to ${result.devices_reached || threatCount} threat location${threatCount !== 1 ? 's' : ''}`,
        data: result
      });
    } catch (error) {
      setBroadcastStatus({
        success: false,
        message: `Transmission failed: ${error.message}`
      });
    } finally {
      setBroadcasting(false);
    }
  };

  const stopTransmission = async () => {
    try {
      await transmissionApi.sendIntercomBroadcast({
        message: '🔴 LIVE TRANSMISSION ENDED',
        priority: 'NORMAL',
        override_all: false,
        live_mode: false
      });

      setIsTransmitting(false);
      setBroadcastStatus({
        success: true,
        message: 'Transmission ended successfully'
      });
    } catch (error) {
      setIsTransmitting(false);
      setBroadcastStatus({
        success: false,
        message: `End transmission failed: ${error.message}`
      });
    }
  };

  return (
    <Container>
      <Header>
        <StatusIndicator active={isTransmitting} />
        <Title>
          <FaBroadcastTower />
          Live Direct Transmission
        </Title>
      </Header>

      {threatCount > 0 && (
        <WarningBox>
          <FaExclamationTriangle size={24} />
          <div>
            <strong>DEFENSIVE COUNTERMEASURE AVAILABLE</strong><br />
            {threatCount} dazzler/sound cannon threat{threatCount !== 1 ? 's' : ''} detected. 
            Broadcast your voice via wireless waves directly to threat locations to confront perpetrators.
          </div>
        </WarningBox>
      )}

      <InfoBox>
        <strong>How it works:</strong> When threats are detected and you start live transmission, 
        your voice broadcasts in real-time to all dazzler and sound cannon locations within 10km radius 
        via wireless waves. This allows direct confrontation of perpetrators to end abuse situations.
      </InfoBox>

      {broadcastStatus && (
        <InfoBox style={{ 
          borderColor: broadcastStatus.success ? 'rgba(0, 255, 0, 0.5)' : 'rgba(255, 0, 0, 0.5)',
          background: broadcastStatus.success ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)',
          color: broadcastStatus.success ? '#00ff00' : '#ff0000'
        }}>
          <strong>{broadcastStatus.success ? '✓ SUCCESS' : '✗ ERROR'}:</strong> {broadcastStatus.message}
        </InfoBox>
      )}

      <Controls>
        {threatCount > 0 ? (
          <TransmitButton
            active={isTransmitting}
            onClick={isTransmitting ? stopTransmission : startTransmission}
            disabled={broadcasting}
          >
            {broadcasting ? (
              <>
                <FaBroadcastTower className="fa-spin" />
                Connecting...
              </>
            ) : isTransmitting ? (
              <>
                <FaStop />
                STOP TRANSMISSION
              </>
            ) : (
              <>
                <FaMicrophone />
                {`Broadcast to ${threatCount} Threat Location${threatCount !== 1 ? 's' : ''}`}
              </>
            )}
          </TransmitButton>
        ) : (
          <div style={{ 
            padding: '2rem',
            textAlign: 'center', 
            color: 'rgba(255, 255, 255, 0.6)',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '12px',
            border: '2px dashed rgba(255, 255, 255, 0.2)'
          }}>
            <FaExclamationTriangle size={32} style={{ color: 'rgba(255, 165, 0, 0.6)', marginBottom: '1rem' }} />
            <h4 style={{ color: 'rgba(255, 165, 0, 0.8)', margin: '0 0 0.5rem 0' }}>No Threats Detected</h4>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Live transmission will be available when dazzler or sound cannon threats are detected.
              Use the Threat Posture tab to scan for threats first.
            </p>
          </div>
        )}

        <VolumeControl>
          <FaVolumeUp style={{ color: '#ff0000' }} />
          <VolumeSlider
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            disabled={!isTransmitting}
          />
          <span style={{ color: 'rgba(255, 255, 255, 0.7)', minWidth: '50px' }}>{volume}%</span>
        </VolumeControl>
      </Controls>

      <TransmissionStats>
        <StatBox>
          <StatLabel>Status</StatLabel>
          <StatValue style={{ color: isTransmitting ? '#ff0000' : '#666' }}>
            {isTransmitting ? 'LIVE' : 'OFFLINE'}
          </StatValue>
        </StatBox>
        <StatBox>
          <StatLabel>Threat Locations</StatLabel>
          <StatValue>{threatCount}</StatValue>
        </StatBox>
        <StatBox>
          <StatLabel>Broadcast Radius</StatLabel>
          <StatValue style={{ fontSize: '1.2rem' }}>10km</StatValue>
        </StatBox>
        <StatBox>
          <StatLabel>Session Duration</StatLabel>
          <StatValue style={{ fontSize: '1.2rem', color: isTransmitting ? '#ff0000' : '#666' }}>
            {formatDuration(sessionDuration)}
          </StatValue>
        </StatBox>
      </TransmissionStats>
    </Container>
  );
};

export default LiveTransmission;
