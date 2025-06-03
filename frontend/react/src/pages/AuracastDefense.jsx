import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import { FaBroadcastTower, FaShieldAlt, FaRadio, FaStop, FaPlay, FaWaveSquare } from 'react-icons/fa';
import AuracastBlocker from '../components/AuracastBlocker';

const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: transparent;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #3b82f6;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Section = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(147, 51, 234, 0.05));
    border-radius: 16px;
    pointer-events: none;
  }
`;

const SectionTitle = styled.h2`
  color: #3b82f6;
  margin-bottom: 1.5rem;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  position: relative;
  z-index: 1;
`;

const StatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatusCard = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid ${globalTheme.colors.border};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 1rem;
  text-align: center;
`;

const StatusValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => props.$isActive ? globalTheme.colors.success : globalTheme.colors.primaryGold};
  margin-bottom: 0.5rem;
`;

const StatusLabel = styled.div`
  color: ${globalTheme.colors.textSecondary};
  font-size: 0.9rem;
`;

const ControlButton = styled.button`
  background: ${props => props.$active ? 
    `linear-gradient(45deg, ${globalTheme.colors.success}, #2d7d2d)` : 
    `linear-gradient(45deg, ${globalTheme.colors.primaryGold}, ${globalTheme.colors.particleDark})`};
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: ${globalTheme.borderRadius.medium};
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
  }
`;

const TransmitterList = styled.div`
  max-height: 400px;
  overflow-y: auto;
`;

const TransmitterItem = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid ${globalTheme.colors.border};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TransmitterInfo = styled.div`
  flex: 1;
`;

const TransmitterName = styled.div`
  color: ${globalTheme.colors.textPrimary};
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const TransmitterDetails = styled.div`
  color: ${globalTheme.colors.textSecondary};
  font-size: 0.9rem;
`;

const BlockButton = styled.button`
  background: ${props => props.$blocked ? 
    `linear-gradient(45deg, ${globalTheme.colors.danger}, #cc0000)` : 
    `linear-gradient(45deg, ${globalTheme.colors.primaryGold}, ${globalTheme.colors.particleDark})`};
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: ${globalTheme.borderRadius.small};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    opacity: 0.8;
  }
