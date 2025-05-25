import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes, css  } from 'styled-components';
import { 
  FaMicrophone, 
  FaStop, 
  FaPlay, 
  FaPause,
  FaDownload,
  FaTrash,
  FaSave,
  FaEdit,
  FaCalendarAlt,
  FaClock,
  FaFileAudio,
  FaSpinner,
  FaUser,
  FaVenus,
  FaMars
} from 'react-icons/fa';
import '../styles/royalBlueTheme.css';

const recordingPulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(220, 38, 127, 0.8);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(220, 38, 127, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(220, 38, 127, 0);
  }
`;

const JournalContainer = styled.div`
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  padding: 2rem;
  margin: 2rem 0;
  box-shadow: var(--glass-shadow);
`;

const JournalHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h3 {
    color: var(--royal-blue-light);
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }
  
  p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1rem;
  }
`;

const GenderSelection = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  .gender-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.2rem;
    border: 2px solid ${props => props.selected ? 'var(--royal-blue-accent)' : 'rgba(255,255,255,0.3)'};
    border-radius: 12px;
    background: ${props => props.selected ? 'rgba(59, 130, 246, 0.2)' : 'rgba(0,0,0,0.2)'};
    color: ${props => props.selected ? 'var(--royal-blue-light)' : 'rgba(255,255,255,0.7)'};
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      border-color: var(--royal-blue-accent);
      background: rgba(59, 130, 246, 0.1);
    }
    
    input {
      display: none;
    }
    
    .icon {
      font-size: 1.2rem;
    }
  }
`;

const RecordingControls = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const RecordButton = styled.button`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: none;
  background: ${props => props.$isRecording ? 
    'linear-gradient(135deg, #dc2626, #991b1b)' : 
    'var(--gradient-royal-primary)'};
  color: white;
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${props => props.$isRecording ? recordingPulse : 'none' ? css`${recordingPulse} 1.5s infinite` : 'none'};
  
  &:hover {
    transform: scale(1.05);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ControlButton = styled.button`
  padding: 0.8rem 1.2rem;
  border: none;
  border-radius: 12px;
  background: var(--gradient-royal-primary);
  color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: var(--gradient-royal-secondary);
    transform: translateY(-2px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const RecordingStatus = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  text-align: center;
  
  .status-text {
    color: var(--royal-blue-light);
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
  
  .timer {
    color: ${props => props.$isRecording ? '#dc2626' : 'white'};
    font-size: 1.2rem;
    font-weight: bold;
    font-family: 'Courier New', monospace;
  }
`;

const EntryEditor = styled.div`
  margin: 1.5rem 0;
  
  .entry-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    
    .timestamp {
      color: var(--gold-primary);
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  }
  
  .entry-content {
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: 12px;
    padding: 1rem;
    min-height: 120px;
    
    textarea {
      width: 100%;
      background: transparent;
      border: none;
      color: white;
      font-size: 1rem;
      line-height: 1.6;
      resize: vertical;
      min-height: 100px;
      
      &:focus {
        outline: none;
      }
      
      &::placeholder {
        color: rgba(255, 255, 255, 0.5);
      }
    }
  }
  
  .entry-actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    justify-content: flex-end;
  }
`;

const AudioPlayer = styled.div`
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  padding: 1rem;
  margin: 1rem 0;
  
  .audio-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
    
    .audio-title {
      color: var(--royal-blue-light);
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .audio-duration {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.8rem;
    }
  }
  
  .audio-controls {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  
  audio {
    width: 100%;
    margin: 0.5rem 0;
    
    &::-webkit-media-controls-panel {
      background-color: rgba(59, 130, 246, 0.2);
    }
  }
`;

const JournalEntries = styled.div`
  max-height: 400px;
  overflow-y: auto;
  margin-top: 2rem;
  
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: var(--royal-blue-accent);
    border-radius: 4px;
  }
`;

const JournalEntry = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-left: 4px solid var(--royal-blue-accent);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  
  .entry-timestamp {
    color: var(--gold-primary);
    font-size: 0.8rem;
    margin-bottom: 0.5rem;
  }
  
  .entry-text {
    color: white;
    line-height: 1.6;
    margin-bottom: 0.5rem;
  }
  
  .entry-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.5rem;
    
    .entry-actions {
      display: flex;
      gap: 0.5rem;
    }
  }
