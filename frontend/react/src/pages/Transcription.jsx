import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useDropzone } from 'react-dropzone';
import { FiUpload, FiSettings, FiDownload, FiFileText, FiVolume2, FiList } from 'react-icons/fi';
import audioApi from '../api/audioApi';
import WaveSurfer from 'wavesurfer.js';

// Styled components for a professional Apple-inspired RED theme
const Container = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 1600px;
  margin: 0 auto;
  padding: 20px;
  color: #fff;
  background-color: #121212;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 1px solid #333;
  padding-bottom: 20px;
`;

const Title = styled.h1`
  color: #ff3b30;
  font-size: 2.5rem;
  margin: 0;
  font-weight: 600;
`;

const SubTitle = styled.h2`
  color: #ff9500;
  font-size: 1.8rem;
  margin: 20px 0;
  font-weight: 500;
`;

const UploadSection = styled.div`
  margin-bottom: 30px;
`;

const DropZone = styled.div`
  border: 2px dashed ${props => props.isDragActive ? '#ff3b30' : '#333'};
  border-radius: 10px;
  padding: 30px;
  text-align: center;
  transition: all 0.3s ease;
  background-color: ${props => props.isDragActive ? 'rgba(255, 59, 48, 0.1)' : '#1e1e1e'};
  cursor: pointer;
  margin-bottom: 20px;
  
  &:hover {
    border-color: #ff3b30;
    background-color: rgba(255, 59, 48, 0.1);
  }
`;

const UploadIcon = styled(FiUpload)`
  color: #ff3b30;
  font-size: 3rem;
  margin-bottom: 15px;
`;

const UploadText = styled.p`
  color: #ccc;
  font-size: 1.2rem;
  margin-bottom: 10px;
`;

const FormatText = styled.p`
  color: #666;
  font-size: 0.9rem;
`;

const Button = styled.button`
  background-color: ${props => props.$secondary ? '#333' : '#ff3b30'};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: ${props => props.margin || '0'};
  
  &:hover {
    background-color: ${props => props.$secondary ? '#444' : '#e52b20'};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 59, 48, 0.2);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    background-color: #555;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  svg {
    margin-right: 8px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin: 20px 0;
  flex-wrap: wrap;
`;

const ProgressContainer = styled.div`
  margin: 20px 0;
`;

const ProgressBar = styled.div`
  height: 12px;
  background-color: #333;
  border-radius: 6px;
  overflow: hidden;
  margin-top: 8px;
`;

const ProgressFill = styled.div`
  height: 100%;
  background-color: #ff3b30;
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const ProgressText = styled.div`
  display: flex;
  justify-content: space-between;
  color: #999;
  font-size: 0.9rem;
`;

const AudioControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #222;
  padding: 15px;
  border-radius: 10px;
  margin: 20px 0;
`;

const AudioControlButton = styled.button`
  background-color: ${props => props.active ? 'rgba(255, 59, 48, 0.6)' : 'transparent'};
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: rgba(255, 59, 48, 0.4);
  }
  
  &:disabled {
    color: #555;
    cursor: not-allowed;
  }
`;

const Divider = styled.div`
  height: 1px;
  background-color: #333;
  margin: 30px 0;
`;

const Card = styled.div`
  background-color: #1e1e1e;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
`;

const CardTitle = styled.h3`
  color: #ff9500;
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 1.3rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 10px;
  }
`;

const ControlGroup = styled.div`
  margin-bottom: 20px;
`;

const ControlLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #ccc;
  font-size: 1rem;
`;

const Slider = styled.input`
  width: 100%;
  -webkit-appearance: none;
  height: 8px;
  border-radius: 4px;
  background: #333;
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #ff3b30;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #ff3b30;
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
  }
  
  &::-webkit-slider-thumb:hover {
    transform: scale(1.2);
  }
  
  &::-moz-range-thumb:hover {
    transform: scale(1.2);
  }
`;

const Select = styled.select`
  padding: 10px 15px;
  background-color: #2d2d2d;
  color: #fff;
  border: 1px solid #444;
  border-radius: 6px;
  width: 100%;
  font-size: 1rem;
  
  &:focus {
    border-color: #ff3b30;
    outline: none;
  }
`;

const AudioWaveform = styled.div`
  margin: 20px 0;
  background-color: #1e1e1e;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
`;

const TranscriptionResults = styled.div`
  margin-top: 30px;
`;

