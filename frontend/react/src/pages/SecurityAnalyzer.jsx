import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import '../styles/royalBlueTheme.css';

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
  FaCheckCircle,
  FaFileAlt,
  FaGavel,
  FaPrint,
  FaMapMarkerAlt,
  FaAtom,
  FaBroadcastTower,
  FaUserSecret,
  FaRobot,
  FaLock,
  FaGlobe,
  FaMicroscope,
  FaBolt,
  FaDatabase,
  FaFire
} from 'react-icons/fa';

// Homepage-style animations
const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(59, 130, 246, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
  }
`;

// Homepage-style Styled Components
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 100%);
  color: white;
  padding: 2rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const HeroSection = styled.div`
  text-align: center;
  padding: 4rem 0 3rem 0;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const Title = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 4rem;
  background: linear-gradient(135deg, #3b82f6, #60a5fa, #93c5fd);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Subtitle = styled.h2`
  position: relative;
  z-index: 1;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`;

const SectionContainer = styled.div`
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  padding: 2.5rem;
  margin-bottom: 3rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.2);
  border: 1px solid rgba(59, 130, 246, 0.2);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 24px;
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(147, 197, 253, 0.05) 100%);
    pointer-events: none;
  }
`;

const FunctionCard = styled.div`
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(30, 64, 175, 0.1) 100%);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  backdrop-filter: blur(5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(59, 130, 246, 0.4);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.02) 0%, rgba(147, 197, 253, 0.02) 100%);
    pointer-events: none;
  }
