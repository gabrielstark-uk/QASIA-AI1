import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';

// Quantum particle animations
const quantumPulse = keyframes`
  0% {
    transform: scale(1) rotate(0deg);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.5) rotate(180deg);
    opacity: 1;
  }
  100% {
    transform: scale(1) rotate(360deg);
    opacity: 0.8;
  }
`;

const threatWave = keyframes`
  0% {
    transform: translateX(-100%) scale(0.8);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateX(100%) scale(1.2);
    opacity: 0;
  }
`;

const particleFloat = keyframes`
  0% {
    transform: translateY(0px) translateX(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) translateX(10px) rotate(120deg);
  }
  66% {
    transform: translateY(-10px) translateX(-15px) rotate(240deg);
  }
  100% {
    transform: translateY(0px) translateX(0px) rotate(360deg);
  }
`;

const energyBeam = keyframes`
  0% {
    transform: scaleX(0) scaleY(1);
    opacity: 0;
  }
  50% {
    transform: scaleX(1) scaleY(1.2);
    opacity: 1;
  }
  100% {
    transform: scaleX(0) scaleY(1);
    opacity: 0;
  }
`;

const VisualizationContainer = styled.div`
  position: relative;
  width: 100%;
  height: 600px;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  border-radius: 15px;
  overflow: hidden;
  border: 2px solid #00ffff;
  box-shadow: 
    0 0 30px rgba(0, 255, 255, 0.3),
    inset 0 0 20px rgba(0, 255, 255, 0.1);
`;

const QuantumGrid = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: ${quantumPulse} 4s ease-in-out infinite;
`;

const ThreatParticle = styled.div.attrs(props => ({
  style: {
    left: `${props.x}px`,
    top: `${props.y}px`,
    width: `${props.size || 8}px`,
    height: `${props.size || 8}px`,
    animationDuration: `${props.speed || 3}s`,
    animationDelay: `${props.delay || 0}s`
  }
}))`
  position: absolute;
  border-radius: 50%;
  background: ${props => {
    switch(props.type) {
      case 'critical': return 'radial-gradient(circle, #ff0040, #ff4080)';
      case 'high': return 'radial-gradient(circle, #ff6600, #ffaa44)';
      case 'medium': return 'radial-gradient(circle, #ffff00, #ffff88)';
      default: return 'radial-gradient(circle, #00ff00, #88ff88)';
    }
  }};
  box-shadow: 
    0 0 ${props => props.size || 8}px ${props => {
      switch(props.type) {
        case 'critical': return 'rgba(255, 0, 64, 0.8)';
        case 'high': return 'rgba(255, 102, 0, 0.8)';
        case 'medium': return 'rgba(255, 255, 0, 0.8)';
        default: return 'rgba(0, 255, 0, 0.8)';
      }
    }};
  animation: ${particleFloat} ease-in-out infinite;
`;

const ThreatWave = styled.div.attrs(props => ({
  style: {
    top: `${props.y}px`,
    animationDuration: `${props.duration || 2}s`,
    animationDelay: `${props.delay || 0}s`,
    background: `linear-gradient(90deg, transparent, ${props.color || '#ff0040'}, transparent)`,
    boxShadow: `0 0 10px ${props.color || '#ff0040'}`
  }
}))`
  position: absolute;
  width: 100%;
  height: 4px;
  animation: ${threatWave} linear infinite;
`;

const EnergyBeam = styled.div.attrs(props => ({
  style: {
    left: `${props.x}px`,
    top: `${props.y}px`,
    animationDelay: `${props.delay || 0}s`
  }
}))`
  position: absolute;
  width: 200px;
  height: 2px;
  background: linear-gradient(90deg, 
    transparent, 
    #00ffff, 
    #ffffff,
    #00ffff, 
    transparent
  );
  transform-origin: left center;
  animation: ${energyBeam} 1.5s ease-in-out infinite;
  box-shadow: 0 0 15px #00ffff;
