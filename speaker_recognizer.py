import numpy as np
import librosa
import logging
from scipy.spatial.distance import cosine
from pydub import AudioSegment
import os
import tempfile
import json
import hashlib
import database
from voice_detector import VoiceDetector

# Configure logging
logger = logging.getLogger(__name__)

class SpeakerRecognizer:
    """Class for speaker recognition and identification."""
    
    def __init__(self):
        """Initialize speaker recognizer with default settings."""
        self.speaker_profiles = {}
        self.feature_extractors = {
            'mfcc': self._extract_mfcc_features,
            'melspectrogram': self._extract_melspectrogram_features,
            'chroma': self._extract_chroma_features
        }
        self.similarity_threshold = 0.75  # Threshold for speaker matching
        
        # Load any existing speaker profiles
        self._load_speaker_profiles()
        logger.info(f"Loaded {len(self.speaker_profiles)} speaker profiles")
    
    def _load_speaker_profiles(self):
        """Load speaker profiles from database."""
        try:
            speakers = database.get_all_speakers()
            
            for speaker in speakers:
                # If profile_data is stored as a string, parse it
                if isinstance(speaker['profile_data'], str):
                    profile_data = json.loads(speaker['profile_data'])
                else:
                    profile_data = speaker['profile_data']
                
                self.speaker_profiles[speaker['id']] = {
                    'name': speaker['name'],
                    'features': profile_data['features'],
                    'feature_type': profile_data.get('feature_type', 'mfcc')
                }
        except Exception as e:
            logger.error(f"Error loading speaker profiles: {str(e)}")
    
    def create_speaker_profile(self, audio, sr, name, description=None, feature_type='mfcc', reference_file_id=None):
        """
        Create a new speaker profile from audio sample.
        
        Parameters:
        -----------
        audio : numpy.ndarray or str
            Audio signal containing speaker's voice, or path to audio file
        sr : int
            Sample rate (only needed if audio is a numpy array)
        name : str
            Name of the speaker
        description : str
            Optional description
        feature_type : str
            Type of features to extract (mfcc, melspectrogram, chroma)
        reference_file_id : int
            Optional ID of an audio file in the database
            
        Returns:
        --------
        int
            Speaker profile ID
        """
        try:
            # If audio is a path, load it
            if isinstance(audio, str):
                y, sr = librosa.load(audio, sr=None)
                audio = y
            
            # Extract voice segments
            voice_detector = VoiceDetector(model_type='advanced')
            voice_mask = voice_detector.detect_voice(audio, sr, threshold=0.6)
            
            # Extract features from voice segments
            extractor = self.feature_extractors.get(feature_type, self._extract_mfcc_features)
            features = extractor(audio, sr, voice_mask)
            
            # Create profile
            profile_data = {
                'features': features.tolist() if isinstance(features, np.ndarray) else features,
                'feature_type': feature_type,
                'created_at': str(np.datetime64('now'))
            }
            
            # Save to database
            speaker_id = database.save_speaker(
                name=name,
                profile_data=json.dumps(profile_data),
                description=description,
                reference_file_id=reference_file_id
            )
            
            # Add to local cache
            self.speaker_profiles[speaker_id] = {
                'name': name,
                'features': features,
                'feature_type': feature_type
            }
            
            return speaker_id
                
        except Exception as e:
            logger.error(f"Error creating speaker profile: {str(e)}")
            raise
    
    def identify_speaker(self, audio, sr, threshold=None):
        """
        Identify the speaker in an audio sample by comparing with known profiles.
        
        Parameters:
        -----------
        audio : numpy.ndarray or str
            Audio signal to identify speaker in, or path to audio file
        sr : int
            Sample rate (only needed if audio is a numpy array)
        threshold : float
            Optional custom similarity threshold
            
        Returns:
        --------
        dict
            Identified speaker info with confidence score, or None if no match
        """
        threshold = threshold or self.similarity_threshold
        
        try:
            # If audio is a path, load it
            if isinstance(audio, str):
                y, sr = librosa.load(audio, sr=None)
                audio = y
            
            # Extract voice segments
            voice_detector = VoiceDetector(model_type='advanced')
            voice_mask = voice_detector.detect_voice(audio, sr, threshold=0.6)
            
            # If no voice detected, return None
            if not np.any(voice_mask):
                return None
            
            # Match against each profile
            best_match = None
            best_score = 0
            
            for speaker_id, profile in self.speaker_profiles.items():
                # Extract features using same method as profile
                feature_type = profile.get('feature_type', 'mfcc')
                extractor = self.feature_extractors.get(feature_type, self._extract_mfcc_features)
                features = extractor(audio, sr, voice_mask)
                
                # Calculate similarity
                profile_features = np.array(profile['features']) if not isinstance(profile['features'], np.ndarray) else profile['features']
                similarity = self._calculate_similarity(features, profile_features)
                
                if similarity > best_score:
                    best_score = similarity
                    best_match = speaker_id
            
            # Check if best match exceeds threshold
            if best_match is not None and best_score >= threshold:
                return {
                    'id': best_match,
                    'name': self.speaker_profiles[best_match]['name'],
                    'confidence': float(best_score)
                }
            else:
                return None
                
        except Exception as e:
            logger.error(f"Error identifying speaker: {str(e)}")
            return None
    
    def analyze_speakers_in_segments(self, audio, sr, min_segment_duration=1.0):
        """
        Analyze audio to find and identify different speakers in segments.
        
        Parameters:
        -----------
        audio : numpy.ndarray or str
            Audio signal to analyze, or path to audio file
        sr : int
            Sample rate (only needed if audio is a numpy array)
        min_segment_duration : float
            Minimum duration of voice segments to analyze (seconds)
            
        Returns:
        --------
        list
            List of detected speaker segments with timing and speaker info
        """
        try:
            # If audio is a path, load it
            if isinstance(audio, str):
                y, sr = librosa.load(audio, sr=None)
                audio = y
            
            # Extract voice segments
            voice_detector = VoiceDetector(model_type='advanced')
            voice_mask = voice_detector.detect_voice(audio, sr, threshold=0.6)
            
            # Group voice mask into continuous segments
            segments = []
            in_segment = False
            segment_start = 0
            frame_time = 512 / sr  # Time per frame
            
            for i, is_voice in enumerate(voice_mask):
                if is_voice and not in_segment:
                    # Start of new segment
                    in_segment = True
                    segment_start = i * frame_time
                elif not is_voice and in_segment:
                    # End of segment
                    in_segment = False
                    segment_end = i * frame_time
                    
                    # Only process segments above minimum duration
                    if segment_end - segment_start >= min_segment_duration:
                        segments.append({
                            'start_time': segment_start,
                            'end_time': segment_end
                        })
            
            # If still in segment at end of file
            if in_segment:
                segment_end = len(voice_mask) * frame_time
                if segment_end - segment_start >= min_segment_duration:
                    segments.append({
                        'start_time': segment_start,
                        'end_time': segment_end
                    })
            
            # Identify speaker in each segment
            for segment in segments:
                # Extract audio for this segment
                start_sample = int(segment['start_time'] * sr)
                end_sample = min(int(segment['end_time'] * sr), len(audio))
                segment_audio = audio[start_sample:end_sample]
                
                # Identify speaker
                speaker_info = self.identify_speaker(segment_audio, sr)
                
                # Add speaker info to segment
                if speaker_info:
                    segment['speaker'] = speaker_info
                else:
                    segment['speaker'] = {'id': None, 'name': 'Unknown', 'confidence': 0.0}
            
            return segments
            
        except Exception as e:
            logger.error(f"Error analyzing speakers in segments: {str(e)}")
            return []
    
    def segment_audio_by_speakers(self, audio_path, voice_segments, threshold=0.7):
        """
        Segment audio by different speakers using existing voice segments.
        
        Parameters:
        -----------
        audio_path : str
            Path to the audio file
        voice_segments : list
            List of voice segments (each with start_time and end_time)
        threshold : float
            Similarity threshold for speaker identification
            
        Returns:
        --------
        list
            List of segments with speaker information
        """
        try:
            # Load audio (used for feature extraction)
            y, sr = librosa.load(audio_path, sr=None)
            
            # Process each voice segment
            for segment in voice_segments:
                start_time = segment.get('start_time', 0)
                end_time = segment.get('end_time', 0)
                
                # Skip invalid segments
                if end_time <= start_time:
                    continue
                
                # Extract segment audio
                start_sample = int(start_time * sr)
                end_sample = min(int(end_time * sr), len(y))
                segment_audio = y[start_sample:end_sample]
                
                # Identify speaker
                speaker_info = self.identify_speaker(segment_audio, sr, threshold)
                
                # Add speaker information to segment
                if speaker_info:
                    segment['speaker_id'] = speaker_info['id']
                    segment['speaker_name'] = speaker_info['name']
                    segment['confidence'] = speaker_info['confidence']
                else:
                    segment['speaker_id'] = None
                    segment['speaker_name'] = "Unknown"
                    segment['confidence'] = 0.0
            
            return voice_segments
            
        except Exception as e:
            logger.error(f"Error segmenting audio by speakers: {str(e)}")
            return voice_segments
    
    def save_speaker_segments(self, file_id, segments, analyze_emotion=True, audio_path=None):
        """
        Save speaker segments to the database, optionally with emotion analysis.
        
        Args:
            file_id: ID of the audio file
            segments: List of segments with speaker information
            analyze_emotion: Whether to analyze emotions in segments
            audio_path: Path to the audio file (required if analyze_emotion is True)
            
        Returns:
            List of saved segment IDs
        """
        segment_ids = []
        
        for segment in segments:
            start_time = segment.get('start_time', 0)
            end_time = segment.get('end_time', 0)
            speaker_id = segment.get('speaker_id')
            confidence = segment.get('confidence', 0.0)
            
            # If analyze_emotion is True and audio_path is provided
            emotion = None
            emotion_confidence = 0.0
            
            if analyze_emotion and audio_path:
                try:
                    # Load audio segment
                    y, sr = librosa.load(audio_path, sr=None)
                    start_sample = int(start_time * sr)
                    end_sample = min(int(end_time * sr), len(y))
                    segment_audio = y[start_sample:end_sample]
                    
                    # Detect emotion
                    emotion_result = self.detect_emotion(segment_audio, sr)
                    emotion = emotion_result['emotion']
                    emotion_confidence = emotion_result['confidence']
                except Exception as e:
                    logger.error(f"Error analyzing emotion: {str(e)}")
            
            try:
                # Save to database
                segment_id = database.save_speaker_segment(
                    file_id=file_id,
                    start_time=start_time,
                    end_time=end_time,
                    speaker_id=speaker_id,
                    confidence=confidence,
                    emotion=emotion,
                    emotion_confidence=emotion_confidence
                )
                
                segment_ids.append(segment_id)
                
            except Exception as e:
                logger.error(f"Error saving speaker segment: {str(e)}")
        
        return segment_ids
    
    def _extract_mfcc_features(self, audio, sr, voice_mask=None):
        """Extract MFCC features from voice segments."""
        try:
            if voice_mask is not None:
                # Extract voice-only audio
                frame_length = 512
                hop_length = 512
                voice_audio = []
                
                for i, is_voice in enumerate(voice_mask):
                    if is_voice:
                        start = i * hop_length
                        end = start + frame_length
                        if end < len(audio):
                            voice_audio.extend(audio[start:end])
                
                # If we extracted any voice audio
                if len(voice_audio) > 0:
                    voice_audio = np.array(voice_audio)
                else:
                    # Use original audio if no voice detected
                    voice_audio = audio
            else:
                voice_audio = audio
            
            # Extract MFCCs
            mfccs = librosa.feature.mfcc(y=voice_audio, sr=sr, n_mfcc=13)
            
            # Take the mean across time to get a fixed-size feature vector
            mfcc_means = np.mean(mfccs, axis=1)
            return mfcc_means
            
        except Exception as e:
            logger.error(f"Error extracting MFCC features: {str(e)}")
            # Return a zero vector as fallback
            return np.zeros(13)
    
    def _extract_melspectrogram_features(self, audio, sr, voice_mask=None):
        """Extract Mel spectrogram features from voice segments."""
        try:
            if voice_mask is not None:
                # Extract voice-only audio (same as MFCC function)
                frame_length = 512
                hop_length = 512
                voice_audio = []
                
                for i, is_voice in enumerate(voice_mask):
                    if is_voice:
                        start = i * hop_length
                        end = start + frame_length
                        if end < len(audio):
                            voice_audio.extend(audio[start:end])
                
                # If we extracted any voice audio
                if len(voice_audio) > 0:
                    voice_audio = np.array(voice_audio)
                else:
                    # Use original audio if no voice detected
                    voice_audio = audio
            else:
                voice_audio = audio
            
            # Extract Mel spectrogram
            melspec = librosa.feature.melspectrogram(y=voice_audio, sr=sr, n_mels=40)
            
            # Convert to log scale
            log_melspec = librosa.power_to_db(melspec, ref=np.max)
            
            # Take the mean across time for a fixed-size feature vector
            melspec_means = np.mean(log_melspec, axis=1)
            return melspec_means
            
        except Exception as e:
            logger.error(f"Error extracting Mel spectrogram features: {str(e)}")
            # Return a zero vector as fallback
            return np.zeros(40)
    
    def _extract_chroma_features(self, audio, sr, voice_mask=None):
        """Extract chroma features from voice segments."""
        try:
            if voice_mask is not None:
                # Extract voice-only audio (same as previous functions)
                frame_length = 512
                hop_length = 512
                voice_audio = []
                
                for i, is_voice in enumerate(voice_mask):
                    if is_voice:
                        start = i * hop_length
                        end = start + frame_length
                        if end < len(audio):
                            voice_audio.extend(audio[start:end])
                
                # If we extracted any voice audio
                if len(voice_audio) > 0:
                    voice_audio = np.array(voice_audio)
                else:
                    # Use original audio if no voice detected
                    voice_audio = audio
            else:
                voice_audio = audio
            
            # Extract chroma features
            chroma = librosa.feature.chroma_cqt(y=voice_audio, sr=sr)
            
            # Take the mean across time for a fixed-size feature vector
            chroma_means = np.mean(chroma, axis=1)
            return chroma_means
            
        except Exception as e:
            logger.error(f"Error extracting chroma features: {str(e)}")
            # Return a zero vector as fallback
            return np.zeros(12)
    
    def _calculate_similarity(self, features1, features2):
        """Calculate similarity between two feature vectors."""
        try:
            # Ensure arrays are numpy arrays
            features1 = np.array(features1)
            features2 = np.array(features2)
            
            # Ensure feature vectors are same length
            min_length = min(len(features1), len(features2))
            features1 = features1[:min_length]
            features2 = features2[:min_length]
            
            # Calculate cosine similarity (1 - cosine distance)
            similarity = 1 - cosine(features1, features2)
            
            # Handle NaN values
            if np.isnan(similarity):
                return 0.0
                
            return similarity
            
        except Exception as e:
            logger.error(f"Error calculating similarity: {str(e)}")
            return 0.0
    
    def detect_emotion(self, audio, sr):
        """
        Detect emotional content in speech.
        
        Parameters:
        -----------
        audio : numpy.ndarray
            Audio signal to analyze
        sr : int
            Sample rate
            
        Returns:
        --------
        dict
            Detected emotion with confidence score
        """
        try:
            # Extract features for emotion detection
            # In a production system, this would use a trained model
            
            # Extract MFCCs with more coefficients for emotion
            mfccs = librosa.feature.mfcc(y=audio, sr=sr, n_mfcc=20)
            
            # Calculate statistics
            mfcc_means = np.mean(mfccs, axis=1)
            mfcc_stds = np.std(mfccs, axis=1)
            
            # Extract additional features for emotion
            spectral_contrast = librosa.feature.spectral_contrast(y=audio, sr=sr)
            contrast_means = np.mean(spectral_contrast, axis=1)
            
            tempo, _ = librosa.beat.beat_track(y=audio, sr=sr)
            
            # Simple rule-based emotion detection for demo purposes
            # In production, this would use a trained classifier
            
            # Calculate energy (as proxy for intensity)
            energy = np.mean(np.abs(audio)**2)
            energy_normalized = energy / np.max(energy) if np.max(energy) > 0 else 0
            
            # Calculate spectral centroid (brightness of sound)
            centroid = np.mean(librosa.feature.spectral_centroid(y=audio, sr=sr))
            centroid_normalized = centroid / 10000  # Rough normalization
            
            # Determine emotion based on features
            emotions = {
                'neutral': 0.2,  # Default
                'happy': 0.0,
                'sad': 0.0,
                'angry': 0.0,
                'fearful': 0.0
            }
            
            # Simple rules for demo
            if energy_normalized > 0.7 and tempo > 120:
                emotions['happy'] += 0.6
                emotions['angry'] += 0.4
            
            if energy_normalized > 0.8 and centroid_normalized > 0.7:
                emotions['angry'] += 0.7
            
            if energy_normalized < 0.4 and tempo < 90:
                emotions['sad'] += 0.6
                emotions['fearful'] += 0.3
            
            if energy_normalized < 0.3:
                emotions['sad'] += 0.5
            
            if 0.4 <= energy_normalized <= 0.6 and 90 <= tempo <= 110:
                emotions['neutral'] += 0.6
            
            # Determine most likely emotion
            top_emotion = max(emotions.items(), key=lambda x: x[1])
            
            return {
                'emotion': top_emotion[0],
                'confidence': min(top_emotion[1], 1.0),  # Cap at 1.0
                'all_emotions': emotions
            }
            
        except Exception as e:
            logger.error(f"Error detecting emotion: {str(e)}")
            return {
                'emotion': 'neutral',
                'confidence': 0.2,
                'all_emotions': {'neutral': 0.2}
            }