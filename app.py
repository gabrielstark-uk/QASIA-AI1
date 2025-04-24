import streamlit as st
import numpy as np
import soundfile as sf
import time
import tempfile
import os
from audio_processor import AudioProcessor
from voice_detector import VoiceDetector
from audio_visualizer import visualize_audio

# Set page configuration
st.set_page_config(
    page_title="Voice Enhancer",
    page_icon="🎙️",
    layout="wide"
)

# Initialize session state variables
if 'recording' not in st.session_state:
    st.session_state.recording = False
if 'recorded_audio' not in st.session_state:
    st.session_state.recorded_audio = None
if 'processed_audio' not in st.session_state:
    st.session_state.processed_audio = None
if 'original_sr' not in st.session_state:
    st.session_state.original_sr = 44100

def main():
    st.title("AI Voice Enhancer")
    st.subheader("Detect, isolate, and amplify distant human voices")
    
    # Initialize components
    voice_detector = VoiceDetector()
    audio_processor = AudioProcessor()
    
    # Setup sidebar for controls
    with st.sidebar:
        st.header("Controls")
        
        if not st.session_state.recording and st.session_state.recorded_audio is None:
            # Record audio
            if st.button("Start Recording", type="primary"):
                st.session_state.recording = True
                st.rerun()
        
        if st.session_state.recording:
            # Display recording in progress
            st.warning("Recording in progress...")
            stop_button = st.button("Stop Recording", type="primary")
            
            progress_bar = st.progress(0)
            for i in range(100):
                time.sleep(0.05)  # Simulate 5-second recording
                progress_bar.progress(i + 1)
                if stop_button or i == 99:
                    # In a real app, we would capture actual audio here
                    # For demonstration, we'll use a dummy recording
                    st.session_state.recording = False
                    
                    # Create a temporary WAV file for recording
                    with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                        file_path = f.name
                    
                    # Prompt user to record audio with the browser
                    audio_input = st.audio(key="recorder", format="audio/wav")
                    
                    if audio_input is not None:
                        # Save the recorded audio
                        with open(file_path, "wb") as f:
                            f.write(audio_input)
                        
                        # Load the audio using soundfile
                        audio_data, sample_rate = sf.read(file_path)
                        st.session_state.recorded_audio = (audio_data, sample_rate)
                        st.session_state.original_sr = sample_rate
                        
                        # Clean up
                        os.unlink(file_path)
                    else:
                        st.error("No audio recorded. Please try again.")
                    
                    st.rerun()
                    break
        
        if st.session_state.recorded_audio is not None:
            # Audio processing controls
            st.subheader("Processing Parameters")
            
            voice_threshold = st.slider(
                "Voice Detection Sensitivity", 
                min_value=0.0, 
                max_value=1.0, 
                value=0.5, 
                step=0.05,
                help="Higher values detect more sounds as voices"
            )
            
            amplification_factor = st.slider(
                "Voice Amplification", 
                min_value=1.0, 
                max_value=5.0, 
                value=2.0, 
                step=0.1,
                help="Amplify detected voices by this factor"
            )
            
            noise_reduction = st.slider(
                "Noise Reduction", 
                min_value=0.0, 
                max_value=1.0, 
                value=0.7, 
                step=0.05,
                help="Higher values remove more background noise"
            )
            
            if st.button("Process Audio", type="primary"):
                with st.spinner("Processing audio..."):
                    # Process the audio
                    audio_data, sample_rate = st.session_state.recorded_audio
                    
                    # 1. Detect voice segments
                    st.info("Detecting voice segments...")
                    voice_mask = voice_detector.detect_voice(
                        audio_data, sample_rate, threshold=voice_threshold
                    )
                    
                    # 2. Process audio to enhance voices and reduce noise
                    st.info("Enhancing voice and reducing noise...")
                    enhanced_audio = audio_processor.process_audio(
                        audio_data, 
                        voice_mask, 
                        amplification_factor=amplification_factor,
                        noise_reduction=noise_reduction
                    )
                    
                    st.session_state.processed_audio = (enhanced_audio, sample_rate)
                    st.success("Audio processing complete!")
            
            # Reset recording
            if st.button("New Recording"):
                st.session_state.recorded_audio = None
                st.session_state.processed_audio = None
                st.rerun()

    # Main area for displaying audio and visualizations
    col1, col2 = st.columns(2)
    
    with col1:
        if st.session_state.recorded_audio is not None:
            st.subheader("Original Audio")
            audio_data, sample_rate = st.session_state.recorded_audio
            
            # Save to temporary file for playback
            with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                sf.write(f.name, audio_data, sample_rate)
                st.audio(f.name, format="audio/wav")
                os.unlink(f.name)
            
            # Visualize original audio
            fig = visualize_audio(audio_data, sample_rate, title="Original Audio Waveform")
            st.pyplot(fig)
    
    with col2:
        if st.session_state.processed_audio is not None:
            st.subheader("Enhanced Audio")
            enhanced_audio, sample_rate = st.session_state.processed_audio
            
            # Save to temporary file for playback
            with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                sf.write(f.name, enhanced_audio, sample_rate)
                st.audio(f.name, format="audio/wav")
                os.unlink(f.name)
            
            # Visualize enhanced audio
            fig = visualize_audio(enhanced_audio, sample_rate, title="Enhanced Audio Waveform")
            st.pyplot(fig)
            
            # Download button for processed audio
            if st.download_button(
                label="Download Enhanced Audio",
                data=sf.write(tempfile.NamedTemporaryFile(delete=False, suffix='.wav').name, enhanced_audio, sample_rate),
                file_name="enhanced_audio.wav",
                mime="audio/wav"
            ):
                st.success("Download initiated!")

if __name__ == "__main__":
    main()
