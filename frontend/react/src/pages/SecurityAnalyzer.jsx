import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import PageContainer from '../components/common/PageContainer';

// Import Icons
import { 
  FaShieldAlt, 
  FaEye, 
  FaWifi, 
  FaBug, 
  FaRadiation, 
  FaLightbulb, 
  FaSearch, 
  FaTrash,
  FaPlay,
  FaStop,
  FaDownload,
  FaExclamationTriangle,
  FaCheckCircle
} from 'react-icons/fa';

// Animations
const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(255, 51, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 51, 102, 0);
  }
`;

const scanAnimation = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`;

const glowAnimation = keyframes`
  0% {
    box-shadow: 0 0 5px rgba(255, 51, 102, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 51, 102, 0.8);
  }
  100% {
    box-shadow: 0 0 5px rgba(255, 51, 102, 0.5);
  }
`;

// Styled Components
const AnalyzerContainer = styled.div`
  background: linear-gradient(135deg, rgba(15, 15, 25, 0.95) 0%, rgba(25, 25, 35, 0.95) 100%);
  border-radius: 20px;
  padding: 2rem;
  margin: 2rem 0;
  border: 1px solid rgba(255, 51, 102, 0.2);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.05), transparent);
    animation: ${scanAnimation} 4s infinite linear;
    z-index: 0;
  }
`;

const AnalyzerHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  z-index: 1;
`;

const AnalyzerTitle = styled.h1`
  font-size: 2.5rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  font-weight: 800;
`;

const AnalyzerSubtitle = styled.p`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FunctionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  position: relative;
  z-index: 1;
`;

const FunctionCard = styled.div`
  background: rgba(30, 30, 40, 0.8);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px);
    background: rgba(40, 40, 50, 0.9);
    border-color: rgba(255, 51, 102, 0.3);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 0, 51, 0.2);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 0;
    background: linear-gradient(to bottom, #FF3B30, #FF2D55);
    transition: height 0.4s ease;
  }
  
  &:hover::before {
    height: 100%;
  }
`;

const FunctionIcon = styled.div`
  font-size: 2.5rem;
  color: #FF3B30;
  margin-bottom: 1.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 59, 48, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
  animation: ${glowAnimation} 3s infinite;
  
  ${FunctionCard}:hover & {
    background: rgba(255, 59, 48, 0.2);
    transform: scale(1.1);
  }
`;

const FunctionTitle = styled.h3`
  font-size: 1.4rem;
  color: white;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const FunctionDescription = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const FunctionControls = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const ControlButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.2rem;
  background: ${props => props.$primary ? 
    'linear-gradient(90deg, #FF3B30, #FF2D55)' : 
    'rgba(255, 255, 255, 0.1)'};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 0, 51, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: ${props => props.$status === 'active' ? '#4CAF50' : 
                   props.$status === 'scanning' ? '#FF9500' : 
                   props.$status === 'threat' ? '#FF3B30' : 
                   'rgba(255, 255, 255, 0.6)'};
  margin-bottom: 1rem;
  
  .icon {
    animation: ${props => props.$status === 'scanning' ? css`${pulseAnimation} 2s infinite` : 'none'};
  }
`;

const ThreatList = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1rem;
  max-height: 200px;
  overflow-y: auto;
`;

const ThreatItem = styled.div`
  display: flex;
  justify-content: between;
  align-items: center;
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  background: rgba(255, 59, 48, 0.1);
  border-radius: 4px;
  border-left: 3px solid #FF3B30;
  
  .threat-info {
    flex: 1;
  }
  
  .threat-name {
    font-weight: 600;
    color: #FF3B30;
    font-size: 0.9rem;
  }
  
  .threat-description {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.7);
  }
  
  .remove-btn {
    background: #FF3B30;
    color: white;
    border: none;
    padding: 0.3rem 0.6rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.8rem;
    
    &:hover {
      background: #FF2D55;
    }
  }
`;