const TranscriptSegment = styled.div`
  padding: 12px;
  background-color: ${props => props.isDistant ? 'rgba(255, 149, 0, 0.15)' : 'rgba(255, 59, 48, 0.1)'};
  border-radius: 8px;
  margin-bottom: 10px;
  transition: all 0.2s;
  border-left: 4px solid ${props => props.isDistant ? '#ff9500' : '#ff3b30'};
  
  &:hover {
    background-color: ${props => props.isDistant ? 'rgba(255, 149, 0, 0.25)' : 'rgba(255, 59, 48, 0.2)'};
    transform: translateX(5px);
  }
`;

const SegmentText = styled.p`
  color: #fff;
  margin: 0 0 5px 0;
  font-size: 1.1rem;
`;

const SegmentTime = styled.p`
  color: #999;
  margin: 0;
  font-size: 0.9rem;
`;

const DownloadGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
`;

const KeywordTag = styled.span`
  display: inline-block;
  background-color: rgba(255, 59, 48, 0.2);
  color: #ff3b30;
  padding: 4px 10px;
  border-radius: 30px;
  font-size: 0.9rem;
  margin-right: 8px;
  margin-bottom: 8px;
`;

const KeywordsContainer = styled.div`
  margin-top: 15px;
`;

const SummaryContainer = styled.div`
  background-color: #222;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
  border-left: 4px solid #ff9500;
`;

const ErrorMessage = styled.div`
  background-color: rgba(255, 59, 48, 0.1);
  color: #ff3b30;
  padding: 15px;
  border-radius: 6px;
  margin: 20px 0;
  border-left: 4px solid #ff3b30;
`;

const SuccessMessage = styled.div`
  background-color: rgba(52, 199, 89, 0.1);
  color: #34c759;
  padding: 15px;
  border-radius: 6px;
  margin: 20px 0;
  border-left: 4px solid #34c759;