`;

const AuracastDefense = () => {
  const [auracastStatus, setAuracastStatus] = useState({});
  const [transmitters, setTransmitters] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAuracastData();
    const interval = setInterval(fetchAuracastData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchAuracastData = async () => {
    try {
      const [statusRes, transmittersRes, blocksRes] = await Promise.all([
        fetch('/api/auracast/status'),
        fetch('/api/auracast/transmitters'),
        fetch('/api/auracast/blocks')
      ]);

      const statusData = await statusRes.json();
      const transmittersData = await transmittersRes.json();
      const blocksData = await blocksRes.json();

      setAuracastStatus(statusData);
      setTransmitters(transmittersData.transmitters || []);
      setBlocks(blocksData.blocks || []);
    } catch (error) {
      console.error('Error fetching auracast data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startAuracastProtection = async () => {
    try {
      const response = await fetch('/api/auracast/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sensitivity: {
            auto_block: true,
            sensitivity: 0.8
          }
        })
      });

      if (response.ok) {
        fetchAuracastData();
      }
    } catch (error) {
      console.error('Error starting auracast protection:', error);
    }
  };

  const blockTransmitter = async (transmitterId) => {
    try {
      const response = await fetch(`/api/auracast/block-transmitter/${transmitterId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          duration: null
        })
      });

      if (response.ok) {
        fetchAuracastData();
      }
    } catch (error) {
      console.error('Error blocking transmitter:', error);
    }
  };

  if (isLoading) {
    return (
      <Container>
        <Header>
          <Title>Loading Auracast Defense...</Title>
        </Header>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>⚡ Quantum Auracast Defense</Title>
        <Subtitle>
          Advanced quantum interference technology for blocking and neutralizing Auracast transmitters
        </Subtitle>
      </Header>

      <MainGrid>
        <Section>
          <SectionTitle>Defense Status</SectionTitle>
          <StatusGrid>
            <StatusCard>
              <StatusValue $isActive={auracastStatus.active}>
                {auracastStatus.active ? 'ACTIVE' : 'INACTIVE'}
              </StatusValue>
              <StatusLabel>Protection Status</StatusLabel>
            </StatusCard>
            <StatusCard>
              <StatusValue>{auracastStatus.transmitters_detected || 0}</StatusValue>
              <StatusLabel>Transmitters Detected</StatusLabel>
            </StatusCard>
            <StatusCard>
              <StatusValue>{auracastStatus.blocks_active || 0}</StatusValue>
              <StatusLabel>Active Blocks</StatusLabel>
            </StatusCard>
            <StatusCard>
              <StatusValue $isActive={auracastStatus.quantum_interference}>
                {auracastStatus.quantum_interference ? 'ENABLED' : 'DISABLED'}
              </StatusValue>
              <StatusLabel>Quantum Interference</StatusLabel>
            </StatusCard>
          </StatusGrid>

          <div style={{ textAlign: 'center' }}>
            <ControlButton 
              $active={auracastStatus.active}
              onClick={startAuracastProtection}
            >
              {auracastStatus.active ? 'Protection Active' : 'Activate Protection'}
            </ControlButton>
          </div>
        </Section>

        <Section>
          <SectionTitle>Detected Transmitters</SectionTitle>
          <TransmitterList>
            {(!transmitters || transmitters.length === 0) ? (
              <div style={{ textAlign: 'center', color: globalTheme.colors.textSecondary, padding: '2rem' }}>
                No transmitters detected
              </div>
            ) : (
              (Array.isArray(transmitters) ? transmitters : []).map(transmitter => (
                <TransmitterItem key={transmitter.id}>
                  <TransmitterInfo>
                    <TransmitterName>{transmitter.name}</TransmitterName>
                    <TransmitterDetails>
                      Frequency: {transmitter.frequency} MHz | 
                      Power: {transmitter.power_dbm} dBm | 
                      Distance: {transmitter.distance_m}m | 
                      Threat: {transmitter.threat_level}
                    </TransmitterDetails>
                  </TransmitterInfo>
                  <BlockButton 
                    $blocked={transmitter.blocked}
                    onClick={() => blockTransmitter(transmitter.id)}
                  >
                    {transmitter.blocked ? 'BLOCKED' : 'BLOCK'}
                  </BlockButton>
                </TransmitterItem>
              ))
            )}
          </TransmitterList>
        </Section>

        <Section>
          <SectionTitle>Active Quantum Blocks</SectionTitle>
          <TransmitterList>
            {(!blocks || blocks.length === 0) ? (
              <div style={{ textAlign: 'center', color: globalTheme.colors.textSecondary, padding: '2rem' }}>
                No active blocks
              </div>
            ) : (
              (Array.isArray(blocks) ? blocks : []).map(block => (
                <TransmitterItem key={block.id}>
                  <TransmitterInfo>
                    <TransmitterName>Block ID: {block.id}</TransmitterName>
                    <TransmitterDetails>
                      Target: {block.target_id} | 
                      Type: {block.block_type} | 
                      Effectiveness: {block.effectiveness}% | 
                      Status: {block.status}
                    </TransmitterDetails>
                  </TransmitterInfo>
                </TransmitterItem>
              ))
            )}
          </TransmitterList>
        </Section>

        <Section>
          <SectionTitle>Quantum Defense Capabilities</SectionTitle>
          <div style={{ color: globalTheme.colors.textSecondary, lineHeight: '1.6' }}>
            <p><strong style={{ color: globalTheme.colors.primaryGold }}>Quantum Interference:</strong> Advanced quantum field manipulation to disrupt Auracast signals</p>
            <p><strong style={{ color: globalTheme.colors.primaryGold }}>Real-time Detection:</strong> Continuous monitoring of 2.4 GHz frequency spectrum</p>
            <p><strong style={{ color: globalTheme.colors.primaryGold }}>Auto-blocking:</strong> Automatic threat neutralization with 90%+ effectiveness</p>
            <p><strong style={{ color: globalTheme.colors.primaryGold }}>Protection Radius:</strong> 2000 meter coverage area</p>
            <p><strong style={{ color: globalTheme.colors.primaryGold }}>Zero Latency:</strong> Instant response to detected threats</p>
          </div>
        </Section>
      </MainGrid>
    </Container>
  );
};

export default AuracastDefense;