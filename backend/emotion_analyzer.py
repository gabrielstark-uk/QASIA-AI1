"""
Emotion and Sentiment Analysis Module for Audify AI
---------------------------------------------------

This module uses AI to detect emotions and sentiment in audio recordings,
providing detailed analysis of emotional content in speech.

Features:
- Tone detection: Analyze emotional states in speech (happy, angry, stressed, etc.)
- Sentiment tracking: Generate reports showing emotion changes throughout recordings
- Emotional heatmaps: Data for visual representation of emotional intensity over time
"""

import os
import json
import time
import logging
import numpy as np
from typing import Dict, List, Tuple, Optional, Any
import librosa
from openai import OpenAI

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize OpenAI client
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)

# The newest OpenAI model is "gpt-4o" which was released May 13, 2024
# Do not change this unless explicitly requested by the user
GPT_MODEL = "gpt-4o"

class EmotionAnalyzer:
    """
    Advanced emotion and sentiment analysis for audio recordings.
    
    This class provides sophisticated emotion detection capabilities
    using a combination of acoustic feature analysis and AI-powered
    text analysis from transcriptions.
    """
    
    def __init__(self, device: str = "cpu"):
        """
        Initialize the EmotionAnalyzer.
        
        Args:
            device: Computing device to use (cpu or cuda)
        """
        self.device = device
        logger.info(f"EmotionAnalyzer initialized using device: {device}")
        
        # Emotion categories mapped to descriptions and acoustic signatures
        self.emotion_categories = {
            "happy": {
                "description": "Positive, cheerful, joyful expression",
                "acoustic_features": {
                    "pitch_mean": "high",
                    "pitch_range": "wide",
                    "tempo": "moderate to fast",
                    "energy": "high"
                }
            },
            "sad": {
                "description": "Downcast, melancholic, unhappy expression",
                "acoustic_features": {
                    "pitch_mean": "low",
                    "pitch_range": "narrow",
                    "tempo": "slow",
                    "energy": "low"
                }
            },
            "angry": {
                "description": "Irritated, enraged, hostile expression",
                "acoustic_features": {
                    "pitch_mean": "high",
                    "pitch_range": "wide",
                    "tempo": "fast",
                    "energy": "very high"
                }
            },
            "fearful": {
                "description": "Scared, afraid, anxious expression",
                "acoustic_features": {
                    "pitch_mean": "high",
                    "pitch_range": "wide",
                    "tempo": "fast",
                    "energy": "variable"
                }
            },
            "surprised": {
                "description": "Astonished, shocked, unexpected reaction",
                "acoustic_features": {
                    "pitch_mean": "very high",
                    "pitch_range": "very wide",
                    "tempo": "variable",
                    "energy": "sudden increase"
                }
            },
            "neutral": {
                "description": "Balanced, unemotional, even expression",
                "acoustic_features": {
                    "pitch_mean": "medium",
                    "pitch_range": "narrow",
                    "tempo": "moderate",
                    "energy": "medium"
                }
            },
            "stressed": {
                "description": "Tense, pressured, anxious expression",
                "acoustic_features": {
                    "pitch_mean": "high",
                    "pitch_range": "narrow",
                    "tempo": "fast",
                    "energy": "high with tension"
                }
            },
            "confident": {
                "description": "Self-assured, certain, authoritative expression",
                "acoustic_features": {
                    "pitch_mean": "medium to low",
                    "pitch_range": "moderate",
                    "tempo": "measured",
                    "energy": "steady"
                }
            }
        }
    
    def analyze_audio_emotion(self, audio: np.ndarray, sr: int, 
                             transcript: Optional[str] = None,
                             segment_duration: float = 3.0) -> Dict[str, Any]:
        """
        Analyze emotion in audio using acoustic features and optional transcript.
        
        Args:
            audio: Audio signal as numpy array
            sr: Sample rate of audio
            transcript: Optional transcript of the audio for text-based analysis
            segment_duration: Duration in seconds for each segment to analyze
            
        Returns:
            Dictionary with emotion analysis results
        """
        logger.info("Starting emotion analysis of audio")
        start_time = time.time()
        
        # Segment the audio for analysis
        segments = self._segment_audio(audio, sr, segment_duration)
        segment_count = len(segments)
        logger.info(f"Audio segmented into {segment_count} parts for analysis")
        
        # Analyze acoustic features for each segment
        acoustic_analysis = self._analyze_acoustic_features(segments, sr)
        
        # If transcript is provided, enhance analysis with text-based emotion detection
        text_analysis = None
        combined_analysis = acoustic_analysis
        
        if transcript:
            logger.info("Enhancing emotion analysis with transcript text")
            text_analysis = self._analyze_text_emotion(transcript)
            combined_analysis = self._combine_analyses(acoustic_analysis, text_analysis)
        
        # Format the final analysis results
        emotion_timeline = self._create_emotion_timeline(combined_analysis, segment_duration)
        dominant_emotions = self._identify_dominant_emotions(combined_analysis)
        
        duration = time.time() - start_time
        logger.info(f"Emotion analysis completed in {duration:.2f} seconds")
        
        return {
            "dominant_emotions": dominant_emotions,
            "emotion_timeline": emotion_timeline,
            "average_sentiment_score": self._calculate_average_sentiment(combined_analysis),
            "emotion_distribution": self._calculate_emotion_distribution(combined_analysis),
            "analysis_confidence": self._calculate_analysis_confidence(acoustic_analysis, text_analysis),
            "metadata": {
                "duration": audio.shape[0] / sr,
                "segments_analyzed": segment_count,
                "analysis_time": duration,
                "used_transcript": transcript is not None
            }
        }
    
    def _segment_audio(self, audio: np.ndarray, sr: int, 
                      segment_duration: float) -> List[np.ndarray]:
        """
        Segment audio into smaller chunks for analysis.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            segment_duration: Duration of each segment in seconds
            
        Returns:
            List of audio segments
        """
        segment_length = int(segment_duration * sr)
        segments = []
        
        for i in range(0, len(audio), segment_length):
            segment = audio[i:i + segment_length]
            if len(segment) >= segment_length // 2:  # Only include segments of reasonable length
                segments.append(segment)
        
        return segments
    
    def _analyze_acoustic_features(self, segments: List[np.ndarray], 
                                  sr: int) -> List[Dict[str, Any]]:
        """
        Extract and analyze acoustic features related to emotion from audio segments.
        
        Args:
            segments: List of audio segments
            sr: Sample rate
            
        Returns:
            List of dictionaries with acoustic analysis results for each segment
        """
        results = []
        
        for i, segment in enumerate(segments):
            # Extract features
            mfccs = librosa.feature.mfcc(y=segment, sr=sr, n_mfcc=13)
            spectral_contrast = librosa.feature.spectral_contrast(y=segment, sr=sr)
            chroma = librosa.feature.chroma_stft(y=segment, sr=sr)
            
            # Compute pitch statistics
            pitches, magnitudes = librosa.piptrack(y=segment, sr=sr)
            pitch_mean = np.mean(pitches[pitches > 0]) if np.any(pitches > 0) else 0
            pitch_std = np.std(pitches[pitches > 0]) if np.any(pitches > 0) else 0
            
            # Compute energy and tempo
            energy = np.mean(librosa.feature.rms(y=segment))
            tempo, _ = librosa.beat.beat_track(y=segment, sr=sr)
            
            # Map acoustic features to emotions using a simple rule-based approach
            # (In a real implementation, this would use a more sophisticated model)
            emotion_scores = self._map_features_to_emotions(
                pitch_mean, pitch_std, energy, tempo, 
                mfccs, spectral_contrast, chroma
            )
            
            results.append({
                "segment_index": i,
                "acoustic_features": {
                    "pitch_mean": float(pitch_mean),
                    "pitch_std": float(pitch_std),
                    "energy": float(energy),
                    "tempo": float(tempo)
                },
                "emotion_scores": emotion_scores,
                "primary_emotion": max(emotion_scores.items(), key=lambda x: x[1])[0],
                "confidence": self._calculate_feature_confidence(emotion_scores)
            })
        
        return results
    
    def _map_features_to_emotions(self, pitch_mean: float, pitch_std: float,
                                 energy: float, tempo: float,
                                 mfccs: np.ndarray, spectral_contrast: np.ndarray,
                                 chroma: np.ndarray) -> Dict[str, float]:
        """
        Map acoustic features to emotion scores.
        
        Args:
            Various acoustic features extracted from the audio
            
        Returns:
            Dictionary mapping emotion categories to scores (0-1)
        """
        # Normalize features to 0-1 range for comparison
        # These normalization values are approximations and would be tuned in a real system
        norm_pitch_mean = min(1.0, max(0.0, (pitch_mean - 100) / 300)) if pitch_mean > 0 else 0
        norm_pitch_std = min(1.0, max(0.0, pitch_std / 100)) if pitch_std > 0 else 0
        norm_energy = min(1.0, max(0.0, energy / 0.2))
        norm_tempo = min(1.0, max(0.0, (tempo - 60) / 120)) if tempo > 0 else 0
        
        # Initialize emotion scores
        emotion_scores = {emotion: 0.0 for emotion in self.emotion_categories}
        
        # Map normalized features to emotions using simplified rules
        # Happy: high pitch, wide range, moderate-high tempo, high energy
        emotion_scores["happy"] = (norm_pitch_mean * 0.3 + norm_pitch_std * 0.2 + 
                                  norm_tempo * 0.2 + norm_energy * 0.3)
        
        # Sad: low pitch, narrow range, slow tempo, low energy
        emotion_scores["sad"] = ((1 - norm_pitch_mean) * 0.3 + (1 - norm_pitch_std) * 0.2 + 
                                (1 - norm_tempo) * 0.3 + (1 - norm_energy) * 0.2)
        
        # Angry: high pitch, wide range, fast tempo, very high energy
        emotion_scores["angry"] = (norm_pitch_mean * 0.2 + norm_pitch_std * 0.2 + 
                                  norm_tempo * 0.2 + norm_energy * 0.4)
        
        # Fearful: high pitch, wide range, fast tempo, variable energy
        emotion_scores["fearful"] = (norm_pitch_mean * 0.3 + norm_pitch_std * 0.3 + 
                                    norm_tempo * 0.2 + np.abs(norm_energy - 0.5) * 0.2)
        
        # Surprised: very high pitch, very wide range, variable tempo, sudden energy
        emotion_scores["surprised"] = (norm_pitch_mean * 0.4 + norm_pitch_std * 0.4 + 
                                       np.abs(norm_tempo - 0.5) * 0.1 + norm_energy * 0.1)
        
        # Neutral: medium pitch, narrow range, moderate tempo, medium energy
        emotion_scores["neutral"] = ((1 - np.abs(norm_pitch_mean - 0.5)) * 0.3 + 
                                    (1 - norm_pitch_std) * 0.3 + 
                                    (1 - np.abs(norm_tempo - 0.5)) * 0.2 + 
                                    (1 - np.abs(norm_energy - 0.5)) * 0.2)
        
        # Stressed: high pitch, narrow range, fast tempo, high energy with tension
        emotion_scores["stressed"] = (norm_pitch_mean * 0.3 + (1 - norm_pitch_std) * 0.2 + 
                                     norm_tempo * 0.2 + norm_energy * 0.3)
        
        # Confident: medium-low pitch, moderate range, measured tempo, steady energy
        emotion_scores["confident"] = ((1 - np.abs(norm_pitch_mean - 0.4)) * 0.3 + 
                                      (1 - np.abs(norm_pitch_std - 0.5)) * 0.2 + 
                                      (1 - np.abs(norm_tempo - 0.4)) * 0.2 + 
                                      (1 - np.abs(norm_energy - 0.6)) * 0.3)
        
        return emotion_scores
    
    def _calculate_feature_confidence(self, emotion_scores: Dict[str, float]) -> float:
        """
        Calculate confidence in the acoustic feature analysis.
        
        Args:
            emotion_scores: Dictionary of emotion scores
            
        Returns:
            Confidence score (0-1)
        """
        if not emotion_scores:
            return 0.0
        
        # Sort scores in descending order
        sorted_scores = sorted(emotion_scores.values(), reverse=True)
        
        if len(sorted_scores) < 2:
            return 0.5  # Default confidence if we have only one emotion
        
        # Calculate difference between top two emotions
        # Large difference means higher confidence in the classification
        diff = sorted_scores[0] - sorted_scores[1]
        
        # Normalize confidence to 0-1 range
        confidence = min(1.0, max(0.0, diff * 2))
        
        return confidence
    
    def _analyze_text_emotion(self, transcript: str) -> Dict[str, Any]:
        """
        Analyze emotion in transcript text using OpenAI API.
        
        Args:
            transcript: Text transcript of the audio
            
        Returns:
            Dictionary with text-based emotion analysis
        """
        logger.info("Analyzing emotion in transcript using OpenAI API")
        
        try:
            # Prepare system prompt for OpenAI
            system_prompt = """
            You are an expert in emotional and sentiment analysis of speech. 
            Analyze the provided transcript for emotional content, tone, and sentiment.
            
            Provide the analysis in the following JSON format:
            {
                "primary_emotions": ["emotion1", "emotion2"],
                "emotion_scores": {
                    "happy": 0.0-1.0,
                    "sad": 0.0-1.0,
                    "angry": 0.0-1.0,
                    "fearful": 0.0-1.0,
                    "surprised": 0.0-1.0,
                    "neutral": 0.0-1.0,
                    "stressed": 0.0-1.0,
                    "confident": 0.0-1.0
                },
                "sentiment_score": -1.0 to 1.0,
                "emotional_progression": "brief description of how emotions change throughout",
                "key_emotional_indicators": ["word1", "phrase2", "tone shift3"],
                "confidence": 0.0-1.0
            }
            """
            
            # Make the API call
            response = client.chat.completions.create(
                model=GPT_MODEL,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Analyze this transcript: {transcript}"}
                ],
                response_format={"type": "json_object"}
            )
            
            # Parse the result
            result = json.loads(response.choices[0].message.content)
            logger.info("Successfully analyzed text emotion with OpenAI")
            
            return {
                "text_emotion_scores": result["emotion_scores"],
                "text_primary_emotions": result["primary_emotions"],
                "text_sentiment_score": result["sentiment_score"],
                "text_emotional_progression": result["emotional_progression"],
                "text_key_indicators": result["key_emotional_indicators"],
                "text_confidence": result["confidence"]
            }
            
        except Exception as e:
            logger.error(f"Error analyzing text emotion: {str(e)}")
            # Return empty results if analysis fails
            return {
                "text_emotion_scores": {emotion: 0.0 for emotion in self.emotion_categories},
                "text_primary_emotions": ["neutral"],
                "text_sentiment_score": 0.0,
                "text_emotional_progression": "Analysis failed",
                "text_key_indicators": [],
                "text_confidence": 0.0,
                "error": str(e)
            }
    
    def _combine_analyses(self, acoustic_analysis: List[Dict[str, Any]],
                         text_analysis: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Combine acoustic and text-based analyses for a more comprehensive result.
        
        Args:
            acoustic_analysis: Results from acoustic feature analysis
            text_analysis: Results from text-based analysis
            
        Returns:
            Combined analysis results
        """
        # If text analysis failed or is empty, return acoustic analysis
        if not text_analysis or "error" in text_analysis:
            return acoustic_analysis
        
        combined_results = []
        
        # Get text emotion scores
        text_scores = text_analysis.get("text_emotion_scores", {})
        
        # Apply text analysis to each segment, weighted by confidence
        for segment in acoustic_analysis:
            acoustic_scores = segment["emotion_scores"]
            acoustic_confidence = segment.get("confidence", 0.5)
            text_confidence = text_analysis.get("text_confidence", 0.5)
            
            # Determine relative weights (text analysis is generally weighted less for segment-level analysis)
            acoustic_weight = 0.7 * acoustic_confidence
            text_weight = 0.3 * text_confidence
            total_weight = acoustic_weight + text_weight
            
            if total_weight > 0:
                acoustic_weight /= total_weight
                text_weight /= total_weight
            else:
                acoustic_weight = 0.7
                text_weight = 0.3
            
            # Combine scores
            combined_scores = {}
            for emotion in self.emotion_categories:
                acoustic_score = acoustic_scores.get(emotion, 0.0)
                text_score = text_scores.get(emotion, 0.0)
                combined_scores[emotion] = (acoustic_score * acoustic_weight + 
                                           text_score * text_weight)
            
            # Determine primary emotion from combined scores
            primary_emotion = max(combined_scores.items(), key=lambda x: x[1])[0]
            
            # Create combined result for this segment
            combined_result = segment.copy()
            combined_result["combined_emotion_scores"] = combined_scores
            combined_result["primary_emotion"] = primary_emotion
            combined_result["acoustic_weight"] = acoustic_weight
            combined_result["text_weight"] = text_weight
            combined_result["combined_confidence"] = acoustic_confidence * acoustic_weight + text_confidence * text_weight
            
            combined_results.append(combined_result)
        
        return combined_results
    
    def _create_emotion_timeline(self, analysis: List[Dict[str, Any]], 
                                segment_duration: float) -> List[Dict[str, Any]]:
        """
        Create a timeline of emotions throughout the audio.
        
        Args:
            analysis: Analysis results for each segment
            segment_duration: Duration of each segment in seconds
            
        Returns:
            Timeline of emotions with timestamps
        """
        timeline = []
        
        for segment in analysis:
            segment_index = segment["segment_index"]
            start_time = segment_index * segment_duration
            end_time = start_time + segment_duration
            
            # Get the emotion scores to include in timeline
            if "combined_emotion_scores" in segment:
                emotion_scores = segment["combined_emotion_scores"]
            else:
                emotion_scores = segment["emotion_scores"]
            
            # Calculate sentiment score (-1 to 1) from emotion scores
            # Positive emotions (happy, confident) increase score
            # Negative emotions (sad, angry, fearful) decrease score
            sentiment_score = (
                emotion_scores.get("happy", 0) * 1.0 +
                emotion_scores.get("confident", 0) * 0.8 +
                emotion_scores.get("surprised", 0) * 0.2 -
                emotion_scores.get("sad", 0) * 0.8 -
                emotion_scores.get("angry", 0) * 1.0 -
                emotion_scores.get("fearful", 0) * 0.9 -
                emotion_scores.get("stressed", 0) * 0.7
            )
            # Clamp to -1 to 1 range
            sentiment_score = max(-1.0, min(1.0, sentiment_score))
            
            timeline_entry = {
                "start_time": start_time,
                "end_time": end_time,
                "primary_emotion": segment["primary_emotion"],
                "emotion_scores": emotion_scores,
                "sentiment_score": sentiment_score,
                "confidence": segment.get("combined_confidence", segment.get("confidence", 0.5))
            }
            
            timeline.append(timeline_entry)
        
        return timeline
    
    def _identify_dominant_emotions(self, analysis: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Identify the dominant emotions across the entire audio.
        
        Args:
            analysis: Analysis results for each segment
            
        Returns:
            List of dominant emotions with scores
        """
        # Aggregate all emotion scores
        emotion_totals = {emotion: 0.0 for emotion in self.emotion_categories}
        segment_count = len(analysis)
        
        if segment_count == 0:
            return []
        
        for segment in analysis:
            # Get the emotion scores
            if "combined_emotion_scores" in segment:
                emotion_scores = segment["combined_emotion_scores"]
            else:
                emotion_scores = segment["emotion_scores"]
            
            # Add to totals, weighted by confidence
            confidence = segment.get("combined_confidence", segment.get("confidence", 0.5))
            for emotion, score in emotion_scores.items():
                emotion_totals[emotion] += score * confidence
        
        # Calculate average scores
        for emotion in emotion_totals:
            emotion_totals[emotion] /= segment_count
        
        # Sort emotions by score
        sorted_emotions = sorted(emotion_totals.items(), key=lambda x: x[1], reverse=True)
        
        # Create result with top emotions
        result = []
        for emotion, score in sorted_emotions:
            if score > 0.1:  # Only include emotions with meaningful presence
                result.append({
                    "emotion": emotion,
                    "score": score,
                    "description": self.emotion_categories[emotion]["description"]
                })
        
        return result
    
    def _calculate_average_sentiment(self, analysis: List[Dict[str, Any]]) -> float:
        """
        Calculate the average sentiment score across all segments.
        
        Args:
            analysis: Analysis results for each segment
            
        Returns:
            Average sentiment score (-1 to 1)
        """
        if not analysis:
            return 0.0
        
        total_sentiment = 0.0
        total_weight = 0.0
        
        for segment in analysis:
            # Get the emotion scores
            if "combined_emotion_scores" in segment:
                emotion_scores = segment["combined_emotion_scores"]
            else:
                emotion_scores = segment["emotion_scores"]
            
            # Calculate segment sentiment
            sentiment = (
                emotion_scores.get("happy", 0) * 1.0 +
                emotion_scores.get("confident", 0) * 0.8 +
                emotion_scores.get("surprised", 0) * 0.2 -
                emotion_scores.get("sad", 0) * 0.8 -
                emotion_scores.get("angry", 0) * 1.0 -
                emotion_scores.get("fearful", 0) * 0.9 -
                emotion_scores.get("stressed", 0) * 0.7
            )
            
            # Weight by confidence
            confidence = segment.get("combined_confidence", segment.get("confidence", 0.5))
            total_sentiment += sentiment * confidence
            total_weight += confidence
        
        # Calculate weighted average
        if total_weight > 0:
            average_sentiment = total_sentiment / total_weight
        else:
            average_sentiment = 0.0
        
        # Clamp to -1 to 1 range
        return max(-1.0, min(1.0, average_sentiment))
    
    def _calculate_emotion_distribution(self, analysis: List[Dict[str, Any]]) -> Dict[str, float]:
        """
        Calculate the distribution of emotions across all segments.
        
        Args:
            analysis: Analysis results for each segment
            
        Returns:
            Dictionary mapping emotions to their percentage presence
        """
        if not analysis:
            return {emotion: 0.0 for emotion in self.emotion_categories}
        
        # Count primary emotions
        emotion_counts = {emotion: 0 for emotion in self.emotion_categories}
        total_segments = len(analysis)
        
        for segment in analysis:
            primary_emotion = segment["primary_emotion"]
            emotion_counts[primary_emotion] = emotion_counts.get(primary_emotion, 0) + 1
        
        # Convert to percentages
        emotion_distribution = {emotion: count / total_segments * 100 
                               for emotion, count in emotion_counts.items()}
        
        return emotion_distribution
    
    def _calculate_analysis_confidence(self, acoustic_analysis: List[Dict[str, Any]],
                                    text_analysis: Optional[Dict[str, Any]]) -> float:
        """
        Calculate overall confidence in the analysis.
        
        Args:
            acoustic_analysis: Results from acoustic feature analysis
            text_analysis: Results from text-based analysis
            
        Returns:
            Overall confidence score (0-1)
        """
        # Calculate average acoustic confidence
        acoustic_confidence = 0.0
        if acoustic_analysis:
            acoustic_confidence = sum(segment.get("confidence", 0.5) 
                                     for segment in acoustic_analysis) / len(acoustic_analysis)
        
        # Get text confidence if available
        text_confidence = 0.0
        if text_analysis and "text_confidence" in text_analysis:
            text_confidence = text_analysis["text_confidence"]
        
        # If we have both types of analysis, combine them
        if text_analysis and "text_confidence" in text_analysis:
            # Weight acoustic confidence more (60%) as it's more directly tied to the audio
            overall_confidence = acoustic_confidence * 0.6 + text_confidence * 0.4
        else:
            overall_confidence = acoustic_confidence
        
        return overall_confidence