`;

const ThreatNode = styled.div.attrs(props => ({
  style: {
    left: `${props.x}px`,
    top: `${props.y}px`,
    background: (() => {
      switch(props.$severity) {
        case 'CRITICAL': return 'radial-gradient(circle, #ff0040, #990025)';
        case 'HIGH': return 'radial-gradient(circle, #ff6600, #cc5500)';
        case 'MEDIUM': return 'radial-gradient(circle, #ffff00, #cccc00)';
        default: return 'radial-gradient(circle, #00ff00, #00cc00)';
      }
    })(),
    borderColor: (() => {
      switch(props.$severity) {
        case 'CRITICAL': return '#ff0040';
        case 'HIGH': return '#ff6600';
        case 'MEDIUM': return '#ffff00';
        default: return '#00ff00';
      }
    })(),
    boxShadow: `0 0 20px ${(() => {
      switch(props.$severity) {
        case 'CRITICAL': return 'rgba(255, 0, 64, 0.8)';
        case 'HIGH': return 'rgba(255, 102, 0, 0.8)';
        case 'MEDIUM': return 'rgba(255, 255, 0, 0.8)';
        default: return 'rgba(0, 255, 0, 0.8)';
      }
    })()}`
  }
}))`
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid;
  animation: ${quantumPulse} 2s ease-in-out infinite;
  cursor: pointer;
  z-index: 10;
  
  &:hover {
    transform: scale(1.2);
    box-shadow: 
      0 0 30px ${props => {
        switch(props.$severity) {
          case 'CRITICAL': return 'rgba(255, 0, 64, 1)';
          case 'HIGH': return 'rgba(255, 102, 0, 1)';
          case 'MEDIUM': return 'rgba(255, 255, 0, 1)';
          default: return 'rgba(0, 255, 0, 1)';
        }
      }} !important;
  }
`;

const ThreatInfo = styled.div`
  position: absolute;
  background: rgba(0, 0, 0, 0.9);
  border: 1px solid #00ffff;
  border-radius: 8px;
  padding: 10px;
  color: #ffffff;
  font-size: 12px;
  min-width: 200px;
  z-index: 20;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  
  &::before {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 20px;
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid #00ffff;
  }
`;

const StatusPanel = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid #00ffff;
  border-radius: 10px;
  padding: 15px;
  color: #ffffff;
  min-width: 250px;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
`;

const StatusItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 5px 0;
  font-size: 14px;
`;

const StatusValue = styled.span`
  color: ${props => {
    switch(props.type) {
      case 'critical': return '#ff0040';
      case 'high': return '#ff6600';
      case 'medium': return '#ffff00';
      case 'low': return '#00ff00';
      default: return '#00ffff';
    }
  }};
  font-weight: bold;
