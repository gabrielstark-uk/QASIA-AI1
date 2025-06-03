"""
Optimized Audio Processor

This module enhances the core AudioProcessor class with platform-specific optimizations
to ensure optimal performance across different hardware configurations, particularly:
- Apple Silicon (M1/M2/M3)
- Intel processors (Windows/macOS)
- ARM-based devices

It applies the detected platform capabilities to choose the most efficient processing
methods and parameters for each platform.
"""

import os
import logging
import numpy as np
from typing import Dict, Tuple, Optional, List, Union, Any

from backend.utils.platform_compatibility_fixed import (
    detect_platform, 
    detect_architecture,
    get_optimized_parameters,
    get_fallback_features,
    report_system_info,
    PLATFORM_MACOS,
    PLATFORM_WINDOWS,
    PLATFORM_LINUX,
    ARCH_APPLE_SILICON,
    ARCH_X64,
    ARCH_X86,
    ARCH_ARM64,
    ARCH_ARM,
)

from audio_processor import AudioProcessor

# Configure logging
logger = logging.getLogger(__name__)

class OptimizedAudioProcessor(AudioProcessor):
    """
    Enhanced AudioProcessor with platform-specific optimizations.
    Extends the base AudioProcessor with optimizations for different platforms.
    """
    
    def __init__(self):
        """
        Initialize the optimized audio processor with platform-specific enhancements.
        """
        super().__init__()
        
        # Detect platform and get optimized parameters
        self.platform = detect_platform()
        self.architecture = detect_architecture()
        self.optimized_params = get_optimized_parameters()
        self.fallbacks = get_fallback_features()
        self.system_info = report_system_info()
        
        # Log system information
        logger.info(f"Optimized Audio Processor initialized for {self.platform}/{self.architecture}")
        logger.info(f"CPU: {self.system_info['cpu_model']}")
        logger.info(f"Workers: {self.optimized_params['audio_processing']['worker_count']}")
        
        # Apply optimizations based on platform
        self._apply_platform_optimizations()
    
    def _apply_platform_optimizations(self):
        """Apply platform-specific optimizations to processing parameters."""
        audio_params = self.optimized_params["audio_processing"]
        
        # Set optimized chunk size
        self.chunk_size_seconds = audio_params["chunk_size_seconds"]
        
        # Configure threading/parallelism
        self.use_parallel = audio_params["parallel_processing"]
        self.worker_count = audio_params["worker_count"]
        
        # Configure precision
        self.high_precision = audio_params["use_high_precision"]
        
        # Apply specific optimizations by platform
        if self.platform == PLATFORM_MACOS and self.architecture == ARCH_APPLE_SILICON:
            self._optimize_for_apple_silicon()
        elif self.platform == PLATFORM_WINDOWS and self.architecture in [ARCH_X64, ARCH_X86]:
            self._optimize_for_windows_intel()
        elif self.platform == PLATFORM_LINUX and self.architecture in [ARCH_X64, ARCH_X86]:
            self._optimize_for_linux_intel()
        elif self.architecture in [ARCH_ARM, ARCH_ARM64]:
            self._optimize_for_arm()
        
        # Apply any fallbacks needed
        self._apply_fallbacks()
    
    def _optimize_for_apple_silicon(self):
        """Apply Apple Silicon (M1/M2/M3) specific optimizations."""
        logger.info("Applying Apple Silicon optimizations")
        
        # Apple Silicon works well with float16 precision for many operations
        if not self.high_precision:
            self.precision = "float16"
        else:
            self.precision = "float32"
        
        # Enable GPU acceleration for FFT and other operations
        self.use_accelerated_fft = True
        
        # M-series chips have unified memory, so we can be a bit more aggressive
        self.buffer_size_mb = 64  # Larger buffer size works well
        
        # Enable metal acceleration if available
        try:
            import torch
            if torch.backends.mps.is_available():
                logger.info("Metal Performance Shaders (MPS) support detected")
                self.use_metal = True
            else:
                self.use_metal = False
        except (ImportError, AttributeError):
            self.use_metal = False
    
    def _optimize_for_windows_intel(self):
        """Apply Windows Intel-specific optimizations."""
        logger.info("Applying Windows Intel optimizations")
        
        # Check if AVX is available and enable SIMD optimizations
        if "avx" in self.system_info["capabilities"]:
            self.use_simd = True
            logger.info("Using AVX SIMD optimizations")
        elif "sse4" in self.system_info["capabilities"]:
            self.use_simd = True
            self.simd_level = "sse4"
            logger.info("Using SSE4 SIMD optimizations")
        else:
            self.use_simd = False
            
        # Windows has more memory fragmentation, use smaller chunks
        self.buffer_size_mb = 32
        
        # Use standard float32 precision for best compatibility
        self.precision = "float32"
    
    def _optimize_for_linux_intel(self):
        """Apply Linux Intel-specific optimizations."""
        logger.info("Applying Linux Intel optimizations")
        
        # Linux systems often have better memory management, can use larger buffers
        self.buffer_size_mb = 48
        
        # Check for AVX support for SIMD optimizations
        if "avx2" in self.system_info["capabilities"]:
            self.use_simd = True
            self.simd_level = "avx2"
            logger.info("Using AVX2 SIMD optimizations")
        elif "avx" in self.system_info["capabilities"]:
            self.use_simd = True
            self.simd_level = "avx"
            logger.info("Using AVX SIMD optimizations")
        
        # Use standard float32 precision for best compatibility
        self.precision = "float32"
    
    def _optimize_for_arm(self):
        """Apply ARM-specific optimizations (not Apple Silicon)."""
        logger.info("Applying ARM optimizations")
        
        # ARM devices often have more limited resources
        self.buffer_size_mb = 16
        
        # Use reduced precision if not Apple Silicon
        if self.architecture != ARCH_APPLE_SILICON:
            self.precision = "float16"
            
        # Check for NEON support
        if "neon" in self.system_info["capabilities"]:
            self.use_simd = True
            self.simd_level = "neon"
            logger.info("Using NEON SIMD optimizations")
        
        # For low-power ARM devices, limit worker count further
        if self.worker_count > 2:
            self.worker_count = 2
            logger.info("Reduced worker count for ARM platform")
    
    def _apply_fallbacks(self):
        """Apply any necessary fallbacks for limited hardware."""
        if self.fallbacks["use_simple_fft"]:
            logger.info("Using simple FFT implementation")
            self.fft_implementation = "simple"
        else:
            self.fft_implementation = "advanced"
            
        if self.fallbacks["use_simple_filters"]:
            logger.info("Using simple filter implementation")
            self.filter_implementation = "simple"
        else:
            self.filter_implementation = "advanced"
            
        if self.fallbacks["reduce_precision"]:
            logger.info("Using reduced precision")
            self.precision = "float16"
            
        # Apply CPU-only mode if needed
        self.use_gpu = not self.fallbacks["use_cpu_only"]
    
    def process_audio(self, audio, voice_mask, amplification_factor=2.0, noise_reduction=0.7):
        """
        Process audio with platform-optimized settings.
        
        This overrides the base implementation to apply platform-specific optimizations.
        
        Args:
            audio: Audio signal
            voice_mask: Boolean mask indicating voice frames
            amplification_factor: Factor to amplify voice segments
            noise_reduction: Amount of noise reduction (0.0-1.0)
            
        Returns:
            Enhanced audio signal
        """
        # Log processing parameters
        logger.info(f"Processing audio: platform={self.platform}, arch={self.architecture}")
        
        # Apply platform-specific preprocessing
        audio, voice_mask = self._platform_preprocess(audio, voice_mask)
        
        # Call the parent implementation with potentially modified parameters
        result = super().process_audio(
            audio, 
            voice_mask, 
            amplification_factor=amplification_factor, 
            noise_reduction=noise_reduction
        )
        
        # Apply platform-specific postprocessing
        result = self._platform_postprocess(result)
        
        return result
    
    def _platform_preprocess(self, audio, voice_mask):
        """Apply platform-specific preprocessing to audio."""
        # Check and convert precision
        if self.precision == "float16" and audio.dtype != np.float16:
            audio = audio.astype(np.float16)
        elif self.precision == "float32" and audio.dtype != np.float32:
            audio = audio.astype(np.float32)
        
        # Check for and handle NaN/Inf values that can cause issues on some platforms
        if np.isnan(audio).any() or np.isinf(audio).any():
            logger.warning("Found NaN/Inf values in audio, fixing...")
            audio = np.nan_to_num(audio)
        
        return audio, voice_mask
    
    def _platform_postprocess(self, audio):
        """Apply platform-specific postprocessing to audio."""
        # Ensure audio data is in the expected format for the platform
        if self.platform == PLATFORM_WINDOWS:
            # Windows audio APIs typically expect float32
            if audio.dtype != np.float32:
                audio = audio.astype(np.float32)
        
        # Final check for NaN/Inf values that might have been introduced
        if np.isnan(audio).any() or np.isinf(audio).any():
            logger.warning("Found NaN/Inf values in processed audio, fixing...")
            audio = np.nan_to_num(audio)
        
        return audio
    
    def _apply_bandpass_filter(self, audio, sr=44100, low_freq=300, high_freq=3400):
        """
        Apply optimized bandpass filter implementation.
        
        This overrides the base implementation to use platform-specific optimizations.
        """
        # Use simple implementation if needed
        if self.filter_implementation == "simple":
            return self._apply_simple_bandpass_filter(audio, sr, low_freq, high_freq)
        
        # Otherwise use the parent implementation
        return super()._apply_bandpass_filter(audio, sr, low_freq, high_freq)
    
    def _apply_simple_bandpass_filter(self, audio, sr, low_freq, high_freq):
        """
        Simple bandpass filter implementation for platforms with limited resources.
        
        This is a fallback for when the standard implementation is too resource-intensive.
        """
        from scipy.signal import butter, filtfilt
        
        # Design a simple Butterworth bandpass filter
        nyquist = 0.5 * sr
        low = low_freq / nyquist
        high = high_freq / nyquist
        b, a = butter(2, [low, high], btype='band')
        
        # Apply the filter (filtfilt is more stable on limited platforms)
        filtered = filtfilt(b, a, audio)
        
        return filtered
    
    def _apply_spectral_subtraction(self, audio, voice_mask, noise_reduction):
        """
        Apply optimized spectral subtraction.
        
        This overrides the base implementation to use platform-specific optimizations.
        """
        # If using simple FFT, use a simplified implementation
        if self.fft_implementation == "simple":
            return self._apply_simple_spectral_subtraction(audio, voice_mask, noise_reduction)
        
        # Otherwise use the parent implementation
        return super()._apply_spectral_subtraction(audio, voice_mask, noise_reduction)
    
    def _apply_simple_spectral_subtraction(self, audio, voice_mask, noise_reduction):
        """
        Simple spectral subtraction implementation for platforms with limited resources.
        
        This is a fallback for when the standard implementation is too resource-intensive.
        """
        # Simple implementation with minimal computation
        # Find non-voice sections as noise reference
        noise_mask = ~voice_mask
        
        # If no clear noise sections found, use a heuristic approach
        if not np.any(noise_mask):
            # Use the quietest 10% of the signal as noise reference
            rms = np.sqrt(np.mean(audio**2))
            noise_mask = np.abs(audio) < (rms * 0.5)
        
        # Extract noise profile (simple average of noise sections)
        noise_profile = np.mean(np.abs(audio[noise_mask])) if np.any(noise_mask) else 0.01
        
        # Apply noise reduction via simple subtraction with flooring
        reduction_factor = noise_reduction * noise_profile
        result = np.sign(audio) * np.maximum(np.abs(audio) - reduction_factor, 0)
        
        return result