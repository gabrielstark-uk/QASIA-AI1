import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import QuantumThreatVisualization from '../components/QuantumThreatVisualization';
import { 
  FaRadiation, 
  FaBolt, 
  FaEye,
  FaCog,
  FaPlay,
  FaStop,
  FaSync,
  FaShieldAlt
} from 'react-icons/fa';

// Animations
const pulseGlow = keyframes`
  0% { box-shadow: 0 0 5px ${globalTheme.colors.primary}; }
  50% { box-shadow: 0 0 20px ${globalTheme.colors.primary}, 0 0 30px ${globalTheme.colors.secondary}; }
  100% { box-shadow: 0 0 5px ${globalTheme.colors.primary}; }
`;

const quantumPulse = keyframes`
  0% { transform: scale(1) rotate(0deg); opacity: 1; }
  50% { transform: scale(1.2) rotate(180deg); opacity: 0.7; }
  100% { transform: scale(1) rotate(360deg); opacity: 1; }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  background: ${globalTheme.colors.mainGradient};
  color: ${globalTheme.colors.textPrimary};
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, ${globalTheme.colors.primary}, ${globalTheme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: ${globalTheme.colors.textSecondary};
  max-width: 800px;
  margin: 0 auto;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const ControlPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
`;

const SectionTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: ${globalTheme.colors.primary};
`;

const QuantumDisplay = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background: radial-gradient(circle at center, #0a0f1a 0%, #000 70%);
  border: 2px solid ${globalTheme.colors.primary};
  border-radius: 12px;
  margin: 1rem 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const QuantumOrb = styled.div`
  position: relative;
  width: 150px;
  height: 150px;
  border: 2px solid ${globalTheme.colors.secondary};
  border-radius: 50%;
  animation: ${quantumPulse} 3s ease-in-out infinite;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100px;
    height: 100px;
    border: 1px solid ${globalTheme.colors.primary};
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.6;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 50px;
    height: 50px;
    background: ${globalTheme.colors.secondary};
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.8;
    animation: ${pulseGlow} 2s ease-in-out infinite;
  }
`;

const QuantumIcon = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 2rem;
  color: ${globalTheme.colors.primary};
  z-index: 10;
`;

const MatrixPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
`;

const MatrixGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  margin: 1rem 0;
`;

const MatrixCell = styled.div`
  background: ${globalTheme.colors.inputBackground};
  border: 1px solid ${props => 
    props.$active ? globalTheme.colors.primary : globalTheme.colors.border
  };
  border-radius: 4px;
  padding: 0.5rem;
  text-align: center;
  font-family: monospace;
  font-size: 0.8rem;
  color: ${props => 
    props.$active ? globalTheme.colors.primary : globalTheme.colors.textSecondary
  };
  transition: all 0.3s ease;
  
  ${props => props.$active && `
    animation: ${pulseGlow} 1s ease-in-out infinite;
  `}
`;

const ControlButton = styled.button`
  background: ${props => props.$active ? 
    `linear-gradient(135deg, ${globalTheme.colors.primary}, ${globalTheme.colors.secondary})` :
    globalTheme.colors.inputBackground
  };
  color: ${props => props.$active ? 'white' : globalTheme.colors.textSecondary};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  margin: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 255, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
`;

const StatusCard = styled.div`
  background: ${globalTheme.colors.inputBackground};
  border: 1px solid ${globalTheme.colors.border};
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
`;

const StatusValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${globalTheme.colors.primary};
  margin-bottom: 0.5rem;
`;

const StatusLabel = styled.div`
  font-size: 0.8rem;
  color: ${globalTheme.colors.textSecondary};
