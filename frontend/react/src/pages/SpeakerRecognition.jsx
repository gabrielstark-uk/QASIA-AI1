import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { speakerApi } from '../api/speakerApi';
import { audioApi } from '../api/audioApi';
import SpeakerManager from '../components/SpeakerManager';
import AudioWaveform from '../components/AudioWaveform';

// Styled components
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  max-width: 1600px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageHeader = styled.div`
  text-align: center;
  padding: 2rem 0;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border-radius: 16px;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(59, 130, 246, 0.3);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #fbbf24 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.h3`
  font-weight: 400;
  color: #86868b;
  margin-bottom: 0;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
`;

const Button = styled.button`
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 0.6rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
    background: linear-gradient(135deg, #2563eb, #7c3aed);
  }
  
  &:disabled {
    background: rgba(100, 116, 139, 0.5);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  color: white;
  
  h3 {
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    margin: 0;
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.8);
  }
`;

const ProgressContainer = styled.div`
  width: 80%;
  max-width: 400px;
  margin-top: 1rem;
`;

const ProgressBar = styled.div`
  height: 8px;
  background: #e1e1e1;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #FF3B30, #FF9500);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const InfoText = styled.p`
  color: #86868b;
  font-size: 0.9rem;
  margin-top: 1rem;
`;

const SegmentsList = styled.div`
  margin-top: 1rem;
  max-height: 300px;
  overflow-y: auto;
  padding-right: 0.5rem;
`;

const SegmentItem = styled.div`
  background: white;
  border-radius: 8px;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  border-left: 4px solid ${props => props.color || '#FF3B30'};
  display: flex;
  justify-content: space-between;
`;

const SegmentInfo = styled.div``;

const SegmentName = styled.div`
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const SegmentTime = styled.div`
  font-size: 0.85rem;
  color: #86868b;
`;

const SegmentEmotion = styled.div`
  background: ${props => props.background || 'rgba(255, 59, 48, 0.1)'};
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
  color: ${props => props.color || '#FF3B30'};
  display: inline-block;
`;

const NoData = styled.div`
  text-align: center;
  padding: 2rem;
  color: #86868b;
  font-style: italic;
`;

