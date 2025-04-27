import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { FaMicrophone, FaFileAudio, FaRobot, FaTimes, FaQuestion, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import axios from 'axios';
import themeObject from '../styles/theme';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.1); opacity: 1; }
  100% { transform: scale(1); opacity: 0.8; }
`;

const Container = styled.div`
  position: fixed;
  bottom: ${props => props.$expanded ? '0' : '0'};
  right: 20px;
  width: ${props => props.$expanded ? '375px' : 'auto'};
  height: ${props => props.$expanded ? '500px' : 'auto'};
  background: ${props => props.$expanded ? 'rgba(20, 20, 25, 0.95)' : 'transparent'};
  color: #fff;
  border-radius: ${props => props.$expanded ? '12px 12px 0 0' : '50%'};
  display: flex;
  flex-direction: column;
  backdrop-filter: ${props => props.$expanded ? 'blur(10px)' : 'none'};
  box-shadow: ${props => props.$expanded ? '0 -2px 15px rgba(0, 0, 0, 0.3)' : 'none'};
  border: ${props => props.$expanded ? `1px solid ${themeObject.colors.primary}` : 'none'};
  border-bottom: none;
  transition: all 0.3s ease;
  z-index: 1000;
  overflow: hidden;
`;

const IconButton = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${themeObject.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: ${props => props.$expanded ? '0' : '0 0 20px 0'};
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  position: ${props => props.$expanded ? 'absolute' : 'relative'};
  bottom: ${props => props.$expanded ? '15px' : '0'};
  right: ${props => props.$expanded ? '15px' : '0'};
  animation: ${css`${pulse} 2s infinite ease-in-out`};
  transition: all 0.3s ease;
  
  &:hover {
    background: ${themeObject.colors.accent};
    transform: scale(1.05);
  }
`;

const Header = styled.div`
  padding: 15px;
  font-weight: bold;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ChatWindow = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 15px;

  &::-webkit-scrollbar {
    width: 5px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 5px;
  }
`;

const InputContainer = styled.div`
  display: flex;
  padding: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  gap: 10px;
`;

const StyledInput = styled.input`
  flex: 1;
  padding: 10px 15px;
  border-radius: 20px;
  border: none;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  outline: none;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
  
  &:focus {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const ActionButton = styled.button`
  background: ${props => props.secondary ? 'rgba(255, 255, 255, 0.15)' : themeObject.colors.primary};
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.secondary ? 'rgba(255, 255, 255, 0.25)' : themeObject.colors.accent};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Message = styled.div`
  padding: 12px 15px;
  border-radius: 18px;
  max-width: 85%;
  background: ${props => props.$isUser ? themeObject.colors.primary : 'rgba(255, 255, 255, 0.15)'};
  align-self: ${props => props.$isUser ? 'flex-end' : 'flex-start'};
  position: relative;
  animation: ${css`${fadeIn} 0.3s ease-in-out`};
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    ${props => props.$isUser ? 'right: -8px' : 'left: -8px'};
    width: 15px;
    height: 15px;
    background: ${props => props.$isUser ? themeObject.colors.primary : 'rgba(255, 255, 255, 0.15)'};
    border-radius: 50%;
    z-index: -1;
  }
`;

const FileUploadInput = styled.input`
  display: none;
`;

const FileUploadLabel = styled.label`
  cursor: pointer;
`;

const StatusIndicator = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${props => props.$available ? '#4CAF50' : '#F44336'};
  margin-right: 8px;
`;

const TypingIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 10px;
  
  span {
    width: 8px;
    height: 8px;
    background: rgba(255, 255, 255, 0.7);
    border-radius: 50%;
    display: inline-block;
    animation: ${css`${pulse} 1s infinite`};
    
    &:nth-child(2) {
      animation-delay: 0.2s;
    }
    
    &:nth-child(3) {
      animation-delay: 0.4s;
    }
  }
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  
  &:hover {
    color: white;
  }
`;

