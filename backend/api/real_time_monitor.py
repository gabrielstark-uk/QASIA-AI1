import time
import threading
import numpy as np
from collections import deque
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class RealTimeMonitor:
    """
    Real-time audio monitoring system that continuously analyzes audio streams
    and adaptively enhances based on detected characteristics.
    """
    def __init__(self, buffer_size=10, analysis_interval=0.5):
        """
        Initialize the real-time monitor.
        
        Args:
            buffer_size: Size of the buffer to store audio analysis results
            analysis_interval: Time interval between analyses in seconds
        """
        self.buffer_size = buffer_size
        self.analysis_interval = analysis_interval
        self.audio_buffer = deque(maxlen=buffer_size)
        self.metrics_buffer = deque(maxlen=buffer_size)
        self.enhancement_params = {
            'noise_reduction': 0.5,
            'voice_amplification': 1.5,
            'clarity_boost': 0.3,
            'adaptive_mode': True
        }
        self.is_monitoring = False
        self.monitor_thread = None
        self.callbacks = []
        self._last_analysis_time = 0
        self.environment_classification = "normal"
        self.detected_issues = []
        
    def start_monitoring(self):
        """Start real-time monitoring in a separate thread."""
        if self.is_monitoring:
            logger.warning("Monitoring already active")
            return False
            
        self.is_monitoring = True
        self.monitor_thread = threading.Thread(target=self._monitoring_loop)
        self.monitor_thread.daemon = True
        self.monitor_thread.start()
        logger.info("Real-time monitoring started")
        return True
        
    def stop_monitoring(self):
        """Stop the real-time monitoring thread."""
        if not self.is_monitoring:
            logger.warning("Monitoring not active")
            return False
            
        self.is_monitoring = False
        if self.monitor_thread:
            self.monitor_thread.join(timeout=2.0)
        logger.info("Real-time monitoring stopped")
        return True
        
    def add_audio_chunk(self, audio_chunk, sample_rate):
        """
        Add a new audio chunk to the monitor for analysis.
        
        Args:
            audio_chunk: NumPy array of audio samples
            sample_rate: Sample rate of the audio
        """
        # Store the audio chunk in the buffer
        timestamp = time.time()
        self.audio_buffer.append({
            'audio': audio_chunk,
            'sr': sample_rate,
            'timestamp': timestamp
        })
        
        # Check if it's time for a new analysis
        current_time = time.time()
        if current_time - self._last_analysis_time >= self.analysis_interval:
            self._analyze_recent_audio()
            self._last_analysis_time = current_time
            
    def register_callback(self, callback_fn):
        """
        Register a callback function to be called when enhancement parameters change.
        The callback should accept enhancement_params as an argument.
        """
        if callable(callback_fn) and callback_fn not in self.callbacks:
            self.callbacks.append(callback_fn)
            return True
        return False
        
    def unregister_callback(self, callback_fn):
        """Remove a callback function from the notification list."""
        if callback_fn in self.callbacks:
            self.callbacks.remove(callback_fn)
            return True
        return False
        
    def get_current_enhancement_params(self):
        """Get the current enhancement parameters."""
        return self.enhancement_params.copy()
        
    def set_enhancement_params(self, params):
        """
        Manually set enhancement parameters.
        
        Args:
            params: Dictionary of enhancement parameters to set
        """
        # Update only the provided parameters
        for key, value in params.items():
            if key in self.enhancement_params:
                self.enhancement_params[key] = value
                
        # Notify all registered callbacks
        self._notify_callbacks()
        return self.enhancement_params.copy()
        
    def get_monitoring_status(self):
        """Get the current monitoring status."""
        return {
            'active': self.is_monitoring,
            'buffer_size': len(self.audio_buffer),
            'environment': self.environment_classification,
            'detected_issues': self.detected_issues,
            'enhancement_params': self.enhancement_params.copy(),
            'last_analysis': self._last_analysis_time
        }
        
    def _monitoring_loop(self):
        """Main monitoring loop that runs in a separate thread."""
        logger.info("Monitoring loop started")
        while self.is_monitoring:
            time.sleep(0.1)  # Sleep to prevent high CPU usage
            
            # Perform periodic tasks if needed
            # Most analysis is triggered by add_audio_chunk
            
    def _analyze_recent_audio(self):
        """Analyze recent audio chunks to detect characteristics and adapt enhancement."""
        if not self.audio_buffer:
            return
            
        # Get the most recent audio chunks for analysis
        recent_chunks = list(self.audio_buffer)[-3:]  # Last 3 chunks
        if not recent_chunks:
            return
            
        # Extract audio and compute metrics
        audio_data = [chunk['audio'] for chunk in recent_chunks]
        
        # Calculate audio metrics
        metrics = self._calculate_audio_metrics(audio_data)
        self.metrics_buffer.append(metrics)
        
        # Classify the environment based on metrics
        self._classify_environment(metrics)
        
        # Detect any audio issues
        self._detect_audio_issues(metrics)
        
        # Adapt enhancement parameters if adaptive mode is on
        if self.enhancement_params['adaptive_mode']:
            self._adapt_enhancement_params(metrics)
            self._notify_callbacks()
            
    def _calculate_audio_metrics(self, audio_chunks):
        """
        Calculate various audio metrics from chunks of audio data.
        
        Args:
            audio_chunks: List of audio arrays
            
        Returns:
            Dictionary of audio metrics
        """
        # Combine audio chunks for analysis
        if not audio_chunks:
            return {}
            
        combined = np.concatenate(audio_chunks) if len(audio_chunks) > 1 else audio_chunks[0]
        
        # Calculate basic metrics
        metrics = {
            'rms': np.sqrt(np.mean(combined**2)),  # Root mean square (volume)
            'peak': np.max(np.abs(combined)),  # Peak amplitude
            'dynamic_range': np.max(np.abs(combined)) / (np.mean(np.abs(combined)) + 1e-8),
            'zero_crossings': np.sum(np.diff(np.signbit(combined).astype(int))),
            'spectral_centroid': 0,  # Placeholder - would require FFT
            'noise_level': 0,  # Placeholder - would require more complex analysis
            'timestamp': time.time()
        }
        
        # Estimate noise level (simplified version)
        # In a real implementation, this would use more advanced techniques
        sorted_amplitudes = np.sort(np.abs(combined))
        noise_level = np.mean(sorted_amplitudes[:int(len(sorted_amplitudes) * 0.2)])
        metrics['noise_level'] = noise_level
        
        # Estimate SNR (signal-to-noise ratio)
        signal_level = metrics['rms']
        if noise_level > 0:
            metrics['estimated_snr'] = 20 * np.log10(signal_level / (noise_level + 1e-8))
        else:
            metrics['estimated_snr'] = 100  # High value for very low noise
            
        return metrics
        
    def _classify_environment(self, metrics):
        """
        Classify the audio environment based on metrics.
        
        Args:
            metrics: Dictionary of audio metrics
        """
        # Simple rule-based classification
        # In a production system, this would use a machine learning classifier
        noise_level = metrics.get('noise_level', 0)
        snr = metrics.get('estimated_snr', 0)
        
        if noise_level > 0.1 and snr < 10:
            self.environment_classification = "noisy"
        elif noise_level < 0.02 and snr > 30:
            self.environment_classification = "quiet"
        elif snr > 15 and snr < 30:
            self.environment_classification = "normal"
        else:
            self.environment_classification = "unknown"
            
    def _detect_audio_issues(self, metrics):
        """
        Detect potential audio issues based on metrics.
        
        Args:
            metrics: Dictionary of audio metrics
        """
        issues = []
        
        # Check for clipping
        if metrics.get('peak', 0) > 0.95:
            issues.append("audio_clipping")
            
        # Check for low signal
        if metrics.get('rms', 0) < 0.01:
            issues.append("low_signal")
            
        # Check for high noise
        if metrics.get('noise_level', 0) > 0.1:
            issues.append("high_noise")
            
        # Check for poor SNR
        if metrics.get('estimated_snr', 100) < 10:
            issues.append("poor_snr")
            
        self.detected_issues = issues
        
    def _adapt_enhancement_params(self, metrics):
        """
        Adaptively adjust enhancement parameters based on audio metrics.
        
        Args:
            metrics: Dictionary of audio metrics
        """
        # Get current parameters
        params = self.enhancement_params.copy()
        
        # Adjust noise reduction based on detected noise level
        noise_level = metrics.get('noise_level', 0)
        if noise_level > 0.1:
            # Higher noise - increase noise reduction
            params['noise_reduction'] = min(0.8, params['noise_reduction'] + 0.05)
        elif noise_level < 0.03:
            # Lower noise - decrease noise reduction to preserve detail
            params['noise_reduction'] = max(0.2, params['noise_reduction'] - 0.05)
            
        # Adjust voice amplification based on signal level
        rms = metrics.get('rms', 0)
        if rms < 0.05:  # Low signal
            # Increase amplification for low signals
            params['voice_amplification'] = min(2.5, params['voice_amplification'] + 0.1)
        elif rms > 0.2:  # High signal
            # Decrease amplification to prevent distortion
            params['voice_amplification'] = max(1.0, params['voice_amplification'] - 0.1)
            
        # Adjust clarity boost based on SNR
        snr = metrics.get('estimated_snr', 0)
        if snr < 15:  # Poor SNR
            # Increase clarity for poor SNR
            params['clarity_boost'] = min(0.6, params['clarity_boost'] + 0.05)
        elif snr > 30:  # Good SNR
            # Less clarity boost needed for clean audio
            params['clarity_boost'] = max(0.1, params['clarity_boost'] - 0.05)
            
        # Update the parameters
        self.enhancement_params = params
        
    def _notify_callbacks(self):
        """Notify all registered callbacks with the current enhancement parameters."""
        params = self.enhancement_params.copy()
        for callback_fn in self.callbacks:
            try:
                callback_fn(params)
            except Exception as e:
                logger.error(f"Error in callback: {e}")

# Singleton instance for global use
monitor_instance = RealTimeMonitor()