`;

function Transcription() {
  // State for uploaded file and session
  const [sessionId, setSessionId] = useState(null);
  const [originalFile, setOriginalFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [formats, setFormats] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // State for audio playback
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const waveformRef = useRef(null);
  const wavesurferRef = useRef(null);
  
  // State for transcription
  const [transcribing, setTranscribing] = useState(false);
  const [transcriptionProgress, setTranscriptionProgress] = useState(0);
  const [transcriptionResults, setTranscriptionResults] = useState(null);
  const [enhancedVoicesUrl, setEnhancedVoicesUrl] = useState(null);
  const [summary, setSummary] = useState(null);
  
  // Parameters for transcription
  const [sensitivity, setSensitivity] = useState(0.5);
  const [minSilenceLen, setMinSilenceLen] = useState(500);
  const [silenceThresh, setSilenceThresh] = useState(-40);
  const [maxKeywords, setMaxKeywords] = useState(5);
  
  // Fetch supported formats on component mount
  useEffect(() => {
    async function fetchFormats() {
      try {
        const formatList = await audioApi.getFormats();
        setFormats(formatList);
      } catch (error) {
        console.error('Failed to fetch formats:', error);
        setError('Failed to load supported formats. Using default list.');
        setFormats(['wav', 'mp3', 'aac', 'ogg', 'm4a', 'flac']);
      }
    }
    
    fetchFormats();
    
    // Clean up when component is unmounted
    return () => {
      if (wavesurferRef.current) {
        wavesurferRef.current.destroy();
      }
    };
  }, []);
  
  // Initialize WaveSurfer when audioUrl changes
  useEffect(() => {
    if (audioUrl && waveformRef.current) {
      if (wavesurferRef.current) {
        wavesurferRef.current.destroy();
      }
      
      const wavesurfer = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#666',
        progressColor: '#ff3b30',
        cursorColor: '#ff9500',
        barWidth: 3,
        barRadius: 3,
        responsive: true,
        height: 100,
        normalize: true,
        backend: 'WebAudio'
      });
      
      wavesurfer.load(audioUrl);
      
      wavesurfer.on('ready', () => {
        wavesurferRef.current = wavesurfer;
      });
      
      wavesurfer.on('play', () => setIsPlaying(true));
      wavesurfer.on('pause', () => setIsPlaying(false));
      wavesurfer.on('finish', () => setIsPlaying(false));
      
      return () => {
        wavesurfer.destroy();
      };
    }
  }, [audioUrl]);
  
  // File upload dropzone configuration
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleFileDrop,
    accept: {
      'audio/*': formats.map(format => `.${format}`),
      'video/*': ['.mp4', '.mov', '.avi', '.mkv']
    },
    maxFiles: 1,
    multiple: false,
    disabled: uploading,
  });
  
  // Handle file drop/selection
  async function handleFileDrop(acceptedFiles) {
    const file = acceptedFiles[0];
    if (!file) return;
    
    setOriginalFile(file);
    setError(null);
    setSuccess(null);
    setSessionId(null);
    setTranscriptionResults(null);
    setEnhancedVoicesUrl(null);
    setSummary(null);
    
    try {
      setUploading(true);
      setUploadProgress(0);
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 95) {
            clearInterval(progressInterval);
            return 95;
          }
          return prev + 5;
        });
      }, 200);
      
      // Upload the file
      const result = await audioApi.uploadFile(file);
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      setSessionId(result.session_id);
      setAudioUrl(audioApi.getPreviewUrl(result.session_id));
      setSuccess(`File "${file.name}" uploaded successfully. Ready for transcription.`);
    } catch (error) {
      console.error('Upload failed:', error);
      setError(`Failed to upload file: ${error.message}`);
    } finally {
      setUploading(false);
    }
  }
  
  // Handle play/pause toggle
  function togglePlayPause() {
    if (wavesurferRef.current) {
      wavesurferRef.current.playPause();
    }
  }
  
  // Handle transcription
  async function handleTranscribe() {
    if (!sessionId) return;
    
    try {
      setTranscribing(true);
      setTranscriptionProgress(0);
      setError(null);
      setSuccess(null);
      
      // Simulate transcription progress
      const progressInterval = setInterval(() => {
        setTranscriptionProgress(prev => {
          if (prev >= 95) {
            clearInterval(progressInterval);
            return 95;
          }
          return prev + 5;
        });
      }, 300);
      
      // Start transcription
      const params = {
        session_id: sessionId,
        sensitivity: sensitivity,
        min_silence_len: minSilenceLen,
        silence_thresh: silenceThresh,
        max_keywords: maxKeywords
      };
      
      const results = await audioApi.transcribeAudio(params);
      clearInterval(progressInterval);
      setTranscriptionProgress(100);
      
      setTranscriptionResults(results);
      setEnhancedVoicesUrl(audioApi.getEnhancedVoicesUrl(sessionId));
      setSuccess('Transcription completed successfully with distant voice enhancement!');
      
      // Generate summary
      try {
        const summaryResult = await audioApi.generateTranscriptionSummary(sessionId);
        setSummary(summaryResult);
      } catch (error) {
        console.error('Failed to generate summary:', error);
      }
      
    } catch (error) {
      console.error('Transcription failed:', error);
      setError(`Failed to transcribe audio: ${error.message}`);
    } finally {
      setTranscribing(false);
    }
  }
  
  // Download functions
  function downloadTranscription(format) {
    if (!sessionId) return;
    
    const url = audioApi.getTranscriptionFileUrl(sessionId, format);
    const link = document.createElement('a');
    link.href = url;
    link.download = `transcript.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  
  function downloadEnhancedAudio() {
    if (!sessionId) return;
    
    const url = audioApi.getTranscriptionFileUrl(sessionId, 'enhanced_audio');
    const link = document.createElement('a');
    link.href = url;
    link.download = 'enhanced_voices.wav';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  
  // Play enhanced audio
  function playEnhancedAudio() {
    if (enhancedVoicesUrl) {
      setAudioUrl(enhancedVoicesUrl);
    }
  }
  
  // Play original audio
  function playOriginalAudio() {
    if (sessionId) {
      setAudioUrl(audioApi.getPreviewUrl(sessionId));
    }
  }
  
  return (
    <Container>
      <Header>
        <Title>AI Transcription & Voice Enhancement</Title>
      </Header>
      
      <SubTitle>Upload Audio</SubTitle>
      <UploadSection>
        <DropZone {...getRootProps()} isDragActive={isDragActive}>
          <input {...getInputProps()} />
          <UploadIcon />
          <UploadText>
            {isDragActive
              ? 'Drop the audio file here...'
              : 'Drag & drop an audio file here, or click to select'}
          </UploadText>
          <FormatText>
            Supported formats: {formats.join(', ')} and common video formats
          </FormatText>
        </DropZone>
        
        {uploading && (
          <ProgressContainer>
            <ProgressText>
              <span>Uploading {originalFile?.name}</span>
              <span>{uploadProgress}%</span>
            </ProgressText>
            <ProgressBar>
              <ProgressFill progress={uploadProgress} />
            </ProgressBar>
          </ProgressContainer>
        )}
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}
      </UploadSection>
      
      {sessionId && !transcribing && !transcriptionResults && (
        <>
          <Divider />
          <SubTitle>Transcription Settings</SubTitle>
          
          <Card>
            <CardTitle>
              <FiSettings size={20} />
              Configure Transcription Parameters
            </CardTitle>
            
            <ControlGroup>
              <ControlLabel>Voice Detection Sensitivity: {sensitivity}</ControlLabel>
              <Slider
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={sensitivity}
                onChange={(e) => setSensitivity(parseFloat(e.target.value))}
              />
            </ControlGroup>
            
            <ControlGroup>
              <ControlLabel>Minimum Silence Length (ms): {minSilenceLen}</ControlLabel>
              <Slider
                type="range"
                min="100"
                max="1000"
                step="50"
                value={minSilenceLen}
                onChange={(e) => setMinSilenceLen(parseInt(e.target.value))}
              />
            </ControlGroup>
            
            <ControlGroup>
              <ControlLabel>Silence Threshold (dB): {silenceThresh}</ControlLabel>
              <Slider
                type="range"
                min="-60"
                max="-20"
                step="1"
                value={silenceThresh}
                onChange={(e) => setSilenceThresh(parseInt(e.target.value))}
              />
            </ControlGroup>
            
            <ControlGroup>
              <ControlLabel>Maximum Keywords: {maxKeywords}</ControlLabel>
              <Slider
                type="range"
                min="3"
                max="20"
                step="1"
                value={maxKeywords}
                onChange={(e) => setMaxKeywords(parseInt(e.target.value))}
              />
            </ControlGroup>
            
            <Button onClick={handleTranscribe} disabled={!sessionId || transcribing}>
              <FiFileText size={18} />
              Start Transcription with Distant Voice Enhancement
            </Button>
          </Card>
        </>
      )}
      
      {transcribing && (
        <>
          <Divider />
          <SubTitle>Processing Audio</SubTitle>
          
          <ProgressContainer>
            <ProgressText>
              <span>Transcribing audio with AI-powered voice detection</span>
              <span>{transcriptionProgress}%</span>
            </ProgressText>
            <ProgressBar>
              <ProgressFill progress={transcriptionProgress} />
            </ProgressBar>
          </ProgressContainer>
        </>
      )}
      
      {audioUrl && (
        <>
          <Divider />
          <SubTitle>Audio Waveform</SubTitle>
          
          <AudioWaveform ref={waveformRef} />
          
          <AudioControls>
            <AudioControlButton onClick={togglePlayPause}>
              {isPlaying ? '❚❚' : '▶'}
            </AudioControlButton>
            
            {enhancedVoicesUrl && (
              <ButtonGroup>
                <Button $secondary onClick={playOriginalAudio} margin="0 10px">
                  <FiVolume2 size={18} />
                  Original Audio
                </Button>
                <Button onClick={playEnhancedAudio} margin="0">
                  <FiVolume2 size={18} />
                  Enhanced Voices
                </Button>
              </ButtonGroup>
            )}
          </AudioControls>
        </>
      )}
      
      {transcriptionResults && (
        <>
          <Divider />
          <SubTitle>Transcription Results</SubTitle>
          
          {summary && (
            <Card>
              <CardTitle>
                <FiList size={20} />
                Summary
              </CardTitle>
              <SummaryContainer>
                <p>{summary.summary}</p>
              </SummaryContainer>
              
              {summary.keywords && summary.keywords.length > 0 && (
                <KeywordsContainer>
                  <ControlLabel>Keywords:</ControlLabel>
                  {summary.keywords.map((keyword, index) => (
                    <KeywordTag key={index}>{keyword.word} ({Math.round(keyword.score * 100)}%)</KeywordTag>
                  ))}
                </KeywordsContainer>
              )}
            </Card>
          )}
          
          <Card>
            <CardTitle>
              <FiFileText size={20} />
              Transcript Segments
            </CardTitle>
            
            <TranscriptionResults>
              {transcriptionResults.segments.map((segment, index) => (
                <TranscriptSegment key={index} isDistant={segment.is_distant}>
                  <SegmentText>{segment.segment}</SegmentText>
                  <SegmentTime>
                    {segment.start_time} - {segment.end_time}
                    {segment.is_distant && ' (Distant Voice)'}
                  </SegmentTime>
                </TranscriptSegment>
              ))}
            </TranscriptionResults>
          </Card>
          
          <ButtonGroup>
            <Button onClick={() => downloadTranscription('text')}>
              <FiDownload size={18} />
              Download TXT
            </Button>
            <Button onClick={() => downloadTranscription('json')}>
              <FiDownload size={18} />
              Download JSON
            </Button>
            <Button onClick={() => downloadTranscription('srt')}>
              <FiDownload size={18} />
              Download SRT
            </Button>
            <Button onClick={downloadEnhancedAudio}>
              <FiDownload size={18} />
              Download Enhanced Audio
            </Button>
          </ButtonGroup>
        </>
      )}
    </Container>
  );
}

export default Transcription;