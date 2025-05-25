import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { 
  FaMicrophone, 
  FaFileAudio, 
  FaRobot, 
  FaTimes, 
  FaQuestion, 
  FaChevronDown, 
  FaChevronUp, 
  FaVolumeUp, 
  FaRegLightbulb, 
  FaListUl, 
  FaCode, 
  FaInfoCircle,
  FaWaveSquare
} from 'react-icons/fa';
import axios from 'axios';
import themeObject from '../styles/theme';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.1); opacity: 1; }
  100% { transform: scale(1); opacity: 0.8; }
`;

const flashBorder = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7); }
  70% { box-shadow: 0 0 0 8px rgba(255, 51, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 51, 102, 0); }
`;

const floatUpDown = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
  100% { transform: translateY(0); }
`;

// Styled components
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
  background: ${props => props.$active ? themeObject.colors.accent : themeObject.colors.primary};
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

const Tabs = styled.div`
  display: flex;
  background: rgba(15, 15, 20, 0.6);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  overflow-x: auto;
  
  &::-webkit-scrollbar {
    height: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }
`;

const Tab = styled.div`
  padding: 12px 15px;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  position: relative;
  opacity: ${props => props.$active ? 1 : 0.7};
  transition: all 0.2s ease;
  
  &:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.05);
  }
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: ${themeObject.colors.primary};
    transform: scaleX(${props => props.$active ? 1 : 0});
    transform-origin: left;
    transition: transform 0.2s ease;
  }
  
  display: flex;
  align-items: center;
  gap: 6px;
