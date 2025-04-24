import numpy as np
import soundfile as sf
import librosa
import tempfile
import os
import uuid
import logging
from scipy.signal import butter, sosfilt, sosfilt_zi

logger = logging.getLogger(__name__)

class SpatialAudioProcessor:
    """
    Process audio to create spatial audio effects similar to Dolby Atmos.
    This class provides advanced spatial positioning and 3D audio encoding.
    """
    
    def __init__(self):
        """Initialize the spatial audio processor."""
        # Define standard Atmos channel configurations
        self.channel_configs = {
            'stereo': 2,        # 2.0
            'surround': 6,      # 5.1
            'surround_7_1': 8,  # 7.1
            'atmos_7_1_4': 12   # 7.1.4 (Dolby Atmos with 4 height channels)
        }
        
        # Initialize binaural HRTF simulation parameters
        self.sample_rate = 44100
        self.head_radius = 0.0875  # Average human head radius in meters
        self.speed_of_sound = 343.0  # Speed of sound in air (m/s)
        
        # Path for temporary files
        self.temp_dir = tempfile.gettempdir()
    
    def apply_spatial_encoding(self, audio, sample_rate, output_channels='stereo', 
                              elevation=0.0, azimuth=0.0, distance=1.0, room_size=0.5, 
                              reverb_amount=0.2):
        """
        Apply spatial encoding to create Atmos-like spatial audio.
        
        Args:
            audio: Audio signal (mono or stereo)
            sample_rate: Sample rate of the audio
            output_channels: Target channel configuration ('stereo', 'surround', 'surround_7_1', 'atmos_7_1_4')
            elevation: Vertical position (-90 to 90 degrees, 0 is ear level)
            azimuth: Horizontal position (0 is front, 90 is right, -90 is left, 180 is back)
            distance: Perceived distance (0.1 to 10.0)
            room_size: Room size factor (0.0 to 1.0)
            reverb_amount: Amount of reverb (0.0 to 1.0)
            
        Returns:
            tuple: (spatially_encoded_audio, sample_rate, channel_layout)
        """
        logger.info(f"Applying spatial encoding: channels={output_channels}, elevation={elevation}, azimuth={azimuth}")
        
        # Convert to mono if needed as starting point
        if len(audio.shape) > 1 and audio.shape[1] > 1:
            mono_audio = np.mean(audio, axis=1)
        else:
            mono_audio = audio.flatten()
        
        # Resample if needed
        if sample_rate != self.sample_rate:
            logger.info(f"Resampling from {sample_rate} Hz to {self.sample_rate} Hz")
            mono_audio = librosa.resample(mono_audio, orig_sr=sample_rate, target_sr=self.sample_rate)
            sample_rate = self.sample_rate
        
        # Apply distance attenuation
        distance_factor = 1.0 / max(0.1, distance)
        attentuated_audio = mono_audio * distance_factor * min(1.0, 1.0/distance)
        
        # Apply HRTF-based 3D positioning (simplified version)
        spatial_audio = self._apply_hrtf(attentuated_audio, elevation, azimuth, distance)
        
        # Apply room simulation with realistic reverb
        if reverb_amount > 0:
            spatial_audio = self._apply_reverb(spatial_audio, room_size, reverb_amount)
        
        # Expand to multi-channel according to selected format
        multichannel_audio = self._create_multichannel(spatial_audio, output_channels)
        
        return multichannel_audio, sample_rate, output_channels
    
    def _apply_hrtf(self, audio, elevation, azimuth, distance):
        """
        Apply simplified HRTF (Head-Related Transfer Function) for spatial positioning.
        
        This is a simplified version of HRTF processing, which in a commercial implementation
        would use measured impulse responses from databases like CIPIC or MIT KEMAR.
        
        Args:
            audio: Mono audio signal
            elevation: Elevation angle in degrees (-90 to 90)
            azimuth: Azimuth angle in degrees (-180 to 180)
            distance: Distance factor
            
        Returns:
            Stereo audio with HRTF applied
        """
        # Convert angles to radians
        azimuth_rad = np.radians(azimuth)
        elevation_rad = np.radians(elevation)
        
        # Calculate inter-aural time difference (ITD)
        itd = self.head_radius / self.speed_of_sound * (azimuth_rad + np.sin(azimuth_rad))
        
        # Calculate inter-aural level difference (ILD)
        ild_factor = 1.0 + 0.5 * np.sin(azimuth_rad)
        
        # Calculate samples of delay
        delay_samples = int(abs(itd) * self.sample_rate)
        
        # Create stereo output
        output = np.zeros((len(audio), 2))
        
        # Apply frequency-dependent HRTF effects
        left_filter = self._design_hrtf_filter(azimuth, elevation, 'left')
        right_filter = self._design_hrtf_filter(azimuth, elevation, 'right')
        
        # Apply the filters
        left_audio = self._apply_filter(audio, left_filter)
        right_audio = self._apply_filter(audio, right_filter)
        
        # Apply ITD (inter-aural time difference)
        if azimuth < 0:  # Sound from left
            output[:, 0] = left_audio * ild_factor
            delayed_right = np.zeros_like(right_audio)
            delayed_right[delay_samples:] = right_audio[:-delay_samples] if delay_samples > 0 else right_audio
            output[:, 1] = delayed_right / ild_factor
        else:  # Sound from right
            delayed_left = np.zeros_like(left_audio)
            delayed_left[delay_samples:] = left_audio[:-delay_samples] if delay_samples > 0 else left_audio
            output[:, 0] = delayed_left / ild_factor
            output[:, 1] = right_audio * ild_factor
        
        # Apply elevation effects (simplified)
        if elevation != 0:
            elevation_factor = 1.0 - abs(elevation) / 90.0 * 0.3
            lp_filter = self._design_lowpass(elevation_factor)
            
            if elevation < 0:  # Sound from below
                output[:, 0] = self._apply_filter(output[:, 0], lp_filter)
                output[:, 1] = self._apply_filter(output[:, 1], lp_filter)
        
        # Apply distance attenuation (inverse square law, perceptually adjusted)
        distance_factor = min(1.0, 1.0/max(0.1, distance))
        output *= distance_factor
        
        # Add subtle cross-talk for more realistic presentation
        crosstalk = 0.05  # 5% crosstalk
        output[:, 0] += crosstalk * output[:, 1]
        output[:, 1] += crosstalk * output[:, 0]
        
        # Normalize
        if np.max(np.abs(output)) > 0:
            output /= np.max(np.abs(output))
        
        return output
    
    def _design_hrtf_filter(self, azimuth, elevation, ear):
        """
        Design a simplified HRTF filter.
        
        Args:
            azimuth: Azimuth angle in degrees
            elevation: Elevation angle in degrees
            ear: Which ear ('left' or 'right')
            
        Returns:
            SOS filter coefficients
        """
        # Simplified spectral modifications based on direction
        if ear == 'left':
            direction_factor = -azimuth / 180.0  # -1 to 1
        else:
            direction_factor = azimuth / 180.0  # -1 to 1
        
        # Different frequencies are boosted/attenuated depending on direction
        if direction_factor > 0:  # Sound from this ear's side
            # More high frequencies, less low frequencies
            highcutoff = 0.6 + 0.3 * direction_factor  # 0.6-0.9
            lowcutoff = 0.2 + 0.2 * direction_factor   # 0.2-0.4
        else:  # Sound from opposite side
            # Less high frequencies, slightly more low frequencies
            highcutoff = 0.6 + 0.2 * direction_factor  # 0.4-0.6
            lowcutoff = 0.2 + 0.1 * direction_factor   # 0.1-0.2
        
        # Create a band-pass filter
        sos = butter(4, [lowcutoff, highcutoff], btype='band', output='sos')
        
        return sos
    
    def _design_lowpass(self, cutoff):
        """Create a lowpass filter for elevation effects."""
        sos = butter(2, cutoff, btype='low', output='sos')
        return sos
    
    def _apply_filter(self, audio, sos):
        """Apply SOS filter to audio."""
        # Get the initial conditions for the filter
        zi = sosfilt_zi(sos)
        # Apply the filter
        filtered_audio, _ = sosfilt(sos, audio, zi=zi * audio[0])
        return filtered_audio
    
    def _apply_reverb(self, audio, room_size, amount):
        """
        Apply realistic reverb simulation for room acoustics.
        
        Args:
            audio: Audio signal (stereo)
            room_size: Room size factor (0.0 to 1.0)
            amount: Amount of reverb to apply (0.0 to 1.0)
            
        Returns:
            Audio with reverb applied
        """
        # Convert room size to reverb time (RT60)
        rt60 = room_size * 3.0  # 0 to 3 seconds
        
        # Calculate number of samples for reverb
        decay_samples = int(rt60 * self.sample_rate)
        
        # Create early reflections
        num_reflections = int(5 + room_size * 15)  # 5 to 20 reflections
        early_times = np.linspace(0.01, 0.1, num_reflections)
        
        # Create output (same shape as input)
        output = np.copy(audio)
        
        # Add early reflections
        for i, delay in enumerate(early_times):
            delay_samples = int(delay * self.sample_rate)
            if delay_samples >= len(audio):
                continue
                
            # Amplitude decreases with delay
            amplitude = 0.7 * (1.0 - delay/0.1) * amount
            
            # Add delayed and attenuated copy
            reflection = np.zeros_like(audio)
            reflection[delay_samples:, :] = audio[:-delay_samples, :] if delay_samples > 0 else audio
            
            # Apply different filters to different reflections
            if i % 3 == 0:
                filter_sos = self._design_lowpass(0.8 - i/num_reflections * 0.4)
                for ch in range(audio.shape[1]):
                    reflection[:, ch] = self._apply_filter(reflection[:, ch], filter_sos)
            
            output += reflection * amplitude
        
        # Add reverb tail using a feedback delay network (simplified)
        if decay_samples > 0:
            reverb_tail = np.zeros_like(audio)
            
            # Create decaying feedback loop
            decay_factor = 0.001**(1.0/decay_samples)
            feedback = 0.4
            
            # Use multiple delay lines with different lengths
            delay_lines = [
                int(0.020 * self.sample_rate),  # 20ms
                int(0.031 * self.sample_rate),  # 31ms
                int(0.047 * self.sample_rate),  # 47ms
                int(0.067 * self.sample_rate)   # 67ms
            ]
            
            # Apply delay network
            for ch in range(audio.shape[1]):
                channel_data = np.copy(audio[:, ch])
                delay_buffer = np.zeros(max(delay_lines))
                
                for i in range(len(channel_data)):
                    # Calculate output of delay network
                    out = 0
                    for j, delay in enumerate(delay_lines):
                        if i >= delay:
                            out += delay_buffer[i % len(delay_buffer)]
                    
                    # Add to reverb tail
                    reverb_tail[i, ch] = out * feedback
                    
                    # Update delay buffer
                    delay_buffer[i % len(delay_buffer)] = channel_data[i] + out * feedback
                    
                    # Apply decay
                    delay_buffer[i % len(delay_buffer)] *= decay_factor
            
            # Add reverb tail to output
            output += reverb_tail * amount
        
        # Normalize output
        max_val = np.max(np.abs(output))
        if max_val > 1.0:
            output /= max_val
            
        return output
    
    def _create_multichannel(self, spatial_audio, output_format):
        """
        Expand stereo spatial audio to the requested multichannel format.
        
        Args:
            spatial_audio: Stereo audio with spatial encoding
            output_format: Target channel configuration
            
        Returns:
            Multichannel audio in the requested format
        """
        # If already in stereo and requested stereo, return as is
        if output_format == 'stereo' and spatial_audio.shape[1] == 2:
            return spatial_audio
        
        # Get number of channels for target format
        num_channels = self.channel_configs.get(output_format, 2)
        
        # Create output array
        output = np.zeros((spatial_audio.shape[0], num_channels))
        
        # Fill in the channels based on format
        if output_format == 'stereo':
            # Just use the first two channels
            output[:, 0] = spatial_audio[:, 0]  # Left
            output[:, 1] = spatial_audio[:, 1]  # Right
            
        elif output_format == 'surround':  # 5.1
            # Front left and right
            output[:, 0] = spatial_audio[:, 0]  # Front Left
            output[:, 1] = spatial_audio[:, 1]  # Front Right
            
            # Center - mix of left and right
            output[:, 2] = (spatial_audio[:, 0] + spatial_audio[:, 1]) * 0.5  # Center
            
            # LFE - low frequency only
            lp_filter = self._design_lowpass(0.15)  # 150 Hz lowpass
            lfe = (spatial_audio[:, 0] + spatial_audio[:, 1]) * 0.5
            output[:, 3] = self._apply_filter(lfe, lp_filter) * 1.1  # LFE (boosted)
            
            # Surround left and right - filtered versions of front
            surround_filter = self._design_lowpass(0.7)  # Reduce high frequencies
            output[:, 4] = self._apply_filter(spatial_audio[:, 0] * 0.8, surround_filter)  # Surround Left
            output[:, 5] = self._apply_filter(spatial_audio[:, 1] * 0.8, surround_filter)  # Surround Right
            
        elif output_format == 'surround_7_1':  # 7.1
            # Front left and right
            output[:, 0] = spatial_audio[:, 0]  # Front Left
            output[:, 1] = spatial_audio[:, 1]  # Front Right
            
            # Center - mix of left and right
            output[:, 2] = (spatial_audio[:, 0] + spatial_audio[:, 1]) * 0.5  # Center
            
            # LFE - low frequency only
            lp_filter = self._design_lowpass(0.15)  # 150 Hz lowpass
            lfe = (spatial_audio[:, 0] + spatial_audio[:, 1]) * 0.5
            output[:, 3] = self._apply_filter(lfe, lp_filter) * 1.1  # LFE (boosted)
            
            # Side left and right - slightly filtered versions of front
            side_filter = self._design_lowpass(0.8)
            output[:, 4] = self._apply_filter(spatial_audio[:, 0] * 0.9, side_filter)  # Side Left
            output[:, 5] = self._apply_filter(spatial_audio[:, 1] * 0.9, side_filter)  # Side Right
            
            # Rear left and right - more filtered versions
            rear_filter = self._design_lowpass(0.6)
            output[:, 6] = self._apply_filter(spatial_audio[:, 0] * 0.7, rear_filter)  # Rear Left
            output[:, 7] = self._apply_filter(spatial_audio[:, 1] * 0.7, rear_filter)  # Rear Right
            
        elif output_format == 'atmos_7_1_4':  # 7.1.4 Atmos
            # Base 7.1 channels first
            # Front left and right
            output[:, 0] = spatial_audio[:, 0]  # Front Left
            output[:, 1] = spatial_audio[:, 1]  # Front Right
            
            # Center - mix of left and right
            output[:, 2] = (spatial_audio[:, 0] + spatial_audio[:, 1]) * 0.5  # Center
            
            # LFE - low frequency only
            lp_filter = self._design_lowpass(0.15)  # 150 Hz lowpass
            lfe = (spatial_audio[:, 0] + spatial_audio[:, 1]) * 0.5
            output[:, 3] = self._apply_filter(lfe, lp_filter) * 1.1  # LFE (boosted)
            
            # Side left and right - slightly filtered versions of front
            side_filter = self._design_lowpass(0.8)
            output[:, 4] = self._apply_filter(spatial_audio[:, 0] * 0.9, side_filter)  # Side Left
            output[:, 5] = self._apply_filter(spatial_audio[:, 1] * 0.9, side_filter)  # Side Right
            
            # Rear left and right - more filtered versions
            rear_filter = self._design_lowpass(0.6)
            output[:, 6] = self._apply_filter(spatial_audio[:, 0] * 0.7, rear_filter)  # Rear Left
            output[:, 7] = self._apply_filter(spatial_audio[:, 1] * 0.7, rear_filter)  # Rear Right
            
            # Height channels - Atmos specific
            # These have special filtering to simulate elevation
            height_filter = self._design_hrtf_filter(0, 60, 'center')  # Elevated sound
            
            # Front height left and right
            output[:, 8] = self._apply_filter(spatial_audio[:, 0] * 0.6, height_filter)  # Front Height Left
            output[:, 9] = self._apply_filter(spatial_audio[:, 1] * 0.6, height_filter)  # Front Height Right
            
            # Rear height left and right
            output[:, 10] = self._apply_filter(output[:, 6] * 0.8, height_filter)  # Rear Height Left
            output[:, 11] = self._apply_filter(output[:, 7] * 0.8, height_filter)  # Rear Height Right
        
        return output
    
    def save_spatial_audio(self, audio, sample_rate, output_path, format='wav'):
        """
        Save spatial audio to a file.
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate
            output_path: Path to save the file
            format: Audio format (wav, flac)
            
        Returns:
            Path to the saved file
        """
        sf.write(output_path, audio, sample_rate)
        return output_path
    
    def create_binaural_output(self, multichannel_audio, channel_format):
        """
        Convert multichannel audio to binaural stereo for headphone playback.
        This simulates the multichannel configuration over headphones.
        
        Args:
            multichannel_audio: Multichannel audio array
            channel_format: Format of the multichannel audio
            
        Returns:
            Binaural stereo audio for headphone playback
        """
        num_channels = multichannel_audio.shape[1]
        num_samples = multichannel_audio.shape[0]
        
        # Create output stereo mix
        output = np.zeros((num_samples, 2))
        
        # Different speaker positions based on channel format
        if channel_format == 'surround':  # 5.1
            speaker_positions = [
                (-30, 0),    # Front Left: azimuth=-30, elevation=0
                (30, 0),     # Front Right: azimuth=30, elevation=0
                (0, 0),      # Center: azimuth=0, elevation=0
                (0, -10),    # LFE: azimuth=0, elevation=-10 (low)
                (-110, 0),   # Surround Left: azimuth=-110, elevation=0
                (110, 0)     # Surround Right: azimuth=110, elevation=0
            ]
        elif channel_format == 'surround_7_1':  # 7.1
            speaker_positions = [
                (-30, 0),    # Front Left: azimuth=-30, elevation=0
                (30, 0),     # Front Right: azimuth=30, elevation=0
                (0, 0),      # Center: azimuth=0, elevation=0
                (0, -10),    # LFE: azimuth=0, elevation=-10 (low)
                (-90, 0),    # Side Left: azimuth=-90, elevation=0
                (90, 0),     # Side Right: azimuth=90, elevation=0
                (-150, 0),   # Rear Left: azimuth=-150, elevation=0
                (150, 0)     # Rear Right: azimuth=150, elevation=0
            ]
        elif channel_format == 'atmos_7_1_4':  # 7.1.4 Atmos
            speaker_positions = [
                (-30, 0),    # Front Left: azimuth=-30, elevation=0
                (30, 0),     # Front Right: azimuth=30, elevation=0
                (0, 0),      # Center: azimuth=0, elevation=0
                (0, -10),    # LFE: azimuth=0, elevation=-10 (low)
                (-90, 0),    # Side Left: azimuth=-90, elevation=0
                (90, 0),     # Side Right: azimuth=90, elevation=0
                (-150, 0),   # Rear Left: azimuth=-150, elevation=0
                (150, 0),    # Rear Right: azimuth=150, elevation=0
                (-45, 45),   # Front Height Left: azimuth=-45, elevation=45
                (45, 45),    # Front Height Right: azimuth=45, elevation=45
                (-135, 45),  # Rear Height Left: azimuth=-135, elevation=45
                (135, 45)    # Rear Height Right: azimuth=135, elevation=45
            ]
        else:  # Stereo or unknown
            speaker_positions = [
                (-30, 0),    # Left: azimuth=-30, elevation=0
                (30, 0)      # Right: azimuth=30, elevation=0
            ]
            
        # Apply HRTF for each channel and mix to binaural
        for i in range(min(num_channels, len(speaker_positions))):
            azimuth, elevation = speaker_positions[i]
            
            # Skip LFE for HRTF processing, add it directly
            if i == 3 and (channel_format in ['surround', 'surround_7_1', 'atmos_7_1_4']):
                # LFE is just added to both channels equally
                output[:, 0] += multichannel_audio[:, i] * 0.5
                output[:, 1] += multichannel_audio[:, i] * 0.5
                continue
                
            # Extract single channel
            channel_audio = multichannel_audio[:, i]
            
            # Create mono audio array
            mono = np.reshape(channel_audio, (-1,))
            
            # Apply HRTF processing
            binaural = self._apply_hrtf(mono, elevation, azimuth, 1.0)
            
            # Mix into output
            output += binaural
        
        # Normalize output
        max_val = np.max(np.abs(output))
        if max_val > 1.0:
            output /= max_val
            
        return output

    def render_to_spatial_formats(self, audio, sr, base_path, filename, formats=['stereo', 'binaural', 'atmos_7_1_4']):
        """
        Render audio to multiple spatial formats and save them.
        
        Args:
            audio: Input audio array
            sr: Sample rate
            base_path: Base path to save files
            filename: Base filename without extension
            formats: List of formats to render
            
        Returns:
            Dictionary of paths to saved files
        """
        output_files = {}
        
        # Process for each format
        for format in formats:
            # Apply spatial encoding
            if format == 'binaural':
                # For binaural, first create atmos and then convert to binaural
                atmos_audio, atmos_sr, _ = self.apply_spatial_encoding(
                    audio, sr, output_channels='atmos_7_1_4',
                    elevation=10.0, azimuth=0.0, distance=1.0, 
                    room_size=0.6, reverb_amount=0.3
                )
                processed_audio = self.create_binaural_output(atmos_audio, 'atmos_7_1_4')
                channel_suffix = 'binaural'
            else:
                processed_audio, processed_sr, _ = self.apply_spatial_encoding(
                    audio, sr, output_channels=format,
                    elevation=10.0, azimuth=0.0, distance=1.0, 
                    room_size=0.6, reverb_amount=0.3
                )
                channel_suffix = format
            
            # Create output filename
            output_filename = f"{filename}_{channel_suffix}.wav"
            output_path = os.path.join(base_path, output_filename)
            
            # Save to file
            self.save_spatial_audio(processed_audio, sr, output_path)
            
            # Add to output dictionary
            output_files[format] = output_path
        
        return output_files