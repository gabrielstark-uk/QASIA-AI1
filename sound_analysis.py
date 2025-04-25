import numpy as np
import librosa
import torch
import logging
from scipy import signal

# Configure logging
logger = logging.getLogger(__name__)

class SoundAnalyzer:
    """
    Advanced sound analysis class with military-grade capabilities for detecting
    specific transmission types, age-related patterns, and other classified signals.
    """
    
    def __init__(self):
        """Initialize the sound analyzer."""
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        logger.info(f"SoundAnalyzer initialized using device: {self.device}")
        
        # Initialize detection thresholds
        self.sound_cannon_threshold = 0.75
        self.age_detection_threshold = 0.65
        
    def detect_sound_cannon_transmissions(self, audio, sample_rate):
        """
        Analyze audio for potential sound cannon transmissions.
        Sound cannons typically emit high-intensity directional sound at specific frequencies.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate of the audio
            
        Returns:
            dict: Dictionary with sound cannon detection results
        """
        try:
            # Ensure audio is mono
            if len(audio.shape) > 1:
                audio = np.mean(audio, axis=1)
                
            # Convert to float32
            audio = audio.astype(np.float32)
            
            # Characteristics of sound cannon emissions (based on LRAD and similar technologies)
            # - High intensity in 2.5kHz to 5kHz range (most sensitive human hearing range)
            # - Strong directionality (phase coherence)
            # - Amplitude modulation patterns
            
            # 1. Analyze frequency content
            n_fft = 2048
            spectrogram = np.abs(librosa.stft(audio, n_fft=n_fft))
            
            # 2. Calculate energy in sound cannon typical frequency range (2.5-5kHz)
            freq_bins = librosa.fft_frequencies(sr=sample_rate, n_fft=n_fft)
            cannon_range = (freq_bins >= 2500) & (freq_bins <= 5000)
            cannon_energy = np.mean(spectrogram[cannon_range, :])
            
            # 3. Normalize relative to overall energy
            total_energy = np.mean(spectrogram)
            relative_cannon_energy = cannon_energy / total_energy if total_energy > 0 else 0
            
            # 4. Detect amplitude modulation (typical of sound cannons)
            # Calculate the envelope of the signal
            envelope = np.abs(signal.hilbert(audio))
            
            # Low-pass filter to detect modulation
            b, a = signal.butter(4, 20.0/(sample_rate/2), btype='lowpass')
            modulation = signal.filtfilt(b, a, envelope)
            
            # Calculate modulation depth
            mod_depth = np.max(modulation) / np.mean(modulation) if np.mean(modulation) > 0 else 0
            
            # 5. Analyze phase coherence (indicator of directional sound)
            phase_coherence = self._calculate_phase_coherence(audio, n_fft)
            
            # 6. Combine factors to determine likelihood of sound cannon presence
            cannon_score = (
                0.4 * min(relative_cannon_energy * 3, 1.0) +  # Frequency content
                0.3 * min(mod_depth / 5, 1.0) +               # Modulation depth
                0.3 * phase_coherence                         # Directional coherence
            )
            
            # Determine confidence level
            confidence = min(cannon_score * 1.25, 1.0)  # Scale up but cap at 1.0
            
            # Classify based on confidence
            if confidence >= self.sound_cannon_threshold:
                classification = "high_probability"
            elif confidence >= self.sound_cannon_threshold * 0.7:
                classification = "medium_probability"
            elif confidence >= self.sound_cannon_threshold * 0.4:
                classification = "low_probability"
            else:
                classification = "not_detected"
                
            # Create result dictionary
            result = {
                "detected": confidence >= self.sound_cannon_threshold,
                "classification": classification,
                "confidence": float(confidence),
                "frequency_content_score": float(min(relative_cannon_energy * 3, 1.0)),
                "modulation_score": float(min(mod_depth / 5, 1.0)),
                "directionality_score": float(phase_coherence),
                "primary_frequency": float(freq_bins[np.argmax(np.mean(spectrogram, axis=1))]),
                "details": {
                    "cannon_range_energy": float(cannon_energy),
                    "total_energy": float(total_energy),
                    "modulation_depth": float(mod_depth)
                }
            }
            
            logger.info(f"Sound cannon analysis complete: {classification} (confidence: {confidence:.2f})")
            
            return result
            
        except Exception as e:
            logger.error(f"Error in sound cannon detection: {str(e)}")
            return {
                "detected": False,
                "classification": "error",
                "confidence": 0.0,
                "error": str(e)
            }
    
    def analyze_age_related_transmissions(self, audio, sample_rate):
        """
        Analyze audio for age-related characteristics (frequency range audibility).
        Different age groups have different hearing ranges, especially in higher frequencies.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate of the audio
            
        Returns:
            dict: Dictionary with age range analysis results
        """
        try:
            # Ensure audio is mono
            if len(audio.shape) > 1:
                audio = np.mean(audio, axis=1)
                
            # Convert to float32
            audio = audio.astype(np.float32)
            
            # Frequency ranges by age group
            # Younger people can typically hear higher frequencies
            age_ranges = {
                "under_18": (20, 20000),    # Full range
                "18_to_30": (20, 18000),    # Slight reduction in upper range
                "30_to_45": (20, 16000),    # Further reduction in upper range
                "45_to_60": (20, 14000),    # Moderate reduction in upper range
                "over_60": (20, 12000)      # Significant reduction in upper range
            }
            
            # 1. Calculate spectrogram
            n_fft = 2048
            spectrogram = np.abs(librosa.stft(audio, n_fft=n_fft))
            freq_bins = librosa.fft_frequencies(sr=sample_rate, n_fft=n_fft)
            
            # 2. Calculate energy in different frequency bands
            band_energies = {}
            total_energy = np.sum(spectrogram)
            
            # Calculate energy in each age-specific frequency range
            for age_group, (low_freq, high_freq) in age_ranges.items():
                mask = (freq_bins >= low_freq) & (freq_bins <= high_freq)
                band_energy = np.sum(spectrogram[mask, :])
                normalized_energy = band_energy / total_energy if total_energy > 0 else 0
                band_energies[age_group] = float(normalized_energy)
            
            # 3. Analyze specifically targeted frequencies
            # Some high frequencies are only audible to younger people
            youth_targeted_score = 0.0
            
            # Check for significant energy in very high frequencies (16-20kHz)
            youth_mask = (freq_bins >= 16000) & (freq_bins <= 20000)
            youth_energy = np.sum(spectrogram[youth_mask, :])
            youth_targeted_score = youth_energy / total_energy if total_energy > 0 else 0
            
            # 4. Determine if there's age-targeted content
            # - High content in youth-only frequencies suggests targeting younger individuals
            # - Absence of high-frequency content suggests targeting older individuals
            # - Even distribution suggests no specific targeting
            
            age_targeting = None
            targeting_confidence = 0.0
            
            # Significant energy in youth-only frequencies suggests youth targeting
            if youth_targeted_score > 0.15:  # Threshold for significance
                age_targeting = "youth_targeted"
                targeting_confidence = min(youth_targeted_score * 3, 1.0)  # Scale for confidence
            
            # Absence of high frequencies suggests targeting older individuals
            # Calculate ratio of lower to higher frequencies
            low_freq_mask = (freq_bins >= 20) & (freq_bins <= 8000)
            high_freq_mask = (freq_bins > 8000) & (freq_bins <= 20000)
            
            low_freq_energy = np.sum(spectrogram[low_freq_mask, :])
            high_freq_energy = np.sum(spectrogram[high_freq_mask, :])
            
            low_to_high_ratio = (low_freq_energy / high_freq_energy if high_freq_energy > 0 else float('inf'))
            
            if low_to_high_ratio > 10 and age_targeting is None:  # Strong bias toward lower frequencies
                age_targeting = "older_targeted"
                targeting_confidence = min(low_to_high_ratio / 20, 1.0)  # Scale for confidence
                
            # If no clear targeting is found
            if age_targeting is None:
                age_targeting = "no_specific_targeting"
                max_deviation = max(abs(band_energies[age] - 0.2) for age in band_energies)
                targeting_confidence = 1.0 - min(max_deviation * 5, 1.0)  # Higher when energy is evenly distributed
                
            # 5. Create detailed result
            result = {
                "age_targeting": age_targeting,
                "targeting_confidence": float(targeting_confidence),
                "frequency_distribution": band_energies,
                "youth_frequency_content": float(youth_targeted_score),
                "low_to_high_frequency_ratio": float(low_to_high_ratio) if low_to_high_ratio != float('inf') else 100.0,
                "audible_age_ranges": {
                    "under_18": True,  # Always audible to all age groups
                    "18_to_30": True,
                    "30_to_45": True,
                    "45_to_60": band_energies["over_60"] / band_energies["under_18"] > 0.7 if band_energies["under_18"] > 0 else True,
                    "over_60": band_energies["over_60"] / band_energies["under_18"] > 0.85 if band_energies["under_18"] > 0 else True
                }
            }
            
            logger.info(f"Age-related transmission analysis complete: {age_targeting} (confidence: {targeting_confidence:.2f})")
            
            return result
            
        except Exception as e:
            logger.error(f"Error in age-related transmission analysis: {str(e)}")
            return {
                "age_targeting": "error",
                "targeting_confidence": 0.0,
                "error": str(e)
            }
    
    def _calculate_phase_coherence(self, audio, n_fft):
        """
        Calculate phase coherence across frequency bins,
        which is an indicator of directional sound like sound cannons.
        
        Args:
            audio: Audio signal
            n_fft: FFT size
            
        Returns:
            float: Phase coherence score (0.0-1.0)
        """
        # Calculate STFT
        stft = librosa.stft(audio, n_fft=n_fft)
        
        # Extract phase information
        phase = np.angle(stft)
        
        # Calculate phase differences between adjacent frames
        phase_diff = np.diff(phase, axis=1)
        
        # Circular wrap phase differences to [-pi, pi]
        phase_diff = (phase_diff + np.pi) % (2 * np.pi) - np.pi
        
        # Calculate consistency of phase differences over time
        phase_consistency = np.abs(np.mean(np.exp(1j * phase_diff), axis=1))
        
        # Average consistency across relevant frequency bins (mid-high range where sound cannons operate)
        freq_bins = librosa.fft_frequencies(sr=22050, n_fft=n_fft)  # Default sr in librosa
        relevant_bins = (freq_bins >= 1000) & (freq_bins <= 6000)
        
        if not np.any(relevant_bins):
            return 0.0
            
        coherence_score = np.mean(phase_consistency[relevant_bins])
        
        return float(coherence_score)