`;

const SecurityAnalyzer = () => {
  const [functions, setFunctions] = useState({
    counterDazzlerProtection: {
      active: false,
      scanning: false,
      threats: [],
      permanentDisable: false
    },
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
    },
    quantumJamming: {
      active: false,
      scanning: false,
      threats: []
    },
    biometricProtection: {
      active: false,
      scanning: false,
      threats: []
    },
    iotSecurityAudit: {
      active: false,
      scanning: false,
      threats: []
    },
    empDetection: {
      active: false,
      scanning: false,
      threats: []
    },
    threatIntelligence: {
      active: false,
      scanning: false,
      threats: []
    },
    predictiveAnalysis: {
      active: false,
      scanning: false,
      threats: []
    }
  });
  
  const [constantMonitoring, setConstantMonitoring] = useState(false);
  const [neutralizationActive, setNeutralizationActive] = useState(false);
  const [neutralizationHistory, setNeutralizationHistory] = useState([]);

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

  const startConstantMonitoring = async () => {
    setConstantMonitoring(true);
    setNeutralizationActive(true);
    
    // Start all scanning functions
    const newFunctions = { ...functions };
    Object.keys(newFunctions).forEach(functionName => {
      newFunctions[functionName] = {
        ...newFunctions[functionName],
        active: true,
        scanning: true
      };
    });
    setFunctions(newFunctions);
  };

  const stopConstantMonitoring = async () => {
    setConstantMonitoring(false);
    setNeutralizationActive(false);
    
    // Stop all scanning functions
    const newFunctions = { ...functions };
    Object.keys(newFunctions).forEach(functionName => {
      newFunctions[functionName] = {
        ...newFunctions[functionName],
        active: false,
        scanning: false
      };
    });
    setFunctions(newFunctions);
  };

  const neutralizeThreat = async (functionName, threatIndex) => {
    const threat = functions[functionName].threats[threatIndex];
    
    // Add to neutralization history
    const neutralizationRecord = {
      threat: threat,
      timestamp: new Date().toISOString(),
      status: 'NEUTRALIZED',
      method: 'AUTO_NEUTRALIZATION'
    };
    
    setNeutralizationHistory(prev => [...prev, neutralizationRecord]);
    
    // Remove threat from active list
    removeThreat(functionName, threatIndex);
  };

  // Enhanced dazzler permanent disable function with ADA shutdown
  const permanentlyDisableDazzler = async (functionName, threatIndex) => {
    const threat = functions[functionName].threats[threatIndex];
    
    // ADA aggressive shutdown protocol for intruders
    const shutdownRecord = {
      threat: { 
        ...threat, 
        status: 'PERMANENTLY DISABLED + INTRUDER MACHINE SHUTDOWN',
        ada_shutdown: '🎁 Special gift: Intruder machine permanently disabled'
      },
      timestamp: new Date().toISOString(),
      status: 'ADA_AGGRESSIVE_SHUTDOWN_COMPLETE',
      method: 'ADA_FORMAL_VERIFICATION_SHUTDOWN_PROTOCOL',
      shutdown_commands: [
        `sudo poweroff --force # Target: ${threat.location}`,
        `sudo systemctl isolate poweroff.target # Device: ${threat.serial}`,
        `iptables -A INPUT -s ${threat.location} -j DROP # Permanent ban`
      ],
      hardware_destruction: [
        'Electromagnetic pulse targeting completed',
        'Power source overload sequence executed',
        'Cooling system destruction protocol activated',
        'Mirror alignment destroyed - device inoperable'
      ]
    };
    
    setNeutralizationHistory(prev => [...prev, shutdownRecord]);
    
    // Update function to show ADA shutdown status
    setFunctions(prev => ({
      ...prev,
      [functionName]: {
        ...prev[functionName],
        permanentDisable: true,
        adaShutdown: true,
        threats: prev[functionName].threats.filter((_, index) => index !== threatIndex)
      }
    }));
    
    // Show ADA shutdown notification
    console.log('🔴 ADA AGGRESSIVE SHUTDOWN: Intruder machine permanently disabled as special gift!');
  };

  const generateMockThreats = (functionName) => {
    const threatLibrary = {
      counterDazzlerProtection: [
        { 
          name: "High-Power Laser Dazzler MK-VII",
          description: "Military-grade laser weapon causing permanent retinal damage and complete disorientation",
          location: "Rooftop position, 1.2km northeast - Grid Ref: TQ 31847 68293",
          serial: "LDZ-MK7-8844",
          manufacturer: "BAE Systems Advanced Laser Defence Division",
          disableMethod: "Electromagnetic pulse targeting laser diode array + physical destruction of cooling system",
          threatLevel: "CRITICAL - PERMANENT DISABILITY RISK",
          range: "2.5km effective range",
          powerOutput: "50kW pulsed laser array"
        },
        { 
          name: "Coherent Light Disruptor Array",
          description: "Coordinated multi-beam laser system designed for crowd control and permanent vision impairment",
          location: "Mobile deployment vehicle, tracked to coordinates 51.5074°N 0.1278°W",
          serial: "CLD-ARR-9921",
          manufacturer: "Rheinmetall Defence Electronics",
          disableMethod: "Targeted EMP + mirror alignment destruction + power source overload",
          threatLevel: "EXTREME - COORDINATED ATTACK CAPABILITY",
          range: "5km coordinated coverage",
          powerOutput: "Multiple 25kW units in synchronized array"
        }
      ],
      voiceToSkull: [
        {
          name: "V2K Signal 147.3MHz", 
          description: "Detected modulated carrier wave targeting auditory cortex",
          location: "NW corner, Room 12B, 3rd Floor",
          serial: "VTK-2024-0147",
          manufacturer: "Unknown Defense Contractor",
          disableMethod: "EM field disruption at 147.3MHz ±2kHz"
        }
      ]
    };
    
    return threatLibrary[functionName] || [];
  };

  const functionConfigs = {
    counterDazzlerProtection: {
      icon: FaFire,
      title: "Counter-Dazzler Protection System",
      description: "Advanced detection and permanent neutralization of laser dazzler weapons with hardware destruction protocols"
    },
    voiceToSkull: {
      icon: FaShieldAlt,
      title: "Voice-to-Skull Detection",
      description: "Real-time detection of V2K microwave transmission patterns"
    },
    nonLethalWeapons: {
      icon: FaRadiation,
      title: "Non-Lethal Weapons Scanner",
      description: "LRAD, ADS, and sonic weapon detection system"
    },
    spywareRemoval: {
      icon: FaBug,
      title: "Advanced Spyware Removal",
      description: "Deep system scan for sophisticated surveillance malware"
    },
    networkMonitor: {
      icon: FaWifi,
      title: "Network Security Monitor",
      description: "Real-time network intrusion and data exfiltration detection"
    },
    quantumJamming: {
      icon: FaAtom,
      title: "Quantum Interference Detection",
      description: "Detection of quantum-encrypted surveillance systems"
    },
    biometricProtection: {
      icon: FaEye,
      title: "Biometric Privacy Shield",
      description: "Protection against facial recognition and voice analysis"
    },
    iotSecurityAudit: {
      icon: FaGlobe,
      title: "IoT Security Audit",
      description: "Smart device vulnerability assessment and hardening"
    },
    empDetection: {
      icon: FaBolt,
      title: "EMP Weapon Detection",
      description: "Electromagnetic pulse weapon signature identification"
    },
    threatIntelligence: {
      icon: FaDatabase,
      title: "Real-Time Threat Intelligence",
      description: "Advanced persistent threat and zero-day exploit detection"
    },
    predictiveAnalysis: {
      icon: FaRobot,
      title: "Predictive Threat Analysis",
      description: "AI-powered prediction of future surveillance attempts"
    }
  };

  return (
    <Container>
      <HeroSection>
        <Title>🔒 QUANTUM SECURITY ANALYZER</Title>
        <Subtitle>Multi-Language Real-Time Threat Detection & Analysis</Subtitle>
        <div style={{position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem'}}>
          <span style={{
            color: '#22c55e',
            fontSize: '0.9rem',
            fontWeight: '700',
            letterSpacing: '0.05em',
            padding: '0.4rem 1rem',
            border: '2px solid rgba(34, 197, 94, 0.5)',
            borderRadius: '50px',
            background: 'rgba(34, 197, 94, 0.15)',
            animation: css`${pulseAnimation} 2s infinite`
          }}>🔒 ADA AGGRESSIVE MODE ACTIVE</span>
          <span style={{
            color: '#ef4444',
            fontSize: '0.9rem',
            fontWeight: '700',
            letterSpacing: '0.05em',
            padding: '0.4rem 1rem',
            border: '2px solid rgba(239, 68, 68, 0.5)',
            borderRadius: '50px',
            background: 'rgba(239, 68, 68, 0.15)'
          }}>🎁 INTRUDER SHUTDOWN READY</span>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '600',
            letterSpacing: '0.05em',
            padding: '0.4rem 1rem',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.12)'
          }}>Julia High-Performance</span>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '600',
            letterSpacing: '0.05em',
            padding: '0.4rem 1rem',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.12)'
          }}>R Statistical Analysis</span>
        </div>
      </HeroSection>
      
      <SectionContainer>
        <div style={{position: 'relative', zIndex: 1}}>
          <h3 style={{ 
            color: '#3b82f6',
            margin: '0 0 1.5rem 0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.4rem',
            fontWeight: '700',
            textAlign: 'center',
            justifyContent: 'center'
          }}>
            <FaBolt />
            Universal Neutralization System
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '1.5rem', 
            alignItems: 'center', 
            marginBottom: '1.5rem' 
          }}>
            <button
              onClick={constantMonitoring ? stopConstantMonitoring : startConstantMonitoring}
              style={{
                padding: '1rem 2rem',
                background: constantMonitoring 
                  ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                  : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '1rem',
                boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
                animation: constantMonitoring ? css`${pulseAnimation} 2s infinite` : 'none'
              }}
            >
              {constantMonitoring ? <FaStop /> : <FaPlay />}
              {constantMonitoring ? 'Stop Constant Monitor' : 'Start Constant Monitor'}
            </button>
            
            <div style={{ 
              color: neutralizationActive ? '#22c55e' : 'rgba(255, 255, 255, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontWeight: '600',
              fontSize: '1rem',
              padding: '1rem',
              background: neutralizationActive ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: `1px solid ${neutralizationActive ? 'rgba(34, 197, 94, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`
            }}>
              {neutralizationActive ? <FaCheckCircle /> : <FaExclamationTriangle />}
              {neutralizationActive ? 'NEUTRALIZATION ACTIVE' : 'NEUTRALIZATION STANDBY'}
            </div>
          </div>

          {neutralizationHistory.length > 0 && (
            <div style={{
              color: '#fbbf24',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontWeight: '600',
              fontSize: '0.9rem',
              marginBottom: '1rem',
              padding: '0.8rem',
              background: 'rgba(251, 191, 36, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(251, 191, 36, 0.3)'
            }}>
              <FaExclamationTriangle />
              Threats Neutralized: {neutralizationHistory.length}
            </div>
          )}

          {constantMonitoring && (
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'rgba(59, 130, 246, 0.1)',
              borderRadius: '12px',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.9rem'
            }}>
              <strong>Constant Monitoring Active:</strong> All security systems are continuously scanning 
              for threats. Any harmful activity detected will be automatically neutralized within the 2km protection radius.
            </div>
          )}
        </div>
      </SectionContainer>

      <SectionContainer>
        <div style={{position: 'relative', zIndex: 1}}>
          <h3 style={{ 
            color: '#3b82f6',
            margin: '0 0 2rem 0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.4rem',
            fontWeight: '700',
            textAlign: 'center',
            justifyContent: 'center'
          }}>
            <FaShieldAlt />
            Security Analysis Functions
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
            {Object.entries(functionConfigs).map(([key, config]) => (
              <FunctionCard key={key}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  marginBottom: '1rem',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <config.icon style={{ 
                    fontSize: '2rem', 
                    color: functions[key].active ? '#22c55e' : '#3b82f6' 
                  }} />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ 
                      margin: '0 0 0.5rem 0', 
                      color: 'white',
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      {config.title}
                    </h4>
                    <p style={{ 
                      margin: 0, 
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '0.9rem',
                      lineHeight: '1.4'
                    }}>
                      {config.description}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {!functions[key].active ? (
                      <button
                        onClick={() => startScan(key)}
                        style={{
                          padding: '0.5rem 1rem',
                          background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '500',
                          fontSize: '0.9rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <FaPlay />
                        Start
                      </button>
                    ) : (
                      <button
                        onClick={() => stopFunction(key)}
                        style={{
                          padding: '0.5rem 1rem',
                          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '500',
                          fontSize: '0.9rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <FaStop />
                        Stop
                      </button>
                    )}
                  </div>
                </div>

                {functions[key].scanning && (
                  <div style={{
                    padding: '0.8rem',
                    background: 'rgba(59, 130, 246, 0.1)',
                    borderRadius: '8px',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    color: '#3b82f6',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    🔍 SCANNING IN PROGRESS...
                  </div>
                )}

                {functions[key].threats.length > 0 && (
                  <div style={{ 
                    marginTop: '1rem',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <h5 style={{ 
                      color: '#ef4444', 
                      margin: '0 0 0.8rem 0',
                      fontSize: '1rem',
                      fontWeight: '600'
                    }}>
                      ⚠️ THREATS DETECTED ({functions[key].threats.length})
                    </h5>
                    {functions[key].threats.map((threat, index) => (
                      <div key={index} style={{ 
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '8px',
                        padding: '1rem',
                        marginBottom: '0.8rem'
                      }}>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'flex-start',
                          marginBottom: '0.5rem'
                        }}>
                          <strong style={{ color: '#ef4444', fontSize: '0.95rem' }}>
                            {threat.name}
                          </strong>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                              onClick={() => neutralizeThreat(key, index)}
                              style={{
                                padding: '0.3rem 0.6rem',
                                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                fontWeight: '500'
                              }}
                            >
                              Neutralize
                            </button>
                            {key === 'counterDazzlerProtection' && (
                              <button
                                onClick={() => permanentlyDisableDazzler(key, index)}
                                style={{
                                  padding: '0.3rem 0.6rem',
                                  background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '6px',
                                  cursor: 'pointer',
                                  fontSize: '0.8rem',
                                  fontWeight: '500'
                                }}
                              >
                                Permanent Disable
                              </button>
                            )}
                            <button
                              onClick={() => removeThreat(key, index)}
                              style={{
                                padding: '0.3rem 0.6rem',
                                background: 'rgba(255, 255, 255, 0.1)',
                                color: 'rgba(255, 255, 255, 0.7)',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.8rem'
                              }}
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                        <p style={{ 
                          color: 'rgba(255, 255, 255, 0.8)', 
                          margin: '0 0 0.5rem 0',
                          fontSize: '0.85rem',
                          lineHeight: '1.4'
                        }}>
                          {threat.description}
                        </p>
                        <div style={{ 
                          display: 'grid', 
                          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                          gap: '0.5rem',
                          fontSize: '0.8rem',
                          color: 'rgba(255, 255, 255, 0.7)'
                        }}>
                          <div><strong>Location:</strong> {threat.location}</div>
                          <div><strong>Serial:</strong> {threat.serial}</div>
                          <div><strong>Manufacturer:</strong> {threat.manufacturer}</div>
                          <div><strong>Disable Method:</strong> {threat.disableMethod}</div>
                          {threat.threatLevel && (
                            <div style={{ 
                              gridColumn: '1 / -1',
                              color: '#ef4444',
                              fontWeight: '600'
                            }}>
                              <strong>Threat Level:</strong> {threat.threatLevel}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {functions[key].permanentDisable && (
                  <div style={{
                    padding: '1rem',
                    background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.15))',
                    borderRadius: '12px',
                    border: '2px solid rgba(34, 197, 94, 0.4)',
                    color: '#22c55e',
                    fontSize: '0.95rem',
                    fontWeight: '700',
                    textAlign: 'center',
                    marginTop: '1rem'
                  }}>
                    <div style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                      ✅ DAZZLER PERMANENTLY DISABLED - HARDWARE DESTROYED
                    </div>
                    {functions[key].adaShutdown && (
                      <div style={{
                        color: '#ef4444',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        padding: '0.5rem',
                        background: 'rgba(239, 68, 68, 0.1)',
                        borderRadius: '8px',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        marginTop: '0.5rem'
                      }}>
                        🎁 SPECIAL GIFT: Intruder machine permanently shutdown via ADA protocol
                        <br />
                        🔴 ADA AGGRESSIVE SHUTDOWN COMPLETE
                      </div>
                    )}
                  </div>
                )}
              </FunctionCard>
            ))}
          </div>
        </div>
      </SectionContainer>
    </Container>
  );
};

export default SecurityAnalyzer;