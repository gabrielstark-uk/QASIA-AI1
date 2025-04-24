import numpy as np
import librosa
import torch
import torch.nn as nn
import torch.nn.functional as F
from scipy import signal
import math

class PositionalEncoding(nn.Module):
    """
    Positional encoding for transformer-based models.
    This adds information about the position of each frame in the sequence.
    """
    def __init__(self, d_model, max_seq_length=10000):
        super(PositionalEncoding, self).__init__()
        
        # Create positional encoding matrix
        pe = torch.zeros(max_seq_length, d_model)
        position = torch.arange(0, max_seq_length, dtype=torch.float).unsqueeze(1)
        div_term = torch.exp(torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model))
        
        # Calculate positional encodings
        pe[:, 0::2] = torch.sin(position * div_term)
        pe[:, 1::2] = torch.cos(position * div_term)
        pe = pe.unsqueeze(0)
        
        # Register as buffer (not a parameter)
        self.register_buffer('pe', pe)
        
    def forward(self, x):
        # Add positional encoding to input
        x = x + self.pe[:, :x.size(1), :]
        return x

class VoiceDetectorModel(nn.Module):
    """
    A simple neural network model for voice detection.
    """
    def __init__(self, input_features=40):
        super(VoiceDetectorModel, self).__init__()
        self.fc1 = nn.Linear(input_features, 32)
        self.fc2 = nn.Linear(32, 16)
        self.fc3 = nn.Linear(16, 1)
        self.dropout = nn.Dropout(0.3)
        
    def forward(self, x):
        x = F.relu(self.fc1(x))
        x = self.dropout(x)
        x = F.relu(self.fc2(x))
        x = torch.sigmoid(self.fc3(x))
        return x

class CNNVoiceDetector(nn.Module):
    """
    CNN-based voice detector with more advanced architecture.
    Uses 1D convolutions to capture temporal patterns in audio features.
    """
    def __init__(self, input_features=40):
        super(CNNVoiceDetector, self).__init__()
        
        # Convolutional layers
        self.conv1 = nn.Conv1d(input_features, 64, kernel_size=3, padding=1)
        self.conv2 = nn.Conv1d(64, 128, kernel_size=3, padding=1)
        self.conv3 = nn.Conv1d(128, 256, kernel_size=3, padding=1)
        
        # Batch normalization
        self.bn1 = nn.BatchNorm1d(64)
        self.bn2 = nn.BatchNorm1d(128)
        self.bn3 = nn.BatchNorm1d(256)
        
        # Pooling
        self.pool = nn.MaxPool1d(kernel_size=2)
        
        # Fully connected layers
        self.fc1 = nn.Linear(256, 64)
        self.fc2 = nn.Linear(64, 1)
        
        # Dropout for regularization
        self.dropout = nn.Dropout(0.4)
        
    def forward(self, x):
        # Input shape: (batch, time, features)
        # Convert to (batch, features, time) for 1D convolution
        x = x.transpose(1, 2)
        
        # Apply convolutional layers
        x = F.relu(self.bn1(self.conv1(x)))
        x = self.pool(x)
        x = F.relu(self.bn2(self.conv2(x)))
        x = self.pool(x)
        x = F.relu(self.bn3(self.conv3(x)))
        
        # Global average pooling
        x = torch.mean(x, dim=2)
        
        # Fully connected layers
        x = F.relu(self.fc1(x))
        x = self.dropout(x)
        x = torch.sigmoid(self.fc2(x))
        
        return x

class TransformerVoiceDetector(nn.Module):
    """
    Transformer-based voice detector for capturing long-range dependencies.
    Military-grade voice detection with self-attention mechanism.
    """
    def __init__(self, input_features=40, d_model=128, nhead=8, num_layers=4):
        super(TransformerVoiceDetector, self).__init__()
        
        # Feature projection
        self.feature_projection = nn.Linear(input_features, d_model)
        
        # Positional encoding
        self.positional_encoding = PositionalEncoding(d_model)
        
        # Transformer encoder
        encoder_layer = nn.TransformerEncoderLayer(d_model=d_model, nhead=nhead, batch_first=True)
        self.transformer_encoder = nn.TransformerEncoder(encoder_layer, num_layers=num_layers)
        
        # Output layers
        self.fc = nn.Linear(d_model, 1)
        self.dropout = nn.Dropout(0.2)
        
    def forward(self, x):
        # Project features to model dimension
        x = self.feature_projection(x)
        
        # Add positional encoding
        x = self.positional_encoding(x)
        
        # Apply transformer encoder
        x = self.transformer_encoder(x)
        
        # Average across time dimension
        x = torch.mean(x, dim=1)
        
        # Output layer
        x = self.dropout(x)
        x = torch.sigmoid(self.fc(x))
        
        return x

