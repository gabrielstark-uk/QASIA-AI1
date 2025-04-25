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
        
    def analyze_transcript_sentiment(self, transcript_segments):
        """
        Analyze the sentiment of transcript segments.
        
        Args:
            transcript_segments: List of transcript segments
            
        Returns:
            List of transcript segments with sentiment information
        """
        # Make a copy of segments to avoid modifying original
        segments_with_sentiment = []
        
        for segment in transcript_segments:
            # Create a copy of the segment
            segment_copy = segment.copy()
            
            # Get the content/text of the segment
            text = segment_copy.get('content', '')
            
            # Simple rule-based sentiment analysis (this would be replaced with a proper model)
            positive_words = ['good', 'great', 'excellent', 'happy', 'pleased', 'joy', 'love', 'positive']
            negative_words = ['bad', 'awful', 'terrible', 'sad', 'unhappy', 'anger', 'hate', 'negative']
            
            # Count positive and negative words
            pos_count = sum(1 for word in positive_words if word in text.lower())
            neg_count = sum(1 for word in negative_words if word in text.lower())
            
            # Calculate sentiment score (-1 to 1)
            if pos_count == 0 and neg_count == 0:
                sentiment_score = 0.0  # Neutral
            else:
                sentiment_score = (pos_count - neg_count) / (pos_count + neg_count)
                
            # Determine sentiment category
            if sentiment_score > 0.3:
                sentiment = 'positive'
            elif sentiment_score < -0.3:
                sentiment = 'negative'
            else:
                sentiment = 'neutral'
                
            # Add sentiment information to segment
            segment_copy['sentiment'] = {
                'score': sentiment_score,
                'category': sentiment
            }
            
            segments_with_sentiment.append(segment_copy)
            
        return segments_with_sentiment
        
    def extract_keywords(self, transcript_segments, max_keywords=5):
        """
        Extract key phrases and topics from transcript segments.
        
        Args:
            transcript_segments: List of transcript segments
            max_keywords: Maximum number of keywords to extract
            
        Returns:
            List of keywords and their importance scores
        """
        # Combine all segment text
        all_text = ' '.join([segment.get('content', '') for segment in transcript_segments])
        
        # Convert to lowercase and split into words
        words = all_text.lower().split()
        
        # Remove common stop words (would use a proper NLP library)
        stop_words = ['i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 
                      'you', 'your', 'yours', 'yourself', 'he', 'him', 'his', 'she', 
                      'her', 'hers', 'it', 'its', 'they', 'them', 'their', 'what', 
                      'which', 'who', 'whom', 'this', 'that', 'these', 'those', 'am', 
                      'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 
                      'had', 'having', 'do', 'does', 'did', 'doing', 'a', 'an', 'the', 
                      'and', 'but', 'if', 'or', 'because', 'as', 'until', 'while', 'of', 
                      'at', 'by', 'for', 'with', 'about', 'against', 'between', 'into', 
                      'through', 'during', 'before', 'after', 'above', 'below', 'to', 
                      'from', 'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 
                      'again', 'further', 'then', 'once', 'here', 'there', 'when', 'where', 
                      'why', 'how', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 
                      'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 
                      'so', 'than', 'too', 'very', 's', 't', 'can', 'will', 'just', 'don', 
                      'should', 'now', 'voice', 'energy', 'detected']
                      
        # Filter out stop words and non-alphabetic words
        filtered_words = [word for word in words if word not in stop_words and word.isalpha()]
        
        # Count word frequency
        word_count = {}
        for word in filtered_words:
            if word in word_count:
                word_count[word] += 1
            else:
                word_count[word] = 1
                
        # Sort by frequency
        sorted_words = sorted(word_count.items(), key=lambda x: x[1], reverse=True)
        
        # Return top keywords with scores
        keywords = []
        for word, count in sorted_words[:max_keywords]:
            # Calculate importance score (0-1 range)
            score = min(1.0, count / max(len(filtered_words) * 0.1, 1))
            keywords.append({
                'word': word,
                'score': score,
                'count': count
            })
            
        return keywords
        
    def save_transcript_to_file(self, transcript_segments, file_path=None):
        """
        Save transcript to a file in multiple formats.
        
        Args:
            transcript_segments: List of transcript segments
            file_path: Path to save the transcript (without extension)
            
        Returns:
            Dictionary with paths to saved files
        """
        # If no file path provided, create a temporary one
        if file_path is None:
            temp_dir = tempfile.mkdtemp()
            file_path = os.path.join(temp_dir, "transcript")
        
        # Ensure the directory exists
        os.makedirs(os.path.dirname(os.path.abspath(file_path)), exist_ok=True)
        
        # Save as plain text
        text_path = f"{file_path}.txt"
        with open(text_path, "w") as f:
            f.write(self.get_transcript_text(transcript_segments))
            
        # Save as JSON
        json_path = f"{file_path}.json"
        with open(json_path, "w") as f:
            json.dump(transcript_segments, f, indent=2)
            
        # Save as SRT (subtitle format)
        srt_path = f"{file_path}.srt"
        with open(srt_path, "w") as f:
            for i, segment in enumerate(transcript_segments):
                # Extract times
                start_time = float(segment["start_time"].replace("s", ""))
                end_time = float(segment["end_time"].replace("s", ""))
                
                # Convert to SRT format (HH:MM:SS,mmm)
                start_srt = self._format_srt_time(start_time)
                end_srt = self._format_srt_time(end_time)
                
                # Write SRT entry
                f.write(f"{i+1}\n")
                f.write(f"{start_srt} --> {end_srt}\n")
                f.write(f"{segment['content']}\n\n")
                
        return {
            "text": text_path,
            "json": json_path,
            "srt": srt_path
        }
        
    def _format_srt_time(self, seconds):
        """Format time in seconds to SRT time format (HH:MM:SS,mmm)"""
        hours = int(seconds / 3600)
        minutes = int((seconds % 3600) / 60)
        seconds = seconds % 60
        milliseconds = int((seconds - int(seconds)) * 1000)
        
        return f"{hours:02d}:{minutes:02d}:{int(seconds):02d},{milliseconds:03d}"
        
    def align_transcript_with_audio(self, transcript_segments, audio, sr):
        """
        Improve time alignment of transcript segments with audio.
        
        Args:
            transcript_segments: List of transcript segments
            audio: Audio signal
            sr: Sample rate
            
        Returns:
            List of transcript segments with improved time alignment
        """
        # Make a copy of segments to avoid modifying original
        aligned_segments = []
        
        # Ensure audio is mono
        if len(audio.shape) > 1:
            audio = np.mean(audio, axis=1)
            
        # Calculate energy envelope of the audio
        frame_length = 1024
        hop_length = 512
        n_frames = 1 + (len(audio) - frame_length) // hop_length
        
        # Compute RMS energy for each frame
        energy = np.zeros(n_frames)
        for i in range(n_frames):
            start = i * hop_length
            end = start + frame_length
            frame = audio[start:end]
            energy[i] = np.sqrt(np.mean(frame**2))
        
        # Normalize energy
        if np.max(energy) > 0:
            energy = energy / np.max(energy)
            
        # For each segment, refine boundaries based on energy
        for segment in transcript_segments:
            # Create a copy of the segment
            segment_copy = segment.copy()
            
            # Get start and end times
            start_time = float(segment["start_time"].replace("s", ""))
            end_time = float(segment["end_time"].replace("s", ""))
            
            # Convert to frame indices
            start_frame = int(start_time * sr / hop_length)
            end_frame = int(end_time * sr / hop_length)
            
            # Ensure indices are within range
            start_frame = max(0, min(start_frame, len(energy) - 1))
            end_frame = max(0, min(end_frame, len(energy) - 1))
            
            # Look for more precise start (first significant energy rise)
            energy_thresh = 0.1
            for i in range(start_frame, min(start_frame + 50, end_frame)):
                if energy[i] > energy_thresh:
                    start_frame = i
                    break
                    
            # Look for more precise end (last significant energy)
            for i in range(end_frame, max(start_frame, end_frame - 50), -1):
                if energy[i] > energy_thresh:
                    end_frame = i
                    break
                    
            # Update segment times
            segment_copy["original_start_time"] = segment["start_time"]
            segment_copy["original_end_time"] = segment["end_time"]
            segment_copy["start_time"] = f"{start_frame * hop_length / sr:.2f}s"
            segment_copy["end_time"] = f"{end_frame * hop_length / sr:.2f}s"
            
            # Calculate refined duration
            refined_start = start_frame * hop_length / sr
            refined_end = end_frame * hop_length / sr
            segment_copy["duration"] = f"{refined_end - refined_start:.2f}s"
            
            # Add confidence in alignment
            segment_copy["alignment_confidence"] = f"{min(100, sum(energy[start_frame:end_frame+1]) / (end_frame - start_frame + 1) * 100):.1f}%"
            
            aligned_segments.append(segment_copy)
            
        return aligned_segments