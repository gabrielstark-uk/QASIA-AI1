"""
MATLAB bridge for Audify AI

This module provides an interface for integrating MATLAB capabilities 
with the Python-based audio processing system for advanced signal processing.

It offers two integration methods:
1. Using the MATLAB Engine API for Python (if MATLAB is installed)
2. Using a standalone MATLAB compiled function (MCR) for deployment 
   without full MATLAB installation
"""

import os
import sys
import subprocess
import tempfile
import time
import logging
import numpy as np
import json
from pathlib import Path
import shutil
import importlib.util

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class MatlabBridge:
    """
    Bridge for MATLAB integration with the audio processing system
    """
    def __init__(self):
        """
        Initialize the MATLAB bridge, checking for MATLAB availability
        and setting up the execution environment
        """
        self.matlab_available = False
        self.matlab_engine = None
        self.mcr_available = False
        self.temp_dir = tempfile.gettempdir()
        
        # Check if MATLAB is available via the Engine API
        if self._check_matlab_engine():
            try:
                import matlab.engine
                self.matlab_engine = matlab.engine.start_matlab()
                self.matlab_available = True
                logger.info("MATLAB Engine initialized successfully")
                self.matlab_version = self._get_matlab_version()
                logger.info(f"MATLAB version: {self.matlab_version}")
            except Exception as e:
                logger.warning(f"Failed to start MATLAB Engine: {str(e)}")
                
        # Check if compiled MATLAB Runtime (MCR) is available
        if not self.matlab_available:
            self.mcr_available = self._check_mcr()
            if self.mcr_available:
                logger.info("MATLAB Runtime (MCR) detected")
            else:
                logger.warning("Neither MATLAB nor MCR is available. Advanced MATLAB-based signal processing features will be unavailable.")
                
    def _check_matlab_engine(self):
        """
        Check if MATLAB Engine API for Python is available
        """
        matlab_engine_spec = importlib.util.find_spec("matlab.engine")
        return matlab_engine_spec is not None
        
    def _check_mcr(self):
        """
        Check if MATLAB Runtime (MCR) is available
        """
        # Check common locations for MCR
        mcr_paths = [
            "/usr/local/MATLAB/MATLAB_Runtime",
            "/opt/MATLAB/MATLAB_Runtime",
            "C:\\Program Files\\MATLAB\\MATLAB_Runtime",
        ]
        
        # Check environment variables
        if "MATLAB_RUNTIME" in os.environ:
            mcr_paths.append(os.environ["MATLAB_RUNTIME"])
            
        for path in mcr_paths:
            if os.path.exists(path):
                return True
                
        return False
        
    def _get_matlab_version(self):
        """
        Get the version of MATLAB
        """
        if not self.matlab_available or self.matlab_engine is None:
            return None
            
        try:
            version = self.matlab_engine.version()
            return version
        except:
            return "Unknown"
            
    def execute_script(self, matlab_code):
        """
        Execute MATLAB code and return the result
        
        Args:
            matlab_code (str): MATLAB code to execute
            
        Returns:
            dict: Output variables or None if execution failed
        """
        if not self.matlab_available or self.matlab_engine is None:
            logger.error("MATLAB Engine is not available. Cannot execute script.")
            return None
            
        try:
            # Create a temporary file for the MATLAB code
            with tempfile.NamedTemporaryFile(suffix='.m', delete=False, mode='w') as m_file:
                # Generate a function name from the filename
                function_name = os.path.basename(m_file.name)[:-2]  # Remove .m extension
                
                # Wrap the code in a function that returns results as JSON
                function_code = f"""function output_json = {function_name}()
% Execute MATLAB code and return results as JSON
try
    % Begin user code
    {matlab_code}
    % End user code
    
    % Collect all variables
    workspace_vars = who;
    result = struct();
    
    % Add variables to result
    for i = 1:length(workspace_vars)
        var_name = workspace_vars{{i}};
        if ~strcmp(var_name, 'workspace_vars') && ~strcmp(var_name, 'result') && ~strcmp(var_name, 'i')
            result.(var_name) = eval(var_name);
        end
    end
    
    % Convert to JSON
    output_json = jsonencode(result);
catch e
    % Return error information
    error_info = struct('error', true, 'message', e.message);
    output_json = jsonencode(error_info);
end
end
"""
                m_file.write(function_code)
                m_file_path = m_file.name
                
            # Add the directory containing the file to MATLAB path
            file_dir = os.path.dirname(m_file_path)
            self.matlab_engine.addpath(file_dir)
            
            # Execute the function
            json_output = self.matlab_engine.feval(function_name)
            
            # Parse the JSON output
            result = json.loads(json_output)
            
            # Check for errors
            if isinstance(result, dict) and result.get('error', False):
                logger.error(f"MATLAB execution error: {result.get('message', 'Unknown error')}")
                return None
                
            return result
            
        except Exception as e:
            logger.error(f"Error executing MATLAB script: {str(e)}")
            return None
        finally:
            # Clean up the temporary file
            if 'm_file_path' in locals() and os.path.exists(m_file_path):
                try:
                    os.unlink(m_file_path)
                except:
                    pass
                    
    def process_audio(self, audio_array, sample_rate, matlab_code):
        """
        Process audio data using MATLAB
        
        Args:
            audio_array (numpy.ndarray): Audio data as a NumPy array
            sample_rate (int): Sample rate of the audio
            matlab_code (str): MATLAB code for audio processing
            
        Returns:
            tuple: (processed_audio, sample_rate) or None if processing failed
        """
        if not self.matlab_available or self.matlab_engine is None:
            logger.error("MATLAB Engine is not available. Cannot process audio.")
            return None
            
        try:
            # Create temporary directory for I/O
            temp_dir = os.path.join(self.temp_dir, f"matlab_process_{int(time.time())}")
            os.makedirs(temp_dir, exist_ok=True)
            
            # Convert audio to MATLAB format and pass it to the MATLAB workspace
            # Use double precision for MATLAB
            if len(audio_array.shape) == 1:  # Mono
                audio_array_matlab = audio_array.astype(np.float64)
            else:  # Multi-channel
                audio_array_matlab = audio_array.T.astype(np.float64)  # MATLAB uses column-major order
                
            # Create MATLAB variables
            self.matlab_engine.workspace['audio'] = audio_array_matlab.tolist()
            self.matlab_engine.workspace['fs'] = float(sample_rate)
            
            # Add code for processing
            process_code = f"""
% Audio processing with MATLAB
% Input: 'audio' variable with audio data, 'fs' with sample rate

% Initialize processed audio with the original
processed_audio = audio;

% User-provided processing code
{matlab_code}

% Ensure processed_audio is output
% If the user code doesn't create processed_audio, use the original
if ~exist('processed_audio', 'var')
    processed_audio = audio;
end
"""
            
            # Execute the processing
            result = self.execute_script(process_code)
            
            if result is None or 'processed_audio' not in result:
                logger.error("MATLAB processing failed to return processed audio")
                return None
                
            # Convert the processed audio back to NumPy array
            processed_audio = np.array(result['processed_audio'])
            
            # If MATLAB returned a transposed array (typical for stereo), transpose it back
            if len(audio_array.shape) > 1 and processed_audio.shape[0] == audio_array.shape[1]:
                processed_audio = processed_audio.T
                
            # Return the processed audio and sample rate
            output_sample_rate = result.get('fs', sample_rate)
            
            return (processed_audio.astype(np.float32), int(output_sample_rate))
            
        except Exception as e:
            logger.error(f"Error processing audio with MATLAB: {str(e)}")
            return None
        finally:
            # Clean up temporary directory
            if 'temp_dir' in locals() and os.path.exists(temp_dir):
                try:
                    shutil.rmtree(temp_dir)
                except:
                    pass
                    
    def compile_function(self, matlab_code, function_name, output_dir=None):
        """
        Compile MATLAB code into a standalone application
        
        Args:
            matlab_code (str): MATLAB code to compile
            function_name (str): Name for the function
            output_dir (str, optional): Directory for compiled output
            
        Returns:
            str: Path to the compiled application or None if compilation failed
        """
        if not self.matlab_available or self.matlab_engine is None:
            logger.error("MATLAB Engine is not available. Cannot compile function.")
            return None
            
        try:
            # Create output directory if not provided
            if output_dir is None:
                output_dir = os.path.join(self.temp_dir, f"matlab_compiled_{int(time.time())}")
                
            os.makedirs(output_dir, exist_ok=True)
            
            # Create a temporary file for the MATLAB function
            function_file_path = os.path.join(output_dir, f"{function_name}.m")
            with open(function_file_path, 'w') as f_file:
                f_file.write(f"""function [output] = {function_name}(input, fs)
% {function_name} - Compiled MATLAB function for audio processing
%
% Syntax:  [output] = {function_name}(input, fs)
%
% Inputs:
%    input - Audio input data
%    fs - Sample rate
%
% Outputs:
%    output - Processed audio output

% Begin user code
{matlab_code}
% End user code

% If the code doesn't define 'output', use the input
if ~exist('output', 'var')
    output = input;
end
end
""")
            
            # Compile the function
            compile_script = f"""
% Compile {function_name} to standalone application
try
    mcc -m {function_file_path} -d "{output_dir}" -v
    disp('Compilation successful');
    success = true;
catch e
    disp(['Compilation failed: ' e.message]);
    success = false;
end
"""
            
            # Execute compilation
            self.matlab_engine.eval(compile_script, nargout=0)
            
            # Check if compilation was successful
            executable_path = os.path.join(output_dir, function_name)
            if os.path.exists(executable_path) or os.path.exists(executable_path + ".exe"):
                logger.info(f"Successfully compiled MATLAB function to {executable_path}")
                return executable_path
            else:
                logger.error("MATLAB compilation failed")
                return None
                
        except Exception as e:
            logger.error(f"Error compiling MATLAB function: {str(e)}")
            return None
            
    def get_matlab_examples(self):
        """
        Return a dictionary of example MATLAB code snippets
        
        Returns:
            dict: Dictionary of MATLAB examples by category
        """
        examples = {
            "basic_processing": {
                "gain_control": """
% Simple gain control
gain = 0.5;
processed_audio = audio * gain;
                """,
                "normalization": """
% Normalize audio to range [-1, 1]
processed_audio = audio / max(abs(audio(:)));
                """
            },
            "filters": {
                "low_pass": """
% Low-pass filter
cutoff = 1000;  % Cutoff frequency in Hz
[b, a] = butter(4, cutoff/(fs/2), 'low');
processed_audio = filtfilt(b, a, audio);
                """,
                "high_pass": """
% High-pass filter
cutoff = 200;  % Cutoff frequency in Hz
[b, a] = butter(4, cutoff/(fs/2), 'high');
processed_audio = filtfilt(b, a, audio);
                """,
                "band_pass": """
% Band-pass filter
low_cutoff = 300;   % Low cutoff frequency in Hz
high_cutoff = 3400; % High cutoff frequency in Hz
[b, a] = butter(4, [low_cutoff high_cutoff]/(fs/2), 'bandpass');
processed_audio = filtfilt(b, a, audio);
                """
            },
            "voice_processing": {
                "spectral_subtraction": """
% Spectral subtraction for noise reduction
% Parameters
frame_length = 512;
frame_shift = 256;
alpha = 2.0;  % Over-subtraction factor

% Initialize output
processed_audio = zeros(size(audio));

% Process frame by frame
for i = 1:frame_shift:(length(audio)-frame_length)
    % Extract frame
    frame = audio(i:i+frame_length-1);
    
    % Apply window
    window = hamming(frame_length);
    windowed_frame = frame .* window;
    
    % FFT
    fft_frame = fft(windowed_frame);
    
    % Compute magnitude and phase
    mag = abs(fft_frame);
    phase = angle(fft_frame);
    
    % Estimate noise from first few frames (simplified)
    if i == 1
        noise_mag = mag * 0.1;  % Simplified noise estimation
    end
    
    % Spectral subtraction
    new_mag = max(mag - alpha * noise_mag, 0.01 * mag);
    
    % Reconstruct signal
    new_fft = new_mag .* exp(1j * phase);
    new_frame = real(ifft(new_fft));
    
    % Overlap-add to output
    processed_audio(i:i+frame_length-1) = processed_audio(i:i+frame_length-1) + new_frame;
end

% Normalize output
processed_audio = processed_audio / max(abs(processed_audio));
                """,
                "formant_enhancement": """
% Formant enhancement for voice clarity
% Parameters
frame_length = 512;
frame_shift = 256;
formant_boost = 3.0;  % Boost factor for formants

% Initialize output
processed_audio = zeros(size(audio));

% Process frame by frame
for i = 1:frame_shift:(length(audio)-frame_length)
    % Extract frame
    frame = audio(i:i+frame_length-1);
    
    % Apply window
    window = hamming(frame_length);
    windowed_frame = frame .* window;
    
    % Linear prediction analysis
    [a, g] = lpc(windowed_frame, 12);
    
    % Get frequency response of LP filter
    [h, f] = freqz(1, a, frame_length, fs);
    
    % Find formant peaks (simplified)
    h_mag = abs(h);
    [pks, locs] = findpeaks(h_mag);
    
    % Boost formant regions
    fft_frame = fft(windowed_frame);
    mag = abs(fft_frame);
    phase = angle(fft_frame);
    
    new_mag = mag;
    for j = 1:length(locs)
        if locs(j) > 5 && locs(j) < frame_length/2  % Avoid DC and high frequencies
            % Boost around formant
            width = 5;
            idx_range = max(1, locs(j)-width):min(frame_length, locs(j)+width);
            new_mag(idx_range) = new_mag(idx_range) * formant_boost;
        end
    end
    
    % Reconstruct signal
    new_fft = new_mag .* exp(1j * phase);
    new_frame = real(ifft(new_fft));
    
    % Overlap-add to output
    processed_audio(i:i+frame_length-1) = processed_audio(i:i+frame_length-1) + new_frame;
end

% Normalize output
processed_audio = processed_audio / max(abs(processed_audio));
                """
            },
            "advanced_analysis": {
                "spectrogram": """
% Generate spectrogram
window_length = 1024;
overlap = 512;
nfft = 2048;

[s, f, t] = spectrogram(audio, hamming(window_length), overlap, nfft, fs);

% Compute magnitude in dB
s_db = 20*log10(abs(s) + eps);

% Plot spectrogram
figure;
imagesc(t, f, s_db);
axis xy;
xlabel('Time (s)');
ylabel('Frequency (Hz)');
title('Spectrogram');
colorbar;

% For non-visual processing, you can analyze the spectrogram data directly
% For example, finding the dominant frequency at each time frame
[max_power, max_freq_idx] = max(abs(s), [], 1);
dominant_freqs = f(max_freq_idx);

% Return the audio unchanged
processed_audio = audio;
                """,
                "mfcc_extraction": """
% Extract MFCCs (Mel-frequency cepstral coefficients)
% Parameters
window_length = 25e-3 * fs;  % 25 ms window
window_shift = 10e-3 * fs;   % 10 ms shift
num_coeffs = 13;             % Number of coefficients
num_filters = 26;            % Number of mel filters
nfft = 2^nextpow2(window_length);

% Extract frames
num_frames = floor((length(audio) - window_length) / window_shift) + 1;
frames = zeros(window_length, num_frames);

for i = 1:num_frames
    start_idx = (i-1) * window_shift + 1;
    end_idx = start_idx + window_length - 1;
    frames(:, i) = audio(start_idx:end_idx) .* hamming(window_length);
end

% Compute power spectrum
power_spectrum = abs(fft(frames, nfft)).^2;
power_spectrum = power_spectrum(1:nfft/2+1, :);

% Create mel filterbank
low_freq_mel = 0;
high_freq_mel = 2595 * log10(1 + (fs/2)/700);
mel_points = linspace(low_freq_mel, high_freq_mel, num_filters+2);
hz_points = 700 * (10.^(mel_points/2595) - 1);
bin_indices = floor((nfft+1) * hz_points / fs);

fbank = zeros(num_filters, nfft/2+1);
for m = 1:num_filters
    for k = bin_indices(m):bin_indices(m+1)
        fbank(m, k) = (k - bin_indices(m)) / (bin_indices(m+1) - bin_indices(m));
    end
    for k = bin_indices(m+1):bin_indices(m+2)
        fbank(m, k) = (bin_indices(m+2) - k) / (bin_indices(m+2) - bin_indices(m+1));
    end
end

% Apply mel filterbank
mel_spectrum = fbank * power_spectrum;
log_mel_spectrum = log(mel_spectrum + eps);

% Apply DCT to get MFCCs
mfccs = dct(log_mel_spectrum);
mfccs = mfccs(1:num_coeffs, :);

% Return the audio unchanged and store MFCCs as a result
processed_audio = audio;
result_mfccs = mfccs;
                """
            }
        }
        
        return examples
        
    def __del__(self):
        """
        Clean up MATLAB Engine when the bridge is destroyed
        """
        if self.matlab_available and self.matlab_engine is not None:
            try:
                self.matlab_engine.quit()
                logger.info("MATLAB Engine closed")
            except:
                pass
                
                
if __name__ == "__main__":
    # Test the MATLAB bridge
    bridge = MatlabBridge()
    
    if bridge.matlab_available:
        # Test simple script execution
        print("Testing MATLAB script execution...")
        test_script = """
        % Simple test script
        a = 10;
        b = 20;
        c = a + b;
        """
        
        result = bridge.execute_script(test_script)
        if result:
            print(f"Script execution result: {result}")
        else:
            print("Script execution failed")
    else:
        print("MATLAB not available. Tests skipped.")