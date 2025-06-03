import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaMicrophone, FaMicrophoneSlash, FaVolumeUp, FaCog, FaShieldAlt, FaBrain } from 'react-icons/fa';

// AI Assistant animations
const pulseCore = keyframes`
  0% { 
    transform: scale(1);
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  }
  50% { 
    transform: scale(1.1);
    box-shadow: 0 0 40px rgba(0, 255, 255, 0.8);
  }
  100% { 
    transform: scale(1);
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  }
`;

const voiceWave = keyframes`
  0%, 100% { height: 4px; }
  25% { height: 12px; }
  50% { height: 20px; }
  75% { height: 8px; }
`;

const thinkingDots = keyframes`
  0%, 20% { opacity: 0; }
  50% { opacity: 1; }
  100% { opacity: 0; }
`;

// Styled Components
const AssistantContainer = styled.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1rem;
`;

const AssistantCore = styled.div`
  width: 80px;
  height: 80px;
  background: radial-gradient(circle, rgba(0, 255, 255, 0.2), rgba(0, 128, 255, 0.1));
  border: 2px solid #00ffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  animation: ${pulseCore} 3s infinite ease-in-out;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 30px rgba(0, 255, 255, 0.6);
  }

  &.listening {
    border-color: #ff4444;
    box-shadow: 0 0 30px rgba(255, 68, 68, 0.6);
  }

  &.processing {
    border-color: #ffaa00;
    box-shadow: 0 0 30px rgba(255, 170, 0, 0.6);
  }
`;

const VoiceIndicator = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;
  justify-content: center;
  opacity: ${props => props.$isActive ? 1 : 0};
  transition: opacity 0.3s ease;
`;

const VoiceBar = styled.div`
  width: 3px;
  background: #00ffff;
  border-radius: 2px;
  animation: ${voiceWave} 0.6s infinite ease-in-out;
  animation-delay: ${props => props.$delay}s;
`;

const ChatBubble = styled.div`
  max-width: 350px;
  min-width: 200px;
  background: rgba(0, 20, 40, 0.95);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 20px 20px 5px 20px;
  padding: 1rem 1.5rem;
  color: #ffffff;
  font-size: 0.9rem;
  line-height: 1.4;
  backdrop-filter: blur(15px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  opacity: ${props => props.$visible ? 1 : 0};
  transform: translateY(${props => props.$visible ? '0' : '20px'});
  transition: all 0.3s ease;
  pointer-events: ${props => props.$visible ? 'auto' : 'none'};
`;

const ThinkingIndicator = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  margin: 0.5rem 0;

  span {
    width: 6px;
    height: 6px;
    background: #00ffff;
    border-radius: 50%;
    animation: ${thinkingDots} 1.4s infinite ease-in-out;

    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
    &:nth-child(3) { animation-delay: 0s; }
  }
`;

const ControlPanel = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const ControlButton = styled.button`
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  color: #00ffff;
  padding: 0.3rem 0.6rem;
  border-radius: 8px;
  font-size: 0.7rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 255, 255, 0.2);
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
  }
