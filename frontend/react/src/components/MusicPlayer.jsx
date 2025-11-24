import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaPlay, FaPause, FaForward, FaBackward, FaVolumeUp, FaRandom, FaRedo, FaMusic, FaBroadcastTower, FaShieldAlt } from 'react-icons/fa';
import transmissionApi from '../api/transmissionApi';

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(138, 43, 226, 0.5); }
  50% { box-shadow: 0 0 40px rgba(138, 43, 226, 0.9); }
`;

const PlayerContainer = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(138, 43, 226, 0.5);
  border-radius: 16px;
  padding: 2rem;
  animation: ${glow} 3s ease-in-out infinite;
`;

const NowPlaying = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const AlbumArt = styled.div`
  width: 200px;
  height: 200px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(135deg, #8a2be2, #9370db);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: rgba(255, 255, 255, 0.9);
  box-shadow: 0 10px 30px rgba(138, 43, 226, 0.4);
`;

const TrackInfo = styled.div`
  margin-bottom: 1rem;
`;

const TrackTitle = styled.h2`
  font-size: 1.8rem;
  color: #fff;
  margin: 0 0 0.5rem 0;
  font-weight: 700;
`;

const TrackArtist = styled.div`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.7);
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  margin: 1.5rem 0;
  cursor: pointer;
  position: relative;
  overflow: hidden;
`;

const Progress = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #8a2be2, #9370db);
  border-radius: 3px;
  width: ${props => props.percent}%;
  transition: width 0.1s linear;
`;

const TimeDisplay = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 1.5rem;
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const ControlButton = styled.button`
  background: ${props => props.primary ? 'linear-gradient(135deg, #8a2be2, #9370db)' : 'rgba(138, 43, 226, 0.2)'};
  border: 2px solid rgba(138, 43, 226, 0.5);
  color: #fff;
  width: ${props => props.primary ? '60px' : '45px'};
  height: ${props => props.primary ? '60px' : '45px'};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: ${props => props.primary ? '1.5rem' : '1.2rem'};
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 5px 20px rgba(138, 43, 226, 0.6);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const VolumeControl = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const VolumeSlider = styled.input`
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.2);
  outline: none;
  -webkit-appearance: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #8a2be2;
    cursor: pointer;
    box-shadow: 0 0 10px rgba(138, 43, 226, 0.8);
  }

  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #8a2be2;
    cursor: pointer;
    box-shadow: 0 0 10px rgba(138, 43, 226, 0.8);
  }
`;

const Playlist = styled.div`
  max-height: 400px;
  overflow-y: auto;
  border-top: 1px solid rgba(138, 43, 226, 0.3);
  padding-top: 1rem;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #8a2be2;
    border-radius: 4px;
  }
`;

const PlaylistItem = styled.div`
  padding: 1rem;
  margin-bottom: 0.5rem;
  background: ${props => props.active ? 'rgba(138, 43, 226, 0.3)' : 'rgba(0, 0, 0, 0.2)'};
  border: 1px solid ${props => props.active ? 'rgba(138, 43, 226, 0.6)' : 'rgba(138, 43, 226, 0.2)'};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 1rem;

  &:hover {
    background: rgba(138, 43, 226, 0.2);
    border-color: rgba(138, 43, 226, 0.5);
    transform: translateX(5px);
  }
`;

const TrackNumber = styled.div`
  font-size: 1.2rem;
  color: rgba(138, 43, 226, 0.8);
  font-weight: 700;
  min-width: 30px;
`;

const TrackDetails = styled.div`
  flex: 1;
`;

const PlaylistTrackTitle = styled.div`
  color: #fff;
  font-weight: 600;
  margin-bottom: 0.2rem;
`;

const PlaylistTrackArtist = styled.div`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
`;

const TrackDuration = styled.div`
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.9rem;
`;

const CountermeasureBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.6rem;
  background: rgba(255, 0, 0, 0.2);
  border: 1px solid rgba(255, 0, 0, 0.5);
  border-radius: 12px;
  color: #ff6666;
  font-size: 0.75rem;
  font-weight: 600;
  margin-left: 0.5rem;
`;

const BroadcastButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #ff0000, #ff6600);
  border: 2px solid rgba(255, 0, 0, 0.5);
  border-radius: 10px;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  margin: 1rem 0;
  width: 100%;
  justify-content: center;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(255, 0, 0, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const BroadcastStatus = styled.div`
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(138, 43, 226, 0.3);
  border-radius: 8px;
  margin-bottom: 1rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
