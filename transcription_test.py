"""
Transcription Test Script

This script tests the transcription functionality by uploading a sample audio file
and performing transcription.
"""

import os
import requests
import json
import time
import tempfile
import numpy as np
import soundfile as sf

API_BASE_URL = 'http://localhost:5001/api'

def generate_test_audio():
    """Generate a test audio file with voice-like segments"""
    print("Generating test audio file...")
    
    # Create a 5-second audio file with synthetic "voice" segments
    sr = 44100
    duration = 5.0
    t = np.linspace(0, duration, int(sr * duration), False)
    
    # Create voice-like segments with silence in between
    audio = np.zeros_like(t)
    
    # First segment (0.5s - 1.5s) - normal voice
    segment_mask = (t >= 0.5) & (t <= 1.5)
    # Create a voice-like signal with harmonics
    segment = 0.5 * np.sin(2 * np.pi * 240 * t[segment_mask])  # Fundamental
    segment += 0.3 * np.sin(2 * np.pi * 480 * t[segment_mask])  # 1st harmonic
    segment += 0.2 * np.sin(2 * np.pi * 720 * t[segment_mask])  # 2nd harmonic
    # Apply amplitude envelope
    envelope = np.sin(np.pi * np.linspace(0, 1, len(segment)))
    segment = segment * envelope
    audio[segment_mask] = segment
    
    # Second segment (2.0s - 3.0s) - distant voice (quieter, less high freq)
    segment_mask = (t >= 2.0) & (t <= 3.0)
    # Create a quieter voice with fewer harmonics
    segment = 0.2 * np.sin(2 * np.pi * 180 * t[segment_mask])  # Lower fundamental
    segment += 0.1 * np.sin(2 * np.pi * 360 * t[segment_mask])  # 1st harmonic
    # Apply amplitude envelope
    envelope = np.sin(np.pi * np.linspace(0, 1, len(segment)))
    segment = segment * envelope
    audio[segment_mask] = segment
    
    # Third segment (3.5s - 4.5s) - normal voice again
    segment_mask = (t >= 3.5) & (t <= 4.5)
    # Create a voice-like signal with harmonics
    segment = 0.5 * np.sin(2 * np.pi * 300 * t[segment_mask])  # Different fundamental
    segment += 0.3 * np.sin(2 * np.pi * 600 * t[segment_mask])  # 1st harmonic
    segment += 0.2 * np.sin(2 * np.pi * 900 * t[segment_mask])  # 2nd harmonic
    # Apply amplitude envelope
    envelope = np.sin(np.pi * np.linspace(0, 1, len(segment)))
    segment = segment * envelope
    audio[segment_mask] = segment
    
    # Save to temporary file
    temp_dir = tempfile.gettempdir()
    temp_file = os.path.join(temp_dir, "test_voice.wav")
    sf.write(temp_file, audio, sr)
    
    print(f"Test audio generated and saved to {temp_file}")
    return temp_file

def upload_test_file(file_path):
    """Upload a test file to the API"""
    print("Uploading test file...")
    
    url = f"{API_BASE_URL}/upload"
    
    with open(file_path, 'rb') as f:
        files = {'file': (os.path.basename(file_path), f, 'audio/wav')}
        response = requests.post(url, files=files)
    
    if response.status_code == 200:
        result = response.json()
        print(f"Upload successful. Session ID: {result['session_id']}")
        return result
    else:
        print(f"Upload failed with status {response.status_code}")
        print(response.text)
        return None

def transcribe_audio(session_id):
    """Transcribe audio using the API"""
    print("Transcribing audio...")
    
    url = f"{API_BASE_URL}/transcription/transcribe/{session_id}"
    
    params = {
        'session_id': session_id,
        'sensitivity': 0.7,
        'min_silence_len': 300,
        'silence_thresh': -35,
        'max_keywords': 5
    }
    
    response = requests.post(url, json=params)
    
    if response.status_code == 200:
        result = response.json()
        print("Transcription successful!")
        print(f"Number of segments: {len(result['segments'])}")
        return result
    else:
        print(f"Transcription failed with status {response.status_code}")
        print(response.text)
        return None

def get_summary(session_id):
    """Generate a summary of the transcription"""
    print("Generating summary...")
    
    url = f"{API_BASE_URL}/transcription/summary/{session_id}"
    
    params = {
        'max_length': 300
    }
    
    response = requests.post(url, json=params)
    
    if response.status_code == 200:
        result = response.json()
        print("Summary generated successfully!")
        print(f"Summary: {result['summary']}")
        return result
    else:
        print(f"Summary generation failed with status {response.status_code}")
        print(response.text)
        return None

def download_files(session_id):
    """Download and check transcription files"""
    print("Downloading transcription files...")
    
    # Check text file
    url = f"{API_BASE_URL}/transcription/file/{session_id}/text"
    response = requests.get(url)
    
    if response.status_code == 200:
        print("Text file download successful!")
        print(response.text[:100] + "..." if len(response.text) > 100 else response.text)
    else:
        print(f"Text file download failed with status {response.status_code}")
    
    # Check enhanced audio
    url = f"{API_BASE_URL}/transcription/enhanced/{session_id}"
    response = requests.get(url)
    
    if response.status_code == 200:
        print("Enhanced audio download successful!")
        # Save to temporary file
        temp_dir = tempfile.gettempdir()
        temp_file = os.path.join(temp_dir, "enhanced_test.wav")
        with open(temp_file, 'wb') as f:
            f.write(response.content)
        print(f"Enhanced audio saved to {temp_file}")
    else:
        print(f"Enhanced audio download failed with status {response.status_code}")

def main():
    """Main test function"""
    print("Starting transcription test...")
    
    # Generate test audio
    test_file = generate_test_audio()
    
    # Upload test file
    upload_result = upload_test_file(test_file)
    if not upload_result:
        print("Test failed at upload stage.")
        return
    
    session_id = upload_result['session_id']
    
    # Wait a moment for server processing
    time.sleep(1)
    
    # Transcribe audio
    transcription_result = transcribe_audio(session_id)
    if not transcription_result:
        print("Test failed at transcription stage.")
        return
    
    # Generate summary
    summary_result = get_summary(session_id)
    if not summary_result:
        print("Test failed at summary generation stage.")
    
    # Download files
    download_files(session_id)
    
    print("Transcription test completed!")

if __name__ == "__main__":
    main()