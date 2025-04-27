import os
import sys
import json
import logging
import tempfile
import subprocess
import numpy as np
import pandas as pd
from typing import Dict, Any, List, Tuple, Optional, Union

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# R script location
R_SCRIPT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'r', 'basic_stats.R')


def check_r_available() -> Dict[str, Any]:
    """
    Check if R is available and get version information.
    
    Returns:
        Dict with status information about R availability
    """
    try:
        # Check if R is installed
        result = subprocess.run(
            ['Rscript', '--version'],
            capture_output=True,
            text=True,
            check=False
        )
        
        if result.returncode == 0:
            # Extract version from stdout
            logger.info("R detected: {}".format(result.stdout.split('\n')[0]))
            return {
                'available': True,
                'version': result.stdout.split('\n')[0].strip(),
                'script_path': R_SCRIPT_PATH,
                'script_exists': os.path.exists(R_SCRIPT_PATH)
            }
        else:
            logger.warning("R is not available: {}".format(result.stderr))
            return {
                'available': False,
                'error': result.stderr
            }
    
    except Exception as e:
        logger.error(f"Error checking R availability: {str(e)}")
        return {
            'available': False,
            'error': str(e)
        }


def compute_audio_statistics(audio_data: np.ndarray, sample_rate: int) -> Dict[str, Any]:
    """
    Compute advanced statistical metrics for audio data using R.
    
    Args:
        audio_data: Audio signal as numpy array
        sample_rate: Sample rate of the audio
        
    Returns:
        Dictionary containing statistical analysis results
    """
    if not os.path.exists(R_SCRIPT_PATH):
        raise FileNotFoundError(f"R script not found at {R_SCRIPT_PATH}")
    
    # Create a temporary file to store the audio data
    with tempfile.NamedTemporaryFile(suffix='.csv', delete=False) as temp_file:
        temp_path = temp_file.name
        
        # If multichannel, use the first channel only
        if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
            # Average channels if multichannel
            audio_data = np.mean(audio_data, axis=1)
        
        # Write audio data to CSV
        pd.DataFrame(audio_data).to_csv(temp_path, header=False, index=False)
    
    try:
        # Call R script with audio data path
        cmd = [
            'Rscript', 
            '--vanilla',
            '-e', f'source("{R_SCRIPT_PATH}"); result <- compute_audio_statistics(read.csv("{temp_path}", header=FALSE)$V1, {sample_rate}); cat(jsonlite::toJSON(result, auto_unbox=TRUE))'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Parse the JSON output from R script
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse JSON from R output: {result.stdout}")
            if result.stderr:
                logger.error(f"R error: {result.stderr}")
            raise ValueError("Invalid JSON output from R script")
        
    except subprocess.CalledProcessError as e:
        logger.error(f"R script execution failed: {e}")
        if e.stderr:
            logger.error(f"R error: {e.stderr}")
        raise RuntimeError(f"R script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in compute_audio_statistics: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_path):
            os.unlink(temp_path)


def analyze_time_series(audio_data: np.ndarray, sample_rate: int) -> Dict[str, Any]:
    """
    Perform time series analysis on audio data using R.
    
    Args:
        audio_data: Audio signal as numpy array
        sample_rate: Sample rate of the audio
        
    Returns:
        Dictionary containing time series analysis results
    """
    if not os.path.exists(R_SCRIPT_PATH):
        raise FileNotFoundError(f"R script not found at {R_SCRIPT_PATH}")
    
    # Create a temporary file to store the audio data
    with tempfile.NamedTemporaryFile(suffix='.csv', delete=False) as temp_file:
        temp_path = temp_file.name
        
        # If multichannel, use the first channel only
        if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
            # Average channels if multichannel
            audio_data = np.mean(audio_data, axis=1)
        
        # Write audio data to CSV
        pd.DataFrame(audio_data).to_csv(temp_path, header=False, index=False)
    
    try:
        # Call R script with audio data path
        cmd = [
            'Rscript', 
            '--vanilla',
            '-e', f'source("{R_SCRIPT_PATH}"); result <- analyze_time_series(read.csv("{temp_path}", header=FALSE)$V1, {sample_rate}); cat(jsonlite::toJSON(result, auto_unbox=TRUE))'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Parse the JSON output from R script
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse JSON from R output: {result.stdout}")
            if result.stderr:
                logger.error(f"R error: {result.stderr}")
            raise ValueError("Invalid JSON output from R script")
        
    except subprocess.CalledProcessError as e:
        logger.error(f"R script execution failed: {e}")
        if e.stderr:
            logger.error(f"R error: {e.stderr}")
        raise RuntimeError(f"R script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in analyze_time_series: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_path):
            os.unlink(temp_path)


def analyze_rhythm(audio_data: np.ndarray, sample_rate: int) -> Dict[str, Any]:
    """
    Analyze rhythmic patterns in audio using R.
    
    Args:
        audio_data: Audio signal as numpy array
        sample_rate: Sample rate of the audio
        
    Returns:
        Dictionary containing rhythm analysis results
    """
    if not os.path.exists(R_SCRIPT_PATH):
        raise FileNotFoundError(f"R script not found at {R_SCRIPT_PATH}")
    
    # Create a temporary file to store the audio data
    with tempfile.NamedTemporaryFile(suffix='.csv', delete=False) as temp_file:
        temp_path = temp_file.name
        
        # If multichannel, use the first channel only
        if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
            # Average channels if multichannel
            audio_data = np.mean(audio_data, axis=1)
        
        # Write audio data to CSV
        pd.DataFrame(audio_data).to_csv(temp_path, header=False, index=False)
    
    try:
        # Call R script with audio data path
        cmd = [
            'Rscript', 
            '--vanilla',
            '-e', f'source("{R_SCRIPT_PATH}"); result <- analyze_rhythm(read.csv("{temp_path}", header=FALSE)$V1, {sample_rate}); cat(jsonlite::toJSON(result, auto_unbox=TRUE))'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Parse the JSON output from R script
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse JSON from R output: {result.stdout}")
            if result.stderr:
                logger.error(f"R error: {result.stderr}")
            raise ValueError("Invalid JSON output from R script")
        
    except subprocess.CalledProcessError as e:
        logger.error(f"R script execution failed: {e}")
        if e.stderr:
            logger.error(f"R error: {e.stderr}")
        raise RuntimeError(f"R script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in analyze_rhythm: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_path):
            os.unlink(temp_path)


def detect_audio_anomalies(audio_data: np.ndarray, method: str = "mad") -> Dict[str, Any]:
    """
    Detect outliers and anomalies in audio using R.
    
    Args:
        audio_data: Audio signal as numpy array
        method: Method to use for anomaly detection ("mad" or "iqr")
        
    Returns:
        Dictionary containing detected anomalies
    """
    if not os.path.exists(R_SCRIPT_PATH):
        raise FileNotFoundError(f"R script not found at {R_SCRIPT_PATH}")
    
    if method not in ["mad", "iqr"]:
        raise ValueError("Method must be either 'mad' or 'iqr'")
    
    # Create a temporary file to store the audio data
    with tempfile.NamedTemporaryFile(suffix='.csv', delete=False) as temp_file:
        temp_path = temp_file.name
        
        # If multichannel, use the first channel only
        if len(audio_data.shape) > 1 and audio_data.shape[1] > 1:
            # Average channels if multichannel
            audio_data = np.mean(audio_data, axis=1)
        
        # Write audio data to CSV
        pd.DataFrame(audio_data).to_csv(temp_path, header=False, index=False)
    
    try:
        # Call R script with audio data path
        cmd = [
            'Rscript', 
            '--vanilla',
            '-e', f'source("{R_SCRIPT_PATH}"); result <- detect_audio_anomalies(read.csv("{temp_path}", header=FALSE)$V1, "{method}"); cat(jsonlite::toJSON(result, auto_unbox=TRUE))'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Parse the JSON output from R script
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse JSON from R output: {result.stdout}")
            if result.stderr:
                logger.error(f"R error: {result.stderr}")
            raise ValueError("Invalid JSON output from R script")
        
    except subprocess.CalledProcessError as e:
        logger.error(f"R script execution failed: {e}")
        if e.stderr:
            logger.error(f"R error: {e.stderr}")
        raise RuntimeError(f"R script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in detect_audio_anomalies: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_path):
            os.unlink(temp_path)


def compare_audio_segments(segment1: np.ndarray, segment2: np.ndarray, test_type: str = "t.test") -> Dict[str, Any]:
    """
    Perform statistical test between two audio segments using R.
    
    Args:
        segment1: First audio segment as numpy array
        segment2: Second audio segment as numpy array
        test_type: Type of statistical test to perform ("t.test", "wilcox.test", or "ks.test")
        
    Returns:
        Dictionary containing test results
    """
    if not os.path.exists(R_SCRIPT_PATH):
        raise FileNotFoundError(f"R script not found at {R_SCRIPT_PATH}")
    
    if test_type not in ["t.test", "wilcox.test", "ks.test"]:
        raise ValueError("test_type must be one of 't.test', 'wilcox.test', or 'ks.test'")
    
    # Create temporary files to store the audio segments
    with tempfile.NamedTemporaryFile(suffix='.csv', delete=False) as temp_file1, \
         tempfile.NamedTemporaryFile(suffix='.csv', delete=False) as temp_file2:
        
        temp_path1 = temp_file1.name
        temp_path2 = temp_file2.name
        
        # If multichannel, use the first channel only
        if len(segment1.shape) > 1 and segment1.shape[1] > 1:
            segment1 = np.mean(segment1, axis=1)
        if len(segment2.shape) > 1 and segment2.shape[1] > 1:
            segment2 = np.mean(segment2, axis=1)
        
        # Write segment data to CSV
        pd.DataFrame(segment1).to_csv(temp_path1, header=False, index=False)
        pd.DataFrame(segment2).to_csv(temp_path2, header=False, index=False)
    
    try:
        # Call R script with segment data paths
        cmd = [
            'Rscript', 
            '--vanilla',
            '-e', f'source("{R_SCRIPT_PATH}"); result <- compare_audio_segments(read.csv("{temp_path1}", header=FALSE)$V1, read.csv("{temp_path2}", header=FALSE)$V1, "{test_type}"); cat(jsonlite::toJSON(result, auto_unbox=TRUE))'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            check=True
        )
        
        # Parse the JSON output from R script
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse JSON from R output: {result.stdout}")
            if result.stderr:
                logger.error(f"R error: {result.stderr}")
            raise ValueError("Invalid JSON output from R script")
        
    except subprocess.CalledProcessError as e:
        logger.error(f"R script execution failed: {e}")
        if e.stderr:
            logger.error(f"R error: {e.stderr}")
        raise RuntimeError(f"R script execution failed: {e}")
        
    except Exception as e:
        logger.error(f"Error in compare_audio_segments: {str(e)}")
        raise
        
    finally:
        # Clean up the temporary files
        for path in [temp_path1, temp_path2]:
            if os.path.exists(path):
                os.unlink(path)


# Main function for testing
if __name__ == "__main__":
    # Print R availability
    print(check_r_available())
    
    # If R script exists, run a test with sample data
    if os.path.exists(R_SCRIPT_PATH):
        test_audio = np.random.rand(44100)  # 1 second of random noise at 44.1kHz
        try:
            stats = compute_audio_statistics(test_audio, 44100)
            print("Audio statistics:", json.dumps(stats, indent=2))
        except Exception as e:
            print(f"Error computing audio statistics: {str(e)}")