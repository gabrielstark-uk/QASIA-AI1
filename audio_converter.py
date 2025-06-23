import os
import tempfile
import subprocess
import logging
import soundfile as sf
from pydub import AudioSegment

# Setup logging
logger = logging.getLogger(__name__)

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
            # Special handling for video files
            if self.is_video_format(file_extension):
                logger.info(f"Using FFmpeg to extract audio from video file: {temp_input_path}")
                # Use FFmpeg directly to extract audio from video - secure subprocess call
                subprocess.run(
                    ['ffmpeg', '-i', temp_input_path, '-vn', '-acodec', 'pcm_s16le', 
                     '-ar', '44100', '-ac', '2', '-y', temp_output_path],
                    check=True, capture_output=True, shell=False, timeout=30
                )
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
            
            # Special handling for m4a files that often cause issues with pydub
            if file_extension == 'm4a':
                logger.info(f"Using FFmpeg directly for m4a file: {temp_input_path}")
                # Use FFmpeg directly for m4a files - secure subprocess call
                subprocess.run(
                    ['ffmpeg', '-i', temp_input_path, '-acodec', 'pcm_s16le', 
                     '-ar', '44100', '-ac', '2', '-y', temp_output_path],
                    check=True, capture_output=True, shell=False, timeout=30
                )
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
            
            # For other audio files, use pydub for conversion
            logger.info(f"Using pydub to convert: {temp_input_path}")
            try:
                audio = AudioSegment.from_file(temp_input_path)
                audio.export(temp_output_path, format="wav")
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
            except Exception as e:
                logger.warning(f"Pydub conversion failed: {str(e)}. Falling back to FFmpeg.")
                # Fallback to FFmpeg if pydub fails - secure subprocess call
                subprocess.run(
                    ['ffmpeg', '-i', temp_input_path, '-acodec', 'pcm_s16le', 
                     '-ar', '44100', '-ac', '2', '-y', temp_output_path],
                    check=True, capture_output=True, shell=False, timeout=30
                )
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
        
        except Exception as e:
            # Make sure to clean up the temp files if anything fails
            if os.path.exists(temp_output_path):
                os.unlink(temp_output_path)
            raise Exception(f"Error processing audio file: {str(e)}")
                    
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
        
        # Create temporary file for output WAV
        temp_output = tempfile.NamedTemporaryFile(delete=False, suffix='.wav')
        temp_output_path = temp_output.name
        temp_output.close()
        
        try:
            # Special handling for video files
            if self.is_video_format(file_extension):
                logger.info(f"Using FFmpeg to extract audio from video file: {input_path}")
                # Use FFmpeg directly to extract audio from video - secure subprocess call
                subprocess.run(
                    ['ffmpeg', '-i', input_path, '-vn', '-acodec', 'pcm_s16le', 
                     '-ar', '44100', '-ac', '2', '-y', temp_output_path],
                    check=True, capture_output=True, shell=False, timeout=30
                )
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
            
            # Special handling for m4a files that often cause issues with pydub
            if file_extension == 'm4a':
                logger.info(f"Using FFmpeg directly for m4a file: {input_path}")
                # Use FFmpeg directly for m4a files - secure subprocess call
                subprocess.run(
                    ['ffmpeg', '-i', input_path, '-acodec', 'pcm_s16le', 
                     '-ar', '44100', '-ac', '2', '-y', temp_output_path],
                    check=True, capture_output=True, shell=False, timeout=30
                )
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
            
            # For other audio files, use pydub for conversion
            logger.info(f"Using pydub to convert: {input_path}")
            try:
                audio = AudioSegment.from_file(input_path)
                audio.export(temp_output_path, format="wav")
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
            except Exception as e:
                logger.warning(f"Pydub conversion failed: {str(e)}. Falling back to FFmpeg.")
                # Fallback to FFmpeg if pydub fails - secure subprocess call
                subprocess.run(
                    ['ffmpeg', '-i', input_path, '-acodec', 'pcm_s16le', 
                     '-ar', '44100', '-ac', '2', '-y', temp_output_path],
                    check=True, capture_output=True, shell=False, timeout=30
                )
                
                # Read the WAV file
                audio_array, sample_rate = sf.read(temp_output_path)
                return audio_array, sample_rate, temp_output_path
                
        except Exception as e:
            # Make sure to clean up the temp file if anything fails
            if os.path.exists(temp_output_path):
                os.unlink(temp_output_path)
            raise Exception(f"Error processing audio file: {str(e)}")