import numpy as np
import librosa
import scipy.signal as signal

class AudioProcessor:
    def __init__(self):
        """Initialize the audio processor."""
        pass
    
    def process_audio(self, audio, voice_mask, amplification_factor=2.0, noise_reduction=0.7):
        """
        Process audio to enhance voices and reduce noise.
        
        Args:
            audio: Audio signal
            voice_mask: Boolean mask indicating voice frames
            amplification_factor: Factor to amplify voice segments
            noise_reduction: Amount of noise reduction (0.0-1.0)
            
        Returns:
            Enhanced audio signal
        """
        # Handle mono/stereo
        is_stereo = len(audio.shape) > 1 and audio.shape[1] > 1
        
        if is_stereo:
            # Process each channel separately
            left_channel = self._process_single_channel(
                audio[:, 0], voice_mask, amplification_factor, noise_reduction
            )
            right_channel = self._process_single_channel(
                audio[:, 1], voice_mask, amplification_factor, noise_reduction
            )
            enhanced_audio = np.stack([left_channel, right_channel], axis=1)
        else:
            # Process mono audio
            enhanced_audio = self._process_single_channel(
                audio, voice_mask, amplification_factor, noise_reduction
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
        # Create a copy of the audio to avoid modifying the original
        enhanced_audio = audio.copy()
        
        # Step 1: Spectral subtraction for noise reduction
        if noise_reduction > 0:
            enhanced_audio = self._apply_spectral_subtraction(
                enhanced_audio, voice_mask, noise_reduction
            )
        
        # Step 2: Amplify voice segments
        if amplification_factor > 1.0:
            enhanced_audio[voice_mask] *= amplification_factor
            
            # Normalize to prevent clipping
            if np.max(np.abs(enhanced_audio)) > 1.0:
                enhanced_audio = enhanced_audio / np.max(np.abs(enhanced_audio))
        
        # Step 3: Apply gentle bandpass filter to focus on voice frequencies (300-3400 Hz)
        enhanced_audio = self._apply_bandpass_filter(enhanced_audio)
        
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
        # Get noise profile from non-voice segments
        noise_mask = ~voice_mask
        if np.any(noise_mask):
            noise_sample = audio[noise_mask]
            
            # Perform FFT on audio
            n_fft = 2048
            D = librosa.stft(audio, n_fft=n_fft)
            
            # Estimate noise spectrum
            noise_D = librosa.stft(noise_sample, n_fft=n_fft)
            noise_spectrum = np.mean(np.abs(noise_D)**2, axis=1)
            
            # Spectral subtraction
            magnitude = np.abs(D)
            phase = np.angle(D)
            
            # Subtract noise spectrum with scaling factor
            magnitude_subtracted = magnitude - (noise_reduction * np.reshape(noise_spectrum, (-1, 1)))
            magnitude_subtracted = np.maximum(magnitude_subtracted, 0.01 * magnitude)  # Spectral floor
            
            # Reconstruct signal
            D_subtracted = magnitude_subtracted * np.exp(1j * phase)
            enhanced_audio = librosa.istft(D_subtracted, length=len(audio))
            
            return enhanced_audio
        else:
            return audio
    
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
        # Normalize frequencies
        nyquist = 0.5 * sr
        low = low_freq / nyquist
        high = high_freq / nyquist
        
        # Design filter
        b, a = signal.butter(4, [low, high], btype='band')
        
        # Apply filter
        filtered_audio = signal.lfilter(b, a, audio)
        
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
        # Calculate the short-time energy
        frame_length = 1024
        hop_length = 512
        energy = librosa.feature.rms(y=audio, frame_length=frame_length, hop_length=hop_length)[0]
        
        # Normalize energy
        energy_normalized = energy / np.max(energy) if np.max(energy) > 0 else energy
        
        # Low energy segments (below 30% of max) might be distant voices or noise
        low_energy_mask = energy_normalized < 0.3
        
        # Extend mask to full audio length
        full_mask = np.zeros_like(audio, dtype=bool)
        for i, is_low in enumerate(low_energy_mask):
            start = i * hop_length
            end = min(start + frame_length, len(audio))
            if is_low:
                full_mask[start:end] = True
                
        return full_mask
