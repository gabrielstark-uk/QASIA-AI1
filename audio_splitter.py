import numpy as np
import librosa
import soundfile as sf
import tempfile
import os
from scipy import signal

class AudioSplitter:
    """
    Class for splitting audio into separate tracks and components.
    Provides professional-grade audio splitting capabilities similar to Logic Pro.
    """
    
    def __init__(self):
        """Initialize the audio splitter with default parameters."""
        pass
    
    def split_stereo_to_mono(self, audio, sample_rate):
        """
        Split a stereo audio file into left and right channels.
        
        Args:
            audio: Stereo audio signal (shape: (samples, 2))
            sample_rate: Sample rate of the audio
            
        Returns:
            tuple: (left_channel, right_channel, sample_rate)
        """
        # Check if audio is stereo
        if len(audio.shape) < 2 or audio.shape[1] != 2:
            raise ValueError("Input must be stereo audio (shape: (samples, 2))")
        
        # Split channels
        left_channel = audio[:, 0]
        right_channel = audio[:, 1]
        
        return left_channel, right_channel, sample_rate
    
    def split_by_frequency_bands(self, audio, sample_rate, bands=3):
        """
        Split audio into different frequency bands (low, mid, high).
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate of the audio
            bands: Number of frequency bands (3=low,mid,high; 4=adds ultra-high)
            
        Returns:
            list: List of audio bands
        """
        # Ensure audio is mono
        if len(audio.shape) > 1:
            audio = np.mean(audio, axis=1)
        
        # Define cutoff frequencies for different bands
        if bands == 3:
            # Low, Mid, High
            cutoffs = [300, 2000]
        elif bands == 4:
            # Low, Low-Mid, High-Mid, High
            cutoffs = [200, 800, 5000]
        else:
            raise ValueError("Bands must be 3 or 4")
        
        # Create empty list for band outputs
        band_outputs = []
        
        # Low band (0 Hz to first cutoff)
        nyquist = 0.5 * sample_rate
        low_cutoff = cutoffs[0] / nyquist
        b, a = signal.butter(4, low_cutoff, btype='lowpass')
        low_band = signal.filtfilt(b, a, audio)
        band_outputs.append(low_band)
        
        # Mid bands
        for i in range(len(cutoffs) - 1):
            low_cutoff = cutoffs[i] / nyquist
            high_cutoff = cutoffs[i+1] / nyquist
            b, a = signal.butter(4, [low_cutoff, high_cutoff], btype='bandpass')
            mid_band = signal.filtfilt(b, a, audio)
            band_outputs.append(mid_band)
        
        # High band (last cutoff to Nyquist)
        high_cutoff = cutoffs[-1] / nyquist
        b, a = signal.butter(4, high_cutoff, btype='highpass')
        high_band = signal.filtfilt(b, a, audio)
        band_outputs.append(high_band)
        
        return band_outputs, sample_rate
    
    def split_voice_from_background(self, audio, sample_rate, voice_mask):
        """
        Split voice from background using the voice detection mask.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate of the audio
            voice_mask: Boolean mask indicating voice frames
            
        Returns:
            tuple: (voice_only, background_only, sample_rate)
        """
        # Ensure audio is mono
        if len(audio.shape) > 1:
            audio = np.mean(audio, axis=1)
        
        # Calculate frame size based on voice mask length
        frame_size = len(audio) // len(voice_mask)
        
        # Create voice and background masks for full audio
        full_voice_mask = np.zeros_like(audio)
        full_background_mask = np.ones_like(audio)
        
        # Fill masks based on voice detection
        for i, is_voice in enumerate(voice_mask):
            start_idx = i * frame_size
            end_idx = min((i + 1) * frame_size, len(audio))
            
            if is_voice:
                full_voice_mask[start_idx:end_idx] = 1.0
                full_background_mask[start_idx:end_idx] = 0.2  # Reduce background but don't remove it completely
        
        # Apply smoothing to masks to avoid abrupt transitions
        full_voice_mask = signal.medfilt(full_voice_mask, 51)
        full_background_mask = signal.medfilt(full_background_mask, 51)
        
        # Extract voice and background
        voice_only = audio * full_voice_mask
        background_only = audio * full_background_mask
        
        return voice_only, background_only, sample_rate
    
    def save_split_channels(self, channels, sample_rate, prefix="channel"):
        """
        Save split channels to temporary files.
        
        Args:
            channels: List of audio channels
            sample_rate: Sample rate of the audio
            prefix: Prefix for temporary file names
            
        Returns:
            list: List of temporary file paths
        """
        temp_paths = []
        
        for i, channel in enumerate(channels):
            with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                sf.write(f.name, channel, sample_rate)
                temp_paths.append(f.name)
        
        return temp_paths
    
    def cleanup_temp_files(self, temp_paths):
        """
        Clean up temporary files.
        
        Args:
            temp_paths: List of temporary file paths
        """
        for path in temp_paths:
            if os.path.exists(path):
                os.unlink(path)
                
    def split_audio_to_stems(self, audio, sample_rate, voice_mask=None):
        """
        Split audio into stems (voice, bass, drums, other) using frequency analysis
        and voice detection. This is a simplified version that doesn't perform true
        source separation, but provides similar functionality for the UI demonstration.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate of the audio
            voice_mask: Boolean mask indicating voice frames (optional)
            
        Returns:
            dict: Dictionary of stems (voice, bass, drums, other)
        """
        # Ensure audio is mono
        if len(audio.shape) > 1:
            audio = np.mean(audio, axis=1)
            
        # Split frequency bands
        bands, _ = self.split_by_frequency_bands(audio, sample_rate, bands=4)
        
        # Create stems dictionary
        stems = {}
        
        # Bass (lowest frequencies)
        stems['bass'] = bands[0] * 1.2  # Boost bass slightly
        
        # Drums (combination of low-mid and high frequencies with transient detection)
        # Simplified transient detection using gradient
        gradient = np.abs(np.gradient(bands[1]))
        transient_mask = gradient > (np.mean(gradient) + 0.5 * np.std(gradient))
        transient_mask = signal.medfilt(transient_mask.astype(float), 5)
        stems['drums'] = bands[1] * transient_mask + bands[3] * transient_mask * 0.7
        
        # Voice (if voice mask provided)
        if voice_mask is not None:
            voice, _, _ = self.split_voice_from_background(audio, sample_rate, voice_mask)
            stems['voice'] = voice
        else:
            # If no voice mask, use mid-range frequencies as approximate voice
            stems['voice'] = bands[1] * 0.8 + bands[2] * 0.6
        
        # Other (remaining content)
        stems['other'] = audio - (stems['bass'] + stems['drums'] + stems['voice'])
        
        return stems, sample_rate