`;

// Curated playlist - broadcasts to detected dazzler/sound cannon locations
const PLAYLIST = [
  { id: 1, title: 'Y.A.S', artist: 'Todrick Hall', duration: '8:14', url: null, countermeasure: true },
  { id: 2, title: 'Her', artist: 'Paris Hilton ft. Megan Thee Stallion', duration: '3:28', url: null, countermeasure: true },
  { id: 3, title: 'Been Like This', artist: 'Meghan Trainor', duration: '2:47', url: null, countermeasure: true },
  { id: 4, title: 'Look What You Made Me Do', artist: 'Taylor Swift', duration: '3:31', url: null, countermeasure: true },
  { id: 5, title: 'Sentinel Protocol', artist: 'Cyber Defense Orchestra', duration: '4:32', url: null },
  { id: 6, title: 'Quantum Encryption', artist: 'Digital Fortress', duration: '5:18', url: null },
  { id: 7, title: 'Neural Network Dreams', artist: 'AI Collective', duration: '3:47', url: null },
  { id: 8, title: 'Firewall Breach', artist: 'The Hackers', duration: '4:15', url: null },
  { id: 9, title: 'Zero Day Exploit', artist: 'Black Hat Symphony', duration: '5:03', url: null },
  { id: 10, title: 'Cryptographic Keys', artist: 'Encryption Elite', duration: '4:28', url: null },
  { id: 11, title: 'Packet Storm', artist: 'Network Warriors', duration: '3:52', url: null },
  { id: 12, title: 'Machine Learning Anthem', artist: 'Deep Mind', duration: '5:44', url: null },
  { id: 13, title: 'Cyber Warfare', artist: 'Digital Soldiers', duration: '4:09', url: null },
  { id: 14, title: 'Blockchain Revolution', artist: 'Decentralized', duration: '4:55', url: null },
  { id: 15, title: 'Purple Team Tactics', artist: 'Security Operations', duration: '3:38', url: null },
  { id: 16, title: 'Intrusion Detection', artist: 'SOC Team', duration: '4:21', url: null },
  { id: 17, title: 'Ransomware Defense', artist: 'Incident Response', duration: '5:12', url: null },
  { id: 18, title: 'Threat Intelligence', artist: 'Cyber Analysts', duration: '4:47', url: null },
  { id: 19, title: 'Zero Trust Architecture', artist: 'Security Framework', duration: '3:29', url: null },
];

const MusicPlayer = ({ detectedThreats = [] }) => {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [broadcasting, setBroadcasting] = useState(false);
  const [broadcastResult, setBroadcastResult] = useState(null);
  
  const audioRef = useRef(null);

  const track = PLAYLIST[currentTrack];
  
  // Count dazzlers and sound cannons
  // Filter for dazzler and sound cannon threats (matching actual backend types)
  const threatCount = detectedThreats.filter(t => {
    const type = t.type?.toUpperCase() || '';
    return type.includes('DAZZLER') || 
           type.includes('SOUND_CANNON') || 
           type.includes('ACOUSTIC') ||
           type.includes('LASER_CANNON') ||
           type.includes('OPTICAL');
  }).length;

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    if (shuffle) {
      const randomIndex = Math.floor(Math.random() * PLAYLIST.length);
      setCurrentTrack(randomIndex);
    } else {
      setCurrentTrack((prev) => (prev + 1) % PLAYLIST.length);
    }
    setCurrentTime(0);
  };

  const previousTrack = () => {
    if (currentTime > 3) {
      setCurrentTime(0);
    } else {
      setCurrentTrack((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
      setCurrentTime(0);
    }
  };

  const handleProgressClick = (e) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    setCurrentTime(percent * duration);
  };

  const selectTrack = (index) => {
    setCurrentTrack(index);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const broadcastToThreats = async () => {
    setBroadcasting(true);
    setBroadcastResult(null);
    
    try {
      const message = `🎵 DEFENSIVE COUNTERMEASURE: Broadcasting "${track.title}" by ${track.artist} via wireless waves to all detected dazzler/sound cannon locations`;
      
      const result = await transmissionApi.sendIntercomBroadcast({
        message: message,
        priority: 'CRITICAL',
        override_all: true,
        audio_payload: {
          track: track.title,
          artist: track.artist,
          duration: track.duration
        }
      });
      
      setBroadcastResult({ 
        success: true, 
        message: `Successfully broadcast to ${result.devices_reached || threatCount} threat locations`,
        data: result
      });
    } catch (error) {
      setBroadcastResult({ 
        success: false, 
        message: `Broadcast failed: ${error.message}` 
      });
    } finally {
      setBroadcasting(false);
    }
  };

  // Simulate audio playback
  useEffect(() => {
    let interval;
    if (isPlaying) {
      // Parse duration from track
      const [mins, secs] = track.duration.split(':').map(Number);
      const totalSeconds = mins * 60 + secs;
      setDuration(totalSeconds);

      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalSeconds - 0.1) {
            if (repeat) {
              return 0;
            } else {
              nextTrack();
              return 0;
            }
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, repeat]);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <PlayerContainer>
      {threatCount > 0 && (
        <BroadcastStatus>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <FaShieldAlt style={{ color: '#ff6600' }} />
            <strong style={{ color: '#ff6600' }}>DEFENSIVE COUNTERMEASURE AVAILABLE</strong>
          </div>
          <div>
            {threatCount} dazzler/sound cannon threat{threatCount !== 1 ? 's' : ''} detected. 
            Broadcast music via wireless waves to neutralize threat sources.
          </div>
        </BroadcastStatus>
      )}

      {broadcastResult && (
        <BroadcastStatus style={{ 
          borderColor: broadcastResult.success ? 'rgba(0, 255, 0, 0.5)' : 'rgba(255, 0, 0, 0.5)',
          background: broadcastResult.success ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)'
        }}>
          <strong style={{ color: broadcastResult.success ? '#00ff00' : '#ff0000' }}>
            {broadcastResult.success ? '✓ BROADCAST SUCCESSFUL' : '✗ BROADCAST FAILED'}
          </strong>
          <div>{broadcastResult.message}</div>
        </BroadcastStatus>
      )}

      <NowPlaying>
        <AlbumArt>
          <FaMusic />
        </AlbumArt>
        <TrackInfo>
          <TrackTitle>
            {track.title}
            {track.countermeasure && (
              <CountermeasureBadge>
                <FaBroadcastTower size={10} />
                COUNTERMEASURE
              </CountermeasureBadge>
            )}
          </TrackTitle>
          <TrackArtist>{track.artist}</TrackArtist>
        </TrackInfo>
      </NowPlaying>

      <ProgressBar onClick={handleProgressClick}>
        <Progress percent={progress} />
      </ProgressBar>

      <TimeDisplay>
        <span>{formatTime(currentTime)}</span>
        <span>{track.duration}</span>
      </TimeDisplay>

      <Controls>
        <ControlButton onClick={() => setShuffle(!shuffle)} title="Shuffle">
          <FaRandom style={{ opacity: shuffle ? 1 : 0.5 }} />
        </ControlButton>
        <ControlButton onClick={previousTrack}>
          <FaBackward />
        </ControlButton>
        <ControlButton primary onClick={togglePlayPause}>
          {isPlaying ? <FaPause /> : <FaPlay style={{ marginLeft: '3px' }} />}
        </ControlButton>
        <ControlButton onClick={nextTrack}>
          <FaForward />
        </ControlButton>
        <ControlButton onClick={() => setRepeat(!repeat)} title="Repeat">
          <FaRedo style={{ opacity: repeat ? 1 : 0.5 }} />
        </ControlButton>
      </Controls>

      <VolumeControl>
        <FaVolumeUp style={{ color: '#8a2be2' }} />
        <VolumeSlider
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
        />
        <span style={{ color: 'rgba(255, 255, 255, 0.7)', minWidth: '40px' }}>{volume}%</span>
      </VolumeControl>

      {threatCount > 0 && track.countermeasure && (
        <BroadcastButton onClick={broadcastToThreats} disabled={broadcasting}>
          <FaBroadcastTower />
          {broadcasting ? 'Broadcasting...' : `Broadcast to ${threatCount} Threat Location${threatCount !== 1 ? 's' : ''}`}
        </BroadcastButton>
      )}

      <Playlist>
        {PLAYLIST.map((item, index) => (
          <PlaylistItem
            key={item.id}
            active={index === currentTrack}
            onClick={() => selectTrack(index)}
          >
            <TrackNumber>{index + 1}</TrackNumber>
            <TrackDetails>
              <PlaylistTrackTitle>
                {item.title}
                {item.countermeasure && (
                  <CountermeasureBadge style={{ marginLeft: '0.5rem', fontSize: '0.7rem' }}>
                    <FaBroadcastTower size={8} />
                    COUNTERMEASURE
                  </CountermeasureBadge>
                )}
              </PlaylistTrackTitle>
              <PlaylistTrackArtist>{item.artist}</PlaylistTrackArtist>
            </TrackDetails>
            <TrackDuration>{item.duration}</TrackDuration>
          </PlaylistItem>
        ))}
      </Playlist>
    </PlayerContainer>
  );
};

export default MusicPlayer;
