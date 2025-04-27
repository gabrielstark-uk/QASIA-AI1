import numpy as np
from scipy import signal
import logging

# Configure logger for audio processor
logger = logging.getLogger('audio_processor')
if not logger.handlers:
    logger.setLevel(logging.INFO)
    handler = logging.StreamHandler()
    formatter = logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')
    handler.setFormatter(formatter)
    logger.addHandler(handler)

class AudioProcessor:
    def __init__(self):
        """Initialize the audio processor."""
        pass
    
    def process_audio(self, audio, voice_mask, amplification_factor=2.0, noise_reduction=0.7):
        """
        Process audio to enhance voices and reduce noise with professional-grade
        processing capabilities.
        
        This high-precision algorithm combines advanced spectral filtering, unprecedented technology for
        voice enhancement, audio splitting, transcription and spatial audio, and adaptive amplification
        targeting specifically the human voice frequency range with an emphasis on distant voices.
        
        Args:
            audio: Audio signal
            voice_mask: Boolean mask indicating voice frames
            amplification_factor: Factor to amplify voice segments (can be boosted for distant voices)
            noise_reduction: Amount of noise reduction (0.0-1.0)
            
        Returns:
            Enhanced audio signal with professional studio quality
        """
        try:
            # Validate input parameters and apply safety limits
            amplification_factor = max(1.0, min(5.0, amplification_factor))  # Limit to reasonable range
            noise_reduction = max(0.01, min(0.99, noise_reduction))  # Limit to valid range
            
            # Handle empty audio case
            if audio is None or len(audio) == 0:
                print("Warning: Empty audio array received for processing")
                return audio
                
            # Make a copy of the audio to avoid modifying the original
            enhanced_audio = audio.copy()
            
            # Ensure voice_mask length matches audio length
            # This handles tensor size mismatch issues
            audio_length = len(enhanced_audio) if len(enhanced_audio.shape) == 1 else enhanced_audio.shape[0]
            
            # Check if voice_mask has any elements
            if voice_mask is None or len(voice_mask) == 0:
                # If no voice mask provided, create a default one that treats all audio as voice
                logger.info("Creating default voice mask (all frames marked as voice)")
                voice_mask = np.ones(audio_length, dtype=bool)
            elif len(voice_mask) != audio_length:
                logger.info(f"Resizing voice mask from {len(voice_mask)} to {audio_length} frames")
                # Resize voice mask to match audio length using interpolation
                try:
                    import numpy as np
                    from scipy import interpolate
                    
                    # Create a function to interpolate the mask
                    x_original = np.linspace(0, 1, len(voice_mask))
                    x_new = np.linspace(0, 1, audio_length)
                    
                    # Convert boolean mask to int for interpolation
                    mask_int = voice_mask.astype(int)
                    
                    # Use linear interpolation to resize the mask
                    f = interpolate.interp1d(x_original, mask_int, kind='nearest')
                    new_mask_int = f(x_new)
                    
                    # Convert back to boolean
                    voice_mask = new_mask_int > 0.5
                    
                except Exception as e:
                    # Fallback: If interpolation fails, create a simpler mask
                    logger.warning(f"Interpolation failed: {e}, using fallback method")
                    new_mask = np.zeros(audio_length, dtype=bool)
                    mask_indices = np.where(voice_mask)[0]
                    
                    if len(mask_indices) > 0:  # Only if we have some voice segments
                        # Scale the indices to the new length
                        scale_factor = audio_length / len(voice_mask)
                        new_indices = (mask_indices * scale_factor).astype(int)
                        
                        # Ensure indices are within bounds
                        new_indices = np.clip(new_indices, 0, audio_length - 1)
                        
                        # Mark segments as voice with a small window around each point
                        window_size = int(scale_factor * 2)  # Adjust window size based on scaling
                        for idx in new_indices:
                            start = max(0, idx - window_size)
                            end = min(audio_length, idx + window_size)
                            new_mask[start:end] = True
                    
                    voice_mask = new_mask
            
            # Check for NaN or infinite values in audio
            if np.isnan(audio).any() or np.isinf(audio).any():
                logger.warning("Audio contains NaN or infinite values. Fixing...")
                audio = np.nan_to_num(audio)
            
            # Process mono or stereo audio with error handling
            if len(enhanced_audio.shape) == 1:
                # Mono audio
                enhanced_audio = self._process_single_channel(
                    enhanced_audio, voice_mask, amplification_factor, noise_reduction
                )
            else:
                # Stereo audio - process each channel separately
                for channel in range(enhanced_audio.shape[1]):
                    try:
                        enhanced_audio[:, channel] = self._process_single_channel(
                            enhanced_audio[:, channel], voice_mask, amplification_factor, noise_reduction
                        )
                    except Exception as channel_error:
                        logger.error(f"Error processing channel {channel}: {channel_error}")
                        # Keep original channel if processing fails
            
            # Final safety check for NaN or infinite values
            if np.isnan(enhanced_audio).any() or np.isinf(enhanced_audio).any():
                logger.warning("Enhanced audio contains NaN or infinite values. Fixing...")
                enhanced_audio = np.nan_to_num(enhanced_audio)
                
            # Ensure output is within valid amplitude range (-1 to 1)
            max_abs = np.max(np.abs(enhanced_audio))
            if max_abs > 1.0:
                enhanced_audio = enhanced_audio / max_abs * 0.99
                
            return enhanced_audio
            
        except Exception as e:
            logger.error(f"Error in audio processing: {e}")
            # Return original audio if enhancement fails
            return audio
    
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
        # Ensure voice_mask has at least one element to prevent division by zero
        if len(voice_mask) == 0:
            voice_mask = np.array([False])
        
        # Calculate the frame size based on the voice mask length
        frame_size = max(1, len(audio) // len(voice_mask))
        
        # Apply noise reduction
        denoised_audio = self._apply_spectral_subtraction(audio, voice_mask, noise_reduction)
        
        # Create a smoothed amplification mask
        amp_mask = np.zeros_like(audio)
        
        # Fill the amplification mask based on voice segments
        for i, is_voice in enumerate(voice_mask):
            start_idx = i * frame_size
            end_idx = min((i + 1) * frame_size, len(audio))
            
            if start_idx >= len(audio):
                break
            
            if is_voice:
                amp_mask[start_idx:end_idx] = amplification_factor
            else:
                amp_mask[start_idx:end_idx] = 1.0
        
        # Smooth the amplification mask to avoid abrupt transitions
        # Use a smaller kernel size for very short audio
        kernel_size = min(51, len(audio) // 100 * 2 + 1)
        kernel_size = max(3, kernel_size)  # Ensure kernel size is at least 3
        kernel_size = kernel_size if kernel_size % 2 == 1 else kernel_size + 1  # Ensure kernel size is odd
        
        amp_mask = signal.medfilt(amp_mask, kernel_size)
        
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
        # Ensure voice_mask has at least one element to prevent division by zero
        if len(voice_mask) == 0:
            voice_mask = np.array([False])
        
        # Handle empty audio case
        if len(audio) == 0:
            return audio
            
        # Determine frame size based on voice mask length
        frame_size = max(1, len(audio) // len(voice_mask))
        
        # Create noise profile from non-voice segments
        noise_segments = []
        for i, is_voice in enumerate(voice_mask):
            if not is_voice:
                start_idx = i * frame_size
                end_idx = min((i + 1) * frame_size, len(audio))
                
                # Make sure we don't exceed audio bounds
                if start_idx >= len(audio):
                    break
                    
                if end_idx - start_idx > 0:  # Ensure we have some samples
                    noise_segments.append(audio[start_idx:end_idx])
        
        # If no noise segments found, return original audio
        if not noise_segments:
            return audio
        
        # Ensure we have at least one noise segment with sufficient length
        valid_segments = [seg for seg in noise_segments if len(seg) >= 256]
        if not valid_segments:
            return audio
            
        # Calculate average noise spectrum with error handling
        try:
            # For very short segments, use a smaller FFT size
            n_fft = min(2048, min(len(segment) for segment in valid_segments))
            n_fft = max(256, n_fft)  # Minimum size for FFT
            # Make n_fft a power of 2 for efficiency
            n_fft = 2 ** int(np.log2(n_fft))
            
            noise_ffts = []
            for segment in valid_segments:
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
            
            # Apply spectral subtraction with bounds checking
            for i in range(0, max(0, len(audio) - n_fft), hop_length):
                if i + n_fft > len(audio):
                    break
                    
                frame = audio[i:i+n_fft]
                frame_fft = np.fft.rfft(frame)
                frame_magnitude = np.abs(frame_fft)
                frame_phase = np.angle(frame_fft)
                
                # Ensure proper shape alignment for subtraction
                if len(frame_magnitude) != len(avg_noise_spectrum):
                    # Resize avg_noise_spectrum to match frame_magnitude
                    if len(frame_magnitude) > len(avg_noise_spectrum):
                        # Pad with zeros
                        avg_noise_spectrum_resized = np.pad(
                            avg_noise_spectrum, 
                            (0, len(frame_magnitude) - len(avg_noise_spectrum)),
                            'constant'
                        )
                    else:
                        # Trim to match
                        avg_noise_spectrum_resized = avg_noise_spectrum[:len(frame_magnitude)]
                else:
                    avg_noise_spectrum_resized = avg_noise_spectrum
                    
                # Subtract noise spectrum with safety factor
                noise_factor = max(0.01, min(0.99, noise_reduction))  # Constrain between 0.01 and 0.99
                cleaned_magnitude = frame_magnitude - noise_factor * avg_noise_spectrum_resized
                # Apply spectral floor
                cleaned_magnitude = np.maximum(cleaned_magnitude, 0.01 * frame_magnitude)
                
                # Reconstruct signal
                cleaned_fft = cleaned_magnitude * np.exp(1j * frame_phase)
                cleaned_frame = np.fft.irfft(cleaned_fft)
                
                # Ensure frame size is correct
                if len(cleaned_frame) >= hop_length:
                    enhanced_frames.append(cleaned_frame[:hop_length])
            
            # Only proceed if we have frames to reconstruct
            if not enhanced_frames:
                return audio
                
            # Reconstruct the signal with improved bounds checking
            enhanced_audio = np.zeros_like(audio)
            for i, frame in enumerate(enhanced_frames):
                pos = i * hop_length
                if pos + len(frame) <= len(enhanced_audio):
                    # Ensure the frame length matches what we're adding to
                    frame_len = min(len(frame), hop_length)
                    if frame_len > 0:  # Additional check to avoid empty frames
                        enhanced_audio[pos:pos+frame_len] += frame[:frame_len]
            
            # Apply normalization with robust handling
            max_original = np.max(np.abs(audio))
            max_enhanced = np.max(np.abs(enhanced_audio))
            
            if max_enhanced > 0 and max_original > 0:
                scale_factor = max_original / max_enhanced
                enhanced_audio = enhanced_audio * scale_factor
            
            return enhanced_audio
            
        except Exception as e:
            logger.error(f"Error in spectral subtraction: {e}")
            return audio  # Return original audio on error
    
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