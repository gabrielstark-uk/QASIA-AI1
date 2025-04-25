import numpy as np
import librosa
import torch
import torch.nn as nn
import torch.nn.functional as F
from scipy import signal
import os
import json
import logging
import tempfile
from pathlib import Path

# Configure logging
logger = logging.getLogger(__name__)

class AudioTranscriber:
    def __init__(self):
        """Initialize the audio transcriber."""
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        logger.info(f"AudioTranscriber initialized using device: {self.device}")
        
        # Load word embeddings for transcript analysis (simulated)
        self.word_embeddings = {}
        
        # Initialize models directory
        self.models_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models")
        os.makedirs(self.models_dir, exist_ok=True)
    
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
        # Ensure audio is mono for processing
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
        
        # Calculate frame-wise energy
        frame_length = 1024
        hop_length = 512
        
        # Calculate energy in frames
        energy = np.array([
            np.sum(audio[i:i+frame_length]**2) 
            for i in range(0, len(audio)-frame_length, hop_length)
        ])
        
        # Normalize energy
        if np.max(energy) > 0:
            energy_norm = energy / np.max(energy)
        else:
            energy_norm = energy
        
        # Detect voice frames based on energy threshold
        voice_threshold = 0.05 + sensitivity * 0.3  # Scale sensitivity
        voice_mask = energy_norm > voice_threshold
        
        # Apply median filter to remove isolated detections
        voice_mask = signal.medfilt(voice_mask.astype(int), 5).astype(bool)
        
        # Find contiguous segments
        segments = []
        in_segment = False
        start_idx = 0
        
        for i, is_voice in enumerate(voice_mask):
            if is_voice and not in_segment:
                # Start of new segment
                in_segment = True
                start_idx = i
            elif not is_voice and in_segment:
                # End of segment
                in_segment = False
                end_idx = i
                
                # Only keep segments longer than min_silence_len
                min_frames = min_silence_len * sr / (hop_length * 1000)
                if (end_idx - start_idx) >= min_frames:
                    # Convert frame indices to time
                    start_time = start_idx * hop_length / sr
                    end_time = end_idx * hop_length / sr
                    duration = end_time - start_time
                    
                    # Determine if this is a distant voice based on energy level
                    segment_energy = np.mean(energy_norm[start_idx:end_idx])
                    # Distant voices typically have lower energy
                    is_distant = (segment_energy > 0.05) and (segment_energy < 0.3)
                    
                    # Calculate confidence based on energy
                    confidence = min(100, segment_energy * 100 + 20)
                    
                    # In a real system, we would use an actual speech recognition model here
                    # For this demo, we'll use a placeholder content
                    if is_distant:
                        content = f"Detected distant voice ({segment_energy:.2f} energy)"
                    else:
                        content = f"Detected voice ({segment_energy:.2f} energy)"
                    
                    segments.append({
                        "segment": len(segments) + 1,
                        "start_time": f"{start_time:.2f}s",
                        "end_time": f"{end_time:.2f}s",
                        "duration": f"{duration:.2f}s",
                        "is_distant": is_distant,
                        "confidence": f"{confidence:.1f}%",
                        "content": content
                    })
        
        # Handle case where audio ends with voice
        if in_segment:
            end_idx = len(voice_mask)
            start_time = start_idx * hop_length / sr
            end_time = end_idx * hop_length / sr
            duration = end_time - start_time
            
            # Determine if this is a distant voice
            segment_energy = np.mean(energy_norm[start_idx:])
            is_distant = (segment_energy > 0.05) and (segment_energy < 0.3)
            
            # Calculate confidence
            confidence = min(100, segment_energy * 100 + 20)
            
            # Content placeholder
            if is_distant:
                content = f"Detected distant voice ({segment_energy:.2f} energy)"
            else:
                content = f"Detected voice ({segment_energy:.2f} energy)"
            
            segments.append({
                "segment": len(segments) + 1,
                "start_time": f"{start_time:.2f}s",
                "end_time": f"{end_time:.2f}s",
                "duration": f"{duration:.2f}s",
                "is_distant": is_distant,
                "confidence": f"{confidence:.1f}%",
                "content": content
            })
        
        return segments
    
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
        # Make a copy of the audio to avoid modifying the original
        enhanced_audio = audio.copy()
        
        # Process mono or stereo audio
        if len(enhanced_audio.shape) == 1:
            # Mono audio - process directly
            enhanced_audio = self._enhance_distant_segments(enhanced_audio, sr, transcript_segments)
        else:
            # Stereo audio - process each channel
            for channel in range(enhanced_audio.shape[1]):
                enhanced_audio[:, channel] = self._enhance_distant_segments(
                    enhanced_audio[:, channel], sr, transcript_segments
                )
                
        return enhanced_audio
    
    def _enhance_distant_segments(self, audio, sr, transcript_segments):
        """Helper method to enhance distant voice segments."""
        # Create an amplification mask
        amp_mask = np.ones_like(audio)
        
        # Process each segment
        for segment in transcript_segments:
            if segment.get("is_distant", False):
                # Convert time to samples
                start_time = float(segment["start_time"].replace('s', ''))
                end_time = float(segment["end_time"].replace('s', ''))
                
                start_sample = int(start_time * sr)
                end_sample = min(int(end_time * sr), len(audio))
                
                # Apply higher amplification to distant segments
                amp_factor = 3.0  # Higher amplification for distant voices
                amp_mask[start_sample:end_sample] = amp_factor
        
        # Smooth the amplification mask
        amp_mask = signal.medfilt(amp_mask, 1001)
        
        # Apply the amplification mask
        enhanced_audio = audio * amp_mask
        
        # Apply bandpass filter to focus on voice frequencies
        b, a = signal.butter(4, [300/sr*2, 3400/sr*2], btype='band')
        enhanced_audio = signal.filtfilt(b, a, enhanced_audio)
        
        # Normalize to avoid clipping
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
        transcript_text = "TRANSCRIPT:\n\n"
        
        for segment in transcript_segments:
            segment_text = f"[{segment['start_time']} - {segment['end_time']}] "
            if segment.get('is_distant', False):
                segment_text += "[DISTANT] "
            segment_text += f"{segment['content']}\n"
            transcript_text += segment_text
            
        return transcript_text