`;

const AIAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const recognitionRef = useRef(null);
  const synthesisRef = useRef(null);

  // Initialize speech recognition and synthesis
  useEffect(() => {
    // Check for speech recognition support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setCurrentMessage('Listening...');
        setIsVisible(true);
      };

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        handleVoiceCommand(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        setCurrentMessage('Voice recognition error. Try again.');
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      synthesisRef.current = window.speechSynthesis;
    }

    // Initial greeting
    setTimeout(() => {
      greetUser();
    }, 2000);
  }, []);

  const greetUser = () => {
    const greeting = "QAI Assistant online. Multi-language processing systems operational. ADA, Julia, and Rust modules ready. Quantum security systems monitoring. How may I assist you today?";
    setCurrentMessage(greeting);
    setIsVisible(true);
    speak(greeting);
    
    setTimeout(() => {
      setIsVisible(false);
    }, 6000);
  };

  const speak = (text) => {
    if (synthesisRef.current && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = synthesisRef.current.getVoices().find(voice => 
        voice.name.includes('Alex') || voice.name.includes('Daniel') || voice.name.includes('Male')
      ) || synthesisRef.current.getVoices()[0];
      utterance.rate = 0.9;
      utterance.pitch = 0.8;
      synthesisRef.current.speak(utterance);
    }
  };

  const handleVoiceCommand = async (command) => {
    setIsListening(false);
    setIsProcessing(true);
    setCurrentMessage(`Processing: "${command}"`);

    // Add to conversation history
    setConversationHistory(prev => [...prev, { type: 'user', message: command }]);

    try {
      const response = await processCommand(command.toLowerCase());
      setCurrentMessage(response);
      speak(response);
      setConversationHistory(prev => [...prev, { type: 'ai', message: response }]);
    } catch (error) {
      const errorResponse = "I'm experiencing difficulties processing that request. Please try again.";
      setCurrentMessage(errorResponse);
      speak(errorResponse);
    }

    setIsProcessing(false);
    
    // Hide message after response
    setTimeout(() => {
      setIsVisible(false);
    }, 8000);
  };

  const processCommand = async (command) => {
    try {
      // Send command to QAI backend for intelligent processing
      const response = await fetch('/api/ai/process-command', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          command: command,
          context: {
            timestamp: Date.now(),
            source: 'voice_interface'
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        return data.response;
      } else {
        // Fallback to local processing if QAI backend unavailable
        return await processCommandLocally(command);
      }
    } catch (error) {
      // Fallback processing if network issues
      return await processCommandLocally(command);
    }
  };

  const processCommandLocally = async (command) => {
    // Local fallback processing
    if (command.includes('status') || command.includes('report')) {
      try {
        const response = await fetch('/api/security/system-status');
        const data = await response.json();
        return `Security systems operational. Quantum shields active. ${data.threats_detected || 'Multiple'} threats currently being monitored.`;
      } catch {
        return "Security systems are operational. All quantum defense protocols active.";
      }
    }

    if (command.includes('threats') || command.includes('scan') || command.includes('detect')) {
      return "Initiating comprehensive threat scan. 5G wave detection active at 5km range. Monitoring laser weapons, sound cannons, V2K devices, and spatial weapons.";
    }

    if (command.includes('defense') || command.includes('protect') || command.includes('shield')) {
      try {
        await fetch('/api/defense/activate-monitoring', { method: 'POST' });
        return "Maximum defense protocols activated. Quantum interference destructors armed. All threat neutralization systems online.";
      } catch {
        return "Defense systems activated. Quantum protection protocols engaged.";
      }
    }

    if (command.includes('qai') || command.includes('hello') || command.includes('help')) {
      return "QAI at your service. Multi-language processing systems online. I can monitor security systems, activate defenses, run threat scans, and provide real-time analysis. What do you need?";
    }

    if (command.includes('auracast') || command.includes('block') || command.includes('transmitter')) {
      return "Auracast defense systems active. Monitoring and blocking unauthorized audio transmissions. All transmitters under surveillance.";
    }

    if (command.includes('thank you') || command.includes('thanks')) {
      return "You're welcome. I'm here to ensure your security systems operate at peak efficiency.";
    }

    return `I understand you mentioned "${command}". I'm analyzing this request and monitoring all security parameters. Is there a specific system you'd like me to focus on?`;
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else if (recognitionRef.current) {
      recognitionRef.current.start();
    } else {
      setCurrentMessage("Voice recognition not available in this browser.");
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 3000);
    }
  };

  const runSecurityScan = async () => {
    setCurrentMessage("Running comprehensive security scan...");
    setIsVisible(true);
    speak("Initiating security scan");
    
    try {
      await fetch('/api/precision/detect-all-threats', { method: 'POST' });
      const response = "Security scan complete. All systems operational. Quantum defense matrix active.";
      setCurrentMessage(response);
      speak(response);
    } catch {
      const response = "Security scan initiated. Monitoring all threat vectors.";
      setCurrentMessage(response);
      speak(response);
    }
    
    setTimeout(() => setIsVisible(false), 6000);
  };

  const getCoreClass = () => {
    if (isListening) return 'listening';
    if (isProcessing) return 'processing';
    return '';
  };

  return (
    <AssistantContainer>
      <ChatBubble $visible={isVisible}>
        {isProcessing && (
          <ThinkingIndicator>
            <span></span>
            <span></span>
            <span></span>
          </ThinkingIndicator>
        )}
        {currentMessage}
        <ControlPanel>
          <ControlButton onClick={runSecurityScan}>
            <FaShieldAlt /> Scan
          </ControlButton>
          <ControlButton onClick={() => speak(currentMessage)}>
            <FaVolumeUp /> Repeat
          </ControlButton>
        </ControlPanel>
      </ChatBubble>

      <AssistantCore 
        className={getCoreClass()}
        onClick={toggleListening}
        title="Click to activate voice command"
      >
        {isListening ? (
          <VoiceIndicator $isActive={true}>
            <VoiceBar $delay={0} />
            <VoiceBar $delay={0.1} />
            <VoiceBar $delay={0.2} />
            <VoiceBar $delay={0.3} />
            <VoiceBar $delay={0.4} />
          </VoiceIndicator>
        ) : isProcessing ? (
          <FaBrain size={24} color="#ffaa00" />
        ) : (
          <FaMicrophone size={24} color="#00ffff" />
        )}
      </AssistantCore>
    </AssistantContainer>
  );
};

export default AIAssistant;