// Speaker Recognition Page Component
const SpeakerRecognition = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sessionId, setSessionId] = useState(null);
  const [fileId, setFileId] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [selectedSpeakerId, setSelectedSpeakerId] = useState(null);
  const [speakerSegments, setSpeakerSegments] = useState([]);
  const [error, setError] = useState(null);

  // Emotion colors mapping
  const emotionColors = {
    'angry': { color: '#FF3B30', background: 'rgba(255, 59, 48, 0.1)' },
    'happy': { color: '#34C759', background: 'rgba(52, 199, 89, 0.1)' },
    'sad': { color: '#007AFF', background: 'rgba(0, 122, 255, 0.1)' },
    'neutral': { color: '#8E8E93', background: 'rgba(142, 142, 147, 0.1)' },
    'excited': { color: '#FF9500', background: 'rgba(255, 149, 0, 0.1)' },
    'stressed': { color: '#FF2D55', background: 'rgba(255, 45, 85, 0.1)' },
    'unknown': { color: '#8E8E93', background: 'rgba(142, 142, 147, 0.1)' }
  };

  // Initialize from location state
  useEffect(() => {
    if (location.state) {
      const { sessionId: locSessionId, fileId: locFileId } = location.state;
      
      if (locSessionId) {
        setSessionId(locSessionId);
        // Get audio URL
        const previewUrl = audioApi.getPreviewUrl(locSessionId);
        setAudioUrl(previewUrl);
      }
      
      if (locFileId) {
        setFileId(locFileId);
        // Load existing speaker segments if available
        loadSpeakerSegments(locFileId);
      }
    }
  }, [location.state]);

  // Load speaker segments for the file
  const loadSpeakerSegments = async (fileId) => {
    try {
      const segments = await speakerApi.getSpeakerSegments(fileId);
      setSpeakerSegments(segments);
    } catch (error) {
      console.error('Error loading speaker segments:', error);
    }
  };

  // Handle speaker selection
  const handleSpeakerSelect = (speakerId) => {
    setSelectedSpeakerId(speakerId);
  };

  // Process audio for speaker identification
  const handleIdentifySpeakers = async () => {
    if (!sessionId || !fileId) {
      setError('No audio file selected. Please go back and select an audio file.');
      return;
    }

    setIsLoading(true);
    setLoadingStep('Analyzing speaker patterns in audio...');
    setProgress(10);
    setError(null);

    try {
      // Get session file path
      const session = await audioApi.getSessionInfo(sessionId);
      
      if (!session || !session.converted_file) {
        throw new Error('Session information not available');
      }

      // Step progress
      setProgress(30);
      setLoadingStep('Identifying speakers in audio segments...');
      
      // Process with API
      const params = {
        audio_path: session.converted_file,
        threshold: 0.7,  // Similarity threshold
        analyze_emotion: true
      };

      await new Promise(resolve => {
        // Simulate step progression since this can take time
        const interval = setInterval(() => {
          setProgress(prev => {
            if (prev >= 80) {
              clearInterval(interval);
              return 80;
            }
            return prev + 10;
          });
        }, 800);
        
        setTimeout(() => {
          clearInterval(interval);
          resolve();
        }, 4000);
      });

      const result = await speakerApi.identifySpeakers(fileId, params);
      
      // Final progress
      setProgress(100);
      setLoadingStep('Speaker identification complete!');
      
      // Load updated segments
      setSpeakerSegments(result.segments);
      
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error identifying speakers:', error);
      setError(`Error identifying speakers: ${error.message}`);
      setIsLoading(false);
    }
  };

  // Format time for display (convert seconds to MM:SS format)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Container>
      <PageHeader>
        <Title>Speaker Recognition</Title>
        <Subtitle>Identify and tag different speakers in audio recordings</Subtitle>
      </PageHeader>

      <ContentGrid>
        <div>
          {/* Speaker Manager Component */}
          <SpeakerManager 
            onSpeakerSelect={handleSpeakerSelect}
            selectedSpeakerId={selectedSpeakerId}
          />
          
          {/* Audio Preview */}
          {audioUrl && (
            <Card>
              <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Audio Source</h3>
              <AudioWaveform 
                audioUrl={audioUrl} 
                waveColor="#FF3B30"
                progressColor="#FF9500"
              />
              
              <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <Button 
                  onClick={handleIdentifySpeakers}
                  disabled={isLoading}
                >
                  Identify Speakers
                </Button>
              </div>
              
              <InfoText>
                Note: Speaker identification works best when speaker profiles are created
                from clean audio samples of each speaker.
              </InfoText>
            </Card>
          )}
        </div>
        
        <div>
          <Card>
            <h3 style={{ color: '#FF3B30', marginBottom: '1rem' }}>Speaker Segments</h3>
            
            {error ? (
              <div style={{ color: '#FF3B30', marginBottom: '1rem' }}>{error}</div>
            ) : (
              <>
                <p>
                  Below are the speaker segments identified in the audio.
                  Each segment shows the speaker's name, time range, and detected emotion.
                </p>
                
                <SegmentsList>
                  {speakerSegments.length === 0 ? (
                    <NoData>
                      No speaker segments identified yet. 
                      Use the "Identify Speakers" button to analyze the audio.
                    </NoData>
                  ) : (
                    speakerSegments.map((segment) => {
                      const emotion = segment.emotion || 'unknown';
                      const emotionStyle = emotionColors[emotion] || emotionColors.unknown;
                      
                      return (
                        <SegmentItem key={segment.id} color={emotionStyle.color}>
                          <SegmentInfo>
                            <SegmentName>
                              {segment.speaker_name || 'Unknown Speaker'}
                            </SegmentName>
                            <SegmentTime>
                              {formatTime(segment.start_time)} - {formatTime(segment.end_time)}
                            </SegmentTime>
                          </SegmentInfo>
                          <SegmentEmotion
                            color={emotionStyle.color}
                            background={emotionStyle.background}
                          >
                            {emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                          </SegmentEmotion>
                        </SegmentItem>
                      );
                    })
                  )}
                </SegmentsList>
              </>
            )}
            
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Button 
                onClick={() => navigate(-1)}
                style={{ background: '#333' }}
              >
                Back to Audio Enhancement
              </Button>
            </div>
          </Card>
        </div>
      </ContentGrid>
      
      {isLoading && (
        <LoadingOverlay>
          <span className="loader"></span>
          <h3>{loadingStep}</h3>
          <ProgressContainer>
            <ProgressBar>
              <ProgressFill progress={progress} />
            </ProgressBar>
            <div style={{ textAlign: 'right', fontSize: '0.8rem' }}>{progress}%</div>
          </ProgressContainer>
        </LoadingOverlay>
      )}
    </Container>
  );
};

export default SpeakerRecognition;