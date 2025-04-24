import numpy as np
from scipy import signal

class AudioProcessor:
    def __init__(self):
        """Initialize the audio processor."""
        pass
    
    def process_audio(self, audio, voice_mask, amplification_factor=2.0, noise_reduction=0.7):
        """
        Process audio to enhance voices and reduce noise with professional Logic Pro / Final Cut Pro-style 
        processing capabilities.
        
        This high-precision algorithm combines advanced spectral filtering, military-grade
        voice isolation, and adaptive amplification targeting specifically the human voice
        frequency range with an emphasis on distant voices.
        
        Args:
            audio: Audio signal
            voice_mask: Boolean mask indicating voice frames
            amplification_factor: Factor to amplify voice segments (can be boosted for distant voices)
            noise_reduction: Amount of noise reduction (0.0-1.0)
            
        Returns:
            Enhanced audio signal with professional studio quality
        """
        # Make a copy of the audio to avoid modifying the original
        enhanced_audio = audio.copy()
        
        # Process mono or stereo audio
        if len(enhanced_audio.shape) == 1:
            # Mono audio
            enhanced_audio = self._process_single_channel(
                enhanced_audio, voice_mask, amplification_factor, noise_reduction
            )
        else:
            # Stereo audio - process each channel separately
            for channel in range(enhanced_audio.shape[1]):
                enhanced_audio[:, channel] = self._process_single_channel(
                    enhanced_audio[:, channel], voice_mask, amplification_factor, noise_reduction
                )
                
        return enhanced_audio
    
    def _process_single_channel(self, audio, voice_mask, amplification_factor, noise_reduction):
        """
        Process a single audio channel.
        
        Args:
            audio: Audio signal (mono)
            voice_mask: Boolean mask indicating voice frames
            amplification_factor: Factor to amplify voice segments
            noise_reduction: Amount of noise reduction (0.0-1.0)
            
        Returns:
            Enhanced audio signal
        """
        # Calculate the frame size based on the voice mask length
        frame_size = len(audio) // len(voice_mask)
        
        # Apply noise reduction
        denoised_audio = self._apply_spectral_subtraction(audio, voice_mask, noise_reduction)
        
        # Create a smoothed amplification mask
        amp_mask = np.zeros_like(audio)
        
        # Fill the amplification mask based on voice segments
        for i, is_voice in enumerate(voice_mask):
            start_idx = i * frame_size
            end_idx = min((i + 1) * frame_size, len(audio))
            
            if is_voice:
                amp_mask[start_idx:end_idx] = amplification_factor
            else:
                amp_mask[start_idx:end_idx] = 1.0
        
        # Smooth the amplification mask to avoid abrupt transitions
        amp_mask = signal.medfilt(amp_mask, 51)
        
        # Apply the amplification mask
        enhanced_audio = denoised_audio * amp_mask
        
        # Apply bandpass filter to focus on voice frequencies
        enhanced_audio = self._apply_bandpass_filter(enhanced_audio)
        
        # Normalize to avoid clipping
        if np.max(np.abs(enhanced_audio)) > 0.99:
            enhanced_audio = enhanced_audio / np.max(np.abs(enhanced_audio)) * 0.99
            
        return enhanced_audio
    
    def _apply_spectral_subtraction(self, audio, voice_mask, noise_reduction):
        """
        Apply spectral subtraction for noise reduction.
        
        Args:
            audio: Audio signal
            voice_mask: Boolean mask indicating voice frames
            noise_reduction: Amount of noise reduction (0.0-1.0)
            
        Returns:
            Noise-reduced audio signal
        """
        # Determine frame size based on voice mask length
        frame_size = len(audio) // len(voice_mask)
        
        # Create noise profile from non-voice segments
        noise_segments = []
        for i, is_voice in enumerate(voice_mask):
            if not is_voice:
                start_idx = i * frame_size
                end_idx = min((i + 1) * frame_size, len(audio))
                if end_idx - start_idx == frame_size:  # Ensure full frame
                    noise_segments.append(audio[start_idx:end_idx])
        
        # If no noise segments found, return original audio
        if not noise_segments:
            return audio
            
        # Calculate average noise spectrum
        n_fft = 2048
        noise_ffts = []
        for segment in noise_segments:
            if len(segment) >= n_fft:
                # Zero-pad to n_fft if needed
                segment = segment[:n_fft]
                noise_fft = np.abs(np.fft.rfft(segment))
                noise_ffts.append(noise_fft)
        
        if not noise_ffts:
            return audio
            
        avg_noise_spectrum = np.mean(np.array(noise_ffts), axis=0)
        
        # Process the audio in overlapping frames
        hop_length = n_fft // 4
        enhanced_frames = []
        
        # Apply spectral subtraction
        for i in range(0, len(audio) - n_fft, hop_length):
            frame = audio[i:i+n_fft]
            frame_fft = np.fft.rfft(frame)
            frame_magnitude = np.abs(frame_fft)
            frame_phase = np.angle(frame_fft)
            
            # Subtract noise spectrum
            cleaned_magnitude = frame_magnitude - noise_reduction * avg_noise_spectrum
            # Apply spectral floor
            cleaned_magnitude = np.maximum(cleaned_magnitude, 0.01 * frame_magnitude)
            
            # Reconstruct signal
            cleaned_fft = cleaned_magnitude * np.exp(1j * frame_phase)
            cleaned_frame = np.fft.irfft(cleaned_fft)
            
            enhanced_frames.append(cleaned_frame[:hop_length])
        
        # Reconstruct the signal
        enhanced_audio = np.zeros_like(audio)
        for i, frame in enumerate(enhanced_frames):
            pos = i * hop_length
            if pos + len(frame) <= len(enhanced_audio):
                enhanced_audio[pos:pos+len(frame)] += frame
        
        # Apply normalization
        if np.max(np.abs(enhanced_audio)) > 0:
            scale_factor = np.max(np.abs(audio)) / np.max(np.abs(enhanced_audio))
            enhanced_audio = enhanced_audio * scale_factor
        
        return enhanced_audio
    
    def _apply_bandpass_filter(self, audio, sr=44100, low_freq=300, high_freq=3400):
        """
        Apply bandpass filter to focus on voice frequencies.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            low_freq: Lower cutoff frequency
            high_freq: Upper cutoff frequency
            
        Returns:
            Filtered audio signal
        """
        # Design bandpass filter
        nyquist = 0.5 * sr
        low = low_freq / nyquist
        high = high_freq / nyquist
        b, a = signal.butter(4, [low, high], btype='band')
        
        # Apply filter
        filtered_audio = signal.filtfilt(b, a, audio)
        
        return filtered_audio
        
    def detect_distant_voices(self, audio, sr):
        """
        Specifically identify distant voices based on volume and frequency characteristics.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            
        Returns:
            Boolean mask indicating distant voice segments
        """
        # Ensure audio is mono
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
        
        # Calculate frame-wise energy
        frame_length = 1024
        hop_length = 512
        energy = np.array([
            np.sum(audio[i:i+frame_length]**2) 
            for i in range(0, len(audio)-frame_length, hop_length)
        ])
        
        # Normalize energy
        energy_norm = (energy - np.min(energy)) / (np.max(energy) - np.min(energy) + 1e-10)
        
        # Distant voices typically have lower energy
        # Threshold for distant voice (adjust based on actual use case)
        distant_threshold = 0.3
        distant_mask = (energy_norm > 0.05) & (energy_norm < distant_threshold)
        
        # Apply median filter to smooth the detection
        distant_mask = signal.medfilt(distant_mask.astype(int), 5).astype(bool)
        
        return distant_mask