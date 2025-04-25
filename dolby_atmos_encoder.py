import numpy as np
import librosa
import soundfile as sf
import os
import tempfile
import logging
from scipy import signal
import subprocess

# Configure logging
logger = logging.getLogger(__name__)

class DolbyAtmosEncoder:
    """
    Class for encoding audio into Dolby Atmos compatible formats.
    This simulates the spatial characteristics of Dolby Atmos
    audio without requiring the proprietary Dolby encoders.
    """
    
    def __init__(self):
        """Initialize the Dolby Atmos encoder."""
        logger.info("DolbyAtmosEncoder initialized")
        
    def encode_to_atmos(self, audio, sample_rate, output_path=None, height_factor=0.5, room_size=0.7):
        """
        Encode audio to a Dolby Atmos compatible format.
        This creates a 7.1.4 channel configuration that simulates Dolby Atmos.
        
        Args:
            audio: Audio signal (mono or stereo)
            sample_rate: Sample rate of the audio
            output_path: Path to save the encoded file (if None, uses temp file)
            height_factor: Factor controlling the height channel intensity (0.0-1.0)
            room_size: Factor controlling the spatial room size (0.0-1.0)
            
        Returns:
            tuple: (path to encoded file, sample_rate)
        """
        try:
            # Ensure audio is in correct format (convert mono to stereo if needed)
            if len(audio.shape) == 1:
                # Convert mono to stereo
                audio = np.stack([audio, audio], axis=1)
            elif len(audio.shape) == 2 and audio.shape[1] > 2:
                # If multichannel, just take the first two channels
                audio = audio[:, :2]
            
            # Create a temporary directory for intermediate files
            temp_dir = tempfile.mkdtemp()
            
            # Create output path if not provided
            if output_path is None:
                output_path = os.path.join(temp_dir, "atmos_encoded.wav")
            
            # Create the multi-channel audio array (7.1.4 = 12 channels)
            # Channels are:
            # 0: Left (L), 1: Right (R), 2: Center (C), 3: LFE/Subwoofer
            # 4: Left Surround (Ls), 5: Right Surround (Rs)
            # 6: Left Back (Lb), 7: Right Back (Rb)
            # 8: Left Height (Lh), 9: Right Height (Rh)
            # 10: Left Top (Lt), 11: Right Top (Rt)
            
            # Initialize multichannel audio array
            channels = 12
            multichannel = np.zeros((audio.shape[0], channels), dtype=audio.dtype)
            
            # Front channels (using original stereo content)
            multichannel[:, 0] = audio[:, 0]  # Left
            multichannel[:, 1] = audio[:, 1]  # Right
            
            # Center channel (mix of L and R)
            multichannel[:, 2] = (audio[:, 0] + audio[:, 1]) / 2.0
            
            # Create LFE channel (low frequencies only)
            # Apply low-pass filter around 120Hz
            cutoff = 120.0 / (sample_rate / 2)
            b, a = signal.butter(4, cutoff, btype='lowpass')
            lfe = signal.filtfilt(b, a, multichannel[:, 2])
            multichannel[:, 3] = lfe * 1.2  # Boost LFE slightly
            
            # Surround channels (delayed and filtered versions of L/R)
            delay_samples = int(sample_rate * 0.02)  # 20ms delay
            pad = np.zeros(delay_samples)
            ls = np.append(pad, audio[:-delay_samples, 0] * 0.8)
            rs = np.append(pad, audio[:-delay_samples, 1] * 0.8)
            
            # Apply a slight high-pass filter for surround
            cutoff = 100.0 / (sample_rate / 2)
            b, a = signal.butter(4, cutoff, btype='highpass')
            ls = signal.filtfilt(b, a, ls)
            rs = signal.filtfilt(b, a, rs)
            
            multichannel[:, 4] = ls  # Left Surround
            multichannel[:, 5] = rs  # Right Surround
            
            # Back channels (further delayed and different filter)
            delay_samples = int(sample_rate * 0.035)  # 35ms delay
            pad = np.zeros(delay_samples)
            lb = np.append(pad, audio[:-delay_samples, 0] * 0.7)
            rb = np.append(pad, audio[:-delay_samples, 1] * 0.7)
            
            # More prominent high-pass for back channels
            cutoff = 150.0 / (sample_rate / 2)
            b, a = signal.butter(4, cutoff, btype='highpass')
            lb = signal.filtfilt(b, a, lb)
            rb = signal.filtfilt(b, a, rb)
            
            multichannel[:, 6] = lb  # Left Back
            multichannel[:, 7] = rb  # Right Back
            
            # Generate height channels using spectral modification techniques
            # We'll create a sense of height by emphasizing higher frequencies
            # and applying a subtle harmonic enhancement
            
            # Extract harmonic components from main channels
            harmonic_l, _ = librosa.effects.hpss(audio[:, 0])
            harmonic_r, _ = librosa.effects.hpss(audio[:, 1])
            
            # Apply high-pass filter to emphasize higher frequencies
            cutoff = 1000.0 / (sample_rate / 2)
            b, a = signal.butter(4, cutoff, btype='highpass')
            lh = signal.filtfilt(b, a, harmonic_l) * height_factor
            rh = signal.filtfilt(b, a, harmonic_r) * height_factor
            
            # Add small reverb for height channels to create sense of space
            # We'll use a simple approximation of reverb
            reverb_time = room_size * 0.05  # max 50ms reverb
            reverb_samples = int(sample_rate * reverb_time)
            decay = np.exp(-np.arange(reverb_samples) / (sample_rate * room_size * 0.01))
            
            lh_reverb = signal.convolve(lh, decay, mode='same')
            rh_reverb = signal.convolve(rh, decay, mode='same')
            
            # Height front channels
            multichannel[:, 8] = lh  # Left Height
            multichannel[:, 9] = rh  # Right Height
            
            # Height top channels (more reverb, different filtering)
            cutoff = 2000.0 / (sample_rate / 2)
            b, a = signal.butter(4, cutoff, btype='highpass')
            lt = signal.filtfilt(b, a, harmonic_l) * height_factor * 0.8
            rt = signal.filtfilt(b, a, harmonic_r) * height_factor * 0.8
            
            lt_reverb = signal.convolve(lt, decay * 1.5, mode='same')
            rt_reverb = signal.convolve(rt, decay * 1.5, mode='same')
            
            # Mix original and reverb
            multichannel[:, 10] = lt_reverb * 0.7 + lt * 0.3  # Left Top
            multichannel[:, 11] = rt_reverb * 0.7 + rt * 0.3  # Right Top
            
            # Add early reflections to enhance spatial effect
            early_reflection_times = [0.01, 0.015, 0.022, 0.029]  # in seconds
            for reflection_time in early_reflection_times:
                reflection_samples = int(sample_rate * reflection_time)
                reflection_gain = room_size * 0.2 * (1.0 - reflection_time / 0.03)
                
                for ch in [8, 9, 10, 11]:  # Height channels
                    if reflection_samples < len(multichannel):
                        multichannel[reflection_samples:, ch] += reflection_gain * multichannel[:-reflection_samples, ch]
            
            # Write the multichannel audio to file
            sf.write(output_path, multichannel, sample_rate, subtype='FLOAT')
            
            logger.info(f"Encoded audio to Dolby Atmos format (7.1.4) at {output_path}")
            
            return output_path, sample_rate
            
        except Exception as e:
            logger.error(f"Error in Dolby Atmos encoding: {str(e)}")
            # Return a standard stereo file as fallback
            if output_path is None:
                output_path = tempfile.mktemp(suffix='.wav')
            
            # Ensure we have a stereo file
            if len(audio.shape) == 1:
                audio = np.stack([audio, audio], axis=1)
            
            sf.write(output_path, audio, sample_rate)
            
            return output_path, sample_rate
    
    def create_atmos_metadata(self, output_path, sample_rate, num_objects=12, author_info="AI Audio Enhancer"):
        """
        Create metadata file for Dolby Atmos (.atmos).
        This is a placeholder for the actual metadata creation,
        which would require the Dolby Atmos Production Suite in practice.
        
        Args:
            output_path: Path to the audio file
            sample_rate: Sample rate of the audio
            num_objects: Number of audio objects (typically 12 for 7.1.4)
            author_info: Information about the creator
            
        Returns:
            str: Path to the metadata file
        """
        try:
            metadata_path = os.path.splitext(output_path)[0] + ".atmos"
            
            # Create a simple metadata file
            with open(metadata_path, 'w') as f:
                f.write(f"Dolby Atmos Metadata\n")
                f.write(f"Version: 1.0\n")
                f.write(f"Sample Rate: {sample_rate}\n")
                f.write(f"Number of Objects: {num_objects}\n")
                f.write(f"Channel Configuration: 7.1.4\n")
                f.write(f"Author: {author_info}\n")
                f.write(f"Created: {os.path.basename(output_path)}\n")
                
                # Add object definitions (simplified for demonstration)
                for i in range(num_objects):
                    if i == 0:
                        f.write(f"Object {i}: Left Front, Position(1.0, 0.0, 0.0)\n")
                    elif i == 1:
                        f.write(f"Object {i}: Right Front, Position(-1.0, 0.0, 0.0)\n")
                    elif i == 2:
                        f.write(f"Object {i}: Center, Position(0.0, 0.0, 0.0)\n")
                    elif i == 3:
                        f.write(f"Object {i}: LFE, Position(0.0, 0.0, -0.5)\n")
                    elif i in [4, 5]:
                        side = "Left" if i == 4 else "Right"
                        f.write(f"Object {i}: {side} Surround, Position({1.0 if i == 4 else -1.0}, -1.0, 0.0)\n")
                    elif i in [6, 7]:
                        side = "Left" if i == 6 else "Right"
                        f.write(f"Object {i}: {side} Back, Position({0.7 if i == 6 else -0.7}, -1.0, 0.0)\n")
                    elif i in [8, 9]:
                        side = "Left" if i == 8 else "Right"
                        f.write(f"Object {i}: {side} Height, Position({0.7 if i == 8 else -0.7}, 0.5, 0.5)\n")
                    else:
                        side = "Left" if i == 10 else "Right"
                        f.write(f"Object {i}: {side} Top, Position({0.5 if i == 10 else -0.5}, 0.0, 1.0)\n")
            
            logger.info(f"Created Dolby Atmos metadata file at {metadata_path}")
            
            return metadata_path
            
        except Exception as e:
            logger.error(f"Error creating Atmos metadata: {str(e)}")
            return None
    
    def convert_to_atmos_wav(self, input_path, output_path=None, height_factor=0.5, room_size=0.7):
        """
        Convert an existing audio file to Dolby Atmos format.
        
        Args:
            input_path: Path to input audio file
            output_path: Path to save output file (optional)
            height_factor: Factor controlling height channel intensity (0.0-1.0)
            room_size: Factor controlling spatial room size (0.0-1.0)
            
        Returns:
            str: Path to encoded file
        """
        try:
            # Load the audio file
            audio, sample_rate = librosa.load(input_path, sr=None, mono=False)
            
            # Handle mono files
            if len(audio.shape) == 1:
                audio = np.stack([audio, audio], axis=1)
            
            # Set output path if not provided
            if output_path is None:
                output_dir = os.path.dirname(input_path)
                filename = os.path.splitext(os.path.basename(input_path))[0]
                output_path = os.path.join(output_dir, f"{filename}_atmos.wav")
            
            # Encode to Atmos format
            encoded_path, _ = self.encode_to_atmos(
                audio.T, sample_rate, output_path, height_factor, room_size
            )
            
            # Create metadata file
            self.create_atmos_metadata(encoded_path, sample_rate)
            
            return encoded_path
            
        except Exception as e:
            logger.error(f"Error converting to Atmos format: {str(e)}")
            return input_path  # Return original file as fallback