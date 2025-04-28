import React, { useState, useRef } from 'react';
import { FaFileUpload, FaMicrophone, FaChartBar, FaStop, FaTrash, FaInfoCircle } from 'react-icons/fa';
import { PiWaveformBold } from 'react-icons/pi';
import styled, { keyframes } from 'styled-components';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useSubscription } from '../contexts/SubscriptionContext';
import { API_ENDPOINTS } from '../api/apiConfig';
import EmotionTimeline from './EmotionTimeline';
import EmotionSummary from './EmotionSummary';
import LoadingSpinner from './LoadingSpinner';
import AccessControl from './AccessControl';

const EmotionAnalysisPanel = () => {
  const [file, setFile] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [emotionInfo, setEmotionInfo] = useState(null);
  
  const fileInputRef = useRef(null);
  const { isAuthenticated, authToken } = useAuth();
  const { hasAccess } = useSubscription();
  
  // Media recorder state
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  
  // Get information about detectable emotions
  const fetchEmotionInfo = async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.EMOTION_INFO);
      setEmotionInfo(response.data.emotions);
    } catch (error) {
      console.error('Error fetching emotion info:', error);
    }
  };
  
  // Fetch emotion info on component mount
  React.useEffect(() => {
    fetchEmotionInfo();
  }, []);
  
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Check file type and size
      const validAudioTypes = ['audio/wav', 'audio/mpeg', 'audio/mp3', 'audio/m4a', 'audio/mp4', 'audio/ogg'];
      
      if (!validAudioTypes.includes(selectedFile.type)) {
        setError('Please upload a valid audio file (WAV, MP3, M4A, etc.)');
        return;
      }
      
      // 100MB limit
      if (selectedFile.size > 100 * 1024 * 1024) {
        setError('File size exceeds 100MB limit');
        return;
      }
      
      setFile(selectedFile);
      setError('');
      setAnalysisResults(null);
    }
  };
  
  const handleFileUpload = () => {
    fileInputRef.current.click();
  };
  
  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Create and configure media recorder
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        // Convert chunks to blob and create file
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioFile = new File([audioBlob], 'recording.wav', { type: 'audio/wav' });
        setFile(audioFile);
        
        // Release media stream tracks
        stream.getTracks().forEach(track => track.stop());
      };
      
      // Start recording
      mediaRecorder.start();
      setIsRecording(true);
      setError('');
      setAnalysisResults(null);
      
    } catch (error) {
      console.error('Error starting recording:', error);
      setError('Could not access microphone. Please check browser permissions.');
    }
  };
  
  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };
  
  const handleClearFile = () => {
    setFile(null);
    setAnalysisResults(null);
    setError('');
    setUploadProgress(0);
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload an audio file or record audio first');
      return;
    }
    
    setIsAnalyzing(true);
    setError('');
    setUploadProgress(0);
    
    try {
      // Create form data
      const formData = new FormData();
      formData.append('audio', file);
      formData.append('include_transcript', 'true');
      
      // Upload and analyze
      const response = await axios.post(
        API_ENDPOINTS.ANALYZE_EMOTION, 
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${authToken}`
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percentCompleted);
          }
        }
      );
      
      if (response.data.success) {
        setAnalysisResults(response.data.analysis);
      } else {
        setError('Analysis failed: ' + (response.data.message || 'Unknown error'));
      }
      
    } catch (error) {
      console.error('Error analyzing audio:', error);
      setError('Error analyzing audio: ' + (error.response?.data?.message || error.message || 'Unknown error'));
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  return (
    <AccessControl requiredFeatureLevel="professional">
      <Container>
        <Header>
          <Title>Emotion Analysis</Title>
          <SubTitle>
            Analyze emotions and sentiment in speech with UNPRECEDENTED TECHNOLOGY
          </SubTitle>
        </Header>
        
        <ControlsContainer>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
            accept="audio/*"
          />
          
          <ControlButton 
            onClick={handleFileUpload} 
            disabled={isRecording || isAnalyzing}
          >
            <FaFileUpload />
            Upload Audio
          </ControlButton>
          
          {!isRecording ? (
            <ControlButton 
              onClick={handleStartRecording} 
              disabled={isAnalyzing || file !== null}
            >
              <FaMicrophone />
              Record Audio
            </ControlButton>
          ) : (
            <RecordingButton onClick={handleStopRecording}>
              <FaStop />
              Stop Recording
            </RecordingButton>
          )}
          
          {file && (
            <>
              <ControlButton onClick={handleClearFile} disabled={isAnalyzing}>
                <FaTrash />
                Clear
              </ControlButton>
              
              <AnalyzeButton 
                onClick={handleAnalyze} 
                disabled={isAnalyzing || !file || !isAuthenticated}
              >
                <FaChartBar />
                {isAnalyzing ? 'Analyzing...' : 'Analyze Emotions'}
              </AnalyzeButton>
            </>
          )}
        </ControlsContainer>
        
        {file && (
          <FileInfo>
            <PiWaveformBold />
            <span>{file.name}</span>
            <small>({(file.size / (1024 * 1024)).toFixed(2)} MB)</small>
          </FileInfo>
        )}
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
        
        {isAnalyzing && (
          <ProgressContainer>
            <LoadingSpinner size={40} />
            <ProgressLabel>
              Analyzing audio... {uploadProgress < 100 ? `Uploading ${uploadProgress}%` : 'Processing'}
            </ProgressLabel>
          </ProgressContainer>
        )}
        
        {analysisResults && (
          <ResultsContainer>
            <ResultsHeader>
              <h3>Analysis Results</h3>
              <InfoTooltip>
                <FaInfoCircle />
                <TooltipContent>
                  Emotion analysis uses AI to detect emotions from audio characteristics and speech content. 
                  Results show dominant emotions, sentiment over time, and confidence levels.
                </TooltipContent>
              </InfoTooltip>
            </ResultsHeader>
            
            <EmotionSummary 
              dominantEmotions={analysisResults.dominant_emotions}
              averageSentiment={analysisResults.average_sentiment_score}
              confidence={analysisResults.analysis_confidence}
              transcript={analysisResults.transcript?.text}
            />
            
            <TimelineContainer>
              <h4>Emotion Timeline</h4>
              <EmotionTimeline 
                timeline={analysisResults.emotion_timeline}
                duration={analysisResults.metadata?.duration || 0}
              />
            </TimelineContainer>
            
            <StatsGrid>
              <StatBox>
                <StatLabel>Analysis Duration</StatLabel>
                <StatValue>{analysisResults.metadata?.analysis_time?.toFixed(2) || 0}s</StatValue>
              </StatBox>
              <StatBox>
                <StatLabel>Audio Duration</StatLabel>
                <StatValue>{analysisResults.metadata?.duration?.toFixed(2) || 0}s</StatValue>
              </StatBox>
              <StatBox>
                <StatLabel>Segments Analyzed</StatLabel>
                <StatValue>{analysisResults.metadata?.segments_analyzed || 0}</StatValue>
              </StatBox>
              <StatBox>
                <StatLabel>Used Transcript</StatLabel>
                <StatValue>{analysisResults.metadata?.used_transcript ? 'Yes' : 'No'}</StatValue>
              </StatBox>
            </StatsGrid>
          </ResultsContainer>
        )}
      </Container>
    </AccessControl>
  );
};

// Styled Components
const pulseAnimation = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(255, 59, 48, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0); }
`;

const Container = styled.div`
  background: var(--panel-bg);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  width: 100%;
  max-width: 900px;
  transition: all 0.3s ease;
`;

const Header = styled.div`
  margin-bottom: 24px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 16px;
`;

const Title = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--text-color);
`;

const SubTitle = styled.p`
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 0;
`;

const ControlsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
`;

const ControlButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--button-bg);
  color: var(--button-text);
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    background: var(--button-hover-bg);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  svg {
    font-size: 1.1rem;
  }
