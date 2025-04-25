import numpy as np
import librosa
import json
import os
from scipy.spatial.distance import cosine
from pydub import AudioSegment
import database
import json
from pathlib import Path

class VoiceRecognition:
    def __init__(self):
        """Initialize the voice recognition system."""
        # Directory to store temporary files
        self.temp_dir = Path("temp")
        os.makedirs(self.temp_dir, exist_ok=True)
        
        # Load existing speaker profiles
        self.speakers = {}
        self.load_speakers()
        
    def load_speakers(self):
        """Load all speaker profiles from the database."""
        try:
            all_speakers = database.get_all_speakers()
            self.speakers = {speaker['id']: speaker for speaker in all_speakers}
            print(f"Loaded {len(self.speakers)} speaker profiles")
        except Exception as e:
            print(f"Error loading speaker profiles: {str(e)}")
            self.speakers = {}
    
    def extract_voice_features(self, audio_path, start_time=None, end_time=None):
        """
        Extract voice features from an audio file or segment.
        
        Args:
            audio_path: Path to the audio file
            start_time: Start time in seconds (optional)
            end_time: End time in seconds (optional)
            
        Returns:
            Dictionary of voice features
        """
        try:
            # If segment times are provided, extract that segment
            if start_time is not None and end_time is not None:
                # Load the full audio file
                audio = AudioSegment.from_file(audio_path)
                
                # Convert start and end times from seconds to milliseconds
                start_ms = int(start_time * 1000)
                end_ms = int(end_time * 1000)
                
                # Extract the segment
                segment = audio[start_ms:end_ms]
                
                # Save segment to a temporary file
                temp_path = self.temp_dir / f"temp_segment_{start_time}_{end_time}.wav"
                segment.export(temp_path, format="wav")
                
                # Use the temporary file for feature extraction
                y, sr = librosa.load(temp_path, sr=None)
                
                # Clean up
                if os.path.exists(temp_path):
                    os.remove(temp_path)
            else:
                # Load the full audio file
                y, sr = librosa.load(audio_path, sr=None)
            
            # Extract MFCC features
            mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=40)
            mfcc_mean = np.mean(mfccs, axis=1).tolist()
            
            # Extract spectral features
            spectral_centroid = np.mean(librosa.feature.spectral_centroid(y=y, sr=sr)).item()
            spectral_bandwidth = np.mean(librosa.feature.spectral_bandwidth(y=y, sr=sr)).item()
            spectral_rolloff = np.mean(librosa.feature.spectral_rolloff(y=y, sr=sr)).item()
            
            # Extract pitch features
            pitches, magnitudes = librosa.core.piptrack(y=y, sr=sr)
            pitch_mean = np.mean(pitches[magnitudes > 0]).item() if np.any(magnitudes > 0) else 0
            
            # Combine all features
            features = {
                "mfcc": mfcc_mean,
                "spectral_centroid": spectral_centroid,
                "spectral_bandwidth": spectral_bandwidth,
                "spectral_rolloff": spectral_rolloff,
                "pitch_mean": pitch_mean
            }
            
            return features
            
        except Exception as e:
            print(f"Error extracting voice features: {str(e)}")
            return None
    
    def create_speaker_profile(self, name, audio_path, description=None, reference_file_id=None):
        """
        Create a new speaker profile from an audio file.
        
        Args:
            name: Name of the speaker
            audio_path: Path to the audio file containing the speaker's voice
            description: Optional description
            reference_file_id: ID of the audio file in the database
            
        Returns:
            ID of the created speaker profile
        """
        try:
            # Extract voice features
            features = self.extract_voice_features(audio_path)
            
            if features is None:
                raise ValueError("Failed to extract voice features")
            
            # Save speaker profile to database
            speaker_id = database.save_speaker(
                name=name,
                profile_data=features,
                description=description,
                reference_file_id=reference_file_id
            )
            
            # Add to local cache
            speaker = database.get_speaker_by_id(speaker_id)
            if speaker:
                self.speakers[speaker_id] = speaker
            
            return speaker_id
            
        except Exception as e:
            print(f"Error creating speaker profile: {str(e)}")
            return None
    
    def identify_speaker(self, audio_path, start_time=None, end_time=None, threshold=0.7):
        """
        Identify the speaker in an audio segment.
        
        Args:
            audio_path: Path to the audio file
            start_time: Start time in seconds (optional)
            end_time: End time in seconds (optional)
            threshold: Similarity threshold (0-1)
            
        Returns:
            Dictionary with speaker ID, name, and confidence score
        """
        try:
            # Extract voice features from the segment
            features = self.extract_voice_features(audio_path, start_time, end_time)
            
            if features is None or not self.speakers:
                return None
            
            # Compare with known speakers
            best_match = None
            highest_similarity = 0
            
            for speaker_id, speaker in self.speakers.items():
                profile_data = speaker['profile_data']
                
                # Calculate similarity score (1 - cosine distance)
                mfcc_similarity = 1 - cosine(features['mfcc'], profile_data['mfcc'])
                
                # Calculate other feature similarities
                spectral_centroid_diff = abs(features['spectral_centroid'] - profile_data['spectral_centroid'])
                spectral_bandwidth_diff = abs(features['spectral_bandwidth'] - profile_data['spectral_bandwidth'])
                spectral_rolloff_diff = abs(features['spectral_rolloff'] - profile_data['spectral_rolloff'])
                pitch_diff = abs(features['pitch_mean'] - profile_data['pitch_mean'])
                
                # Normalize differences
                max_spectral = max(features['spectral_centroid'], profile_data['spectral_centroid']) * 2
                spectral_centroid_sim = 1 - (spectral_centroid_diff / max_spectral if max_spectral > 0 else 0)
                
                max_bandwidth = max(features['spectral_bandwidth'], profile_data['spectral_bandwidth']) * 2
                spectral_bandwidth_sim = 1 - (spectral_bandwidth_diff / max_bandwidth if max_bandwidth > 0 else 0)
                
                max_rolloff = max(features['spectral_rolloff'], profile_data['spectral_rolloff']) * 2
                spectral_rolloff_sim = 1 - (spectral_rolloff_diff / max_rolloff if max_rolloff > 0 else 0)
                
                max_pitch = max(features['pitch_mean'], profile_data['pitch_mean']) * 2
                pitch_sim = 1 - (pitch_diff / max_pitch if max_pitch > 0 else 0)
                
                # Weighted average of all similarities (MFCC features are most important)
                similarity = 0.6 * mfcc_similarity + 0.1 * spectral_centroid_sim + \
                             0.1 * spectral_bandwidth_sim + 0.1 * spectral_rolloff_sim + \
                             0.1 * pitch_sim
                
                if similarity > highest_similarity:
                    highest_similarity = similarity
                    best_match = speaker_id
            
            # Return best match if above threshold
            if highest_similarity >= threshold:
                return {
                    "speaker_id": best_match,
                    "speaker_name": self.speakers[best_match]['name'],
                    "confidence": highest_similarity
                }
            else:
                return {
                    "speaker_id": None,
                    "speaker_name": "Unknown",
                    "confidence": highest_similarity
                }
                
        except Exception as e:
            print(f"Error identifying speaker: {str(e)}")
            return None
    
    def segment_audio_by_speakers(self, audio_path, voice_segments, threshold=0.7):
        """
        Segment audio by different speakers.
        
        Args:
            audio_path: Path to the audio file
            voice_segments: List of voice segments (each with start_time and end_time)
            threshold: Similarity threshold for speaker identification
            
        Returns:
            List of segments with speaker information
        """
        try:
            result_segments = []
            
            for i, segment in enumerate(voice_segments):
                start_time = segment.get('start_time', 0)
                end_time = segment.get('end_time', 0)
                
                # Skip invalid segments
                if end_time <= start_time:
                    continue
                
                # Identify speaker
                speaker_info = self.identify_speaker(audio_path, start_time, end_time, threshold)
                
                if speaker_info:
                    # Add speaker information to segment
                    segment_with_speaker = {
                        **segment,
                        "speaker_id": speaker_info["speaker_id"],
                        "speaker_name": speaker_info["speaker_name"],
                        "confidence": speaker_info["confidence"]
                    }
                    
                    result_segments.append(segment_with_speaker)
            
            return result_segments
            
        except Exception as e:
            print(f"Error segmenting audio by speakers: {str(e)}")
            return []
    
    def detect_emotion(self, audio_path, start_time=None, end_time=None):
        """
        Detect emotion in audio segment using basic audio feature analysis.
        
        Args:
            audio_path: Path to the audio file
            start_time: Start time in seconds (optional)
            end_time: End time in seconds (optional)
            
        Returns:
            Dictionary with emotion and confidence
        """
        try:
            # If segment times are provided, extract that segment
            if start_time is not None and end_time is not None:
                # Load the full audio file
                audio = AudioSegment.from_file(audio_path)
                
                # Convert start and end times from seconds to milliseconds
                start_ms = int(start_time * 1000)
                end_ms = int(end_time * 1000)
                
                # Extract the segment
                segment = audio[start_ms:end_ms]
                
                # Save segment to a temporary file
                temp_path = self.temp_dir / f"temp_emotion_{start_time}_{end_time}.wav"
                segment.export(temp_path, format="wav")
                
                # Use the temporary file for analysis
                y, sr = librosa.load(temp_path, sr=None)
                
                # Clean up
                if os.path.exists(temp_path):
                    os.remove(temp_path)
            else:
                # Load the full audio file
                y, sr = librosa.load(audio_path, sr=None)
            
            # Calculate audio features for emotion detection
            # 1. Energy/intensity (volume)
            energy = np.mean(librosa.feature.rms(y=y)[0])
            
            # 2. Tempo (speech rate)
            tempo = librosa.beat.tempo(y=y, sr=sr)[0]
            
            # 3. Pitch variation
            pitches, magnitudes = librosa.core.piptrack(y=y, sr=sr)
            pitches_valid = pitches[magnitudes > 0]
            pitch_std = np.std(pitches_valid) if len(pitches_valid) > 0 else 0
            
            # 4. Spectral features
            spectral_contrast = np.mean(librosa.feature.spectral_contrast(y=y, sr=sr))
            
            # Simple rule-based emotion detection
            emotions = {
                "angry": 0.0,
                "happy": 0.0,
                "sad": 0.0,
                "neutral": 0.0,
                "excited": 0.0,
                "stressed": 0.0
            }
            
            # Normalize values to 0-1 range using reference ranges
            # These are approximate and would need calibration with real data
            energy_norm = min(1.0, energy / 0.2)  # Assuming 0.2 is high energy
            tempo_norm = min(1.0, tempo / 180)    # Assuming 180 BPM is fast
            pitch_var_norm = min(1.0, pitch_std / 500)  # Assuming 500 Hz variation is high
            contrast_norm = min(1.0, spectral_contrast / 10)  # Assuming 10 is high contrast
            
            # Apply rule-based detection
            # Angry: high energy, medium tempo, high contrast
            emotions["angry"] = 0.4 * energy_norm + 0.3 * tempo_norm + 0.3 * contrast_norm
            
            # Happy: medium-high energy, high tempo, medium pitch variation
            emotions["happy"] = 0.3 * energy_norm + 0.4 * tempo_norm + 0.3 * pitch_var_norm
            
            # Sad: low energy, low tempo, low contrast
            emotions["sad"] = 0.4 * (1 - energy_norm) + 0.4 * (1 - tempo_norm) + 0.2 * (1 - contrast_norm)
            
            # Neutral: medium values for all
            neutral_factor = 1 - np.mean([
                abs(energy_norm - 0.5), 
                abs(tempo_norm - 0.5), 
                abs(pitch_var_norm - 0.5), 
                abs(contrast_norm - 0.5)
            ])
            emotions["neutral"] = neutral_factor
            
            # Excited: high energy, high tempo, high pitch variation
            emotions["excited"] = 0.4 * energy_norm + 0.3 * tempo_norm + 0.3 * pitch_var_norm
            
            # Stressed: high energy, high tempo, low pitch variation
            emotions["stressed"] = 0.3 * energy_norm + 0.3 * tempo_norm + 0.4 * (1 - pitch_var_norm)
            
            # Find the most likely emotion
            emotion = max(emotions.items(), key=lambda x: x[1])
            
            return {
                "emotion": emotion[0],
                "confidence": emotion[1],
                "all_emotions": emotions
            }
            
        except Exception as e:
            print(f"Error detecting emotion: {str(e)}")
            return {
                "emotion": "unknown",
                "confidence": 0.0,
                "all_emotions": {}
            }
    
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
            segment_number = segment.get('segment_number', segment.get('segment', None))
            
            # Skip invalid segments
            if end_time <= start_time:
                continue
            
            # Analyze emotion if requested
            emotion = None
            emotion_confidence = 0.0
            
            if analyze_emotion and audio_path:
                emotion_data = self.detect_emotion(audio_path, start_time, end_time)
                emotion = emotion_data.get('emotion')
                emotion_confidence = emotion_data.get('confidence', 0.0)
            
            # Save segment to database
            try:
                segment_id = database.save_speaker_segment(
                    file_id=file_id,
                    start_time=start_time,
                    end_time=end_time,
                    speaker_id=speaker_id,
                    segment_number=segment_number,
                    confidence=confidence,
                    emotion=emotion,
                    emotion_confidence=emotion_confidence
                )
                
                segment_ids.append(segment_id)
                
            except Exception as e:
                print(f"Error saving speaker segment: {str(e)}")
                continue
        
        return segment_ids

# Singleton instance
voice_recognition = VoiceRecognition()