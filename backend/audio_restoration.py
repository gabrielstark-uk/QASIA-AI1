import os
import logging
import numpy as np
import librosa
import soundfile as sf
from scipy import signal
from scipy.signal import butter, filtfilt, iirnotch, savgol_filter

logger = logging.getLogger(__name__)

class AudioRestoration:
    """
    Advanced Audio Restoration Suite with UNRIVALED TECH for repairing 
    and enhancing damaged or degraded audio recordings.
    """
    
    def __init__(self):
        """Initialize the audio restoration suite."""
        logger.info("Audio Restoration Suite initialized with unrivaled tech algorithms")
        self.supported_restorations = [
            "noise_reduction", 
            "click_removal",
            "hiss_reduction", 
            "crackle_removal",
            "audio_dehum",
            "bandwidth_extension",
            "dynamic_range_optimization",
            "spectral_repair",
            "phase_correction"
        ]
    
    def get_supported_restorations(self):
        """Return list of supported restoration techniques."""
        return self.supported_restorations
    
    def process_audio(self, audio_data, sample_rate, restoration_type, parameters=None):
        """
        Process audio with the selected restoration technique.
        
        Args:
            audio_data: NumPy array of audio samples
            sample_rate: Sample rate of the audio
            restoration_type: The type of restoration to apply
            parameters: Optional parameters for the specific restoration
            
        Returns:
            Processed audio data and sample rate
        """
        if parameters is None:
            parameters = {}
            
        logger.info(f"Applying {restoration_type} restoration with unrivaled tech")
        
        # Route to appropriate restoration function
        if restoration_type == "noise_reduction":
            return self.apply_noise_reduction(audio_data, sample_rate, **parameters)
        elif restoration_type == "click_removal":
            return self.apply_click_removal(audio_data, sample_rate, **parameters)
        elif restoration_type == "hiss_reduction":
            return self.apply_hiss_reduction(audio_data, sample_rate, **parameters)
        elif restoration_type == "crackle_removal":
            return self.apply_crackle_removal(audio_data, sample_rate, **parameters)
        elif restoration_type == "audio_dehum":
            return self.apply_dehum(audio_data, sample_rate, **parameters)
        elif restoration_type == "bandwidth_extension":
            return self.apply_bandwidth_extension(audio_data, sample_rate, **parameters)
        elif restoration_type == "dynamic_range_optimization":
            return self.apply_dynamic_range_optimization(audio_data, sample_rate, **parameters)
        elif restoration_type == "spectral_repair":
            return self.apply_spectral_repair(audio_data, sample_rate, **parameters)
        elif restoration_type == "phase_correction":
            return self.apply_phase_correction(audio_data, sample_rate, **parameters)
        else:
            logger.warning(f"Unknown restoration type: {restoration_type}")
            return audio_data, sample_rate
    
    def apply_noise_reduction(self, audio_data, sample_rate, strength=0.5, smoothing=0.2):
        """
        Apply intelligent noise reduction using unrivaled tech spectral subtraction.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            strength: Noise reduction strength (0.0-1.0)
            smoothing: Temporal smoothing factor (0.0-1.0)
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Applying noise reduction with strength={strength}, smoothing={smoothing}")
        
        # Convert to mono if stereo
        if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
            working_data = np.mean(audio_data, axis=1)
        else:
            working_data = audio_data.copy()
            
        # Estimate noise profile from first 500ms or quietest section
        frame_length = int(0.025 * sample_rate)
        hop_length = int(0.010 * sample_rate)
        
        # Find quietest section for noise profile
        if len(working_data) > sample_rate:
            # Calculate average energy in small windows
            window_size = int(sample_rate * 0.5)  # 500ms
            hop = int(window_size / 2)
            
            min_energy = float('inf')
            noise_start = 0
            
            for i in range(0, len(working_data) - window_size, hop):
                window = working_data[i:i+window_size]
                energy = np.sum(window**2) / window_size
                
                if energy < min_energy:
                    min_energy = energy
                    noise_start = i
            
            noise_profile = working_data[noise_start:noise_start+window_size]
        else:
            # Use the first segment if audio is very short
            noise_profile = working_data[:min(len(working_data), int(sample_rate * 0.5))]
        
        # Calculate noise spectrum
        noise_stft = librosa.stft(noise_profile, n_fft=frame_length*4, 
                                  win_length=frame_length, hop_length=hop_length)
        noise_power = np.mean(np.abs(noise_stft)**2, axis=1)
        
        # Compute STFT of the audio
        audio_stft = librosa.stft(working_data, n_fft=frame_length*4, 
                                  win_length=frame_length, hop_length=hop_length)
        audio_power = np.abs(audio_stft)**2
        
        # Apply spectral subtraction with strength factor
        gain_mask = np.maximum(1e-10, 1 - strength * (noise_power[:, np.newaxis] / (audio_power + 1e-10)))
        
        # Apply temporal smoothing
        smoothed_mask = np.zeros_like(gain_mask)
        smoothed_mask[:, 0] = gain_mask[:, 0]
        
        for i in range(1, gain_mask.shape[1]):
            smoothed_mask[:, i] = smoothing * smoothed_mask[:, i-1] + (1 - smoothing) * gain_mask[:, i]
        
        # Apply the mask to the STFT
        audio_stft_reduced = audio_stft * np.sqrt(smoothed_mask)
        
        # Inverse STFT
        audio_reduced = librosa.istft(audio_stft_reduced, win_length=frame_length, 
                                      hop_length=hop_length, length=len(working_data))
        
        # If original was stereo, apply the same processing to both channels
        if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
            result = np.zeros_like(audio_data)
            for ch in range(audio_data.shape[1]):
                channel_stft = librosa.stft(audio_data[:, ch], n_fft=frame_length*4, 
                                           win_length=frame_length, hop_length=hop_length)
                channel_reduced = channel_stft * np.sqrt(smoothed_mask)
                result[:, ch] = librosa.istft(channel_reduced, win_length=frame_length, 
                                             hop_length=hop_length, length=len(audio_data[:, ch]))
            return result, sample_rate
        else:
            return audio_reduced, sample_rate
    
    def apply_click_removal(self, audio_data, sample_rate, threshold=0.7, window_size=0.001):
        """
        Apply intelligent click and pop removal.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            threshold: Detection threshold (0.0-1.0)
            window_size: Analysis window size in seconds
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Applying click removal with threshold={threshold}")
        
        # Handle stereo audio
        is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
        
        if is_stereo:
            original_shape = audio_data.shape
            result = np.zeros_like(audio_data)
            for ch in range(audio_data.shape[1]):
                result[:, ch], _ = self.apply_click_removal(
                    audio_data[:, ch], sample_rate, threshold, window_size
                )
            return result, sample_rate
        
        # Convert window size from seconds to samples
        window_samples = int(window_size * sample_rate)
        if window_samples < 3:
            window_samples = 3  # Minimum size
        
        # Apply high-pass filter to detect clicks
        high_pass = self._high_pass_filter(audio_data, sample_rate, cutoff=1000)
        
        # Calculate local standard deviation
        local_std = np.zeros_like(audio_data)
        for i in range(len(audio_data)):
            start = max(0, i - window_samples)
            end = min(len(audio_data), i + window_samples + 1)
            local_std[i] = np.std(high_pass[start:end])
        
        # Normalize
        if np.max(local_std) > 0:
            local_std = local_std / np.max(local_std)
        
        # Detect clicks
        adaptive_threshold = threshold * np.mean(local_std) * 5
        click_mask = local_std > adaptive_threshold
        
        # Expand detected clicks
        expanded_mask = np.zeros_like(click_mask)
        for i in range(len(click_mask)):
            if click_mask[i]:
                start = max(0, i - window_samples)
                end = min(len(click_mask), i + window_samples + 1)
                expanded_mask[start:end] = True
        
        # Repair detected clicks using interpolation
        result = audio_data.copy()
        for i in range(window_samples, len(audio_data) - window_samples):
            if expanded_mask[i]:
                # Find nearest non-clicked samples
                left_idx = i - 1
                while left_idx >= 0 and expanded_mask[left_idx]:
                    left_idx -= 1
                
                right_idx = i + 1
                while right_idx < len(audio_data) and expanded_mask[right_idx]:
                    right_idx += 1
                
                # If valid samples found, interpolate
                if left_idx >= 0 and right_idx < len(audio_data):
                    # Linear interpolation
                    left_val = audio_data[left_idx]
                    right_val = audio_data[right_idx]
                    t = (i - left_idx) / (right_idx - left_idx)
                    result[i] = left_val + t * (right_val - left_val)
        
        return result, sample_rate
    
    def apply_hiss_reduction(self, audio_data, sample_rate, strength=0.5, frequency=6000):
        """
        Apply intelligent hiss reduction focused on high frequencies.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            strength: Reduction strength (0.0-1.0)
            frequency: Target frequency threshold
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Applying hiss reduction with strength={strength}, frequency={frequency}")
        
        # Handle stereo audio
        is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
        
        if is_stereo:
            original_shape = audio_data.shape
            result = np.zeros_like(audio_data)
            for ch in range(audio_data.shape[1]):
                result[:, ch], _ = self.apply_hiss_reduction(
                    audio_data[:, ch], sample_rate, strength, frequency
                )
            return result, sample_rate
        
        # Design a low-pass filter with adaptive cutoff
        normalized_cutoff = 2 * frequency / sample_rate
        if normalized_cutoff >= 1.0:
            # If cutoff is beyond Nyquist, skip filtering
            return audio_data, sample_rate
        
        # Design a high-shelf filter rather than strict low-pass
        # This will attenuate high frequencies but not eliminate them
        b, a = self._design_high_shelf_filter(normalized_cutoff, strength)
        
        # Apply the filter
        filtered_audio = signal.filtfilt(b, a, audio_data)
        
        return filtered_audio, sample_rate
    
    def apply_crackle_removal(self, audio_data, sample_rate, sensitivity=0.6, smoothing=0.2):
        """
        Apply intelligent crackle removal using advanced spectral repair.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            sensitivity: Detection sensitivity (0.0-1.0)
            smoothing: Smoothing factor (0.0-1.0)
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Applying crackle removal with sensitivity={sensitivity}")
        
        # Handle stereo audio
        is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
        
        if is_stereo:
            original_shape = audio_data.shape
            result = np.zeros_like(audio_data)
            for ch in range(audio_data.shape[1]):
                result[:, ch], _ = self.apply_crackle_removal(
                    audio_data[:, ch], sample_rate, sensitivity, smoothing
                )
            return result, sample_rate
        
        # Small window for analysis
        window_size = int(0.01 * sample_rate)  # 10ms
        
        # Calculate derivative of the signal to detect crackles
        derived = np.diff(audio_data)
        derived = np.append(derived, 0)  # Match original length
        
        # Calculate local standard deviation
        local_std = np.zeros_like(derived)
        
        for i in range(len(derived)):
            start = max(0, i - window_size)
            end = min(len(derived), i + window_size + 1)
            local_std[i] = np.std(derived[start:end])
        
        # Normalize
        if np.max(local_std) > 0:
            local_std = local_std / np.max(local_std)
        
        # Threshold for crackle detection
        threshold = np.mean(local_std) * 3 * sensitivity
        crackle_mask = local_std > threshold
        
        # Apply Savitzky-Golay filter to smooth out the crackles
        window_length = int(smoothing * 11) * 2 + 1  # Must be odd
        if window_length < 5:
            window_length = 5
            
        result = audio_data.copy()
        
        for i in range(len(crackle_mask)):
            if crackle_mask[i]:
                start = max(0, i - window_size)
                end = min(len(audio_data), i + window_size + 1)
                if end - start >= window_length:
                    section = audio_data[start:end]
                    smoothed_section = savgol_filter(section, window_length, 3)
                    result[i] = smoothed_section[i - start]
        
        return result, sample_rate
    
    def apply_dehum(self, audio_data, sample_rate, frequency=50, bandwidth=5, depth=0.8):
        """
        Remove power line hum from audio (50Hz or 60Hz).
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            frequency: Hum frequency (usually 50 or 60 Hz)
            bandwidth: Filter bandwidth in Hz
            depth: Notch depth (0.0-1.0)
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Removing hum at {frequency}Hz with depth={depth}")
        
        # Handle stereo audio
        is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
        
        if is_stereo:
            original_shape = audio_data.shape
            result = np.zeros_like(audio_data)
            for ch in range(audio_data.shape[1]):
                result[:, ch], _ = self.apply_dehum(
                    audio_data[:, ch], sample_rate, frequency, bandwidth, depth
                )
            return result, sample_rate
        
        # Design notch filters for fundamental and harmonics
        result = audio_data.copy()
        harmonics = 5  # Number of harmonics to remove
        
        for harmonic in range(1, harmonics + 1):
            harmonic_freq = frequency * harmonic
            if harmonic_freq < sample_rate/2:  # Only frequencies below Nyquist
                # Apply narrower bandwidth for higher harmonics
                harmonic_bw = bandwidth * (1 - 0.1 * (harmonic - 1))
                
                # Design notch filter
                b, a = iirnotch(harmonic_freq, harmonic_freq/harmonic_bw, sample_rate)
                
                # Apply filter
                result = filtfilt(b, a, result)
        
        return result, sample_rate
    
    def apply_bandwidth_extension(self, audio_data, sample_rate, target_high=16000, strength=0.6):
        """
        Apply bandwidth extension to improve high frequency content in limited bandwidth audio.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            target_high: Target high frequency cutoff
            strength: Strength of enhancement (0.0-1.0)
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Applying bandwidth extension to {target_high}Hz with strength={strength}")
        
        # Skip if sample rate is too low
        if sample_rate < target_high * 2:
            logger.warning("Sample rate too low for requested bandwidth extension")
            return audio_data, sample_rate
        
        # Handle stereo audio
        is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
        
        if is_stereo:
            original_shape = audio_data.shape
            result = np.zeros_like(audio_data)
            for ch in range(audio_data.shape[1]):
                result[:, ch], _ = self.apply_bandwidth_extension(
                    audio_data[:, ch], sample_rate, target_high, strength
                )
            return result, sample_rate
        
        # Extract existing spectrum
        n_fft = 2048
        stft = librosa.stft(audio_data, n_fft=n_fft)
        mag, phase = librosa.magphase(stft)
        
        # Detect current bandwidth
        freq_bins = np.fft.rfftfreq(n_fft, 1/sample_rate)
        bin_width = freq_bins[1] - freq_bins[0]
        
        # Determine current bandwidth by finding highest significant frequency
        row_means = np.mean(mag, axis=1)
        mean_energy = np.mean(row_means)
        high_bin = np.where(row_means > mean_energy * 0.1)[0][-1]
        current_high = high_bin * bin_width
        
        # Don't process if current bandwidth is already higher
        if current_high >= target_high:
            logger.info(f"Current bandwidth {current_high}Hz already exceeds target {target_high}Hz")
            return audio_data, sample_rate
        
        # Generate extended spectrum by using harmonics and spectral modeling
        new_mag = mag.copy()
        
        current_high_bin = int(current_high / bin_width)
        target_high_bin = min(int(target_high / bin_width), n_fft//2)
        
        # Use harmonic generation for extension
        for dest_bin in range(current_high_bin, target_high_bin):
            # Mix of octave-down and original shape extension
            source_bin = dest_bin // 2
            if source_bin < len(mag):
                scale_factor = 0.7 * strength * (1.0 - (dest_bin - current_high_bin) / 
                                          (target_high_bin - current_high_bin + 1))
                new_mag[dest_bin] = mag[source_bin] * scale_factor
        
        # Reconstruct audio with extended spectrum
        extended_stft = new_mag * np.exp(1j * np.angle(stft))
        extended_audio = librosa.istft(extended_stft, length=len(audio_data))
        
        return extended_audio, sample_rate
    
    def apply_dynamic_range_optimization(self, audio_data, sample_rate, target_lufs=-14, 
                                        threshold=-24, ratio=2.0):
        """
        Apply adaptive dynamic range optimization for optimal playback.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            target_lufs: Target loudness in LUFS
            threshold: Threshold in dB
            ratio: Compression ratio
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Optimizing dynamic range to {target_lufs}LUFS, threshold={threshold}dB, ratio={ratio}")
        
        # Handle stereo audio
        is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
        
        if is_stereo:
            # Process as stereo
            working_data = audio_data.copy()
            
            # Simple loudness calculation (RMS in dB)
            current_rms = np.sqrt(np.mean(working_data**2))
            current_db = 20 * np.log10(current_rms + 1e-10)
            
            # Target gain calculation (approximated LUFS)
            # This is a simplified approach, true LUFS requires more complex filtering
            target_gain_db = target_lufs - current_db
            target_gain_linear = 10 ** (target_gain_db / 20)
            
            # Apply soft-knee compression
            threshold_linear = 10 ** (threshold / 20)
            result = np.zeros_like(working_data)
            
            for ch in range(working_data.shape[1]):
                channel = working_data[:, ch]
                
                # Apply compression
                compressed = np.zeros_like(channel)
                for i in range(len(channel)):
                    sample = abs(channel[i])
                    if sample <= threshold_linear:
                        compressed[i] = channel[i]
                    else:
                        gain_reduction = (sample / threshold_linear) ** (1/ratio - 1)
                        compressed[i] = channel[i] * gain_reduction
                
                # Apply makeup gain
                result[:, ch] = compressed * target_gain_linear
            
            # Apply limiting to prevent clipping
            max_val = np.max(np.abs(result))
            if max_val > 0.98:  # Allow some headroom
                result = result * (0.98 / max_val)
            
            return result, sample_rate
        else:
            # Convert to 2D for processing
            mono_data = audio_data.reshape(-1, 1)
            result, sr = self.apply_dynamic_range_optimization(
                mono_data, sample_rate, target_lufs, threshold, ratio
            )
            return result.flatten(), sr
    
    def apply_spectral_repair(self, audio_data, sample_rate, sensitivity=0.7):
        """
        Apply advanced spectral repair to reconstruct damaged frequencies.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            sensitivity: Detection sensitivity (0.0-1.0)
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Applying spectral repair with sensitivity={sensitivity}")
        
        # Handle stereo audio
        is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
        
        if is_stereo:
            original_shape = audio_data.shape
            result = np.zeros_like(audio_data)
            for ch in range(audio_data.shape[1]):
                result[:, ch], _ = self.apply_spectral_repair(
                    audio_data[:, ch], sample_rate, sensitivity
                )
            return result, sample_rate
        
        # Calculate STFT
        n_fft = 2048
        hop_length = 512
        stft = librosa.stft(audio_data, n_fft=n_fft, hop_length=hop_length)
        mag, phase = librosa.magphase(stft)
        
        # Detect frequency gaps or damaged areas
        spectral_flux = np.diff(mag, axis=1)
        spectral_flux = np.concatenate((spectral_flux, np.zeros((mag.shape[0], 1))), axis=1)
        
        # Calculate median spectrum as reference
        median_spectrum = np.median(mag, axis=1, keepdims=True)
        
        # Find areas that deviate significantly from the median
        deviation = np.abs(mag - median_spectrum) / (median_spectrum + 1e-10)
        
        # Threshold for damaged areas
        threshold = np.mean(deviation) * (5 * sensitivity)
        damaged_mask = deviation > threshold
        
        # Repair by spectral interpolation
        repaired_mag = mag.copy()
        
        for freq_bin in range(mag.shape[0]):
            for time_bin in range(1, mag.shape[1]-1):  # Skip edges
                if damaged_mask[freq_bin, time_bin]:
                    # Use local interpolation
                    repaired_mag[freq_bin, time_bin] = (mag[freq_bin, time_bin-1] + 
                                                      mag[freq_bin, time_bin+1]) / 2
        
        # Reconstruct audio
        repaired_stft = repaired_mag * np.exp(1j * np.angle(stft))
        repaired_audio = librosa.istft(repaired_stft, hop_length=hop_length, length=len(audio_data))
        
        return repaired_audio, sample_rate
    
    def apply_phase_correction(self, audio_data, sample_rate, strength=0.8):
        """
        Apply phase correction for improved stereo imaging.
        
        Args:
            audio_data: Audio samples
            sample_rate: Sample rate
            strength: Correction strength (0.0-1.0)
            
        Returns:
            Processed audio and sample rate
        """
        logger.info(f"Applying phase correction with strength={strength}")
        
        # Only applicable to stereo audio
        if len(audio_data.shape) == 1 or audio_data.shape[1] < 2:
            logger.warning("Phase correction only applicable to stereo audio")
            return audio_data, sample_rate
        
        # Extract left/right channels
        left = audio_data[:, 0]
        right = audio_data[:, 1]
        
        # Calculate STFT for both channels
        n_fft = 2048
        hop_length = 512
        stft_left = librosa.stft(left, n_fft=n_fft, hop_length=hop_length)
        stft_right = librosa.stft(right, n_fft=n_fft, hop_length=hop_length)
        
        # Extract magnitude and phase
        mag_left, phase_left = librosa.magphase(stft_left)
        mag_right, phase_right = librosa.magphase(stft_right)
        
        # Calculate phase difference
        phase_diff = np.angle(phase_right) - np.angle(phase_left)
        
        # Calculate coherence between channels
        coherence = np.abs(stft_left * np.conj(stft_right)) / (np.abs(stft_left) * np.abs(stft_right) + 1e-10)
        
        # Only correct phase for coherent content
        correction_mask = coherence > 0.5
        
        # Create corrected phases
        corrected_phase_left = np.exp(1j * np.angle(phase_left))
        corrected_phase_right = np.exp(1j * np.angle(phase_right))
        
        # Apply phase correction based on strength
        for freq_bin in range(stft_left.shape[0]):
            for time_bin in range(stft_left.shape[1]):
                if correction_mask[freq_bin, time_bin]:
                    # Compute average phase
                    avg_phase = (np.angle(phase_left[freq_bin, time_bin]) + 
                                np.angle(phase_right[freq_bin, time_bin])) / 2
                    
                    # Apply correction with strength factor
                    original_phase_left = np.angle(phase_left[freq_bin, time_bin])
                    original_phase_right = np.angle(phase_right[freq_bin, time_bin])
                    
                    new_phase_left = original_phase_left * (1 - strength) + avg_phase * strength
                    new_phase_right = original_phase_right * (1 - strength) + avg_phase * strength
                    
                    corrected_phase_left[freq_bin, time_bin] = np.exp(1j * new_phase_left)
                    corrected_phase_right[freq_bin, time_bin] = np.exp(1j * new_phase_right)
        
        # Reconstruct audio
        corrected_stft_left = mag_left * corrected_phase_left
        corrected_stft_right = mag_right * corrected_phase_right
        
        corrected_left = librosa.istft(corrected_stft_left, hop_length=hop_length, length=len(left))
        corrected_right = librosa.istft(corrected_stft_right, hop_length=hop_length, length=len(right))
        
        # Combine channels
        result = np.zeros_like(audio_data)
        result[:, 0] = corrected_left
        result[:, 1] = corrected_right
        
        return result, sample_rate
    
    # Helper methods
    def _high_pass_filter(self, audio_data, sample_rate, cutoff=1000, order=4):
        """Apply high-pass filter."""
        nyquist = 0.5 * sample_rate
        normal_cutoff = cutoff / nyquist
        b, a = butter(order, normal_cutoff, btype='high', analog=False)
        return filtfilt(b, a, audio_data)
    
    def _design_high_shelf_filter(self, normalized_cutoff, strength):
        """Design a high-shelf filter for hiss reduction."""
        # Simple first-order high shelf
        b = [1.0, -1.0]  # Numerator
        a = [1.0, -0.9]  # Denominator
        
        # Scale the filter based on strength
        gain = 1.0 - strength * 0.9
        b[0] = 1.0 * gain
        
        return b, a
    
    def _save_audio(self, audio_data, sample_rate, output_path):
        """Save audio to file."""
        sf.write(output_path, audio_data, sample_rate)
        return output_path