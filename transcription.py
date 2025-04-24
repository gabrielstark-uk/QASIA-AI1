import numpy as np
import librosa
import torch
import torch.nn as nn
import torch.nn.functional as F
from scipy import signal
import re
import os
from voice_detector import VoiceDetector

class AudioTranscriber:
    def __init__(self):
        """Initialize the audio transcriber."""
        self.voice_detector = VoiceDetector()
        
    def transcribe_audio(self, audio, sr, sensitivity=0.5, min_silence_len=500, silence_thresh=-40):
        """
        Transcribe audio by detecting and processing voice segments.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            sensitivity: Detection sensitivity for voice segments
            min_silence_len: Minimum silence length in ms
            silence_thresh: Silence threshold in dB
            
        Returns:
            Transcript segments with timing information
        """
        # Convert to mono if stereo
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
            
        # Detect voice segments
        voice_mask = self.voice_detector.detect_voice(
            audio, sr, threshold=sensitivity
        )
        
        # Extract voice segments
        segments = []
        start_idx = None
        
        for i, is_voice in enumerate(voice_mask):
            if is_voice and start_idx is None:
                start_idx = i
            elif not is_voice and start_idx is not None:
                segments.append((start_idx, i))
                start_idx = None
        
        # Add the last segment if it ends with voice
        if start_idx is not None:
            segments.append((start_idx, len(voice_mask) - 1))
            
        # Process each segment
        transcript_segments = []
        
        for i, (start, end) in enumerate(segments):
            # Convert frame indices to time
            start_time = start / sr
            end_time = end / sr
            
            # Extract segment audio
            segment_audio = audio[start:end]
            
            # Analyze audio characteristics for confidence score
            energy = np.mean(np.abs(segment_audio))
            zero_crossing_rate = np.mean(librosa.feature.zero_crossing_rate(segment_audio))
            spectral_centroid = np.mean(librosa.feature.spectral_centroid(y=segment_audio, sr=sr))
            
            # Determine if it's likely human voice (simplified model)
            # More advanced approaches would use ML models trained on human speech
            is_human_voice = (
                energy > 0.01 and 
                zero_crossing_rate < 0.15 and 
                300 < spectral_centroid < 3000
            )
            
            # Calculate distance metric (lower value means closer voice)
            # This is a simplified approach - in real-world usage, more advanced 
            # features would be used to determine voice distance
            distance_metric = 1.0 - min(energy * 10, 1.0)
            distance_label = "far" if distance_metric > 0.7 else "medium" if distance_metric > 0.4 else "near"
            
            # Calculate confidence score (0-100%)
            confidence = (1.0 - distance_metric) * 100 if is_human_voice else 30
            
            # Create segment info
            segment_info = {
                "segment": i + 1,
                "start_time": f"{start_time:.2f}s",
                "end_time": f"{end_time:.2f}s",
                "duration": f"{end_time - start_time:.2f}s",
                "content": f"[Human voice detected - {distance_label} distance]",
                "confidence": f"{confidence:.1f}%",
                "is_distant": distance_metric > 0.6
            }
            
            transcript_segments.append(segment_info)
        
        return transcript_segments

    def enhance_distant_voices(self, audio, sr, transcript_segments):
        """
        Specifically enhance the segments identified as distant human voices.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            transcript_segments: Transcript with segment information
            
        Returns:
            Enhanced audio focusing on distant voices
        """
        # Create a copy of the original audio
        enhanced_audio = audio.copy()
        
        # Get only distant voice segments
        distant_segments = [s for s in transcript_segments if s.get("is_distant", False)]
        
        # Apply specialized processing to distant segments
        for segment in distant_segments:
            # Convert time strings to seconds
            start_time = float(segment["start_time"].replace("s", ""))
            end_time = float(segment["end_time"].replace("s", ""))
            
            # Convert time to samples
            start_sample = int(start_time * sr)
            end_sample = int(end_time * sr)
            
            # Apply specialized processing to this segment
            segment_audio = enhanced_audio[start_sample:end_sample]
            
            # Multi-band compression to enhance vocal clarity
            if len(segment_audio) > 0:
                # Split into frequency bands
                b1, a1 = signal.butter(4, 300 / (sr / 2), btype='highpass')
                b2, a2 = signal.butter(4, 3000 / (sr / 2), btype='lowpass')
                
                # Apply filters
                filtered = signal.filtfilt(b1, a1, segment_audio)
                filtered = signal.filtfilt(b2, a2, filtered)
                
                # Apply compression and gain
                threshold = 0.1
                ratio = 0.5
                makeup_gain = 2.5
                
                # Simple compressor
                abs_signal = np.abs(filtered)
                gain_mask = abs_signal > threshold
                compressed = filtered.copy()
                compressed[gain_mask] = threshold + (abs_signal[gain_mask] - threshold) * ratio
                compressed = compressed * (np.sign(filtered)) * makeup_gain
                
                # Apply back to main audio
                enhanced_audio[start_sample:end_sample] = compressed
        
        # Normalize the final output to prevent clipping
        if np.max(np.abs(enhanced_audio)) > 0.99:
            enhanced_audio = enhanced_audio / np.max(np.abs(enhanced_audio)) * 0.99
            
        return enhanced_audio

    def get_transcript_text(self, transcript_segments):
        """
        Get a formatted text version of the transcript.
        
        Args:
            transcript_segments: Transcript with segment information
            
        Returns:
            Formatted transcript text
        """
        lines = []
        for segment in transcript_segments:
            line = f"{segment['start_time']}-{segment['end_time']}: {segment['content']} (Confidence: {segment['confidence']})"
            lines.append(line)
            
        return "\n".join(lines)