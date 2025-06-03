import streamlit as st
import numpy as np
import soundfile as sf
import time
import tempfile
import os
import io
from audio_processor import AudioProcessor
from voice_detector import VoiceDetector
from audio_visualizer import visualize_audio, visualize_voice_detection
from audio_converter import AudioConverter
import database as db

# Import the sidebar function from the main app
from app import create_sidebar

# Set page configuration
st.set_page_config(
    page_title="Voice Enhancement - Voice Enhancer Pro",
    page_icon="🎙️",
    layout="wide"
)

# Apply custom CSS
with open('style.css') as f:
    st.markdown(f'<style>{f.read()}</style>', unsafe_allow_html=True)

def voice_enhancement_page():
    # Create sidebar
    create_sidebar()
    
    # Page header with macOS-like styling
    st.markdown("""
        <div style="text-align: center; 
                    padding: 2rem 0; 
                    background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(245,245,247,0.8) 100%);
                    border-radius: 16px;
                    margin-bottom: 2rem;
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
                    border: 1px solid rgba(0, 0, 0, 0.05);">
            <h1 style="font-size: 2.8rem; 
                    margin-bottom: 0.5rem; 
                    background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%); 
                    -webkit-background-clip: text; 
                    -webkit-text-fill-color: transparent; 
                    background-clip: text;">Voice Enhancement</h1>
            <h3 style="font-weight: 400; color: #86868b; margin-bottom: 1.5rem;">
                Military-Grade Distant Voice Detection & Amplification
            </h3>
        </div>
    """, unsafe_allow_html=True)
    
    # Initialize components
    voice_detector = VoiceDetector()
    audio_processor = AudioProcessor()
    audio_converter = AudioConverter()
    
    # Content area
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.markdown("""
            <div style="background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
                        border-radius: 12px;
                        padding: 1.5rem;
                        margin-bottom: 1rem;">
                <h3 style="color: #FF3B30; margin-bottom: 1rem;">Upload Audio</h3>
                <p style="color: #494949; margin-bottom: 1rem;">
                    Upload your audio or video file to begin voice enhancement
                </p>
            </div>
        """, unsafe_allow_html=True)
        
        # Display supported formats
        formats = audio_converter.get_supported_formats()
        format_text = ", ".join([f".{fmt}" for fmt in formats])
        st.caption(f"Supported formats: {format_text}")
        
        # File uploader with MacOS Sonoma style
        uploaded_file = st.file_uploader("Upload Audio/Video", type=formats, accept_multiple_files=False)
        
        if uploaded_file is not None and uploaded_file != st.session_state.get('uploaded_file'):
            st.session_state.uploaded_file = uploaded_file
            
            with st.spinner(f"Converting {uploaded_file.name}..."):
                try:
                    # Convert the file to WAV
                    audio_data, sample_rate, temp_path = audio_converter.convert_to_wav(uploaded_file)
                    st.session_state.recorded_audio = (audio_data, sample_rate)
                    st.session_state.original_sr = sample_rate
                    st.session_state.temp_wav_path = temp_path
                    st.success(f"File converted successfully: {uploaded_file.name}")
                except Exception as e:
                    st.error(f"Error converting file: {str(e)}")
    
    with col2:
        st.markdown("""
            <div style="background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
                        border-radius: 12px;
                        padding: 1.5rem;
                        margin-bottom: 1rem;">
                <h3 style="color: #FF3B30; margin-bottom: 1rem;">Enhancement Controls</h3>
                <p style="color: #494949; margin-bottom: 1rem;">
                    Professional Logic Pro / Final Cut Pro style controls
                </p>
            </div>
        """, unsafe_allow_html=True)
        
        # Only show controls if audio is uploaded
        if st.session_state.get('recorded_audio') is not None:
            # Audio processing controls - Logic Pro / Final Cut Pro style
            st.subheader("Processing Parameters")
            
            st.markdown('<div class="pro-controls">', unsafe_allow_html=True)
            
            col1, col2 = st.columns(2)
            with col1:
                st.markdown("<h4 style='color:#FF3B30;margin-bottom:0'>Voice Detection</h4>", unsafe_allow_html=True)
                voice_threshold = st.slider(
                    "Sensitivity", 
                    min_value=0.0, 
                    max_value=1.0, 
                    value=0.5, 
                    step=0.05,
                    help="Higher values detect more sounds as voices"
                )
                
                st.markdown("<h4 style='color:#FF9500;margin-bottom:0;margin-top:15px'>Distant Voice Enhancement</h4>", unsafe_allow_html=True)
                distant_focus = st.slider(
                    "Focus", 
                    min_value=0.0, 
                    max_value=1.0, 
                    value=0.7, 
                    step=0.05,
                    help="Higher values focus more on distant voices"
                )
                
            with col2:
                st.markdown("<h4 style='color:#FF3B30;margin-bottom:0'>Amplification</h4>", unsafe_allow_html=True)
                amplification_factor = st.slider(
                    "Power", 
                    min_value=1.0, 
                    max_value=5.0, 
                    value=2.0, 
                    step=0.1,
                    help="Amplify detected voices by this factor"
                )
                
                st.markdown("<h4 style='color:#FF9500;margin-bottom:0;margin-top:15px'>Noise Reduction</h4>", unsafe_allow_html=True)
                noise_reduction = st.slider(
                    "Strength", 
                    min_value=0.0, 
                    max_value=1.0, 
                    value=0.7, 
                    step=0.05,
                    help="Higher values remove more background noise"
                )
                
            st.markdown('</div>', unsafe_allow_html=True)
            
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
                    
                    # Create a timeline-like processing visualization
                    st.markdown("""
                    <div class="timeline-container">
                        <div class="timeline-ruler">
                            <div class="timeline-marker"></div>
                            <div class="timeline-marker"></div>
                            <div class="timeline-marker"></div>
                            <div class="timeline-marker"></div>
                            <div class="timeline-marker"></div>
                        </div>
                        <div class="timeline-clip" style="left: 10%; width: 25%;">Voice Detection</div>
                        <div class="timeline-clip" style="left: 40%; width: 25%;">Noise Reduction</div>
                        <div class="timeline-clip" style="left: 70%; width: 25%;">Voice Amplification</div>
                    </div>
                    """, unsafe_allow_html=True)
                    
                    # Create Logic Pro style processing meter
                    processing_progress = st.progress(0)
                    for i in range(10):
                        processing_progress.progress((i+1) * 10)
                        if i == 2:
                            st.markdown('<div class="meter-container"><div class="meter-label">DETECTING VOICE PATTERNS</div></div>', unsafe_allow_html=True)
                        elif i == 5:
                            st.markdown('<div class="meter-container"><div class="meter-label">APPLYING NOISE REDUCTION</div></div>', unsafe_allow_html=True)
                        elif i == 8:
                            st.markdown('<div class="meter-container"><div class="meter-label">ENHANCING DISTANT VOICES</div></div>', unsafe_allow_html=True)
                        time.sleep(0.2)
                    
                    # Apply processing with additional distant focus
                    enhanced_audio = audio_processor.process_audio(
                        audio_data, 
                        voice_mask, 
                        amplification_factor=amplification_factor * (1 + distant_focus*0.5),  # Boost amplification based on distant focus
                        noise_reduction=noise_reduction
                    )
                    
                    st.session_state.processed_audio = (enhanced_audio, sample_rate)
                    st.success("Audio processing complete!")
                    
    # Results section (full width)
    if st.session_state.get('recorded_audio') is not None:
        st.markdown("<hr>", unsafe_allow_html=True)
        st.markdown("<h2 style='text-align: center; margin: 2rem 0 1rem;'>Results</h2>", unsafe_allow_html=True)
        
        col1, col2 = st.columns(2)
        
        with col1:
            st.markdown("<h3 style='color: #FF3B30;'>Original Audio</h3>", unsafe_allow_html=True)
            original_audio, original_sr = st.session_state.recorded_audio
            
            # Visualize original audio
            fig = visualize_audio(original_audio, original_sr, title="Original Audio Waveform")
            st.pyplot(fig)
            
            # Play original audio
            with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                sf.write(f.name, original_audio, original_sr)
                st.audio(f.name, format="audio/wav")
                os.unlink(f.name)
                
            # Voice detection visualization if available
            if st.session_state.get('processed_audio') is not None:
                audio_data, sample_rate = st.session_state.recorded_audio
                voice_mask = voice_detector.detect_voice(
                    audio_data, sample_rate, threshold=voice_threshold
                )
                fig = visualize_voice_detection(audio_data, sample_rate, voice_mask, title="Voice Detection")
                st.pyplot(fig)
        
        with col2:
            if st.session_state.get('processed_audio') is not None:
                st.markdown("<h3 style='color: #FF3B30;'>Enhanced Audio</h3>", unsafe_allow_html=True)
                enhanced_audio, enhanced_sr = st.session_state.processed_audio
                
                # Visualize enhanced audio
                fig = visualize_audio(enhanced_audio, enhanced_sr, title="Enhanced Audio Waveform")
                st.pyplot(fig)
                
                # Play enhanced audio
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                    sf.write(f.name, enhanced_audio, enhanced_sr)
                    st.audio(f.name, format="audio/wav")
                    os.unlink(f.name)
                
                # Add download button
                bio = io.BytesIO()
                sf.write(bio, enhanced_audio, enhanced_sr, format='WAV')
                bio.seek(0)
                
                st.download_button(
                    label="Download Enhanced Audio",
                    data=bio.read(),
                    file_name="enhanced_audio.wav",
                    mime="audio/wav"
                )
                
                # Save to database option
                if st.button("Save to Database", type="secondary"):
                    with st.spinner("Saving to database..."):
                        try:
                            # Save original audio file info
                            filename = "recorded_audio.wav"
                            if st.session_state.get('uploaded_file'):
                                filename = st.session_state.uploaded_file.name
                                
                            audio_data, sample_rate = st.session_state.recorded_audio
                            file_duration = len(audio_data) / sample_rate
                            
                            # Save to database
                            file_id = db.save_audio_file(
                                filename=filename,
                                file_format=os.path.splitext(filename)[1][1:],
                                duration=file_duration,
                                sample_rate=sample_rate
                            )
                            
                            # Save processing parameters
                            if st.session_state.get('processed_audio'):
                                process_id = db.save_processed_audio(
                                    original_file_id=file_id,
                                    amplification_factor=amplification_factor,
                                    noise_reduction=noise_reduction,
                                    voice_threshold=voice_threshold
                                )
                                
                            st.success(f"Saved to database with ID: {file_id}")
                        except Exception as e:
                            st.error(f"Error saving to database: {str(e)}")

if __name__ == "__main__":
    voice_enhancement_page()