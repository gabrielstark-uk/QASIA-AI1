"""
Environmental Sound Removal Module

This module provides functionality for identifying and removing unwanted environmental
sounds from audio recordings, using advanced AI-powered spectral analysis and filtering.
"""

import os
import numpy as np
import librosa
import logging
import scipy
from scipy import signal

logger = logging.getLogger(__name__)

class EnvironmentalSoundRemoval:
    """
    Class for identifying and removing environmental sounds from audio recordings.
    Utilizes AI-powered spectral analysis and adaptive filtering.
    """
    
    # Sound category definitions with their typical frequency ranges
    SOUND_CATEGORIES = {
        'traffic': {
            'name': 'Traffic Noise',
            'freq_ranges': [(50, 300), (500, 2000)],
            'description': 'Cars, trucks, motorcycles and general traffic sounds'
        },
        'construction': {
            'name': 'Construction',
            'freq_ranges': [(100, 500), (1000, 4000)],
            'description': 'Drilling, hammering, saws and construction machinery'
        },
        'crowd': {
            'name': 'Crowd Noise',
            'freq_ranges': [(85, 300), (1000, 3000)],
            'description': 'People talking, crowd murmur and background conversations'
        },
        'wind': {
            'name': 'Wind/Weather',
            'freq_ranges': [(20, 200)],
            'description': 'Wind noise, rain, storms and weather interference'
        },
        'footsteps': {
            'name': 'Footsteps',
            'freq_ranges': [(80, 250)],
            'description': 'Walking, running, and movement sounds'
        },
        'animals': {
            'name': 'Animals',
            'freq_ranges': [(500, 8000)],
            'description': 'Dogs barking, birds, and other animal sounds'
        },
        'urban': {
            'name': 'Urban Environment',
            'freq_ranges': [(50, 500), (1000, 5000)],
            'description': 'City ambience, sirens, and urban background noise'
        },
        'nature': {
            'name': 'Nature Sounds',
            'freq_ranges': [(200, 8000)],
            'description': 'Birds, insects, water, rustling leaves, and nature ambience'
        }
    }
    
    def __init__(self):
        """Initialize the environmental sound removal processor."""
        logger.info("Initializing Environmental Sound Removal module")
        
    def get_sound_categories(self):
        """
        Get the list of supported environmental sound categories.
        
        Returns:
            list: List of category information dictionaries
        """
        return [
            {
                'id': cat_id,
                'name': info['name'],
                'description': info['description']
            }
            for cat_id, info in self.SOUND_CATEGORIES.items()
        ]
    
    def analyze_audio(self, audio, sr):
        """
        Analyze audio to detect environmental sounds.
        
        Args:
            audio (np.ndarray): Audio signal
            sr (int): Sample rate
            
        Returns:
            dict: Detected environmental sounds with confidence scores
        """
        logger.info(f"Analyzing audio for environmental sounds: shape={audio.shape}, sr={sr}")
        
        # Convert stereo to mono if needed
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
        
        # Calculate spectrogram
        D = librosa.stft(audio)
        S_db = librosa.amplitude_to_db(np.abs(D), ref=np.max)
        
        # Detect environmental sounds by analyzing frequency patterns
        detected_sounds = []
        
        for cat_id, info in self.SOUND_CATEGORIES.items():
            # Calculate presence score for this category
            score = self._calculate_category_presence(S_db, sr, info['freq_ranges'])
            
            # If score is above threshold, consider it detected
            if score > 0.2:  # Minimum threshold
                detected_sounds.append({
                    'category': cat_id,
                    'name': info['name'],
                    'confidence': min(1.0, score),  # Cap at 1.0
                    'description': info['description']
                })
                
                logger.info(f"Detected {info['name']} with confidence {score:.2f}")
        
        # Sort by confidence score
        detected_sounds.sort(key=lambda x: x['confidence'], reverse=True)
        
        return detected_sounds
    
    def _calculate_category_presence(self, spectrogram, sr, freq_ranges):
        """
        Calculate the presence score for a specific category based on its frequency ranges.
        
        Args:
            spectrogram (np.ndarray): Audio spectrogram in dB
            sr (int): Sample rate
            freq_ranges (list): List of (min_freq, max_freq) tuples
            
        Returns:
            float: Presence score between 0 and 1
        """
        freqs = librosa.fft_frequencies(sr=sr, n_fft=2 * (spectrogram.shape[0] - 1))
        total_energy = np.sum(spectrogram)
        
        if total_energy == 0:
            return 0.0
        
        # Get energy in the frequency ranges
        range_energy = 0
        for min_freq, max_freq in freq_ranges:
            min_idx = np.argmin(np.abs(freqs - min_freq))
            max_idx = np.argmin(np.abs(freqs - max_freq))
            range_energy += np.sum(spectrogram[min_idx:max_idx+1, :])
        
        # Calculate presence score (normalized)
        score = range_energy / total_energy
        
        # Apply logarithmic scaling to make scores more intuitive
        score = 0.5 * np.log10(1 + 9 * score)
        
        return score
    
    def remove_environmental_sounds(self, audio, sr, categories, intensity=0.75):
        """
        Remove specified environmental sounds from the audio.
        
        Args:
            audio (np.ndarray): Audio signal
            sr (int): Sample rate
            categories (list): List of category IDs to remove
            intensity (float): Removal intensity from 0 to 1
            
        Returns:
            np.ndarray: Processed audio with environmental sounds removed
        """
        logger.info(f"Removing environmental sounds: {categories}, intensity={intensity}")
        
        # If no categories specified, return original
        if not categories:
            return audio
        
        # Convert stereo to mono if needed, and keep track of original shape
        original_shape = audio.shape
        is_stereo = len(original_shape) > 1 and original_shape[1] > 1
        
        if is_stereo:
            # Process channels separately
            left_channel = self._process_single_channel(audio[:, 0], sr, categories, intensity)
            right_channel = self._process_single_channel(audio[:, 1], sr, categories, intensity)
            processed_audio = np.stack([left_channel, right_channel], axis=1)
        else:
            # Mono audio
            processed_audio = self._process_single_channel(audio, sr, categories, intensity)
        
        return processed_audio
    
    def _process_single_channel(self, audio, sr, categories, intensity):
        """
        Process a single audio channel to remove environmental sounds.
        
        Args:
            audio (np.ndarray): Mono audio signal
            sr (int): Sample rate
            categories (list): List of category IDs to remove
            intensity (float): Removal intensity from 0 to 1
            
        Returns:
            np.ndarray: Processed audio
        """
        # STFT
        D = librosa.stft(audio)
        magnitude, phase = librosa.magphase(D)
        
        # Create a filter mask (initialize with ones = no filtering)
        mask = np.ones_like(magnitude)
        
        # Get frequency bin indices
        freqs = librosa.fft_frequencies(sr=sr, n_fft=2 * (magnitude.shape[0] - 1))
        
        # For each category, apply filtering to its frequency ranges
        for cat_id in categories:
            if cat_id in self.SOUND_CATEGORIES:
                freq_ranges = self.SOUND_CATEGORIES[cat_id]['freq_ranges']
                
                for min_freq, max_freq in freq_ranges:
                    min_idx = np.argmin(np.abs(freqs - min_freq))
                    max_idx = np.argmin(np.abs(freqs - max_freq))
                    
                    # Create a smooth transition at the edges of the filter
                    transition_width = int((max_idx - min_idx) * 0.2)
                    
                    # Smoothly reduce the filter mask in this range
                    if transition_width > 0:
                        # Lower transition (fade in)
                        for i in range(transition_width):
                            factor = i / transition_width
                            mask[min_idx + i] *= 1 - (intensity * (1 - factor))
                        
                        # Middle section (full filtering)
                        mask[min_idx + transition_width:max_idx - transition_width + 1] *= 1 - intensity
                        
                        # Upper transition (fade out)
                        for i in range(transition_width):
                            factor = i / transition_width
                            mask[max_idx - transition_width + i] *= 1 - (intensity * (1 - factor))
                    else:
                        # Simple case for narrow ranges
                        mask[min_idx:max_idx+1] *= 1 - intensity
        
        # Apply the filter mask
        filtered_magnitude = magnitude * mask
        
        # Reconstruct the signal
        D_filtered = filtered_magnitude * phase
        processed_audio = librosa.istft(D_filtered)
        
        # Ensure the output has the same length as the input
        if len(processed_audio) < len(audio):
            processed_audio = np.pad(processed_audio, (0, len(audio) - len(processed_audio)))
        elif len(processed_audio) > len(audio):
            processed_audio = processed_audio[:len(audio)]
        
        return processed_audio