`;

function QuantumVisualization() {
  const [isActive, setIsActive] = useState(false);
  const [matrixData, setMatrixData] = useState(Array(9).fill(null).map(() => Math.random()));
  const [quantumStats, setQuantumStats] = useState({
    coherence: 95.7,
    entanglement: 87.2,
    stability: 92.1,
    efficiency: 89.5
  });

  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => {
        setMatrixData(prev => prev.map(() => Math.random()));
        setQuantumStats(prev => ({
          coherence: Math.max(80, Math.min(99, prev.coherence + (Math.random() - 0.5) * 2)),
          entanglement: Math.max(70, Math.min(95, prev.entanglement + (Math.random() - 0.5) * 3)),
          stability: Math.max(85, Math.min(98, prev.stability + (Math.random() - 0.5) * 1.5)),
          efficiency: Math.max(75, Math.min(95, prev.efficiency + (Math.random() - 0.5) * 2.5))
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const toggleQuantumMatrix = () => {
    setIsActive(!isActive);
  };

  const resetMatrix = () => {
    setMatrixData(Array(9).fill(null).map(() => Math.random()));
    setQuantumStats({
      coherence: 95.7,
      entanglement: 87.2,
      stability: 92.1,
      efficiency: 89.5
    });
  };

  return (
    <Container>
      <Header>
        <Title>Quantum Matrix Visualization</Title>
        <Subtitle>
          Advanced quantum state analysis and coherence monitoring system
        </Subtitle>
      </Header>

      <MainGrid>
        <ControlPanel>
          <SectionTitle>
            <FaRadiation />
            Quantum Control Matrix
          </SectionTitle>
          
          <QuantumDisplay>
            <QuantumOrb>
              <QuantumIcon>
                <FaRadiation />
              </QuantumIcon>
            </QuantumOrb>
          </QuantumDisplay>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <ControlButton 
              $active={isActive}
              onClick={toggleQuantumMatrix}
            >
              {isActive ? <FaStop /> : <FaPlay />}
              {isActive ? 'Deactivate' : 'Activate'} Matrix
            </ControlButton>
            
            <ControlButton onClick={resetMatrix}>
              <FaSync />
              Reset
            </ControlButton>
          </div>

          <StatusGrid>
            <StatusCard>
              <StatusValue>{quantumStats.coherence.toFixed(1)}%</StatusValue>
              <StatusLabel>Coherence</StatusLabel>
            </StatusCard>
            
            <StatusCard>
              <StatusValue>{quantumStats.entanglement.toFixed(1)}%</StatusValue>
              <StatusLabel>Entanglement</StatusLabel>
            </StatusCard>
            
            <StatusCard>
              <StatusValue>{quantumStats.stability.toFixed(1)}%</StatusValue>
              <StatusLabel>Stability</StatusLabel>
            </StatusCard>
            
            <StatusCard>
              <StatusValue>{quantumStats.efficiency.toFixed(1)}%</StatusValue>
              <StatusLabel>Efficiency</StatusLabel>
            </StatusCard>
          </StatusGrid>
        </ControlPanel>

        <MatrixPanel>
          <SectionTitle>
            <FaBolt />
            Quantum State Matrix
          </SectionTitle>
          
          <MatrixGrid>
            {matrixData.map((value, index) => (
              <MatrixCell key={index} $active={value > 0.7}>
                {(value * 100).toFixed(0)}
              </MatrixCell>
            ))}
          </MatrixGrid>
          
          <div style={{ marginTop: '1rem', padding: '1rem', background: globalTheme.colors.inputBackground, borderRadius: '8px' }}>
            <h4 style={{ color: globalTheme.colors.primary, margin: '0 0 0.5rem 0' }}>
              <FaEye /> Matrix Analysis
            </h4>
            <p style={{ color: globalTheme.colors.textSecondary, margin: 0, fontSize: '0.9rem' }}>
              Quantum coherence patterns show {isActive ? 'active' : 'stable'} state fluctuations. 
              Matrix efficiency at {quantumStats.efficiency.toFixed(1)}% with optimal entanglement levels.
            </p>
          </div>
        </MatrixPanel>
      </MainGrid>

      <div style={{ marginTop: '2rem' }}>
        <QuantumThreatVisualization />
      </div>
    </Container>
  );
}

export default QuantumVisualization;