const SecurityAnalyzer = () => {
  const [functions, setFunctions] = useState({
    voiceToSkull: {
      active: false,
      scanning: false,
      threats: []
    },
    nonLethalWeapons: {
      active: false,
      scanning: false,
      threats: []
    },
    spywareRemoval: {
      active: false,
      scanning: false,
      threats: []
    },
    networkMonitor: {
      active: false,
      scanning: false,
      threats: []
    }
  });

  const startScan = (functionName) => {
    setFunctions(prev => ({
      ...prev,
      [functionName]: {
        ...prev[functionName],
        scanning: true,
        active: true
      }
    }));

    // Simulate scan completion after 3 seconds
    setTimeout(() => {
      const mockThreats = generateMockThreats(functionName);
      setFunctions(prev => ({
        ...prev,
        [functionName]: {
          ...prev[functionName],
          scanning: false,
          threats: mockThreats
        }
      }));
    }, 3000);
  };

  const stopFunction = (functionName) => {
    setFunctions(prev => ({
      ...prev,
      [functionName]: {
        ...prev[functionName],
        active: false,
        scanning: false
      }
    }));
  };

  const removeThreat = (functionName, threatIndex) => {
    setFunctions(prev => ({
      ...prev,
      [functionName]: {
        ...prev[functionName],
        threats: prev[functionName].threats.filter((_, index) => index !== threatIndex)
      }
    }));
  };

  const generateMockThreats = (functionName) => {
    const threatLibrary = {
      voiceToSkull: [
        { name: "V2K Signal 147.3MHz", description: "Detected modulated carrier wave targeting auditory cortex" },
        { name: "Microwave Pulse Pattern", description: "Synthetic telepathy transmission identified" },
        { name: "Neural Interference 2.4GHz", description: "Cognitive disruption signal detected" }
      ],
      nonLethalWeapons: [
        { name: "LRAD Acoustic Device", description: "Long Range Acoustic Device detected at 162dB" },
        { name: "LED Dazzler Array", description: "High-intensity strobe pattern targeting visual cortex" },
        { name: "Microwave Disruptor", description: "Active Denial System signature identified" }
      ],
      spywareRemoval: [
        { name: "Keylogger.Advanced.v3", description: "Encrypted keystroke capture malware" },
        { name: "CameraBot.Stealth", description: "Unauthorized camera access trojan" },
        { name: "AudioSpy.Background", description: "Microphone monitoring spyware" }
      ],
      networkMonitor: [
        { name: "Suspicious Connection", description: "Encrypted tunnel to unknown server" },
        { name: "Data Exfiltration", description: "Large data transfer to external IP" },
        { name: "Network Intrusion", description: "Unauthorized access attempt detected" }
      ]
    };

    return threatLibrary[functionName] || [];
  };

  const getStatusText = (func) => {
    if (func.scanning) return 'Scanning...';
    if (func.active) return 'Active';
    return 'Inactive';
  };

  const getStatusType = (func) => {
    if (func.scanning) return 'scanning';
    if (func.active) return 'active';
    if (func.threats.length > 0) return 'threat';
    return 'inactive';
  };

  return (
    <PageContainer>
      <AnalyzerContainer>
        <AnalyzerHeader>
          <AnalyzerTitle>Advanced Security Analyzer</AnalyzerTitle>
          <AnalyzerSubtitle>
            Comprehensive protection against advanced surveillance, non-lethal weapons, 
            and sophisticated spyware with unrivaled detection capabilities.
          </AnalyzerSubtitle>
        </AnalyzerHeader>

        <FunctionGrid>
          {/* Voice-to-Skull Disabler */}
          <FunctionCard>
            <FunctionIcon>
              <FaShieldAlt />
            </FunctionIcon>
            <FunctionTitle>Voice-to-Skull Disabler</FunctionTitle>
            <FunctionDescription>
              Advanced neural protection system that detects and neutralizes V2K (Voice-to-Skull) 
              transmissions and synthetic telepathy attacks using electromagnetic signature analysis.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.voiceToSkull)}>
              <FaEye className="icon" />
              Status: {getStatusText(functions.voiceToSkull)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                $primary 
                onClick={() => startScan('voiceToSkull')}
                disabled={functions.voiceToSkull.scanning}
              >
                <FaPlay /> {functions.voiceToSkull.scanning ? 'Scanning...' : 'Start Protection'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('voiceToSkull')}
                disabled={!functions.voiceToSkull.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.voiceToSkull.threats.length > 0 && (
              <ThreatList>
                {functions.voiceToSkull.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeThreat('voiceToSkull', index)}
                    >
                      <FaTrash />
                    </button>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* Non-Lethal Weapons Scanner */}
          <FunctionCard>
            <FunctionIcon>
              <FaRadiation />
            </FunctionIcon>
            <FunctionTitle>Non-Lethal Weapons Scanner</FunctionTitle>
            <FunctionDescription>
              Detects dazzlers, acoustic weapons, microwave disruptors, and other directed energy 
              devices using multi-spectrum analysis and electromagnetic field monitoring.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.nonLethalWeapons)}>
              <FaLightbulb className="icon" />
              Status: {getStatusText(functions.nonLethalWeapons)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                $primary 
                onClick={() => startScan('nonLethalWeapons')}
                disabled={functions.nonLethalWeapons.scanning}
              >
                <FaSearch /> {functions.nonLethalWeapons.scanning ? 'Scanning...' : 'Start Scan'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('nonLethalWeapons')}
                disabled={!functions.nonLethalWeapons.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.nonLethalWeapons.threats.length > 0 && (
              <ThreatList>
                {functions.nonLethalWeapons.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeThreat('nonLethalWeapons', index)}
                    >
                      <FaTrash />
                    </button>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* AI-Powered Spy Software Removal */}
          <FunctionCard>
            <FunctionIcon>
              <FaBug />
            </FunctionIcon>
            <FunctionTitle>AI-Powered Spy Software Removal</FunctionTitle>
            <FunctionDescription>
              Advanced machine learning algorithms detect and eliminate sophisticated spyware, 
              including zero-day threats, rootkits, and state-sponsored surveillance malware.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.spywareRemoval)}>
              <FaSearch className="icon" />
              Status: {getStatusText(functions.spywareRemoval)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                $primary 
                onClick={() => startScan('spywareRemoval')}
                disabled={functions.spywareRemoval.scanning}
              >
                <FaPlay /> {functions.spywareRemoval.scanning ? 'Analyzing...' : 'Deep Scan'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('spywareRemoval')}
                disabled={!functions.spywareRemoval.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.spywareRemoval.threats.length > 0 && (
              <ThreatList>
                {functions.spywareRemoval.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeThreat('spywareRemoval', index)}
                    >
                      <FaTrash />
                    </button>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* Network Security Monitor */}
          <FunctionCard>
            <FunctionIcon>
              <FaWifi />
            </FunctionIcon>
            <FunctionTitle>Network Security Monitor</FunctionTitle>
            <FunctionDescription>
              Real-time network traffic analysis with AI threat detection, identifying 
              suspicious connections, data exfiltration attempts, and network intrusions.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.networkMonitor)}>
              <FaWifi className="icon" />
              Status: {getStatusText(functions.networkMonitor)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                $primary 
                onClick={() => startScan('networkMonitor')}
                disabled={functions.networkMonitor.scanning}
              >
                <FaPlay /> {functions.networkMonitor.scanning ? 'Monitoring...' : 'Start Monitor'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('networkMonitor')}
                disabled={!functions.networkMonitor.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.networkMonitor.threats.length > 0 && (
              <ThreatList>
                {functions.networkMonitor.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeThreat('networkMonitor', index)}
                    >
                      <FaTrash />
                    </button>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>
        </FunctionGrid>
      </AnalyzerContainer>
    </PageContainer>
  );
};

export default SecurityAnalyzer;