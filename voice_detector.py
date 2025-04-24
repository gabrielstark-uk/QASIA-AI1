import numpy as np
import librosa
import torch
import torch.nn as nn
import torch.nn.functional as F

class VoiceDetectorModel(nn.Module):
    """
    A simple neural network model for voice detection.
    """
    def __init__(self, input_features=40):
        super(VoiceDetectorModel, self).__init__()
        self.fc1 = nn.Linear(input_features, 128)
        self.fc2 = nn.Linear(128, 64)
        self.fc3 = nn.Linear(64, 1)
        
    def forward(self, x):
        x = F.relu(self.fc1(x))
        x = F.relu(self.fc2(x))
        x = torch.sigmoid(self.fc3(x))
        return x

class VoiceDetector:
    def __init__(self):
        self.model = VoiceDetectorModel()
        # In a real application, we would load pre-trained weights
        # self.model.load_state_dict(torch.load('voice_detector_weights.pth'))
        self.model.eval()
        
    def extract_features(self, audio, sr, n_mfcc=40):
        """
        Extract MFCC features from audio.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            n_mfcc: Number of MFCC coefficients to extract
            
        Returns:
            numpy array of MFCC features
        """
        # Handle mono/stereo conversion
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)  # Convert stereo to mono
            
        # Extract MFCCs
        try:
            mfccs = librosa.feature.mfcc(y=audio, sr=sr, n_mfcc=n_mfcc)
            mfccs_normalized = np.mean(mfccs.T, axis=0)  # Normalize
            return mfccs_normalized
        except Exception as e:
            print(f"Error extracting audio features: {e}")
            return np.zeros(n_mfcc)
    
    def detect_voice(self, audio, sr, threshold=0.5, frame_length=1024, hop_length=512):
        """
        Detect human voice segments in audio.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            threshold: Voice detection threshold
            frame_length: Length of each frame in samples
            hop_length: Number of samples between frames
            
        Returns:
            Boolean mask indicating frames with voice
        """
        # Handle mono/stereo conversion
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            audio = np.mean(audio, axis=1)  # Convert stereo to mono
            
        # For demonstration purposes, we'll use a simpler method based on energy and zero-crossing
        # In a real application, we would use the neural network model
        
        # Calculate energy
        energy = librosa.feature.rms(y=audio, frame_length=frame_length, hop_length=hop_length)[0]
        energy_normalized = energy / np.max(energy) if np.max(energy) > 0 else energy
        
        # Calculate zero-crossing rate
        zcr = librosa.feature.zero_crossing_rate(audio, frame_length=frame_length, hop_length=hop_length)[0]
        zcr_normalized = zcr / np.max(zcr) if np.max(zcr) > 0 else zcr
        
        # Use spectral contrast to help identify voice
        contrast = librosa.feature.spectral_contrast(y=audio, sr=sr, n_fft=frame_length, hop_length=hop_length)
        contrast_mean = np.mean(contrast, axis=0)
        contrast_normalized = contrast_mean / np.max(contrast_mean) if np.max(contrast_mean) > 0 else contrast_mean
        
        # Simple voice detection heuristic
        # Voice typically has higher energy, moderate ZCR, and specific spectral patterns
        voice_probability = energy_normalized * (1 - 0.5 * zcr_normalized) * contrast_normalized
        
        # Apply threshold
        voice_mask = voice_probability > threshold
        
        # Extend mask to full audio length
        full_mask = np.zeros_like(audio, dtype=bool)
        for i, is_voice in enumerate(voice_mask):
            start = i * hop_length
            end = min(start + frame_length, len(audio))
            if is_voice:
                full_mask[start:end] = True
                
        return full_mask
    
    def detect_voice_neural(self, audio, sr, threshold=0.5):
        """
        Detect human voice using neural network model (not fully implemented).
        This would be used in a real-world application with a trained model.
        
        Args:
            audio: Audio signal
            sr: Sample rate
            threshold: Voice detection threshold
            
        Returns:
            Boolean mask indicating frames with voice
        """
        # Extract features
        features = self.extract_features(audio, sr)
        
        # Make prediction
        with torch.no_grad():
            features_tensor = torch.FloatTensor(features).unsqueeze(0)
            prediction = self.model(features_tensor).item()
            
        # Apply threshold
        return prediction > threshold
