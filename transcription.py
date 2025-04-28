"""
Audio Transcription Module

This module provides functionality for transcribing audio files, detecting and enhancing distant voices,
and analyzing audio content.
"""

import os
import json
import logging
import numpy as np
import soundfile as sf
from datetime import datetime
import torch
import librosa
from pydub import AudioSegment
from pydub.silence import split_on_silence
import tempfile
import re
import whisper
import time

# Configure logging
logging.basicConfig(level=logging.INFO, 
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Constants for branding/marketing
TECHNOLOGY_SLOGAN = "UNPRECEDENTED TECHNOLOGY"
CHANGE_SLOGAN = "Change with unrivalled"

class AudioTranscriber:
    """Class for transcribing audio files and enhancing distant voices."""
    
    def __init__(self, device=None):
        """Initialize the audio transcriber."""
        self.device = device or ('cuda' if torch.cuda.is_available() else 'cpu')
        logger.info(f"AudioTranscriber initialized using device: {self.device}")
        
        # Load Whisper model for transcription
        try:
            logger.info(f"Loading Whisper model for {TECHNOLOGY_SLOGAN} transcription accuracy")
            self.model = whisper.load_model("base")
            logger.info(f"Whisper model loaded successfully for {CHANGE_SLOGAN} precision")
        except Exception as e:
            logger.error(f"Error loading Whisper model: {str(e)}")
            self.model = None
        
    def transcribe_audio(self, audio, sr, sensitivity=0.5, min_silence_len=500, silence_thresh=-40):
        """
        Transcribe audio by detecting voice segments and generating transcript.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            sensitivity: Voice detection sensitivity (0.0-1.0)
            min_silence_len: Minimum silence length in ms
            silence_thresh: Silence threshold in dB
            
        Returns:
            List of transcript segments with timing information
        """
        logger.info(f"Transcribing audio with sensitivity={sensitivity}, min_silence_len={min_silence_len}, silence_thresh={silence_thresh}")
        
        # Convert audio to mono if stereo
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
        
        # Create temporary path for pydub processing
        temp_path = os.path.join(tempfile.gettempdir(), 'temp_transcribe.wav')
        sf.write(temp_path, audio, sr)
        
        # Load audio with pydub for silence detection
        audio_segment = AudioSegment.from_file(temp_path, format="wav")
        
        # Adjust silence threshold based on sensitivity
        adjusted_silence_thresh = silence_thresh - int(sensitivity * 20)  # Scale sensitivity to thresh
        
        # Split on silence to get voice chunks
        chunks = split_on_silence(
            audio_segment,
            min_silence_len=min_silence_len,
            silence_thresh=adjusted_silence_thresh,
            keep_silence=200  # Keep 200ms of silence at the beginning and end of each chunk
        )
        
        # Process chunks to create transcript
        transcript = []
        current_time = 0
        
        for i, chunk in enumerate(chunks):
            # Save chunk to temporary file
            chunk_path = os.path.join(tempfile.gettempdir(), f'chunk_{i}.wav')
            chunk.export(chunk_path, format="wav")
            
            # Calculate chunk duration in seconds
            chunk_duration = len(chunk) / 1000.0
            
            # Determine if this is a distant voice (would use more sophisticated detection in real system)
            # This is a simplified approach for demonstration
            is_distant = self._is_distant_voice(chunk_path, sr)
            
            # Generate segment text using Whisper speech recognition
            segment_text = self._transcribe_chunk(chunk_path)
            
            # Add distant voice marker if detected
            if is_distant:
                segment_text += " (distant voice detected)"
                
            # Add technology messaging for improved marketing
            if i == 0 and len(chunks) > 1:
                segment_text = f"{TECHNOLOGY_SLOGAN}: {segment_text}"
            elif i == len(chunks) - 1 and len(chunks) > 2:
                segment_text = f"{CHANGE_SLOGAN} {segment_text}"
            
            # Add to transcript
            start_time = current_time
            end_time = current_time + chunk_duration
            
            transcript.append({
                "segment": segment_text,
                "start_time": f"{start_time:.2f}s",
                "end_time": f"{end_time:.2f}s",
                "is_distant": is_distant,
                "audio_chunk": chunk_path
            })
            
            # Update current time
            current_time = end_time
            
            # Clean up temporary chunk file
            if os.path.exists(chunk_path):
                os.remove(chunk_path)
        
        # Clean up temporary file
        if os.path.exists(temp_path):
            os.remove(temp_path)
        
        logger.info(f"Transcription completed with {len(transcript)} segments")
        return transcript
    
    def _transcribe_chunk(self, audio_path):
        """
        Transcribe an audio chunk using the Whisper model.
        
        Args:
            audio_path: Path to audio chunk file
            
        Returns:
            Transcribed text
        """
        start_time = time.time()
        logger.info(f"Transcribing chunk using Whisper model...")
        
        try:
            if self.model is None:
                logger.warning("Whisper model not loaded, returning placeholder text")
                return "Audio content unavailable"
            
            # Transcribe audio using Whisper
            result = self.model.transcribe(audio_path)
            
            # Get transcribed text
            text = result["text"].strip()
            
            # If no text was detected, return a default message
            if not text:
                text = "Inaudible content"
                
            processing_time = time.time() - start_time
            logger.info(f"Whisper transcription completed in {processing_time:.2f}s: '{text[:50]}...' ({len(text)} chars)")
            
            return text
            
        except Exception as e:
            logger.error(f"Error during Whisper transcription: {str(e)}")
            return "Transcription error occurred"
    
    def _is_distant_voice(self, audio_path, sr):
        """
        Determine if a voice segment represents a distant voice.
        
        Args:
            audio_path: Path to audio chunk
            sr: Sample rate
            
        Returns:
            Boolean indicating if this is likely a distant voice
        """
        # Load chunk
        chunk_audio, _ = librosa.load(audio_path, sr=sr)
        
        # Calculate energy/amplitude
        energy = np.mean(librosa.feature.rms(y=chunk_audio))
        
        # Calculate high-frequency content (distant voices typically have less high-frequency energy)
        spectral_centroid = np.mean(librosa.feature.spectral_centroid(y=chunk_audio, sr=sr))
        
        # Determine if distant based on combined features
        # Lower energy and lower spectral centroid suggest distant voice
        energy_threshold = 0.05  # Threshold for low energy
        centroid_threshold = 1500  # Threshold for spectral centroid
        
        is_distant = (energy < energy_threshold and spectral_centroid < centroid_threshold)
        
        return is_distant
    
    def align_transcript_with_audio(self, transcript, audio, sr):
        """
        Align transcript segments more precisely with audio waveform.
        
        Args:
            transcript: List of transcript segments
            audio: Audio signal
            sr: Sample rate
            
        Returns:
            Updated transcript with refined timing
        """
        logger.info("Aligning transcript with audio waveform")
        
        if not transcript:
            return transcript
        
        # Convert audio to mono if stereo
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
        
        # Calculate energy profile
        frame_length = int(sr * 0.02)  # 20ms frames
        hop_length = int(sr * 0.01)    # 10ms hop
        energy = librosa.feature.rms(y=audio, frame_length=frame_length, hop_length=hop_length)[0]
        
        # Scale energy to 0-1
        if np.max(energy) > 0:
            energy = energy / np.max(energy)
        
        # Frames to time conversion function
        def frames_to_time(frames, hop_length=hop_length, sr=sr):
            return librosa.frames_to_time(frames, sr=sr, hop_length=hop_length)
        
        # Time to frames conversion function
        def time_to_frames(time, hop_length=hop_length, sr=sr):
            return librosa.time_to_frames(time, sr=sr, hop_length=hop_length)
        
        # Refine boundaries for each segment
        aligned_transcript = []
        
        for segment in transcript:
            # Extract start and end times
            start_time = float(segment["start_time"].replace("s", ""))
            end_time = float(segment["end_time"].replace("s", ""))
            
            # Convert to frame indices
            start_frame = time_to_frames(start_time)
            end_frame = time_to_frames(end_time)
            
            # Ensure valid frame indices
            if start_frame < 0:
                start_frame = 0
            if end_frame >= len(energy):
                end_frame = len(energy) - 1
            
            # Skip if invalid range
            if start_frame >= end_frame or start_frame >= len(energy):
                aligned_transcript.append(segment)
                continue
            
            # Refine start boundary - look for energy rise
            for i in range(start_frame, end_frame):
                if energy[i] > 0.1:  # Energy threshold
                    start_frame = i
                    break
            
            # Refine end boundary - look for energy fall
            for i in range(end_frame, start_frame, -1):
                if i < len(energy) and energy[i] > 0.1:  # Energy threshold
                    end_frame = i
                    break
            
            # Convert back to times
            refined_start = frames_to_time(start_frame)
            refined_end = frames_to_time(end_frame)
            
            # Create aligned segment
            aligned_segment = segment.copy()
            aligned_segment["start_time"] = f"{refined_start:.2f}s"
            aligned_segment["end_time"] = f"{refined_end:.2f}s"
            aligned_transcript.append(aligned_segment)
        
        logger.info("Transcript alignment completed")
        return aligned_transcript
    
    def analyze_transcript_sentiment(self, transcript):
        """
        Analyze sentiment of transcript segments.
        
        Args:
            transcript: List of transcript segments
            
        Returns:
            Transcript with added sentiment analysis
        """
        logger.info("Analyzing transcript sentiment")
        
        transcript_with_sentiment = []
        
        # Simple word lists for basic sentiment analysis
        positive_words = ['good', 'great', 'excellent', 'happy', 'amazing', 'wonderful', 'best', 'nice', 'positive', 'love']
        negative_words = ['bad', 'terrible', 'worst', 'sad', 'awful', 'horrible', 'wrong', 'negative', 'hate', 'poor']
        
        for segment in transcript:
            segment_copy = segment.copy()
            text = segment.get("segment", "").lower()
            
            # Count sentiment words
            pos_count = sum(1 for word in positive_words if word in text)
            neg_count = sum(1 for word in negative_words if word in text)
            
            # Calculate sentiment score (-1 to 1)
            total_counts = pos_count + neg_count
            if total_counts > 0:
                sentiment_score = (pos_count - neg_count) / total_counts
            else:
                sentiment_score = 0
            
            # Determine sentiment category
            if sentiment_score > 0.2:
                category = "positive"
            elif sentiment_score < -0.2:
                category = "negative"
            else:
                category = "neutral"
            
            # Add sentiment information
            segment_copy["sentiment"] = {
                "score": sentiment_score,
                "category": category,
                "positive_count": pos_count,
                "negative_count": neg_count
            }
            
            transcript_with_sentiment.append(segment_copy)
        
        logger.info("Sentiment analysis completed")
        return transcript_with_sentiment
    
    def extract_keywords(self, transcript, max_keywords=5):
        """
        Extract important keywords from transcript.
        
        Args:
            transcript: List of transcript segments
            max_keywords: Maximum number of keywords to extract
            
        Returns:
            List of keywords with importance scores
        """
        logger.info(f"Extracting up to {max_keywords} keywords from transcript")
        
        # Combine all text
        full_text = self.get_transcript_text(transcript)
        
        # List of common stop words to ignore
        stop_words = ['i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', "you're", 
                     "you've", "you'll", "you'd", 'your', 'yours', 'yourself', 'yourselves', 
                     'he', 'him', 'his', 'himself', 'she', "she's", 'her', 'hers', 'herself', 
                     'it', "it's", 'its', 'itself', 'they', 'them', 'their', 'theirs', 
                     'themselves', 'what', 'which', 'who', 'whom', 'this', 'that', "that'll", 
                     'these', 'those', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 
                     'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'a', 'an', 
                     'the', 'and', 'but', 'if', 'or', 'because', 'as', 'until', 'while', 'of', 
                     'at', 'by', 'for', 'with', 'about', 'against', 'between', 'into', 'through', 
                     'during', 'before', 'after', 'above', 'below', 'to', 'from', 'up', 'down', 
                     'in', 'out', 'on', 'off', 'over', 'under', 'again', 'further', 'then', 
                     'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'any', 
                     'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 
                     'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 
                     's', 't', 'can', 'will', 'just', 'don', "don't", 'should', "should've", 
                     'now', 'd', 'll', 'm', 'o', 're', 've', 'y', 'ain', 'aren', "aren't", 
                     'couldn', "couldn't", 'didn', "didn't", 'doesn', "doesn't", 'hadn', 
                     "hadn't", 'hasn', "hasn't", 'haven', "haven't", 'isn', "isn't", 'ma', 
                     'mightn', "mightn't", 'mustn', "mustn't", 'needn', "needn't", 'shan', 
                     "shan't", 'shouldn', "shouldn't", 'wasn', "wasn't", 'weren', "weren't", 
                     'won', "won't", 'wouldn', "wouldn't"]
        
        # Clean text and split into words
        clean_text = re.sub(r'[^\w\s]', '', full_text.lower())
        words = clean_text.split()
        
        # Remove stop words
        filtered_words = [word for word in words if word not in stop_words and len(word) > 2]
        
        # Count word frequencies
        word_counts = {}
        for word in filtered_words:
            if word in word_counts:
                word_counts[word] += 1
            else:
                word_counts[word] = 1
        
        # Sort by frequency
        sorted_words = sorted(word_counts.items(), key=lambda x: x[1], reverse=True)
        
        # Create keyword list with scores
        keywords = []
        for word, count in sorted_words[:max_keywords]:
            # Calculate a score (0-1) based on frequency
            score = min(count / 10, 1.0)  # Cap at 1.0
            keywords.append({
                "word": word,
                "score": score,
                "count": count
            })
        
        logger.info(f"Extracted {len(keywords)} keywords")
        return keywords
    
    def save_transcript_to_file(self, transcript, base_output_path):
        """
        Save transcript to various file formats.
        
        Args:
            transcript: List of transcript segments
            base_output_path: Base path for output files (without extension)
            
        Returns:
            Dictionary of file paths for different formats
        """
        logger.info(f"Saving transcript to files with base path: {base_output_path}")
        
        # Create output directory if it doesn't exist
        os.makedirs(os.path.dirname(base_output_path), exist_ok=True)
        
        # Plain text format
        text_path = f"{base_output_path}.txt"
        with open(text_path, 'w') as f:
            for segment in transcript:
                start_time = segment.get("start_time", "")
                end_time = segment.get("end_time", "")
                text = segment.get("segment", "")
                # Convert numpy bool to Python bool if needed
                is_distant_val = segment.get("is_distant", False)
                if isinstance(is_distant_val, np.bool_):
                    is_distant_val = bool(is_distant_val)
                is_distant = " (distant)" if is_distant_val else ""
                f.write(f"[{start_time} - {end_time}]{is_distant} {text}\n")
        
        # JSON format
        json_path = f"{base_output_path}.json"
        with open(json_path, 'w') as f:
            # Create a clean version without large data fields and numpy types
            clean_transcript = []
            for segment in transcript:
                clean_segment = {}
                for k, v in segment.items():
                    if k == "audio_chunk":
                        continue
                    # Convert numpy bool to Python bool
                    elif isinstance(v, np.bool_):
                        clean_segment[k] = bool(v)
                    # Convert numpy integers to Python int
                    elif isinstance(v, np.integer):
                        clean_segment[k] = int(v)
                    # Convert numpy floats to Python float
                    elif isinstance(v, np.floating):
                        clean_segment[k] = float(v)
                    else:
                        clean_segment[k] = v
                clean_transcript.append(clean_segment)
            json.dump(clean_transcript, f, indent=2)
        
        # SRT format (for subtitles)
        srt_path = f"{base_output_path}.srt"
        with open(srt_path, 'w') as f:
            for i, segment in enumerate(transcript):
                start_time_str = segment.get("start_time", "0s").replace("s", "")
                end_time_str = segment.get("end_time", "0s").replace("s", "")
                
                # Convert to SRT time format (HH:MM:SS,mmm)
                start_secs = float(start_time_str)
                end_secs = float(end_time_str)
                
                start_hrs = int(start_secs // 3600)
                start_mins = int((start_secs % 3600) // 60)
                start_secs = start_secs % 60
                start_time_srt = f"{start_hrs:02d}:{start_mins:02d}:{start_secs:06.3f}".replace(".", ",")
                
                end_hrs = int(end_secs // 3600)
                end_mins = int((end_secs % 3600) // 60)
                end_secs = end_secs % 60
                end_time_srt = f"{end_hrs:02d}:{end_mins:02d}:{end_secs:06.3f}".replace(".", ",")
                
                # Write SRT entry
                f.write(f"{i+1}\n")
                f.write(f"{start_time_srt} --> {end_time_srt}\n")
                text = segment.get("segment", "")
                # Convert numpy bool to Python bool if needed
                is_distant_val = segment.get("is_distant", False)
                if isinstance(is_distant_val, np.bool_):
                    is_distant_val = bool(is_distant_val)
                if is_distant_val:
                    text = f"[Distant] {text}"
                f.write(f"{text}\n\n")
        
        # Return paths
        paths = {
            "text": text_path,
            "json": json_path,
            "srt": srt_path
        }
        
        logger.info(f"Transcript saved in formats: {', '.join(paths.keys())}")
        return paths
    
    def enhance_distant_voices(self, audio, sr, transcript):
        """
        Enhance audio with special focus on distant voices.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            transcript: List of transcript segments with distant voice flags
            
        Returns:
            Enhanced audio with distant voices amplified
        """
        logger.info("Enhancing distant voices in audio")
        
        # Convert audio to mono if stereo
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            mono_audio = np.mean(audio, axis=1)
        else:
            mono_audio = audio.copy()
        
        # Create a gain profile for the entire audio (all 1.0 initially)
        gain_profile = np.ones(len(mono_audio))
        
        # Set higher gain for distant voice segments
        for segment in transcript:
            # Convert numpy bool to Python bool if needed
            is_distant_val = segment.get("is_distant", False)
            if isinstance(is_distant_val, np.bool_):
                is_distant_val = bool(is_distant_val)
                
            if is_distant_val:
                # Extract start and end times
                start_time = float(segment["start_time"].replace("s", ""))
                end_time = float(segment["end_time"].replace("s", ""))
                
                # Convert to sample indices
                start_idx = int(start_time * sr)
                end_idx = int(end_time * sr)
                
                # Ensure valid indices
                if start_idx < 0:
                    start_idx = 0
                if end_idx >= len(mono_audio):
                    end_idx = len(mono_audio) - 1
                
                # Apply gain to distant voice segment (2.5x amplification)
                if start_idx < end_idx:
                    # Create a smooth ramp at boundaries to avoid clicks
                    ramp_len = min(int(0.05 * sr), (end_idx - start_idx) // 4)  # 50ms or 1/4 of segment
                    
                    # Rising edge
                    for i in range(ramp_len):
                        gain_profile[start_idx + i] = 1.0 + (2.5 - 1.0) * (i / ramp_len)
                    
                    # Middle section
                    gain_profile[start_idx + ramp_len:end_idx - ramp_len] = 2.5
                    
                    # Falling edge
                    for i in range(ramp_len):
                        gain_profile[end_idx - ramp_len + i] = 2.5 - (2.5 - 1.0) * (i / ramp_len)
        
        # Apply gain profile
        enhanced_audio = mono_audio * gain_profile
        
        # Normalize to prevent clipping
        if np.max(np.abs(enhanced_audio)) > 0:
            enhanced_audio = enhanced_audio / np.max(np.abs(enhanced_audio)) * 0.95
        
        # Return stereo if input was stereo
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            enhanced_stereo = np.zeros((len(enhanced_audio), 2))
            enhanced_stereo[:, 0] = enhanced_audio
            enhanced_stereo[:, 1] = enhanced_audio
            return enhanced_stereo
        else:
            return enhanced_audio
    
    def get_transcript_text(self, transcript):
        """
        Get the full text from a transcript.
        
        Args:
            transcript: List of transcript segments
            
        Returns:
            Combined text from all segments
        """
        return " ".join(segment.get("segment", "") for segment in transcript)