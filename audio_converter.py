import os
import tempfile
import subprocess
import numpy as np
import soundfile as sf
from pydub import AudioSegment

class AudioConverter:
    def __init__(self):
        """Initialize the audio converter."""
        # Define supported file formats
        self.supported_formats = [
            # Standard audio formats
            'wav', 'mp3', 'ogg', 'flac', 'aac', 'wma',
            # Apple formats
            'm4a', 'aiff', 'alac', 'caf', 'aif',
            # Video formats
            'mp4', 'mov', 'avi', 'mkv', 'webm',
            # Additional formats
            'opus', 'wv', 'dsf', 'dff', 'ape'
        ]
        
        # Define video formats
        self.video_formats = ['mp4', 'mov', 'avi', 'mkv', 'webm']
    
    def get_supported_formats(self):
        """Return a list of supported file formats."""
        return self.supported_formats
    
    def is_video_format(self, file_extension):
        """Check if the file is a video format."""
        return file_extension.lower() in self.video_formats
    
    def convert_to_wav(self, uploaded_file):
        """
        Convert uploaded file to WAV format for processing.
        
        Args:
            uploaded_file: Streamlit UploadedFile object
            
        Returns:
            tuple: (audio_array, sample_rate, temp_path)
        """
        # Get file extension
        file_extension = os.path.splitext(uploaded_file.name)[1][1:].lower()
        
        # Check if format is supported
        if file_extension not in self.supported_formats:
            raise ValueError(f"Unsupported file format: {file_extension}")
        
        # Create temporary file for uploaded file
        temp_input = tempfile.NamedTemporaryFile(delete=False, suffix=f'.{file_extension}')
        temp_input_path = temp_input.name
        temp_input.write(uploaded_file.getvalue())
        temp_input.close()
        
        # Create temporary file for output WAV
        temp_output = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
        temp_output_path = temp_output.name
        temp_output.close()
        
        try:
            # Try using pydub first (works for many audio formats)
            try:
                audio = AudioSegment.from_file(temp_input_path)
                audio.export(temp_output_path, format="wav")
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
                
            except Exception as e1:
                # If pydub fails, try ffmpeg directly with subprocess
                try:
                    subprocess.run(['ffmpeg', '-i', temp_input_path, '-y', temp_output_path], 
                                  check=True, capture_output=True)
                    audio_array, sample_rate = sf.read(temp_output_path)
                    return audio_array, sample_rate, temp_output_path
                
                except Exception as e2:
                    # If all methods fail, raise an exception
                    raise Exception(f"Failed to convert file: {str(e2)}")
                    
        finally:
            # Clean up the input temp file
            if os.path.exists(temp_input_path):
                os.unlink(temp_input_path)
    
    def save_as_wav(self, audio, sr, output_path):
        """
        Save audio array as WAV file.
        
        Args:
            audio: Audio array
            sr: Sample rate
            output_path: Path to save the WAV file
            
        Returns:
            Path to the saved file
        """
        sf.write(output_path, audio, sr)
        return output_path
        
    def convert_to_wav_from_path(self, input_path):
        """
        Convert a file at the given path to WAV format.
        
        Args:
            input_path: Path to the file to convert
            
        Returns:
            tuple: (audio_array, sample_rate, temp_path)
        """
        # Get file extension
        file_extension = os.path.splitext(input_path)[1][1:].lower()
        
        # Check if format is supported
        if file_extension not in self.supported_formats:
            raise ValueError(f"Unsupported file format: {file_extension}")
        
        # Create temporary file for output WAV
        temp_output = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
        temp_output_path = temp_output.name
        temp_output.close()
        
        try:
            # Try using pydub first (works for many audio formats)
            try:
                audio = AudioSegment.from_file(input_path)
                audio.export(temp_output_path, format="wav")
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
                
            except Exception as e1:
                # If pydub fails, try ffmpeg directly with subprocess
                try:
                    subprocess.run(['ffmpeg', '-i', input_path, '-y', temp_output_path], 
                                  check=True, capture_output=True)
                    audio_array, sample_rate = sf.read(temp_output_path)
                    return audio_array, sample_rate, temp_output_path
                
                except Exception as e2:
                    # If all methods fail, raise an exception
                    raise Exception(f"Failed to convert file: {str(e2)}")
                    
        except Exception as e:
            # Make sure to clean up the temp file if anything fails
            if os.path.exists(temp_output_path):
                os.unlink(temp_output_path)
            raise e