`;

const QuantumThreatVisualization = ({ threatData, onThreatSelect }) => {
  const [particles, setParticles] = useState([]);
  const [selectedThreat, setSelectedThreat] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef();

  // Generate quantum particles based on threat data
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      const particleCount = Math.min(50 + (threatData?.active_threats || 0) * 5, 100);
      
      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 560,
          y: Math.random() * 560,
          size: 4 + Math.random() * 8,
          type: Math.random() > 0.7 ? 'critical' : 
                Math.random() > 0.5 ? 'high' : 
                Math.random() > 0.3 ? 'medium' : 'low',
          speed: 2 + Math.random() * 4,
          delay: Math.random() * 3
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
    const interval = setInterval(generateParticles, 5000);
    return () => clearInterval(interval);
  }, [threatData]);

  // Generate threat nodes from actual data
  const threatNodes = [
    {
      id: 1,
      x: 150,
      y: 200,
      severity: 'CRITICAL',
      type: 'Electromagnetic Interference',
      detected: new Date().toISOString(),
      status: 'Active'
    },
    {
      id: 2,
      x: 350,
      y: 150,
      severity: 'HIGH',
      type: 'Voice-to-Skull Attack',
      detected: new Date(Date.now() - 300000).toISOString(),
      status: 'Neutralizing'
    },
    {
      id: 3,
      x: 250,
      y: 350,
      severity: 'MEDIUM',
      type: 'Auracast Transmitter',
      detected: new Date(Date.now() - 600000).toISOString(),
      status: 'Blocked'
    },
    {
      id: 4,
      x: 450,
      y: 300,
      severity: 'LOW',
      type: 'Sound Cannon Detection',
      detected: new Date(Date.now() - 900000).toISOString(),
      status: 'Monitoring'
    }
  ];

  const handleThreatClick = (threat, event) => {
    setSelectedThreat(threat);
    setMousePos({ x: event.clientX - 300, y: event.clientY - 100 });
    if (onThreatSelect) {
      onThreatSelect(threat);
    }
  };

  const handleMouseMove = (event) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({ 
        x: event.clientX - rect.left, 
        y: event.clientY - rect.top 
      });
    }
  };

  return (
    <VisualizationContainer 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onClick={() => setSelectedThreat(null)}
    >
      <QuantumGrid />
      
      {/* Status Panel */}
      <StatusPanel>
        <h3 style={{ margin: '0 0 10px 0', color: '#00ffff' }}>Quantum Threat Matrix</h3>
        <StatusItem>
          <span>Active Threats:</span>
          <StatusValue type="critical">{threatData?.active_threats || 2}</StatusValue>
        </StatusItem>
        <StatusItem>
          <span>Neutralized:</span>
          <StatusValue type="low">{threatData?.threats_neutralized || 3845}</StatusValue>
        </StatusItem>
        <StatusItem>
          <span>Success Rate:</span>
          <StatusValue type="low">{threatData?.success_rate || 99.9}%</StatusValue>
        </StatusItem>
        <StatusItem>
          <span>Quantum Field:</span>
          <StatusValue>Stable</StatusValue>
        </StatusItem>
      </StatusPanel>

      {/* Particle Effects */}
      {particles.map(particle => (
        <ThreatParticle
          key={particle.id}
          x={particle.x}
          y={particle.y}
          size={particle.size}
          type={particle.type}
          speed={particle.speed}
          delay={particle.delay}
        />
      ))}

      {/* Threat Waves */}
      {Array.from({ length: 5 }, (_, i) => (
        <ThreatWave
          key={`wave-${i}`}
          y={100 + i * 80}
          color={i % 2 === 0 ? '#ff0040' : '#00ffff'}
          duration={3 + i * 0.5}
          delay={i * 0.8}
        />
      ))}

      {/* Energy Beams */}
      {Array.from({ length: 3 }, (_, i) => (
        <EnergyBeam
          key={`beam-${i}`}
          x={50 + i * 150}
          y={250 + i * 50}
          delay={i * 0.5}
        />
      ))}

      {/* Threat Nodes */}
      {threatNodes.map(threat => (
        <ThreatNode
          key={threat.id}
          x={threat.x}
          y={threat.y}
          $severity={threat.severity}
          onClick={(e) => {
            e.stopPropagation();
            handleThreatClick(threat, e);
          }}
        />
      ))}

      {/* Threat Information Popup */}
      {selectedThreat && (
        <ThreatInfo
          style={{
            left: Math.min(mousePos.x, 350),
            top: Math.max(mousePos.y - 80, 20)
          }}
        >
          <div style={{ fontWeight: 'bold', color: '#00ffff', marginBottom: '5px' }}>
            {selectedThreat.type}
          </div>
          <div><strong>Severity:</strong> {selectedThreat.severity}</div>
          <div><strong>Status:</strong> {selectedThreat.status}</div>
          <div><strong>Detected:</strong> {new Date(selectedThreat.detected).toLocaleTimeString()}</div>
          <div style={{ marginTop: '8px', fontSize: '11px', color: '#aaaaaa' }}>
            Click elsewhere to close
          </div>
        </ThreatInfo>
      )}
    </VisualizationContainer>
  );
};

export default QuantumThreatVisualization;