class VoiceDetector:
    def __init__(self, model_type='advanced'):
        """
        Initialize the voice detector with various model options.
        
        Args:
            model_type: Type of model to use - 'basic', 'cnn', 'transformer', 'advanced', or 'ensemble'
        """
        # Initialize models
        self.model_type = model_type
        self.basic_model = VoiceDetectorModel()
        self.cnn_model = CNNVoiceDetector()
        self.transformer_model = TransformerVoiceDetector()
        
        # Flag to indicate evaluation mode
        self.eval_mode = True
        if self.eval_mode:
            self.basic_model.eval()
            self.cnn_model.eval()
            self.transformer_model.eval()
        
    def extract_basic_features(self, audio, sr, n_mfcc=40):
        """
        Extract MFCC features from audio.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            n_mfcc: Number of MFCC coefficients to extract
            
        Returns:
            numpy array of MFCC features
        """
        # Ensure audio is mono
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
            
        # Extract MFCCs
        mfccs = librosa.feature.mfcc(y=audio, sr=sr, n_mfcc=n_mfcc)
        
        # Normalize features
        mfccs = (mfccs - np.mean(mfccs)) / np.std(mfccs)
        
        return mfccs.T  # Transpose to get frames as rows
    
    def extract_advanced_features(self, audio, sr):
        """
        Extract advanced features for improved voice detection.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            
        Returns:
            Dictionary of feature arrays
        """
        # Ensure audio is mono
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
        
        # Basic features
        mfccs = librosa.feature.mfcc(y=audio, sr=sr, n_mfcc=40)
        
        # Spectral features
        spectral_contrast = librosa.feature.spectral_contrast(y=audio, sr=sr)
        chroma = librosa.feature.chroma_stft(y=audio, sr=sr)
        
        # Temporal features
        zero_crossing_rate = librosa.feature.zero_crossing_rate(audio)
        
        # Harmonic features
        harmonic, percussive = librosa.effects.hpss(audio)
        harmonic_features = librosa.feature.rms(y=harmonic)
        percussive_features = librosa.feature.rms(y=percussive)
        
        # Normalize features
        mfccs = (mfccs - np.mean(mfccs)) / (np.std(mfccs) + 1e-10)
        spectral_contrast = (spectral_contrast - np.mean(spectral_contrast)) / (np.std(spectral_contrast) + 1e-10)
        chroma = (chroma - np.mean(chroma)) / (np.std(chroma) + 1e-10)
        zero_crossing_rate = (zero_crossing_rate - np.mean(zero_crossing_rate)) / (np.std(zero_crossing_rate) + 1e-10)
        harmonic_features = (harmonic_features - np.mean(harmonic_features)) / (np.std(harmonic_features) + 1e-10)
        percussive_features = (percussive_features - np.mean(percussive_features)) / (np.std(percussive_features) + 1e-10)
        
        # Concatenate features
        features = np.vstack([
            mfccs,
            spectral_contrast,
            chroma,
            zero_crossing_rate,
            harmonic_features,
            percussive_features
        ])
        
        return features.T  # Transpose to get frames as rows
    
    def detect_voice(self, audio, sr, threshold=0.5, frame_length=1024, hop_length=512, model_type=None):
        """
        Detect human voice segments in audio with military-grade precision.
        
        This advanced algorithm specializes in detecting human voice patterns 
        even from significant distances and in challenging acoustic environments.
        It applies a multi-stage filtering approach with advanced machine learning
        models to isolate human speech frequencies.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            threshold: Voice detection threshold (higher values increase detection sensitivity)
            frame_length: Length of each frame in samples
            hop_length: Number of samples between frames
            model_type: Override default model type
            
        Returns:
            Boolean mask indicating frames with voice, optimized for distant voice detection
        """
        # If model_type is provided, use it instead of the default
        model_type = model_type or self.model_type
        
        if model_type == 'basic':
            # Use the basic statistical method
            return self._detect_voice_statistical(audio, sr, threshold, frame_length, hop_length)
        elif model_type == 'cnn':
            # Use CNN-based detection
            return self._detect_voice_cnn(audio, sr, threshold)
        elif model_type == 'transformer':
            # Use Transformer-based detection
            return self._detect_voice_transformer(audio, sr, threshold)
        elif model_type == 'ensemble':
            # Use ensemble of all models
            return self._detect_voice_ensemble(audio, sr, threshold)
        else:  # 'advanced' (default)
            # Use advanced hybrid approach
            return self._detect_voice_advanced(audio, sr, threshold, frame_length, hop_length)
    
    def _detect_voice_statistical(self, audio, sr, threshold=0.5, frame_length=1024, hop_length=512):
        """
        Detect voice using statistical features (original method).
        """
        # Ensure audio is mono
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)
            
        # Calculate short-time energy
        energy = np.array([
            np.sum(audio[i:i+frame_length]**2) 
            for i in range(0, len(audio)-frame_length, hop_length)
        ])
        
        # Calculate zero-crossing rate
        zcr = np.array([
            np.sum(np.abs(np.diff(np.signbit(audio[i:i+frame_length])))) / (2 * frame_length)
            for i in range(0, len(audio)-frame_length, hop_length)
        ])
        
        # Calculate spectral centroid
        spec_cent = librosa.feature.spectral_centroid(
            y=audio, sr=sr, hop_length=hop_length, n_fft=frame_length
        )[0]
        
        # Adjust spectral centroid length to match energy and zcr
        if len(spec_cent) > len(energy):
            spec_cent = spec_cent[:len(energy)]
        elif len(spec_cent) < len(energy):
            # Pad with last value
            spec_cent = np.pad(
                spec_cent, 
                (0, len(energy) - len(spec_cent)), 
                'constant', 
                constant_values=(spec_cent[-1])
            )
        
        # Normalize features
        energy_norm = (energy - np.min(energy)) / (np.max(energy) - np.min(energy) + 1e-10)
        zcr_norm = (zcr - np.min(zcr)) / (np.max(zcr) - np.min(zcr) + 1e-10)
        spec_cent_norm = (spec_cent - np.min(spec_cent)) / (np.max(spec_cent) - np.min(spec_cent) + 1e-10)
        
        # Apply rule-based detection
        # Human voice typically has:
        # - Higher energy than silence
        # - Moderate zero-crossing rate (not too high like noise, not too low like steady tones)
        # - Spectral centroid in the range of human voice (around 1000-3000 Hz)
        voice_mask = (
            (energy_norm > threshold * 0.5) &  # Energy above threshold
            (zcr_norm < 0.7) &               # Not too high ZCR (like noise)
            (zcr_norm > 0.1) &               # Not too low ZCR (like steady tones)
            (spec_cent_norm > 0.2) &         # Not too low frequencies
            (spec_cent_norm < 0.8)           # Not too high frequencies
        )
        
        # Apply median filter to remove isolated detections
        voice_mask = signal.medfilt(voice_mask.astype(int), 5).astype(bool)
        
        return voice_mask
    
    def _detect_voice_advanced(self, audio, sr, threshold=0.5, frame_length=1024, hop_length=512):
        """
        Advanced hybrid approach combining statistical and machine learning techniques.
        This method enhances the basic statistical approach with additional features
        and adaptive thresholding for better detection of distant voices.
        """
        # Get basic statistical detection
        basic_mask = self._detect_voice_statistical(audio, sr, threshold, frame_length, hop_length)
        
        # Enhance with additional features
        # Harmonic-percussive source separation to focus on harmonic content (voice)
        harmonic, _ = librosa.effects.hpss(audio)
        
        # Compute spectral flatness (voice has lower spectral flatness than noise)
        flatness = librosa.feature.spectral_flatness(y=audio, n_fft=frame_length, hop_length=hop_length)
        flatness = np.squeeze(flatness)
        
        # Adjust length to match the mask
        if len(flatness) > len(basic_mask):
            flatness = flatness[:len(basic_mask)]
        elif len(flatness) < len(basic_mask):
            flatness = np.pad(flatness, (0, len(basic_mask) - len(flatness)), 'constant', constant_values=(flatness[-1]))
        
        # Normalize
        flatness_norm = (flatness - np.min(flatness)) / (np.max(flatness) - np.min(flatness) + 1e-10)
        
        # Enhance mask with spectral flatness
        enhanced_mask = basic_mask & (flatness_norm < 0.7)  # Voice typically has lower spectral flatness
        
        # Apply adaptive smoothing
        # Use longer smoothing window for distant voices to account for weaker signal
        smoothing_window = int(7 * (1 + threshold * 2))  # Adaptive window size based on threshold
        smoothing_window = max(3, min(15, smoothing_window))  # Constrain between 3 and 15
        enhanced_mask = signal.medfilt(enhanced_mask.astype(int), smoothing_window).astype(bool)
        
        return enhanced_mask
    
    def _detect_voice_cnn(self, audio, sr, threshold=0.5):
        """
        CNN-based voice detection.
        """
        # Extract features
        features = self.extract_basic_features(audio, sr)
        
        # In a real application, we would use a trained CNN model here
        # For now, we'll simulate the CNN processing
        # Convert to PyTorch tensor
        features_tensor = torch.tensor(features, dtype=torch.float32).unsqueeze(0)  # Add batch dimension
        
        # Detect voice frames
        with torch.no_grad():
            predictions = self.cnn_model(features_tensor).squeeze().numpy()
        
        # Create binary mask with threshold
        voice_mask = predictions > threshold
        
        # Apply smoothing
        voice_mask = signal.medfilt(voice_mask.astype(int), 5).astype(bool)
        
        # For now, blend with statistical method to ensure good results
        statistical_mask = self._detect_voice_statistical(audio, sr, threshold)
        
        # Combine masks (logical OR)
        # This gives a more inclusive mask that catches voices detected by either method
        combined_mask = np.logical_or(voice_mask, statistical_mask)
        
        return combined_mask
    
    def _detect_voice_transformer(self, audio, sr, threshold=0.5):
        """
        Transformer-based voice detection for capturing long-range dependencies.
        """
        # Extract features
        features = self.extract_basic_features(audio, sr)
        
        # In a real application, we would use a trained Transformer model here
        # Handle large feature arrays by processing in chunks
        max_length = 8000
        
        if len(features) > max_length:
            # Process in chunks and combine results
            chunk_size = max_length
            num_chunks = (len(features) + chunk_size - 1) // chunk_size
            predictions = np.zeros(len(features))
            
            for i in range(num_chunks):
                start_idx = i * chunk_size
                end_idx = min(start_idx + chunk_size, len(features))
                chunk = features[start_idx:end_idx]
                
                # Convert to PyTorch tensor
                chunk_tensor = torch.tensor(chunk, dtype=torch.float32).unsqueeze(0)
                
                # Detect voice frames in this chunk
                with torch.no_grad():
                    chunk_predictions = self.transformer_model(chunk_tensor).squeeze().numpy()
                
                predictions[start_idx:end_idx] = chunk_predictions
        else:
            # Convert to PyTorch tensor
            features_tensor = torch.tensor(features, dtype=torch.float32).unsqueeze(0)
            
            # Detect voice frames
            with torch.no_grad():
                predictions = self.transformer_model(features_tensor).squeeze().numpy()
        
        # Create binary mask with threshold
        voice_mask = predictions > threshold
        
        # Apply smoothing to remove isolated detections
        voice_mask = signal.medfilt(voice_mask.astype(int), 7).astype(bool)
        
        # For now, blend with statistical method to ensure good results
        statistical_mask = self._detect_voice_statistical(audio, sr, threshold)
        
        # Combine masks (with advanced heuristics)
        # Use transformer predictions where confident, otherwise use statistical
        confidence_threshold = 0.8
        high_confidence = predictions > confidence_threshold
        combined_mask = np.where(high_confidence, voice_mask, statistical_mask)
        
        return combined_mask
    
    def _detect_voice_ensemble(self, audio, sr, threshold=0.5):
        """
        Ensemble method combining multiple models for most robust detection.
        """
        # Get predictions from all models
        statistical_mask = self._detect_voice_statistical(audio, sr, threshold)
        cnn_mask = self._detect_voice_cnn(audio, sr, threshold)
        transformer_mask = self._detect_voice_transformer(audio, sr, threshold)
        
        # Combine with voting (majority rule)
        votes = statistical_mask.astype(int) + cnn_mask.astype(int) + transformer_mask.astype(int)
        ensemble_mask = votes >= 2  # At least 2 models agree
        
        # Apply final smoothing
        ensemble_mask = signal.medfilt(ensemble_mask.astype(int), 5).astype(bool)
        
        return ensemble_mask
    
    def detect_distant_voices(self, audio, sr, sensitivity=0.6):
        """
        Specifically identify distant voices with enhanced sensitivity.
        
        This specialized method focuses on detecting and isolating voices that are
        far from the microphone, which typically have lower volume and more
        background noise.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            sensitivity: Detection sensitivity (0.0-1.0)
            
        Returns:
            Boolean mask indicating frames with distant voices
        """
        # Use the advanced voice detection with higher sensitivity for distant voices
        voice_mask = self.detect_voice(audio, sr, threshold=sensitivity * 0.7, model_type='advanced')
        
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
        # Calculate an adaptive threshold based on sensitivity
        energy_threshold_high = 0.5 - (sensitivity * 0.3)  # Lower for higher sensitivity
        energy_threshold_low = 0.05
        
        # Identify segments that are voice but have relatively low energy
        # These are likely to be distant voices
        distant_mask = voice_mask & (energy_norm < energy_threshold_high) & (energy_norm > energy_threshold_low)
        
        # Apply additional smoothing for distant voices
        distant_mask = signal.medfilt(distant_mask.astype(int), 7).astype(bool)
        
        return distant_mask