`;

const TabContent = styled.div`
  flex: 1;
  overflow: hidden;
  display: ${props => props.$active ? 'flex' : 'none'};
  flex-direction: column;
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
  background: ${props => props.$secondary ? 'rgba(255, 255, 255, 0.15)' : themeObject.colors.primary};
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
    background: ${props => props.$secondary ? 'rgba(255, 255, 255, 0.25)' : themeObject.colors.accent};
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
  color: white;
  font-size: 0.9rem;
  line-height: 1.4;
  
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
  
  ${props => props.$highlight && css`
    animation: ${css`${flashBorder} 1.5s infinite`};
  `}
  
  a {
    color: ${themeObject.colors.accent};
    text-decoration: underline;
    
    &:hover {
      text-decoration: none;
    }
  }
  
  code {
    background: rgba(0, 0, 0, 0.2);
    padding: 2px 4px;
    border-radius: 4px;
    font-family: monospace;
    font-size: 0.9em;
  }
  
  pre {
    background: rgba(0, 0, 0, 0.2);
    padding: 10px;
    border-radius: 4px;
    overflow-x: auto;
    margin: 8px 0;
    
    code {
      background: transparent;
      padding: 0;
    }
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
  
  ${props => props.$available && css`
    box-shadow: 0 0 10px rgba(76, 175, 80, 0.5);
  `}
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

const SuggestionChip = styled.div`
  display: inline-block;
  margin: 5px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
  }
  
  animation: ${css`${floatUpDown} 3s infinite ease-in-out`};
  animation-delay: ${props => props.$delay || '0s'};
`;

const SuggestionsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-top: 10px;
  justify-content: center;
  max-width: 90%;
  align-self: center;
`;

const FeatureCard = styled.div`
  background: rgba(40, 40, 50, 0.7);
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 15px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  }
  
  h3 {
    margin-top: 0;
    margin-bottom: 8px;
    font-size: 1rem;
    color: ${themeObject.colors.accent};
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  p {
    margin: 0;
    font-size: 0.85rem;
    opacity: 0.9;
  }
`;

const TipsContent = styled.div`
  padding: 15px;
  overflow-y: auto;
  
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
  
  h3 {
    margin-top: 0;
    font-size: 1rem;
    color: ${themeObject.colors.accent};
  }
  
  ul {
    padding-left: 20px;
    margin-top: 8px;
  }
  
  li {
    margin-bottom: 10px;
    font-size: 0.9rem;
  }
`;

const AboutContent = styled.div`
  padding: 15px;
  overflow-y: auto;
  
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
  
  h3 {
    margin-top: 0;
    font-size: 1rem;
    color: ${themeObject.colors.accent};
  }
  
  p {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 15px;
  }
  
  .capabilities {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    padding: 10px 15px;
    margin-top: 15px;
  }
  
  .capability-item {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 0.85rem;
  }
  
  .capability-icon {
    color: ${themeObject.colors.accent};
    flex-shrink: 0;
  }
`;

const TedAIAssistant = () => {
  // State
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [statusInfo, setStatusInfo] = useState({ available: false, loading: true });
  const [suggestions, setSuggestions] = useState([
    "How do I enhance distant voices?",
    "What's the best way to reduce background noise?",
    "Can Audify AI separate vocals from music?",
    "How does the military-grade decomposition work?",
    "Tell me about the Auracast blocker feature"
  ]);
  
  // Refs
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
              text: `Hello, I'm Ted, your Audify AI assistant. I'm equipped with UNPRECEDENTED TECHNOLOGY to help with all your audio processing needs. How can I assist you today?`,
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
  }, [messages, isTyping]);
  
  // Helper functions
  const formatMessage = (text) => {
    // Process code blocks
    if (text.includes('```')) {
      let parts = text.split('```');
      for (let i = 1; i < parts.length; i += 2) {
        if (parts[i].includes('\n')) {
          const firstLineBreak = parts[i].indexOf('\n');
          const language = parts[i].substring(0, firstLineBreak).trim();
          const code = parts[i].substring(firstLineBreak + 1);
          parts[i] = `<pre><code class="language-${language}">${code}</code></pre>`;
        } else {
          parts[i] = `<pre><code>${parts[i]}</code></pre>`;
        }
      }
      text = parts.join('');
    }
    
    // Process inline code
    text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Process links - this is a simple regex that may need enhancement
    text = text.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    
    // Process bullet points
    text = text.replace(/^\s*-\s(.*)$/gm, '<li>$1</li>');
    text = text.replace(/<li>(.*?)<\/li>/gm, function(match) {
      return '<ul>' + match + '</ul>';
    });
    text = text.replace(/<\/ul>\s*<ul>/g, '');
    
    return <div dangerouslySetInnerHTML={{ __html: text }} />;
  };
  
  const handleSubmit = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    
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
        text: response.data.response || "I'm processing your request. Please wait a moment.",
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
      
      // Automatically add a message about analyzing the file
      setInput(`Analyze this audio file (${file.name}) and provide insights`);
    }
  };
  
  const resetConversation = async () => {
    try {
      // Create form data with reset_conversation parameter
      const formData = new FormData();
      formData.append('reset_conversation', 'true');
      
      await axios.post('/api/assistant/ted', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setMessages([
        {
          id: Date.now(),
          text: `Hello, I'm Ted, your Audify AI assistant. I'm equipped with UNPRECEDENTED TECHNOLOGY to help with all your audio processing needs. How can I assist you today?`,
          isUser: false,
          timestamp: new Date()
        }
      ]);
    } catch (error) {
      console.error('Error resetting conversation:', error);
      
      // Add error message if reset fails
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "I'm sorry, I couldn't reset our conversation. Please try again later.",
        isUser: false,
        timestamp: new Date(),
        isError: true
      }]);
    }
  };
  
  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    // Auto-submit the suggestion
    setTimeout(() => {
      handleSubmit();
    }, 100);
  };
  
  const getAdviceForType = async (audioType, issue = null) => {
    setIsTyping(true);
    
    try {
      const queryParams = new URLSearchParams();
      queryParams.append('audio_type', audioType);
      if (issue) queryParams.append('issue', issue);
      
      const response = await axios.get(`/api/assistant/ted/audio-advice?${queryParams.toString()}`);
      
      // Add Ted's response to chat
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: response.data.advice || "Here are some recommendations for working with this type of audio.",
        isUser: false,
        timestamp: new Date(),
        highlight: true  // Highlight special advice messages
      }]);
      
      // Switch to chat tab to show the response
      setActiveTab('chat');
    } catch (error) {
      console.error('Error getting audio advice:', error);
      
      // Add error message
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: "I'm sorry, I couldn't retrieve the advice right now. Please try again later.",
        isUser: false,
        timestamp: new Date(),
        isError: true
      }]);
    } finally {
      setIsTyping(false);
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
                type="button"
                $secondary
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
          
          <Tabs>
            <Tab 
              $active={activeTab === 'chat'} 
              onClick={() => setActiveTab('chat')}
            >
              <FaRobot size={12} /> Chat
            </Tab>
            <Tab 
              $active={activeTab === 'tips'} 
              onClick={() => setActiveTab('tips')}
            >
              <FaRegLightbulb size={12} /> Tips & Tricks
            </Tab>
            <Tab 
              $active={activeTab === 'features'} 
              onClick={() => setActiveTab('features')}
            >
              <FaListUl size={12} /> Quick Features
            </Tab>
            <Tab 
              $active={activeTab === 'about'} 
              onClick={() => setActiveTab('about')}
            >
              <FaInfoCircle size={12} /> About Ted
            </Tab>
          </Tabs>
          
          <TabContent $active={activeTab === 'chat'}>
            <ChatWindow ref={chatWindowRef}>
              {messages.map(message => (
                <Message 
                  key={message.id} 
                  $isUser={message.isUser}
                  $highlight={message.highlight}
                >
                  {message.isUser ? (
                    <div>{message.text}</div>
                  ) : (
                    formatMessage(message.text)
                  )}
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
              
              {messages.length === 1 && !isTyping && (
                <SuggestionsContainer>
                  {suggestions.map((suggestion, index) => (
                    <SuggestionChip 
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      $delay={`${index * 0.3}s`}
                    >
                      {suggestion}
                    </SuggestionChip>
                  ))}
                </SuggestionsContainer>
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
                  <ActionButton type="button" $secondary title="Upload audio file">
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
          </TabContent>
          
          <TabContent $active={activeTab === 'tips'}>
            <TipsContent>
              <h3>Audio Enhancement Tips</h3>
              <ul>
                <li>
                  <strong>Voice Enhancement:</strong> For optimal voice clarity, use the Voice Enhancement feature with a sensitivity setting of 0.7-0.8 for most recordings.
                </li>
                <li>
                  <strong>Distant Voices:</strong> To isolate distant voices in a recording, use the distant voice isolation feature with enhancement level 4 or 5.
                </li>
                <li>
                  <strong>Noise Reduction:</strong> Start with moderate noise reduction settings (0.6-0.7) and adjust based on results to avoid artifacts.
                </li>
                <li>
                  <strong>Spectrum Decomposition:</strong> For best results separating audio components, use the military-grade spectrum decomposition with 8-12 max components.
                </li>
                <li>
                  <strong>Format Selection:</strong> For highest quality processing, upload uncompressed WAV or FLAC files rather than compressed formats like MP3.
                </li>
              </ul>
              
              <h3>Best Practices</h3>
              <ul>
                <li>
                  <strong>Process in Chunks:</strong> For very long recordings, consider processing in 5-10 minute segments for more focused enhancement.
                </li>
                <li>
                  <strong>Keep Originals:</strong> Always save your original recordings before processing to allow for multiple enhancement attempts.
                </li>
                <li>
                  <strong>Transcription Accuracy:</strong> For best transcription results, enhance the audio first using voice enhancement before transcribing.
                </li>
                <li>
                  <strong>Feature Combinations:</strong> Combine speaker recognition with voice enhancement for personalized audio processing.
                </li>
              </ul>
            </TipsContent>
          </TabContent>
          
          <TabContent $active={activeTab === 'features'}>
            <ChatWindow>
              <FeatureCard onClick={() => getAdviceForType('voice', 'distant')}>
                <h3><FaVolumeUp /> Distant Voice Enhancement</h3>
                <p>Get specialized advice on how to enhance and isolate distant voices in your recordings</p>
              </FeatureCard>
              
              <FeatureCard onClick={() => getAdviceForType('music', 'separation')}>
                <h3><FaWaveSquare /> Vocal Isolation from Music</h3>
                <p>Learn techniques to separate vocals from background music tracks</p>
              </FeatureCard>
              
              <FeatureCard onClick={() => getAdviceForType('conference', 'clarity')}>
                <h3><FaVolumeUp /> Conference Audio Enhancement</h3>
                <p>Improve the clarity of conference calls and meeting recordings</p>
              </FeatureCard>
              
              <FeatureCard onClick={() => getAdviceForType('field_recording', 'noise')}>
                <h3><FaVolumeUp /> Field Recording Cleanup</h3>
                <p>Remove environmental noise from outdoor and field recordings</p>
              </FeatureCard>
              
              <FeatureCard onClick={() => getAdviceForType('auracast', 'blocking')}>
                <h3><FaVolumeUp /> Auracast Signal Blocking</h3>
                <p>Advice on detecting and blocking unwanted Auracast transmissions</p>
              </FeatureCard>
            </ChatWindow>
          </TabContent>
          
          <TabContent $active={activeTab === 'about'}>
            <AboutContent>
              <h3>About Ted AI</h3>
              <p>
                Ted is your intelligent audio assistant, powered by UNPRECEDENTED TECHNOLOGY to help you get the most out of Audify AI's advanced audio processing capabilities.
              </p>
              
              <p>
                Ted combines deep expertise in audio processing with advanced AI to provide personalized guidance, troubleshooting, and audio enhancement recommendations.
              </p>
              
              <h3>Capabilities</h3>
              <div className="capabilities">
                {statusInfo.capabilities && statusInfo.capabilities.map((capability, index) => (
                  <div key={index} className="capability-item">
                    <FaRegLightbulb className="capability-icon" />
                    {capability}
                  </div>
                ))}
                <div className="capability-item">
                  <FaRegLightbulb className="capability-icon" />
                  Audio file analysis
                </div>
                <div className="capability-item">
                  <FaRegLightbulb className="capability-icon" />
                  Step-by-step tutorials
                </div>
              </div>
              
              <p style={{ marginTop: '15px', fontSize: '0.8rem', opacity: 0.8 }}>
                Ted is continuously improving to better assist you with your audio processing needs.
              </p>
            </AboutContent>
          </TabContent>
        </>
      ) : (
        <IconButton 
          $expanded={expanded} 
          $active={statusInfo.available}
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