const TedAIAssistant = () => {
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [statusInfo, setStatusInfo] = useState({ available: false, loading: true });
  const chatWindowRef = useRef(null);
  const fileInputRef = useRef(null);
  
  // Get Ted's status when component mounts
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await axios.get('/api/assistant/ted/status');
        setStatusInfo({
          available: response.data.available,
          name: response.data.name,
          description: response.data.description,
          capabilities: response.data.capabilities,
          loading: false
        });
        
        // Add initial greeting if Ted is available
        if (response.data.available && messages.length === 0) {
          setMessages([
            {
              id: Date.now(),
              text: `Hello, I'm Ted, your Audify AI assistant. How can I help you with your audio processing today?`,
              isUser: false,
              timestamp: new Date()
            }
          ]);
        }
      } catch (error) {
        console.error('Error checking Ted status:', error);
        setStatusInfo({
          available: false,
          name: 'Ted',
          description: 'AI Assistant (Unavailable)',
          loading: false
        });
      }
    };
    
    checkStatus();
  }, []);
  
  // Auto-scroll to bottom when messages update
  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim() && !audioFile) return;
    
    // Add user message to chat
    const userMessage = {
      id: Date.now(),
      text: input,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    try {
      const formData = new FormData();
      formData.append('message', input);
      
      if (audioFile) {
        formData.append('audio', audioFile);
      }
      
      const response = await axios.post('/api/assistant/ted', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      // Add Ted's response
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: response.data.response,
        isUser: false,
        timestamp: new Date()
      }]);
      
      // Clear audio file after processing
      setAudioFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error sending message to Ted:', error);
      
      // Add error message
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "I'm sorry, I encountered an error while processing your request. Please try again later.",
        isUser: false,
        timestamp: new Date(),
        isError: true
      }]);
    } finally {
      setIsTyping(false);
    }
  };
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAudioFile(file);
    }
  };
  
  const resetConversation = async () => {
    try {
      await axios.post('/api/assistant/ted', {
        reset_conversation: true
      });
      
      setMessages([
        {
          id: Date.now(),
          text: `Hello, I'm Ted, your Audify AI assistant. How can I help you with your audio processing today?`,
          isUser: false,
          timestamp: new Date()
        }
      ]);
    } catch (error) {
      console.error('Error resetting conversation:', error);
    }
  };
  
  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  return (
    <Container $expanded={expanded}>
      {expanded ? (
        <>
          <Header>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <StatusIndicator $available={statusInfo.available} />
              <span>{statusInfo.name || 'Ted'} AI Assistant</span>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <ActionButton 
                secondary
                onClick={resetConversation} 
                title="Reset conversation"
              >
                <FaQuestion size={15} />
              </ActionButton>
              <CloseButton onClick={() => setExpanded(false)} title="Minimize">
                <FaChevronDown size={16} />
              </CloseButton>
            </div>
          </Header>
          
          <ChatWindow ref={chatWindowRef}>
            {messages.map(message => (
              <Message key={message.id} $isUser={message.isUser}>
                <div>{message.text}</div>
                <div style={{ 
                  fontSize: '10px', 
                  opacity: 0.7, 
                  marginTop: '5px', 
                  textAlign: message.isUser ? 'right' : 'left' 
                }}>
                  {formatTime(message.timestamp)}
                </div>
              </Message>
            ))}
            
            {isTyping && (
              <TypingIndicator>
                <span></span>
                <span></span>
                <span></span>
              </TypingIndicator>
            )}
          </ChatWindow>
          
          <form onSubmit={handleSubmit}>
            <InputContainer>
              <FileUploadInput 
                type="file" 
                id="audio-upload" 
                accept="audio/*" 
                onChange={handleFileChange}
                ref={fileInputRef}
              />
              <FileUploadLabel htmlFor="audio-upload">
                <ActionButton type="button" secondary title="Upload audio file">
                  <FaFileAudio />
                </ActionButton>
              </FileUploadLabel>
              
              <StyledInput
                type="text"
                placeholder={audioFile ? `File selected: ${audioFile.name.slice(0, 20)}${audioFile.name.length > 20 ? '...' : ''}` : "Ask Ted anything..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={!statusInfo.available}
              />
              
              <ActionButton 
                type="submit"
                disabled={(!input.trim() && !audioFile) || !statusInfo.available || isTyping}
              >
                <FaMicrophone />
              </ActionButton>
            </InputContainer>
          </form>
        </>
      ) : (
        <IconButton 
          $expanded={expanded} 
          onClick={() => setExpanded(true)}
          title={statusInfo.available ? "Talk to Ted AI Assistant" : "Ted AI Assistant (Unavailable)"}
        >
          <FaRobot size={24} />
        </IconButton>
      )}
    </Container>
  );
};

export default TedAIAssistant;