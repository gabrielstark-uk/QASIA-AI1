import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { 
  FaMicrophone, 
  FaMicrophoneSlash, 
  FaVolumeUp, 
  FaPlay, 
  FaStop, 
  FaShieldAlt,
  FaRobot,
  FaBolt,
  FaWaveSquare,
  FaCog
} from 'react-icons/fa';
import '../styles/royalBlueTheme.css';

const pulseAnimation = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 20px rgba(59, 130, 246, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
  }
`;

const VoiceContainer = styled.div`
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  padding: 2rem;
  margin: 2rem 0;
  box-shadow: var(--glass-shadow);
  position: relative;
  overflow: hidden;
`;

const VoiceHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h3 {
    color: var(--royal-blue-light);
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1rem;
  }
`;

const MicrophoneButton = styled.button`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: none;
  background: ${props => props.$isListening ? 
    'linear-gradient(135deg, #10B981, #059669)' : 
    'var(--gradient-royal-primary)'};
  color: white;
  font-size: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${props => props.$isListening ? pulseAnimation : 'none' ? css`${pulseAnimation} 2s infinite` : 'none'};
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StatusDisplay = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  text-align: center;
  
  .status-text {
    color: var(--royal-blue-light);
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }
  
  .command-text {
    color: white;
    font-size: 0.9rem;
    font-style: italic;
  }
`;

const CommandList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const CommandCard = styled.div`
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  padding: 1rem;
  
  .command-trigger {
    color: var(--gold-primary);
    font-weight: bold;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
  }
  
  .command-description {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.8rem;
  }
`;

const VoiceCommandCenter = ({ onSecurityCommand, onAuracastCommand }) => {
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState('Ready for voice commands');
  const [lastCommand, setLastCommand] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check for browser support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';
      
      recognitionInstance.onstart = () => {
        setStatus('Listening for commands...');
      };
      
      recognitionInstance.onresult = (event) => {
        const current = event.resultIndex;
        const transcript = event.results[current][0].transcript.toLowerCase().trim();
        
        if (event.results[current].isFinal) {
          processVoiceCommand(transcript);
        } else {
          setStatus(`Processing: "${transcript}"`);
        }
      };
      
      recognitionInstance.onerror = (event) => {
        setStatus(`Voice recognition error: ${event.error}`);
        setIsListening(false);
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
        setStatus('Voice command session ended');
      };
      
      setRecognition(recognitionInstance);
      setIsSupported(true);
    } else {
      setStatus('Voice recognition not supported in this browser');
    }
  }, []);

  const processVoiceCommand = (transcript) => {
    setLastCommand(transcript);
    
    // Security Commands
    if (transcript.includes('activate quantum shield') || transcript.includes('enable quantum protection')) {
      onSecurityCommand?.('activateQuantumShield');
      setStatus('✓ Quantum Shield Activated');
    }
    else if (transcript.includes('start security scan') || transcript.includes('begin threat detection')) {
      onSecurityCommand?.('startSecurityScan');
      setStatus('✓ Security Scan Initiated');
    }
    else if (transcript.includes('enable stealth mode') || transcript.includes('go invisible')) {
      onSecurityCommand?.('enableStealthMode');
      setStatus('✓ Stealth Mode Activated');
    }
    else if (transcript.includes('activate emp protection') || transcript.includes('shield from emp')) {
      onSecurityCommand?.('activateEmpProtection');
      setStatus('✓ EMP Protection Enabled');
    }
    
    // Auracast Commands
    else if (transcript.includes('block auracast') || transcript.includes('stop auracast transmission')) {
      onAuracastCommand?.('blockAuracast');
      setStatus('✓ Auracast Blocked');
    }
    else if (transcript.includes('activate sound cannon protection') || transcript.includes('neutralize sound weapons')) {
      onAuracastCommand?.('activateSoundCannonProtection');
      setStatus('✓ Sound Cannon Protection Active');
    }
    else if (transcript.includes('start frequency sweep') || transcript.includes('scan all frequencies')) {
      onAuracastCommand?.('startFrequencySweep');
      setStatus('✓ Multi-Frequency Sweep Started');
    }
    
    // General Commands
    else if (transcript.includes('stop all protection') || transcript.includes('disable all shields')) {
      onSecurityCommand?.('stopAllProtection');
      onAuracastCommand?.('stopAllProtection');
      setStatus('✓ All Protection Systems Stopped');
    }
    else if (transcript.includes('status report') || transcript.includes('system status')) {
      setStatus('System Status: All defenses operational');
    }
    else {
      setStatus(`Command not recognized: "${transcript}"`);
    }
  };

  const toggleListening = () => {
    if (!isSupported) {
      setStatus('Voice recognition not supported');
      return;
    }

    if (isListening) {
      recognition?.stop();
      setIsListening(false);
    } else {
      recognition?.start();
      setIsListening(true);
    }
  };

  const voiceCommands = [
    {
      trigger: '"Activate Quantum Shield"',
      description: 'Enables all quantum security protections'
    },
    {
      trigger: '"Start Security Scan"',
      description: 'Initiates comprehensive threat detection'
    },
    {
      trigger: '"Enable Stealth Mode"',
      description: 'Activates electromagnetic invisibility'
    },
    {
      trigger: '"Block Auracast"',
      description: 'Stops all Auracast transmissions'
    },
    {
      trigger: '"Activate Sound Cannon Protection"',
      description: 'Neutralizes sonic weapon attacks'
    },
    {
      trigger: '"Start Frequency Sweep"',
      description: 'Scans and blocks all frequency bands'
    },
    {
      trigger: '"Stop All Protection"',
      description: 'Disables all defensive systems'
    },
    {
      trigger: '"Status Report"',
      description: 'Provides current system status'
    }
  ];

  return (
    <VoiceContainer className="royal-card">
      <VoiceHeader>
        <h3><FaRobot /> Voice-Activated Security Commands</h3>
        <p>Control your security systems with natural voice commands</p>
      </VoiceHeader>

      <MicrophoneButton
        $isListening={isListening}
        onClick={toggleListening}
        disabled={!isSupported}
      >
        {isListening ? <FaMicrophone /> : <FaMicrophoneSlash />}
      </MicrophoneButton>

      <StatusDisplay>
        <div className="status-text">
          <FaWaveSquare style={{ marginRight: '0.5rem' }} />
          {status}
        </div>
        {lastCommand && (
          <div className="command-text">
            Last command: "{lastCommand}"
          </div>
        )}
      </StatusDisplay>

      <CommandList>
        {voiceCommands.map((cmd, index) => (
          <CommandCard key={index}>
            <div className="command-trigger">{cmd.trigger}</div>
            <div className="command-description">{cmd.description}</div>
          </CommandCard>
        ))}
      </CommandList>
    </VoiceContainer>
  );
};

export default VoiceCommandCenter;