`;

const VoiceJournal = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [editText, setEditText] = useState('');
  const [entries, setEntries] = useState([]);
  const [currentEntry, setCurrentEntry] = useState(null);
  const [selectedGender, setSelectedGender] = useState('male');
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);
  const streamRef = useRef(null);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentTimestamp = () => {
    const now = new Date();
    return {
      date: now.toLocaleDateString('en-GB'),
      time: now.toLocaleTimeString('en-GB', { hour12: false }),
      full: now.toISOString()
    };
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });
      
      streamRef.current = stream;
      audioChunksRef.current = [];
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      
      mediaRecorderRef.current = mediaRecorder;
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(audioBlob);
        setAudioUrl(URL.createObjectURL(audioBlob));
        transcribeAudio(audioBlob);
        
        // Clean up stream
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
        }
      };
      
      mediaRecorder.start(1000); // Collect data every second
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const transcribeAudio = async (audioBlob) => {
    setIsTranscribing(true);
    
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');
      formData.append('gender', selectedGender);
      
      const response = await fetch('/api/voice-journal/transcribe', {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        const data = await response.json();
        const timestamp = getCurrentTimestamp();
        const genderIcon = selectedGender === 'male' ? '♂' : selectedGender === 'female' ? '♀' : '⚧';
        const transcribedText = `[${timestamp.date} ${timestamp.time}] ${genderIcon} ${data.transcription}`;
        setTranscription(transcribedText);
        setEditText(transcribedText);
      } else {
        const timestamp = getCurrentTimestamp();
        const genderIcon = selectedGender === 'male' ? '♂' : selectedGender === 'female' ? '♀' : '⚧';
        setTranscription(`[${timestamp.date} ${timestamp.time}] ${genderIcon} Transcription unavailable - please edit manually`);
        setEditText(transcription);
      }
    } catch (error) {
      console.error('Transcription error:', error);
      const timestamp = getCurrentTimestamp();
      const genderIcon = selectedGender === 'male' ? '♂' : selectedGender === 'female' ? '♀' : '⚧';
      setTranscription(`[${timestamp.date} ${timestamp.time}] ${genderIcon} Transcription unavailable - please edit manually`);
      setEditText(transcription);
    } finally {
      setIsTranscribing(false);
    }
  };

  const saveEntry = () => {
    const timestamp = getCurrentTimestamp();
    const newEntry = {
      id: Date.now(),
      text: editText,
      audioUrl: audioUrl,
      audioBlob: audioBlob,
      timestamp: timestamp,
      created: new Date().toISOString()
    };
    
    setEntries(prev => [newEntry, ...prev]);
    
    // Reset form
    setCurrentEntry(null);
    setTranscription('');
    setEditText('');
    setAudioBlob(null);
    setAudioUrl(null);
    setRecordingTime(0);
  };

  const downloadAudio = (audioBlob, filename) => {
    const url = URL.createObjectURL(audioBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const deleteEntry = (entryId) => {
    setEntries(prev => prev.filter(entry => entry.id !== entryId));
  };

  return (
    <JournalContainer className="royal-card">
      <JournalHeader>
        <h3><FaEdit /> Voice Journal</h3>
        <p>Record your thoughts with voice and transcription</p>
      </JournalHeader>

      <GenderSelection>
        <label className={`gender-option ${selectedGender === 'male' ? 'selected' : ''}`}>
          <input
            type="radio"
            name="gender"
            value="male"
            checked={selectedGender === 'male'}
            onChange={(e) => setSelectedGender(e.target.value)}
          />
          <FaMars className="icon" />
          Male
        </label>
        
        <label className={`gender-option ${selectedGender === 'female' ? 'selected' : ''}`}>
          <input
            type="radio"
            name="gender"
            value="female"
            checked={selectedGender === 'female'}
            onChange={(e) => setSelectedGender(e.target.value)}
          />
          <FaVenus className="icon" />
          Female
        </label>
        
        <label className={`gender-option ${selectedGender === 'other' ? 'selected' : ''}`}>
          <input
            type="radio"
            name="gender"
            value="other"
            checked={selectedGender === 'other'}
            onChange={(e) => setSelectedGender(e.target.value)}
          />
          <FaUser className="icon" />
          Other
        </label>
      </GenderSelection>

      <RecordingControls>
        <RecordButton
          $isRecording={isRecording}
          onClick={isRecording ? stopRecording : startRecording}
        >
          {isRecording ? <FaStop /> : <FaMicrophone />}
        </RecordButton>
        
        {audioBlob && (
          <>
            <ControlButton onClick={() => downloadAudio(audioBlob, `journal-${Date.now()}.wav`)}>
              <FaDownload /> Download
            </ControlButton>
            <ControlButton onClick={() => { setAudioBlob(null); setAudioUrl(null); setTranscription(''); setEditText(''); }}>
              <FaTrash /> Clear
            </ControlButton>
          </>
        )}
      </RecordingControls>

      <RecordingStatus $isRecording={isRecording}>
        <div className="status-text">
          {isRecording ? 'Recording...' : audioBlob ? 'Recording Complete' : 'Ready to Record'}
        </div>
        <div className="timer">{formatTime(recordingTime)}</div>
      </RecordingStatus>

      {audioUrl && (
        <AudioPlayer>
          <div className="audio-info">
            <div className="audio-title">
              <FaFileAudio /> Voice Recording
            </div>
            <div className="audio-duration">{formatTime(recordingTime)}</div>
          </div>
          <audio controls src={audioUrl} />
        </AudioPlayer>
      )}

      {(transcription || isTranscribing) && (
        <EntryEditor>
          <div className="entry-header">
            <div className="timestamp">
              <FaCalendarAlt /> {getCurrentTimestamp().date} <FaClock /> {getCurrentTimestamp().time}
            </div>
            {isTranscribing && (
              <div style={{ color: 'var(--royal-blue-light)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaSpinner style={{ animation: 'spin 1s linear infinite' }} />
                Transcribing...
              </div>
            )}
          </div>
          
          <div className="entry-content">
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              placeholder="Edit your journal entry here..."
              disabled={isTranscribing}
            />
          </div>
          
          <div className="entry-actions">
            <ControlButton 
              onClick={saveEntry}
              disabled={!editText.trim() || isTranscribing}
              className="royal-button-gold"
            >
              <FaSave /> Save Entry
            </ControlButton>
          </div>
        </EntryEditor>
      )}

      <JournalEntries>
        <h4 style={{ color: 'var(--royal-blue-light)', marginBottom: '1rem' }}>
          Journal Entries ({entries.length})
        </h4>
        
        {entries.map((entry) => (
          <JournalEntry key={entry.id}>
            <div className="entry-timestamp">
              {entry.timestamp.date} at {entry.timestamp.time}
            </div>
            <div className="entry-text">{entry.text}</div>
            
            {entry.audioUrl && (
              <AudioPlayer>
                <div className="audio-controls">
                  <audio controls src={entry.audioUrl} style={{ width: '100%', height: '40px' }} />
                </div>
              </AudioPlayer>
            )}
            
            <div className="entry-meta">
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                Created: {new Date(entry.created).toLocaleString()}
              </div>
              <div className="entry-actions">
                {entry.audioBlob && (
                  <ControlButton 
                    onClick={() => downloadAudio(entry.audioBlob, `journal-${entry.timestamp.date}-${entry.id}.wav`)}
                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                  >
                    <FaDownload />
                  </ControlButton>
                )}
                <ControlButton 
                  onClick={() => deleteEntry(entry.id)}
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: '#dc2626' }}
                >
                  <FaTrash />
                </ControlButton>
              </div>
            </div>
          </JournalEntry>
        ))}
        
        {entries.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            color: 'rgba(255,255,255,0.6)', 
            padding: '2rem',
            fontStyle: 'italic' 
          }}>
            No journal entries yet. Record your first voice note!
          </div>
        )}
      </JournalEntries>
    </JournalContainer>
  );
};

export default VoiceJournal;