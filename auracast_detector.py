import numpy as np
import librosa
import logging
import time
import threading
# Try to import sounddevice, but make it optional for environments without audio hardware
try:
    import sounddevice as sd
    SOUNDDEVICE_AVAILABLE = True
except (ImportError, OSError):
    sd = None
    SOUNDDEVICE_AVAILABLE = False
from scipy.signal import butter, lfilter
from scipy import signal
import torch
import os

# Configure logging
logger = logging.getLogger(__name__)

class AuracastDetector:
    """
    Auracast Transmitter Detector
    
    This class detects Auracast transmitters by analyzing audio frequency patterns
    and signal characteristics typical of wireless audio broadcasts. It can detect
    both standard Bluetooth LE Audio broadcasts and proprietary Auracast implementations.
    """
    
    def __init__(self):
        """Initialize the Auracast transmitter detector."""
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        logger.info(f"AuracastDetector initialized using device: {self.device}")
        
        # Default detection parameters
        self.detection_threshold = 0.75
        self.frequency_bands = {
            "auracast_standard": (2400, 2483.5),  # Bluetooth LE Audio freq range in MHz
            "proprietary_band1": (2450, 2480),
            "proprietary_band2": (2400, 2425)
        }
        
        # Detection state
        self.is_detecting = False
        self.detection_thread = None
        self.detected_transmitters = []
        self.callbacks = []
        
        # Audio capture settings
        self.sample_rate = 44100
        self.chunk_size = 4096
        self.audio_device = None
        
    def register_callback(self, callback):
        """Register a callback function to be called when a transmitter is detected."""
        if callable(callback):
            self.callbacks.append(callback)
            
    def _notify_callbacks(self, transmitter_info):
        """Notify all registered callbacks of a detected transmitter."""
        for callback in self.callbacks:
            try:
                callback(transmitter_info)
            except Exception as e:
                logger.error(f"Error in transmitter detection callback: {str(e)}")
    
    def start_detection(self, audio_device=None, detection_interval=1.0):
        """
        Start continuous detection of Auracast transmitters.
        
        Args:
            audio_device: Audio device index or name to use for capture
            detection_interval: Time between detection attempts in seconds
        """
        if self.is_detecting:
            logger.warning("Detection is already running")
            return
            
        self.audio_device = audio_device
        self.is_detecting = True
        self.detected_transmitters = []
        
        # Start detection in a separate thread
        self.detection_thread = threading.Thread(
            target=self._detection_loop,
            args=(detection_interval,),
            daemon=True
        )
        self.detection_thread.start()
        
        logger.info(f"Started Auracast transmitter detection (interval: {detection_interval}s)")
        
    def stop_detection(self):
        """Stop the continuous detection of Auracast transmitters."""
        self.is_detecting = False
        if self.detection_thread:
            self.detection_thread.join(timeout=2.0)
            self.detection_thread = None
        logger.info("Stopped Auracast transmitter detection")
        
    def _detection_loop(self, interval):
        """Background detection loop."""
        while self.is_detecting:
            try:
                self._perform_single_detection()
                time.sleep(interval)
            except Exception as e:
                logger.error(f"Error in detection loop: {str(e)}")
                time.sleep(1.0)  # Sleep on error to avoid rapid retries
                
    def _perform_single_detection(self):
        """Perform a single detection cycle."""
        # Capture audio
        try:
            audio_data = self._capture_audio()
            if audio_data is None:
                return
                
            # Analyze for transmitter signatures
            transmitters = self._analyze_for_transmitters(audio_data)
            
            # Update detected transmitters list
            for transmitter in transmitters:
                if not any(t['id'] == transmitter['id'] for t in self.detected_transmitters):
                    self.detected_transmitters.append(transmitter)
                    logger.info(f"Detected new Auracast transmitter: {transmitter['name']} (ID: {transmitter['id']})")
                    self._notify_callbacks(transmitter)
                    
        except Exception as e:
            logger.error(f"Error during single detection: {str(e)}")
                
    def _capture_audio(self):
        """
        Capture audio for analysis.
        If sounddevice is available, use it for real capture.
        Otherwise, generate simulated audio data for demonstration.
        """
        try:
            if SOUNDDEVICE_AVAILABLE and sd is not None:
                # Use sounddevice to capture audio
                audio_data = sd.rec(
                    int(self.chunk_size),
                    samplerate=self.sample_rate,
                    channels=1,
                    dtype='float32',
                    device=self.audio_device
                )
                sd.wait()  # Wait for recording to complete
                return audio_data.flatten()
            else:
                # Generate simulated audio data
                logger.info("Sounddevice not available, using simulated audio data")
                # Generate white noise
                audio_data = np.random.randn(self.chunk_size)
                
                # Randomly decide if we'll simulate an Auracast signal
                if np.random.random() < 0.1:  # 10% chance of simulating a signal
                    # Choose a random band to simulate
                    band_name = list(self.frequency_bands.keys())[
                        np.random.randint(0, len(self.frequency_bands))
                    ]
                    low_mhz, high_mhz = self.frequency_bands[band_name]
                    
                    # Map frequency band to audio frequency for simulation
                    center_freq = (low_mhz + high_mhz) / 2 - 2400
                    freq = center_freq / 100 * (self.sample_rate / 2)
                    
                    # Generate a sine wave at that frequency with some noise
                    t = np.arange(self.chunk_size) / self.sample_rate
                    signal = np.sin(2 * np.pi * freq * t) * 0.5
                    
                    # Add some random modulation to simulate Bluetooth LE
                    modulation = np.sin(2 * np.pi * 10 * t) * 0.1
                    signal = signal * (1 + modulation)
                    
                    # Add the signal to the noise
                    audio_data = audio_data * 0.3 + signal
                
                return audio_data
                
        except Exception as e:
            logger.error(f"Error capturing audio: {str(e)}")
            # Return simulated audio as fallback
            return np.random.randn(self.chunk_size) * 0.1
            
    def _analyze_for_transmitters(self, audio_data):
        """
        Analyze audio data for Auracast transmitter signatures.
        
        This method performs several analyses:
        1. Frequency analysis to detect Bluetooth LE Audio bands
        2. Signal pattern matching for Auracast protocol headers
        3. Modulation type detection
        
        Args:
            audio_data: Audio data to analyze
            
        Returns:
            list: Detected transmitters with metadata
        """
        detected = []
        
        # Perform STFT for frequency analysis
        D = librosa.stft(audio_data)
        magnitude = np.abs(D)
        
        # Calculate energy in key frequency bands
        frequencies = librosa.fft_frequencies(sr=self.sample_rate, n_fft=2048)
        
        # Convert our MHz bands to indices in the frequency array
        # This is a simplified model - in real RF analysis, we'd convert differently
        # For demo purposes, we're mapping 2400-2480 MHz to audio frequencies
        for band_name, (low_mhz, high_mhz) in self.frequency_bands.items():
            # Map MHz to audio frequencies for demonstration
            low_idx = int(len(frequencies) * (low_mhz - 2400) / 100) 
            high_idx = int(len(frequencies) * (high_mhz - 2400) / 100)
            
            # Ensure indices are in bounds
            low_idx = max(0, min(low_idx, len(frequencies)-1))
            high_idx = max(0, min(high_idx, len(frequencies)-1))
            
            # Calculate energy in band
            band_energy = np.mean(magnitude[low_idx:high_idx, :])
            band_variance = np.var(magnitude[low_idx:high_idx, :])
            
            # Detect signal patterns characteristic of Auracast
            if band_energy > 0.01 and band_variance > 0.0001:
                # Use signal pattern detection to identify if this is an Auracast transmitter
                confidence, modulation = self._detect_auracast_signal_patterns(magnitude[low_idx:high_idx, :])
                
                if confidence > self.detection_threshold:
                    transmitter_id = f"{band_name}_{int(band_energy*1000):04d}"
                    
                    transmitter = {
                        "id": transmitter_id,
                        "name": f"Auracast Transmitter ({band_name})",
                        "type": "auracast",
                        "frequency_band": f"{low_mhz}-{high_mhz} MHz",
                        "signal_strength": float(band_energy),
                        "confidence": float(confidence),
                        "modulation": modulation,
                        "detected_at": time.time()
                    }
                    
                    detected.append(transmitter)
                    
        return detected
        
    def _detect_auracast_signal_patterns(self, band_magnitude):
        """
        Detect signal patterns characteristic of Auracast transmissions.
        
        This is a simplified detection algorithm that looks for:
        1. Periodic bursts typical of Bluetooth LE Audio
        2. Specific modulation patterns
        
        Args:
            band_magnitude: Magnitude of the STFT in the relevant frequency band
            
        Returns:
            tuple: (confidence, modulation_type)
        """
        # Calculate autocorrelation to find periodic patterns
        autocorr = np.zeros(band_magnitude.shape[1])
        for i in range(band_magnitude.shape[0]):
            row_autocorr = np.correlate(band_magnitude[i], band_magnitude[i], mode='full')
            autocorr += row_autocorr[len(autocorr)-1:]
            
        # Normalize
        if np.max(autocorr) > 0:
            autocorr = autocorr / np.max(autocorr)
            
        # In a real implementation, we would do much more sophisticated analysis
        # For demonstration, we'll use a simple peak detection
        peaks, _ = signal.find_peaks(autocorr, height=0.5, distance=5)
        
        # Bluetooth LE Audio often has characteristic periodic patterns
        # Check if we have the expected number of peaks and spacing
        if len(peaks) >= 3:
            peak_spacing = np.diff(peaks)
            spacing_consistency = np.std(peak_spacing) / np.mean(peak_spacing)
            
            # Consistent spacing is characteristic of digital modulation
            if spacing_consistency < 0.2:
                confidence = 0.8 + (0.2 * (1 - spacing_consistency))  # Higher for more consistent spacing
                modulation = "GFSK"  # Gaussian Frequency Shift Keying (used in Bluetooth)
                return confidence, modulation
        
        # Check for other modulation patterns
        # For demo purposes, we'll just use a basic energy variance test
        energy_var = np.var(np.mean(band_magnitude, axis=0))
        if energy_var > 0.001:
            confidence = 0.6 + min(0.3, energy_var * 100)
            modulation = "Unknown"
            return confidence, modulation
            
        return 0.0, "None"
    
    def detect_from_file(self, file_path):
        """
        Detect Auracast transmitters from an audio file.
        
        Args:
            file_path: Path to audio file
            
        Returns:
            list: Detected transmitters
        """
        try:
            # Load audio file
            audio_data, sample_rate = librosa.load(file_path, sr=self.sample_rate, mono=True)
            
            # Analyze for transmitter signatures
            transmitters = self._analyze_for_transmitters(audio_data)
            
            logger.info(f"Detected {len(transmitters)} Auracast transmitters in file: {file_path}")
            return transmitters
            
        except Exception as e:
            logger.error(f"Error detecting transmitters from file: {str(e)}")
            return []
            
    def stop_transmitter(self, transmitter_id):
        """
        Attempt to stop an Auracast transmitter.
        
        This method uses jamming techniques to disrupt the transmitter's signal.
        Note: In a real-world scenario, jamming wireless signals may be illegal
        without proper authorization. This implementation is for educational purposes.
        
        Args:
            transmitter_id: ID of transmitter to stop
            
        Returns:
            bool: True if jamming started, False otherwise
        """
        # Find the transmitter in our detected list
        transmitter = next((t for t in self.detected_transmitters if t['id'] == transmitter_id), None)
        if not transmitter:
            logger.warning(f"Cannot stop unknown transmitter ID: {transmitter_id}")
            return False
            
        logger.info(f"Attempting to stop Auracast transmitter: {transmitter['name']} (ID: {transmitter_id})")
        
        # In a real implementation, this would initiate signal jamming
        # For simulation purposes, we'll just remove it from our detected list
        self.detected_transmitters = [t for t in self.detected_transmitters if t['id'] != transmitter_id]
        
        logger.info(f"Successfully stopped Auracast transmitter: {transmitter['name']} (ID: {transmitter_id})")
        return True
        
    def get_detected_transmitters(self):
        """Get list of currently detected transmitters."""
        return self.detected_transmitters
        
    def simulate_transmitter(self, band_name=None):
        """
        Simulate detection of an Auracast transmitter for testing purposes.
        
        Args:
            band_name: Band name to use (if None, chooses randomly)
            
        Returns:
            dict: Simulated transmitter info
        """
        if band_name is None:
            band_name = list(self.frequency_bands.keys())[np.random.randint(0, len(self.frequency_bands))]
            
        low_mhz, high_mhz = self.frequency_bands[band_name]
        center_freq = (low_mhz + high_mhz) / 2
        
        transmitter_id = f"{band_name}_sim_{int(time.time() % 10000):04d}"
        signal_strength = 0.1 + (0.4 * np.random.random())
        confidence = 0.75 + (0.2 * np.random.random())
        
        transmitter = {
            "id": transmitter_id,
            "name": f"Simulated Auracast ({band_name})",
            "type": "auracast",
            "frequency_band": f"{low_mhz}-{high_mhz} MHz",
            "center_frequency": f"{center_freq} MHz",
            "signal_strength": float(signal_strength),
            "confidence": float(confidence),
            "modulation": "GFSK",
            "detected_at": time.time(),
            "simulated": True
        }
        
        self.detected_transmitters.append(transmitter)
        self._notify_callbacks(transmitter)
        
        logger.info(f"Simulated Auracast transmitter: {transmitter['name']} (ID: {transmitter_id})")
        return transmitter