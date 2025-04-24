import streamlit as st
import numpy as np
import soundfile as sf
import time
import tempfile
import os
import base64
import io
from audio_processor import AudioProcessor
from voice_detector import VoiceDetector
from audio_visualizer import visualize_audio, visualize_voice_detection
from audio_converter import AudioConverter
from transcription import AudioTranscriber
from audio_splitter import AudioSplitter
import database as db

# Set page configuration
st.set_page_config(
    page_title="Voice Enhancer Pro",
    page_icon="🎙️",
    layout="wide"
)

# Apply custom CSS
with open('style.css') as f:
    st.markdown(f'<style>{f.read()}</style>', unsafe_allow_html=True)

# Initialize session state variables
if 'recording' not in st.session_state:
    st.session_state.recording = False
if 'recorded_audio' not in st.session_state:
    st.session_state.recorded_audio = None
if 'processed_audio' not in st.session_state:
    st.session_state.processed_audio = None
if 'original_sr' not in st.session_state:
    st.session_state.original_sr = 44100
if 'transcript' not in st.session_state:
    st.session_state.transcript = None
if 'uploaded_file' not in st.session_state:
    st.session_state.uploaded_file = None
if 'temp_wav_path' not in st.session_state:
    st.session_state.temp_wav_path = None

def main():
    # Add CSS class for macOS-like title container
    st.markdown("""
        <style>
        .macos-container {
            text-align: center;
            padding: 2rem 0;
            background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(245,245,247,0.8) 100%);
            border-radius: 16px;
            margin-bottom: 2rem;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            border: 1px solid rgba(0, 0, 0, 0.05);
        }
        </style>
        
        <div class="macos-container">
            <h1 style="font-size: 2.8rem; margin-bottom: 0.5rem; background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">AI Voice Enhancer Pro</h1>
            <h3 style="font-weight: 400; color: #86868b; margin-bottom: 1.5rem;">Military-Grade Distant Voice Detection & Enhancement</h3>
            <div style="display: inline-block; padding: 0.4rem 1rem; background: linear-gradient(90deg, #FF3B30, #FF9500); color: white; border-radius: 20px; font-size: 0.8rem; font-weight: 500;">Logic Pro + Final Cut Pro Power</div>
        </div>
    """, unsafe_allow_html=True)
    
    # App description with more professional styling
    st.markdown("""
        <div class="docs-container" style="background: rgba(255,255,255,0.8); border-radius: 12px; padding: 1.5rem; border-left: 4px solid #FF3B30; margin-bottom: 2rem; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            <h4 style="color: #1D1D1F; margin-bottom: 0.8rem; font-size: 1.1rem;">About Voice Enhancer Pro</h4>
            <p style="color: #494949; line-height: 1.6; font-size: 0.95rem;">
                This professional-grade audio tool combines the advanced capabilities of Logic Pro and Final Cut Pro with military-grade AI algorithms to:
            </p>
            <ul style="color: #494949; margin-left: 1.5rem; margin-top: 0.5rem;">
                <li style="margin-bottom: 0.5rem;">Detect and isolate human voices even from significant distances</li>
                <li style="margin-bottom: 0.5rem;">Precisely enhance and amplify voice frequencies while preserving natural tone</li>
                <li style="margin-bottom: 0.5rem;">Dramatically reduce background noise to near-zero levels</li>
                <li>Process and transcribe distant voice segments with high accuracy</li>
            </ul>
        </div>
    """, unsafe_allow_html=True)
    
    # Initialize components
    voice_detector = VoiceDetector()
    audio_processor = AudioProcessor()
    audio_converter = AudioConverter()
    audio_transcriber = AudioTranscriber()
    audio_splitter = AudioSplitter()
    
    # Setup sidebar for controls
    with st.sidebar:
        st.header("Input Options")
        
        # Add file upload option
        input_method = st.radio(
            "Choose Input Method",
            ["Upload Audio/Video File", "Record Audio"]
        )
        
        if input_method == "Upload Audio/Video File":
            # Display supported formats
            formats = audio_converter.get_supported_formats()
            format_text = ", ".join([f".{fmt}" for fmt in formats])
            st.caption(f"Supported formats: {format_text}")
            
            # File uploader with improved UX for MacOS Sonoma style
            st.markdown("""
            <div style="margin-bottom: 1rem;">
                <p style="font-size: 0.85rem; color: #86868b; margin-bottom: 0.5rem;">
                    Drop your audio or video file below to begin voice enhancement.
                </p>
            </div>
            """, unsafe_allow_html=True)
            
            # File uploader with MacOS Sonoma style
            uploaded_file = st.file_uploader("Upload Audio/Video", type=formats, accept_multiple_files=False)
            
            if uploaded_file is not None and uploaded_file != st.session_state.uploaded_file:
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
        
        elif input_method == "Record Audio" and st.session_state.recorded_audio is None:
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
                    st.session_state.recording = False
                    
                    # Create a temporary WAV file for recording
                    with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                        file_path = f.name
                    
                    # In Streamlit versions where audio_recorder is not available, we'll simulate recording
                    st.info("Please record using your device's microphone and upload the file")
                    audio_input = None
                    
                    if audio_input is not None:
                        # Save the recorded audio
                        with open(file_path, "wb") as f:
                            f.write(audio_input)
                        
                        # Load the audio using soundfile
                        audio_data, sample_rate = sf.read(file_path)
                        st.session_state.recorded_audio = (audio_data, sample_rate)
                        st.session_state.original_sr = sample_rate
                        st.session_state.temp_wav_path = file_path
                    else:
                        st.error("No audio recorded. Please try again.")
                        os.unlink(file_path)
                    
                    st.rerun()
                    break
        
        if st.session_state.recorded_audio is not None:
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
            
            # Save to database option
            if st.button("Save to Database", type="secondary"):
                with st.spinner("Saving to database..."):
                    try:
                        # Save original audio file info
                        filename = "recorded_audio.wav"
                        if st.session_state.uploaded_file:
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
                        if st.session_state.processed_audio:
                            process_id = db.save_processed_audio(
                                original_file_id=file_id,
                                amplification_factor=amplification_factor,
                                noise_reduction=noise_reduction,
                                voice_threshold=voice_threshold
                            )
                            
                        # Save transcript if available
                        if st.session_state.transcript:
                            segment_ids = db.save_voice_segments(
                                file_id=file_id,
                                segments=st.session_state.transcript
                            )
                            
                        st.success(f"Saved to database with ID: {file_id}")
                    except Exception as e:
                        st.error(f"Error saving to database: {str(e)}")
            
            # Reset recording
            if st.button("New Recording"):
                st.session_state.recorded_audio = None
                st.session_state.processed_audio = None
                st.session_state.transcript = None
                st.rerun()

    # Main area displaying audio, visualizations, and transcriptions
    tabs = st.tabs(["Audio Processing", "Transcription & Analysis", "Audio Splitter"])
    
    with tabs[0]:
        col1, col2 = st.columns(2)
        
        with col1:
            if st.session_state.recorded_audio is not None:
                st.markdown("<h3 style='background: linear-gradient(90deg, #FF3B30, #FF9500); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-block;'>Original Audio</h3>", unsafe_allow_html=True)
                audio_data, sample_rate = st.session_state.recorded_audio
                
                # Create a unique key based on file name or timestamp
                file_key = "original_audio"
                if st.session_state.uploaded_file:
                    file_key += "_" + st.session_state.uploaded_file.name
                
                # Save to temporary file for playback
                with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                    sf.write(f.name, audio_data, sample_rate)
                    st.audio(f.name, format="audio/wav")
                    
                    # Store the path for potential use in transcription
                    if not st.session_state.temp_wav_path:
                        st.session_state.temp_wav_path = f.name
                    else:
                        # If we already have a temp file, remove the old one first
                        if os.path.exists(st.session_state.temp_wav_path) and st.session_state.temp_wav_path != f.name:
                            try:
                                os.unlink(st.session_state.temp_wav_path)
                            except:
                                pass
                        st.session_state.temp_wav_path = f.name
                
                # Visualize original audio
                fig = visualize_audio(audio_data, sample_rate, title="Original Audio Waveform")
                st.pyplot(fig)
                
                # Add voice detection visualization
                # Fix any variables that might be undefined
                if 'voice_threshold' in locals() or 'voice_threshold' in globals():
                    detect_threshold = voice_threshold
                else:
                    detect_threshold = 0.5  # Default threshold value
                
                if st.checkbox("Show Voice Detection", value=False):
                    voice_mask = voice_detector.detect_voice(
                        audio_data, sample_rate, threshold=detect_threshold
                    )
                    fig = visualize_voice_detection(audio_data, sample_rate, voice_mask)
                    st.pyplot(fig)
        
        with col2:
            if st.session_state.processed_audio is not None:
                st.markdown("<h3 style='background: linear-gradient(90deg, #FF3B30, #FF9500); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-block;'>Enhanced Audio</h3>", unsafe_allow_html=True)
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
                bio = io.BytesIO()
                sf.write(bio, enhanced_audio, sample_rate, format='WAV')
                bio.seek(0)
                
                st.download_button(
                    label="Download Enhanced Audio",
                    data=bio.read(),
                    file_name="enhanced_audio.wav",
                    mime="audio/wav"
                )
    
    with tabs[1]:
        # Transcription and analysis tab
        st.markdown("<h3 style='background: linear-gradient(90deg, #FF3B30, #FF9500); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-block;'>Distant Voice Transcription</h3>", unsafe_allow_html=True)
        
        if st.session_state.recorded_audio is not None:
            # Transcribe button
            transcribe_col, settings_col = st.columns([2, 1])
            
            with settings_col:
                sensitivity = st.slider("Detection Sensitivity", 0.1, 0.9, 0.5, 0.05)
            
            with transcribe_col:
                if st.button("Detect and Transcribe Distant Voices", type="primary"):
                    with st.spinner("Analyzing audio for distant voices..."):
                        audio_data, sample_rate = st.session_state.recorded_audio
                        
                        # Transcribe audio
                        transcriber = AudioTranscriber()
                        transcript_segments = transcriber.transcribe_audio(
                            audio_data, sample_rate, sensitivity=sensitivity
                        )
                        
                        # Store transcript in session state
                        st.session_state.transcript = transcript_segments
                        
                        # If we have distant voices, enhance them specifically
                        distant_segments = [s for s in transcript_segments if s.get("is_distant", False)]
                        if distant_segments:
                            enhanced_distant = transcriber.enhance_distant_voices(
                                audio_data, sample_rate, transcript_segments
                            )
                            st.session_state.processed_audio = (enhanced_distant, sample_rate)
            
            # Display transcript if available
            if st.session_state.transcript:
                st.subheader("Voice Segments Detected")
                
                # Count distant voices
                distant_count = sum(1 for s in st.session_state.transcript if s.get("is_distant", False))
                
                # Display summary
                st.info(f"Found {len(st.session_state.transcript)} voice segments, {distant_count} classified as distant voices.")
                
                # Display detailed transcript
                for segment in st.session_state.transcript:
                    with st.expander(f"Segment {segment['segment']} ({segment['start_time']} to {segment['end_time']})"):
                        st.write(f"**Content:** {segment['content']}")
                        st.write(f"**Duration:** {segment['duration']}")
                        st.write(f"**Confidence:** {segment['confidence']}")
                        st.write(f"**Distance classification:** {'Distant' if segment.get('is_distant', False) else 'Near/Medium'}")
                
                # Option to download transcript
                audio_tr = AudioTranscriber()
                transcript_text = audio_tr.get_transcript_text(st.session_state.transcript)
                st.download_button(
                    label="Download Transcript",
                    data=transcript_text,
                    file_name="voice_transcript.txt",
                    mime="text/plain"
                )

    with tabs[2]:
        # Audio Splitter tab
        st.markdown("<h3 style='background: linear-gradient(90deg, #FF3B30, #FF9500); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-block;'>Audio Splitter</h3>", unsafe_allow_html=True)
        
        if st.session_state.recorded_audio is not None:
            audio_data, sample_rate = st.session_state.recorded_audio
            
            # Create Logic Pro style splitter UI
            st.markdown("""
            <div style="background: #1D1D1F; padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); border: 1px solid #3D3D3F;">
                <h4 style="color: white; font-size: 1rem; margin-bottom: 1rem;">Professional Audio Splitting</h4>
                <p style="color: rgba(255,255,255,0.8); font-size: 0.9rem; margin-bottom: 1rem;">
                    Split your audio into separate components with professional Logic Pro-style tools.
                </p>
            </div>
            """, unsafe_allow_html=True)
            
            # Split type selection with tabs
            split_types = st.radio(
                "Splitting Method",
                ["Stereo to Mono", "Frequency Bands", "Voice & Background", "Audio Stems", "AI Noise Separator"],
                horizontal=True
            )
            
            # Detect if audio is stereo
            is_stereo = len(audio_data.shape) > 1 and audio_data.shape[1] > 1
            
            # Container for split settings and buttons
            col1, col2 = st.columns([2, 1])
            
            with col1:
                if split_types == "Stereo to Mono":
                    if is_stereo:
                        st.success("Stereo audio detected. Ready to split into separate channels.")
                    else:
                        st.warning("This audio is already mono. Stereo splitting is not needed.")
                    
                elif split_types == "Frequency Bands":
                    bands = st.slider("Number of Frequency Bands", 3, 4, 3)
                    st.info(f"Will split audio into {bands} frequency bands (Low, Mid, High)" + 
                            (", Ultra-High" if bands == 4 else ""))
                    
                elif split_types == "Voice & Background":
                    voice_detect_threshold = st.slider(
                        "Voice Detection Sensitivity",
                        0.0, 1.0, 0.5, 0.05
                    )
                    
                elif split_types == "Audio Stems":
                    st.info("Will split audio into stems (Voice, Bass, Drums, Other)")
                    
                elif split_types == "AI Noise Separator":
                    st.markdown("""
                    <div style="background: linear-gradient(to right, rgba(255,59,48,0.1), rgba(255,149,0,0.1)); 
                                padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                        <h4 style="color: #FF3B30; font-size: 1rem; margin-bottom: 0.5rem;">
                            Military-Grade AI Noise Separation
                        </h4>
                        <p style="font-size: 0.9rem; margin-bottom: 0.5rem;">
                            This advanced AI algorithm will identify and separate different noise components in your audio.
                            Each noise component can be individually amplified or reduced.
                        </p>
                    </div>
                    """, unsafe_allow_html=True)
                    
                    num_components = st.slider("Number of Noise Components to Identify", 2, 6, 3)
                    sensitivity = st.slider("AI Detection Sensitivity", 0.0, 1.0, 0.7, 0.05)
            
            with col2:
                if st.button("Split Audio", type="primary"):
                    with st.spinner(f"Splitting audio using {split_types} method..."):
                        # Initialize audio splitter
                        audio_splitter_instance = AudioSplitter()
                        
                        if split_types == "Stereo to Mono" and is_stereo:
                            # Split stereo to mono
                            left_channel, right_channel, sr = audio_splitter_instance.split_stereo_to_mono(
                                audio_data, sample_rate
                            )
                            
                            # Create a dictionary for session state
                            st.session_state.split_results = {
                                "left_channel": (left_channel, sr),
                                "right_channel": (right_channel, sr)
                            }
                            st.success("Successfully split stereo audio into left and right channels.")
                            
                        elif split_types == "Frequency Bands":
                            # Split by frequency bands
                            band_results, sr = audio_splitter_instance.split_by_frequency_bands(
                                audio_data, sample_rate, bands=bands
                            )
                            
                            # Create a dictionary for session state
                            st.session_state.split_results = {}
                            band_names = ["Low", "Mid", "High"] if bands == 3 else ["Low", "Low-Mid", "High-Mid", "High"]
                            for i, band in enumerate(band_results):
                                st.session_state.split_results[band_names[i]] = (band, sr)
                            
                            st.success(f"Successfully split audio into {bands} frequency bands.")
                            
                        elif split_types == "Voice & Background":
                            # First detect voice
                            voice_detector_instance = VoiceDetector()
                            voice_mask = voice_detector_instance.detect_voice(
                                audio_data, sample_rate, threshold=voice_detect_threshold
                            )
                            
                            # Split voice from background
                            voice_only, background_only, sr = audio_splitter_instance.split_voice_from_background(
                                audio_data, sample_rate, voice_mask
                            )
                            
                            # Create a dictionary for session state
                            st.session_state.split_results = {
                                "voice_only": (voice_only, sr),
                                "background_only": (background_only, sr)
                            }
                            st.success("Successfully split audio into voice and background components.")
                            
                        elif split_types == "Audio Stems":
                            # First detect voice for better stem separation
                            voice_detector_instance = VoiceDetector()
                            voice_mask = voice_detector_instance.detect_voice(
                                audio_data, sample_rate, threshold=0.5
                            )
                            
                            # Split audio to stems
                            stems, sr = audio_splitter_instance.split_audio_to_stems(
                                audio_data, sample_rate, voice_mask
                            )
                            
                            # Create a dictionary for session state
                            st.session_state.split_results = {}
                            for stem_name, stem_audio in stems.items():
                                st.session_state.split_results[stem_name] = (stem_audio, sr)
                            
                            st.success("Successfully split audio into separate stems (Voice, Bass, Drums, Other).")
                            
                        elif split_types == "AI Noise Separator":
                            with st.spinner("Running AI-powered noise separation - this may take a moment..."):
                                # Initialize components for AI noise separation
                                if "ai_noise_separator" not in st.session_state:
                                    st.session_state.ai_noise_separator = {}
                                
                                # Use the splitter to get components
                                noise_components = audio_splitter_instance.ai_separate_noise_components(
                                    audio_data, sample_rate, num_components=num_components, sensitivity=sensitivity
                                )
                                
                                # Store results in session state
                                st.session_state.split_results = {}
                                for comp_name, comp_audio in noise_components.items():
                                    st.session_state.split_results[comp_name] = (comp_audio, sample_rate)
                                    
                                st.success(f"Successfully identified and separated {num_components} noise components.")
            
            # Show results if available
            if "split_results" in st.session_state and st.session_state.split_results:
                st.markdown("<h4 style='margin-top: 2rem; margin-bottom: 1rem;'>Split Results</h4>", unsafe_allow_html=True)
                
                # Create a column for each result
                columns = st.columns(len(st.session_state.split_results))
                
                for i, (name, (audio_part, sr)) in enumerate(st.session_state.split_results.items()):
                    with columns[i]:
                        st.markdown(f"<h5 style='color: #FF3B30'>{name.replace('_', ' ').title()}</h5>", unsafe_allow_html=True)
                        
                        # Save to temporary file for playback
                        with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as f:
                            sf.write(f.name, audio_part, sr)
                            st.audio(f.name, format="audio/wav")
                            os.unlink(f.name)
                        
                        # Add download button
                        bio = io.BytesIO()
                        sf.write(bio, audio_part, sr, format='WAV')
                        bio.seek(0)
                        
                        st.download_button(
                            label=f"Download {name.replace('_', ' ').title()}",
                            data=bio.read(),
                            file_name=f"{name}.wav",
                            mime="audio/wav",
                            key=f"download_{name}"
                        )

if __name__ == "__main__":
    main()
