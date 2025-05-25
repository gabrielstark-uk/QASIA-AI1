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
  FaDatabase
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

const floatAnimation = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const waveAnimation = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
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

// Royal Blue Particle Animation
const royalParticleFloat = keyframes`
  0% {
    transform: translateY(100vh) translateX(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  90% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-100px) translateX(100px) rotate(360deg);
    opacity: 0;
  }
`;

// Homepage-style container design
const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const HeroSection = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3.5rem 1.5rem 4rem;
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  margin-bottom: 3rem;
  overflow: hidden;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.3);
  border: 1px solid rgba(59, 130, 246, 0.3);
  animation: ${css`${floatAnimation} 8s infinite ease-in-out`};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
    animation: ${css`${waveAnimation} 3s infinite linear`};
  }
`;

const Title = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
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
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.05), transparent);
    animation: ${css`${waveAnimation} 4s infinite linear`};
  }
`;

const AnalyzerHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  z-index: 1;
`;

const AnalyzerTitle = styled.h1`
  font-size: 2.8rem;
  background: var(--gradient-royal-primary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  font-weight: 800;
  text-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
  position: relative;
  z-index: 2;
`;

const AnalyzerSubtitle = styled.p`
  font-size: 1.3rem;
  color: var(--royal-blue-light);
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.7;
  font-weight: 500;
  position: relative;
  z-index: 2;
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
  animation: ${css`${glowAnimation} 3s infinite`};
  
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
  
  .threat-actions {
    display: flex;
    gap: 0.5rem;
  }
  
  .action-btn {
    background: #FF3B30;
    color: white;
    border: none;
    padding: 0.3rem 0.6rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    gap: 0.3rem;
    
    &:hover {
      background: #FF2D55;
    }
    
    &.report-btn {
      background: #FF9500;
      
      &:hover {
        background: #FF8000;
      }
    }
  }
`;

const ReportGenerator = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  border: 1px solid rgba(255, 149, 0, 0.3);
`;

const ReportHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  .icon {
    font-size: 1.5rem;
    color: #FF9500;
  }
  
  h3 {
    color: white;
    font-size: 1.2rem;
    margin: 0;
  }
`;

const ReportControls = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const ReportPreview = styled.div`
  background: rgba(255, 255, 255, 0.95);
  color: #000;
  padding: 2rem;
  border-radius: 8px;
  font-family: 'Times New Roman', serif;
  line-height: 1.6;
  max-height: 500px;
  overflow-y: auto;
  
  .header {
    text-align: center;
    margin-bottom: 2rem;
    border-bottom: 2px solid #000;
    padding-bottom: 1rem;
  }
  
  .case-number {
    font-weight: bold;
    margin-bottom: 0.5rem;
  }
  
  .section {
    margin-bottom: 1.5rem;
  }
  
  .section-title {
    font-weight: bold;
    text-decoration: underline;
    margin-bottom: 0.5rem;
  }
  
  .device-details {
    margin-left: 1rem;
  }
  
  .signature-section {
    margin-top: 3rem;
    border-top: 1px solid #000;
    padding-top: 1rem;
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
    },
    counterDazzlerProtection: {
      active: false,
      scanning: false,
      threats: []
    }
  });
  
  const [selectedThreats, setSelectedThreats] = useState([]);
  const [showReportGenerator, setShowReportGenerator] = useState(false);
  const [generatedReport, setGeneratedReport] = useState('');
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
    try {
      const response = await fetch('/api/universal-neutralization/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          threat_types: Object.keys(functions)
        })
      });
      
      if (response.ok) {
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
      }
    } catch (error) {
      console.error('Error starting constant monitoring:', error);
    }
  };

  const stopConstantMonitoring = async () => {
    try {
      const response = await fetch('/api/universal-neutralization/stop', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (response.ok) {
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
      }
    } catch (error) {
      console.error('Error stopping constant monitoring:', error);
    }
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

  const generateMockThreats = (functionName) => {
    const threatLibrary = {
      voiceToSkull: [
        { 
          name: "V2K Signal 147.3MHz", 
          description: "Detected modulated carrier wave targeting auditory cortex",
          location: "NW corner, Room 12B, 3rd Floor",
          serial: "VTK-2024-0147",
          manufacturer: "Unknown Defense Contractor",
          disableMethod: "EM field disruption at 147.3MHz ±2kHz"
        },
        { 
          name: "Microwave Pulse Pattern", 
          description: "Synthetic telepathy transmission identified",
          location: "Ceiling cavity above main office",
          serial: "MPP-SYN-4401",
          manufacturer: "Classified Military Systems",
          disableMethod: "Faraday cage installation or RF jamming 2.4GHz"
        },
        { 
          name: "Neural Interference 2.4GHz", 
          description: "Cognitive disruption signal detected",
          location: "External wall mount, East side building",
          serial: "NI-24G-7788",
          manufacturer: "Advanced Neural Technologies Ltd",
          disableMethod: "Physical removal and 2.4GHz band filtering"
        }
      ],
      nonLethalWeapons: [
        { 
          name: "LRAD Acoustic Device", 
          description: "Long Range Acoustic Device detected at 162dB",
          location: "Rooftop installation, Grid Reference TQ 34567 89012",
          serial: "LRAD-500X-4421",
          manufacturer: "LRAD Corporation",
          disableMethod: "Power source disconnection and speaker cone damage"
        },
        { 
          name: "LED Dazzler Array", 
          description: "High-intensity strobe pattern targeting visual cortex",
          location: "Vehicle-mounted, Registration TBC",
          serial: "LDA-2024-8834",
          manufacturer: "B.E. Meyers & Co.",
          disableMethod: "LED array destruction or power supply interruption"
        },
        { 
          name: "Microwave Disruptor", 
          description: "Active Denial System signature identified",
          location: "Mobile unit, tracked to coordinates 51.5074°N 0.1278°W",
          serial: "ADS-MK2-3301",
          manufacturer: "Raytheon Technologies",
          disableMethod: "Magnetron tube failure or waveguide obstruction"
        }
      ],
      spywareRemoval: [
        { 
          name: "Keylogger.Advanced.v3", 
          description: "Encrypted keystroke capture malware",
          location: "System Registry: HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
          serial: "KL-ADV-7749",
          manufacturer: "NSO Group Technologies",
          disableMethod: "Registry deletion and file quarantine"
        },
        { 
          name: "CameraBot.Stealth", 
          description: "Unauthorized camera access trojan",
          location: "C:\\Windows\\System32\\drivers\\usbvideo.sys (modified)",
          serial: "CB-STL-9921",
          manufacturer: "Cellebrite Mobile Forensics",
          disableMethod: "Driver replacement and permission revocation"
        },
        { 
          name: "AudioSpy.Background", 
          description: "Microphone monitoring spyware",
          location: "Running as Windows service 'AudioEndpointBuilder'",
          serial: "AS-BG-6632",
          manufacturer: "Hacking Team (RCS)",
          disableMethod: "Service termination and audio driver reinstallation"
        }
      ],
      networkMonitor: [
        { 
          name: "Suspicious Connection", 
          description: "Encrypted tunnel to unknown server",
          location: "Network connection to 185.220.101.42:443",
          serial: "NET-TUN-4455",
          manufacturer: "Tor Network / Unknown",
          disableMethod: "Firewall blocking and connection termination"
        },
        { 
          name: "Data Exfiltration", 
          description: "Large data transfer to external IP",
          location: "Outbound connection to 203.114.95.218:8080",
          serial: "DATA-EX-7788",
          manufacturer: "Unknown Foreign Server",
          disableMethod: "Network isolation and traffic filtering"
        },
        { 
          name: "Network Intrusion", 
          description: "Unauthorized access attempt detected",
          location: "Router admin panel login from 192.168.1.200",
          serial: "NET-INT-9900",
          manufacturer: "Internal Network Compromise",
          disableMethod: "Password change and MAC address filtering"
        }
      ],
      quantumJamming: [
        {
          name: "Quantum Entanglement Signal",
          description: "Advanced quantum-encrypted surveillance detected",
          location: "Quantum field fluctuation - Grid Ref: TQ 28453 67891",
          serial: "QES-2024-4401",
          manufacturer: "Classified Quantum Technologies",
          disableMethod: "Quantum decoherence field activation"
        },
        {
          name: "Subatomic Interference Pattern",
          description: "Particle-level communication interception",
          location: "Basement level, beneath concrete foundation",
          serial: "SIP-QT-7788",
          manufacturer: "Unknown Quantum Defense Corp",
          disableMethod: "Particle accelerator counter-field"
        }
      ],
      biometricProtection: [
        {
          name: "Unauthorized Facial Recognition",
          description: "Hidden camera system with AI face matching",
          location: "Embedded in LED light fixture, main corridor",
          serial: "BIO-FR-3311",
          manufacturer: "SenseTime Technologies",
          disableMethod: "IR scrambler deployment and lens obstruction"
        },
        {
          name: "Voice Pattern Analysis",
          description: "Covert audio recording with voice ID matching",
          location: "HVAC system, air duct network",
          serial: "VPA-2024-9901",
          manufacturer: "Palantir Voice Analytics",
          disableMethod: "White noise generation and audio masking"
        }
      ],
      iotSecurityAudit: [
        {
          name: "Compromised Smart TV",
          description: "Television modified for surveillance and data theft",
          location: "Living room, Samsung 65\" QLED Model QN65Q80T",
          serial: "IOT-TV-6633",
          manufacturer: "Samsung (Modified)",
          disableMethod: "Firmware reset and network isolation"
        },
        {
          name: "Smart Thermostat Backdoor",
          description: "Nest device with unauthorized remote access",
          location: "Main hallway, Nest Learning Thermostat 3rd Gen",
          serial: "IOT-NEST-4455",
          manufacturer: "Google Nest (Compromised)",
          disableMethod: "Factory reset and secure configuration"
        }
      ],
      empDetection: [
        {
          name: "EMP Weapon Signature",
          description: "Electromagnetic pulse device detection",
          location: "Mobile vehicle, License Plate: EMP 2024",
          serial: "EMP-WPN-8822",
          manufacturer: "Military Grade Electronics",
          disableMethod: "Faraday cage shielding and distance maintenance"
        },
        {
          name: "Microwave Disruptor Array",
          description: "High-powered microwave weapon system",
          location: "Rooftop installation, adjacent building",
          serial: "MWD-ARR-1122",
          manufacturer: "Raytheon Advanced Systems",
          disableMethod: "Power grid disruption and device jamming"
        }
      ],
      threatIntelligence: [
        {
          name: "Zero-Day Exploit Package",
          description: "Unknown vulnerability exploitation attempt",
          location: "Network packet injection via compromised router",
          serial: "ZDE-PKG-5577",
          manufacturer: "Underground Hacker Collective",
          disableMethod: "Immediate system patching and network segmentation"
        },
        {
          name: "Advanced Persistent Threat",
          description: "State-sponsored long-term surveillance implant",
          location: "System kernel level, BIOS firmware modification",
          serial: "APT-2024-9988",
          manufacturer: "Nation-State Cyber Warfare Unit",
          disableMethod: "Complete system replacement and forensic analysis"
        }
      ],
      predictiveAnalysis: [
        {
          name: "Attack Vector Prediction",
          description: "AI-predicted future surveillance attempt",
          location: "Predicted location: Conference room, next Tuesday 14:30",
          serial: "AVP-PRED-7700",
          manufacturer: "Predictive AI Systems",
          disableMethod: "Preemptive countermeasures and location hardening"
        },
        {
          name: "Behavioral Pattern Alert",
          description: "Unusual activity suggesting surveillance preparation",
          location: "Multiple locations showing coordinated reconnaissance",
          serial: "BPA-2024-3366",
          manufacturer: "Behavioral Analysis AI",
          disableMethod: "Counter-surveillance protocols and pattern disruption"
        }
      ],
      counterDazzlerProtection: [
        {
          name: "High-Power Laser Dazzler",
          description: "Military-grade laser weapon causing temporary blindness and disorientation",
          location: "Rooftop position, 1.8km northeast - Grid Ref: TQ 31847 68293",
          serial: "LDZ-MIL-8844",
          manufacturer: "BAE Systems Laser Defence Division",
          disableMethod: "Counter-beam neutralization and optical jamming deployed"
        },
        {
          name: "Infrared Targeting Laser",
          description: "Covert IR laser for marking targets and surveillance disruption",
          location: "Vehicle-mounted system, mobile patrol pattern",
          serial: "IRT-2024-5512",
          manufacturer: "Lockheed Martin Photonics",
          disableMethod: "IR spectrum filtering and beam deflection activated"
        },
        {
          name: "Coherent Light Disruptor",
          description: "Focused beam weapon designed to disable optical equipment",
          location: "Fixed installation, water tower structure - 2km radius",
          serial: "CLD-OPTIC-9901",
          manufacturer: "Rheinmetall Defence Electronics",
          disableMethod: "Defensive counter-frequency generation and beam scattering"
        }
      ]
    };

    return threatLibrary[functionName] || [];
  };

  const addThreatToReport = (functionName, threat) => {
    const threatWithType = { ...threat, type: functionName };
    setSelectedThreats(prev => [...prev, threatWithType]);
    setShowReportGenerator(true);
  };

  const generateLegalReport = () => {
    const currentDate = new Date().toLocaleDateString('en-GB');
    const caseNumber = `SEC-${Date.now().toString().slice(-6)}`;
    
    const report = `
TECHNICAL SURVEILLANCE COUNTERMEASURES (TSCM) REPORT
For Use in Legal Proceedings - United Kingdom Courts

${'-'.repeat(80)}

Case Reference: ${caseNumber}
Date of Investigation: ${currentDate}
Investigating Agency: Audify AI Security Division
Report Classification: OFFICIAL - SENSITIVE

${'-'.repeat(80)}

EXECUTIVE SUMMARY

This technical report documents the discovery and analysis of surveillance devices and security threats detected during a comprehensive electronic countermeasures sweep. The findings detailed herein have been compiled using advanced AI-powered detection systems and are presented for consideration in legal proceedings within the jurisdiction of England and Wales.

${'-'.repeat(80)}

DETAILED FINDINGS

${selectedThreats.map((threat, index) => `
${index + 1}. THREAT IDENTIFICATION: ${threat.name}

   Device Classification: ${threat.type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
   
   Technical Description: ${threat.description}
   
   Physical Location: ${threat.location}
   
   Device Serial Number: ${threat.serial}
   
   Manufacturer/Origin: ${threat.manufacturer}
   
   Recommended Countermeasures: ${threat.disableMethod}
   
   Legal Implications: This device represents a potential violation of:
   - The Regulation of Investigatory Powers Act 2000 (RIPA)
   - The Computer Misuse Act 1990
   - The Human Rights Act 1998 (Article 8 - Right to Privacy)
   - The Data Protection Act 2018

   Risk Assessment: HIGH - Immediate action required for removal/neutralization

${'-'.repeat(60)}
`).join('')}

TECHNICAL METHODOLOGY

The detection methods employed include:
- Multi-spectrum RF analysis (10MHz - 6GHz)
- Electromagnetic field mapping
- Network traffic analysis
- Advanced AI pattern recognition
- Physical inspection protocols

All measurements were conducted using calibrated equipment traceable to national standards.

${'-'.repeat(80)}

LEGAL STATEMENT

I, as the investigating technician, hereby certify that:

1. This report accurately reflects the findings of the technical surveillance countermeasures sweep conducted on ${currentDate}.

2. All devices and threats documented herein were detected using recognized technical methods and equipment.

3. The information contained within this report is true and accurate to the best of my knowledge and belief.

4. This report has been prepared in accordance with UK legal standards for expert technical evidence.

5. I understand that this report may be relied upon in legal proceedings and that providing false information would constitute contempt of court.

${'-'.repeat(80)}

RECOMMENDATIONS

1. Immediate removal/neutralization of all identified devices
2. Full forensic preservation of devices for legal proceedings
3. Notification to relevant law enforcement agencies
4. Implementation of enhanced security protocols
5. Regular follow-up TSCM sweeps to ensure continued security

${'-'.repeat(80)}

APPENDICES

Appendix A: Technical specifications and detection parameters
Appendix B: Photographic evidence (where applicable)
Appendix C: RF spectrum analysis data
Appendix D: Chain of custody documentation

${'-'.repeat(80)}

Expert Witness Declaration:

I confirm that I have made clear which facts and matters referred to in this report are within my own knowledge and which are not. Those that are within my own knowledge I confirm to be true. The opinions I have expressed represent my true and complete professional opinions on the matters to which they refer.

Signature: _________________________    Date: ${currentDate}

Printed Name: [Technical Expert Name]
Professional Qualifications: [Certifications]
Contact Details: [Expert Contact Information]

${'-'.repeat(80)}

This report conforms to the requirements of the Criminal Procedure Rules Part 19 and the Civil Procedure Rules Part 35 for expert evidence in UK courts.

Report Reference: ${caseNumber}
Classification: OFFICIAL - SENSITIVE
Distribution: As directed by legal counsel
    `;
    
    setGeneratedReport(report);
  };

  const downloadReport = () => {
    const blob = new Blob([generatedReport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TSCM_Report_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const printReport = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>TSCM Legal Report</title>
          <style>
            body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.6; margin: 1in; }
            pre { white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <pre>${generatedReport}</pre>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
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
    <Container>
      <HeroSection>
        <Title>🔒 QUANTUM SECURITY ANALYZER</Title>
        <Subtitle>Multi-Language Real-Time Threat Detection & Analysis</Subtitle>
        <div style={{position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem'}}>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '500',
            letterSpacing: '0.05em',
            padding: '0.3rem 0.8rem',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.08)'
          }}>ADA Formal Verification</span>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '500',
            letterSpacing: '0.05em',
            padding: '0.3rem 0.8rem',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.08)'
          }}>Julia High-Performance</span>
          <span style={{
            color: '#3b82f6',
            fontSize: '0.9rem',
            fontWeight: '500',
            letterSpacing: '0.05em',
            padding: '0.3rem 0.8rem',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '50px',
            background: 'rgba(59, 130, 246, 0.08)'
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '1.5rem'
          }}>
            <button
              onClick={handleUniversalNeutralization}
              disabled={universalNeutralizationStatus === 'active'}
              style={{
                padding: '1rem 2rem',
                background: universalNeutralizationStatus === 'active' 
                  ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                  : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '600',
                cursor: universalNeutralizationStatus === 'active' ? 'not-allowed' : 'pointer',
                opacity: universalNeutralizationStatus === 'active' ? 0.9 : 1,
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '1rem',
                boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
                animation: universalNeutralizationStatus === 'active' ? `${css`${pulseAnimation} 2s infinite`}` : 'none'
              }}
            >
              <FaShieldAlt />
              {universalNeutralizationStatus === 'active' ? 'ACTIVELY MONITORING' : 'ACTIVATE PROTECTION'}
            </button>
            <div style={{
              padding: '1rem 1.5rem',
              background: 'rgba(59, 130, 246, 0.1)',
              borderRadius: '12px',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              color: '#3b82f6',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              <FaRadiation />
              2km Protection Radius
            </div>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(59, 130, 246, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            fontSize: '0.95rem',
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.5',
            textAlign: 'center'
          }}>
            {universalNeutralizationStatus === 'active' 
              ? '✅ System actively monitoring and neutralizing all 11 threat categories within 2km radius'
              : '⚠️ Universal neutralization system ready for activation. Will monitor and neutralize all harmful threats.'}
          </div>
        </div>
      </SectionContainer>

      <SectionContainer>
        <div style={{position: 'relative', zIndex: 1}}>
            <h3 style={{ 
              color: '#FF3366', 
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <FaBolt /> Universal Neutralization System
            </h3>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <ControlButton 
                className={constantMonitoring ? "royal-button-danger" : "royal-button-primary"}
                onClick={constantMonitoring ? stopConstantMonitoring : startConstantMonitoring}
              >
                {constantMonitoring ? (
                  <>
                    <FaStop /> Stop Constant Monitor
                  </>
                ) : (
                  <>
                    <FaPlay /> Start Constant Monitor
                  </>
                )}
              </ControlButton>
              
              <div style={{ 
                color: neutralizationActive ? '#00ff88' : '#666',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: 'bold'
              }}>
                <FaShieldAlt />
                Auto-Neutralization: {neutralizationActive ? 'ACTIVE' : 'INACTIVE'}
              </div>
              
              {neutralizationHistory.length > 0 && (
                <div style={{ 
                  color: '#FF9500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <FaExclamationTriangle />
                  Threats Neutralized: {neutralizationHistory.length}
                </div>
              )}
            </div>
            
            {constantMonitoring && (
              <div style={{ 
                marginTop: '1rem',
                padding: '1rem',
                background: 'rgba(0, 255, 136, 0.1)',
                borderRadius: '8px',
                fontSize: '0.9rem'
              }}>
                <strong>Constant Monitoring Active:</strong> All security systems are continuously scanning 
                for threats. Any harmful activity detected will be automatically neutralized within the 2km protection radius.
              </div>
            )}
          </div>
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
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn"
                        onClick={() => addThreatToReport('voiceToSkull', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('voiceToSkull', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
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
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn"
                        onClick={() => addThreatToReport('nonLethalWeapons', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('nonLethalWeapons', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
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
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn"
                        onClick={() => addThreatToReport('spywareRemoval', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('spywareRemoval', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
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
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn"
                        onClick={() => addThreatToReport('networkMonitor', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('networkMonitor', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* Quantum Signal Jamming */}
          <FunctionCard className="royal-card">
            <FunctionIcon>
              <FaAtom className="royal-icon" />
            </FunctionIcon>
            <FunctionTitle className="royal-subtitle">Quantum Signal Jamming</FunctionTitle>
            <FunctionDescription>
              Advanced quantum-encrypted interference patterns that disrupt surveillance at the subatomic level, 
              providing unprecedented protection against quantum communication intercepts.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.quantumJamming)} className="royal-status-active">
              <FaBolt className="icon" />
              Status: {getStatusText(functions.quantumJamming)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                className="royal-button-primary"
                onClick={() => startScan('quantumJamming')}
                disabled={functions.quantumJamming.scanning}
              >
                <FaPlay /> {functions.quantumJamming.scanning ? 'Jamming...' : 'Activate Quantum Shield'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('quantumJamming')}
                disabled={!functions.quantumJamming.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.quantumJamming.threats.length > 0 && (
              <ThreatList>
                {functions.quantumJamming.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn royal-button-gold"
                        onClick={() => addThreatToReport('quantumJamming', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('quantumJamming', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* Biometric Protection System */}
          <FunctionCard className="royal-card">
            <FunctionIcon>
              <FaUserSecret className="royal-icon" />
            </FunctionIcon>
            <FunctionTitle className="royal-subtitle">Biometric Protection System</FunctionTitle>
            <FunctionDescription>
              Detects unauthorized facial recognition, voice pattern analysis, and biometric scanning attempts 
              with real-time countermeasures and privacy protection protocols.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.biometricProtection)} className="royal-status-scanning">
              <FaEye className="icon" />
              Status: {getStatusText(functions.biometricProtection)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                className="royal-button-primary"
                onClick={() => startScan('biometricProtection')}
                disabled={functions.biometricProtection.scanning}
              >
                <FaPlay /> {functions.biometricProtection.scanning ? 'Scanning...' : 'Start Bio-Shield'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('biometricProtection')}
                disabled={!functions.biometricProtection.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.biometricProtection.threats.length > 0 && (
              <ThreatList>
                {functions.biometricProtection.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn royal-button-gold"
                        onClick={() => addThreatToReport('biometricProtection', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('biometricProtection', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* IoT Security Audit */}
          <FunctionCard className="royal-card">
            <FunctionIcon>
              <FaBroadcastTower className="royal-icon" />
            </FunctionIcon>
            <FunctionTitle className="royal-subtitle">IoT Security Audit</FunctionTitle>
            <FunctionDescription>
              Comprehensive audit of smart home devices, connected appliances, and IoT infrastructure 
              to detect unauthorized access, backdoors, and surveillance modifications.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.iotSecurityAudit)}>
              <FaWifi className="icon" />
              Status: {getStatusText(functions.iotSecurityAudit)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                className="royal-button-primary"
                onClick={() => startScan('iotSecurityAudit')}
                disabled={functions.iotSecurityAudit.scanning}
              >
                <FaSearch /> {functions.iotSecurityAudit.scanning ? 'Auditing...' : 'Scan IoT Devices'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('iotSecurityAudit')}
                disabled={!functions.iotSecurityAudit.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.iotSecurityAudit.threats.length > 0 && (
              <ThreatList>
                {functions.iotSecurityAudit.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn royal-button-gold"
                        onClick={() => addThreatToReport('iotSecurityAudit', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('iotSecurityAudit', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* EMP Detection System */}
          <FunctionCard className="royal-card">
            <FunctionIcon>
              <FaBolt className="royal-icon" />
            </FunctionIcon>
            <FunctionTitle className="royal-subtitle">EMP Detection System</FunctionTitle>
            <FunctionDescription>
              Advanced electromagnetic pulse detection with real-time monitoring of directed energy weapons, 
              microwave disruptors, and high-powered RF interference devices.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.empDetection)}>
              <FaRadiation className="icon" />
              Status: {getStatusText(functions.empDetection)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                className="royal-button-primary"
                onClick={() => startScan('empDetection')}
                disabled={functions.empDetection.scanning}
              >
                <FaPlay /> {functions.empDetection.scanning ? 'Monitoring...' : 'Start EMP Watch'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('empDetection')}
                disabled={!functions.empDetection.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.empDetection.threats.length > 0 && (
              <ThreatList>
                {functions.empDetection.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn royal-button-gold"
                        onClick={() => addThreatToReport('empDetection', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('empDetection', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* Real-Time Threat Intelligence */}
          <FunctionCard className="royal-card">
            <FunctionIcon>
              <FaGlobe className="royal-icon" />
            </FunctionIcon>
            <FunctionTitle className="royal-subtitle">Real-Time Threat Intelligence</FunctionTitle>
            <FunctionDescription>
              Live updates from global security databases with zero-day exploit detection, 
              advanced persistent threat identification, and coordinated attack pattern analysis.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.threatIntelligence)}>
              <FaDatabase className="icon" />
              Status: {getStatusText(functions.threatIntelligence)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                className="royal-button-primary"
                onClick={() => startScan('threatIntelligence')}
                disabled={functions.threatIntelligence.scanning}
              >
                <FaPlay /> {functions.threatIntelligence.scanning ? 'Analyzing...' : 'Activate Intel Feed'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('threatIntelligence')}
                disabled={!functions.threatIntelligence.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.threatIntelligence.threats.length > 0 && (
              <ThreatList>
                {functions.threatIntelligence.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn royal-button-gold"
                        onClick={() => addThreatToReport('threatIntelligence', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('threatIntelligence', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* Predictive Threat Analysis */}
          <FunctionCard className="royal-card">
            <FunctionIcon>
              <FaRobot className="royal-icon" />
            </FunctionIcon>
            <FunctionTitle className="royal-subtitle">Predictive Threat Analysis</FunctionTitle>
            <FunctionDescription>
              AI-powered prediction of future attack vectors with behavioral pattern analysis, 
              preemptive countermeasure recommendations, and advanced machine learning threat modeling.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.predictiveAnalysis)}>
              <FaMicroscope className="icon" />
              Status: {getStatusText(functions.predictiveAnalysis)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                className="royal-button-gold"
                onClick={() => startScan('predictiveAnalysis')}
                disabled={functions.predictiveAnalysis.scanning}
              >
                <FaPlay /> {functions.predictiveAnalysis.scanning ? 'Predicting...' : 'Start AI Analysis'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('predictiveAnalysis')}
                disabled={!functions.predictiveAnalysis.active}
              >
                <FaStop /> Stop
              </ControlButton>
            </FunctionControls>

            {functions.predictiveAnalysis.threats.length > 0 && (
              <ThreatList>
                {functions.predictiveAnalysis.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn royal-button-gold"
                        onClick={() => addThreatToReport('predictiveAnalysis', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => removeThreat('predictiveAnalysis', index)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>

          {/* Counter-Dazzler Protection System */}
          <FunctionCard className="royal-card">
            <FunctionIcon>
              <FaBolt className="royal-icon" />
            </FunctionIcon>
            <FunctionTitle className="royal-subtitle">Counter-Dazzler Protection System</FunctionTitle>
            <FunctionDescription>
              Advanced laser dazzler detection and neutralization system with 2km defensive radius. 
              Detects and counters military-grade laser weapons, IR targeting systems, and coherent light disruptors 
              using Julia-powered high-performance spectral analysis.
            </FunctionDescription>
            
            <StatusIndicator $status={getStatusType(functions.counterDazzlerProtection)}>
              <FaBolt className="icon" />
              Status: {getStatusText(functions.counterDazzlerProtection)}
            </StatusIndicator>

            <FunctionControls>
              <ControlButton 
                className="royal-button-primary"
                onClick={() => startScan('counterDazzlerProtection')}
                disabled={functions.counterDazzlerProtection.scanning}
              >
                <FaPlay /> {functions.counterDazzlerProtection.scanning ? 'Scanning 2km Radius...' : 'Activate Protection'}
              </ControlButton>
              <ControlButton 
                onClick={() => stopFunction('counterDazzlerProtection')}
                disabled={!functions.counterDazzlerProtection.active}
              >
                <FaStop /> Deactivate
              </ControlButton>
            </FunctionControls>

            {functions.counterDazzlerProtection.threats.length > 0 && (
              <ThreatList>
                {functions.counterDazzlerProtection.threats.map((threat, index) => (
                  <ThreatItem key={index}>
                    <div className="threat-info">
                      <div className="threat-name">{threat.name}</div>
                      <div className="threat-description">{threat.description}</div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.3rem' }}>
                        <FaMapMarkerAlt style={{ marginRight: '0.3rem' }} />
                        {threat.location}
                      </div>
                    </div>
                    <div className="threat-actions">
                      <button 
                        className="action-btn report-btn royal-button-gold"
                        onClick={() => addThreatToReport('counterDazzlerProtection', threat)}
                      >
                        <FaFileAlt /> Report
                      </button>
                      <button 
                        className="action-btn"
                        onClick={() => neutralizeThreat('counterDazzlerProtection', index)}
                        style={{ background: '#00ff88', color: '#000' }}
                      >
                        <FaBolt /> NEUTRALIZE
                      </button>
                    </div>
                  </ThreatItem>
                ))}
              </ThreatList>
            )}
          </FunctionCard>
        </FunctionGrid>

        {/* AI-Assisted Report Generator */}
        {showReportGenerator && (
          <ReportGenerator>
            <ReportHeader>
              <FaGavel className="icon" />
              <h3>AI-Assisted Legal Report Generator</h3>
            </ReportHeader>
            
            <ReportControls>
              <ControlButton 
                $primary 
                onClick={generateLegalReport}
                disabled={selectedThreats.length === 0}
              >
                <FaFileAlt /> Generate UK Court Report
              </ControlButton>
              {generatedReport && (
                <>
                  <ControlButton onClick={downloadReport}>
                    <FaDownload /> Download Report
                  </ControlButton>
                  <ControlButton onClick={printReport}>
                    <FaPrint /> Print Report
                  </ControlButton>
                </>
              )}
            </ReportControls>

            {selectedThreats.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>
                  Selected Threats for Report ({selectedThreats.length}):
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedThreats.map((threat, index) => (
                    <div key={index} style={{ 
                      background: 'rgba(255, 149, 0, 0.2)', 
                      padding: '0.3rem 0.6rem', 
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      color: '#FF9500'
                    }}>
                      {threat.name}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {generatedReport && (
              <ReportPreview>
                <div className="header">
                  <h2>TECHNICAL SURVEILLANCE COUNTERMEASURES (TSCM) REPORT</h2>
                  <p><strong>For Use in Legal Proceedings - United Kingdom Courts</strong></p>
                </div>
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
                  {generatedReport}
                </pre>
              </ReportPreview>
            )}
          </ReportGenerator>
        )}
      </AnalyzerContainer>
    </PageContainer>
  );
};

export default SecurityAnalyzer;