`;

const RecordingButton = styled(ControlButton)`
  background: var(--red);
  color: white;
  animation: ${pulseAnimation} 2s infinite;
  
  &:hover {
    background: var(--red-hover);
  }
`;

const AnalyzeButton = styled(ControlButton)`
  background: var(--primary);
  color: white;
  
  &:hover:not(:disabled) {
    background: var(--primary-hover);
  }
`;

const FileInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--input-bg);
  border-radius: 8px;
  margin-bottom: 16px;
  
  svg {
    color: var(--primary);
    font-size: 1.2rem;
  }
  
  small {
    color: var(--text-secondary);
    margin-left: 8px;
  }
`;

const ErrorMessage = styled.div`
  color: var(--red);
  padding: 12px;
  background: rgba(255, 59, 48, 0.1);
  border-radius: 8px;
  margin-bottom: 16px;
`;

const ProgressContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: var(--input-bg);
  border-radius: 8px;
  margin-bottom: 16px;
`;

const ProgressLabel = styled.div`
  color: var(--text-secondary);
  font-size: 0.9rem;
`;

const ResultsContainer = styled.div`
  background: var(--panel-secondary-bg);
  border-radius: 10px;
  padding: 20px;
  margin-top: 20px;
`;

const ResultsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  
  h3 {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
  }
`;

const InfoTooltip = styled.div`
  position: relative;
  color: var(--text-secondary);
  cursor: pointer;
  
  &:hover > div {
    display: block;
  }
`;

const TooltipContent = styled.div`
  display: none;
  position: absolute;
  top: 24px;
  right: 0;
  width: 250px;
  padding: 10px;
  background: var(--tooltip-bg);
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 0.85rem;
  color: var(--tooltip-text);
  z-index: 100;
`;

const TimelineContainer = styled.div`
  margin-top: 24px;
  
  h4 {
    margin-bottom: 12px;
    font-size: 1rem;
    font-weight: 600;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 24px;
`;

const StatBox = styled.div`
  background: var(--stat-box-bg);
  border-radius: 8px;
  padding: 16px;
  text-align: center;
`;

const StatLabel = styled.div`
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 6px;
`;

const StatValue = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-color);
`;

export default EmotionAnalysisPanel;