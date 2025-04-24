import streamlit as st
import time

# Set page configuration
st.set_page_config(
    page_title="Voice Enhancer Pro",
    page_icon="🎙️",
    layout="wide"
)

# Apply custom CSS
with open('style.css') as f:
    st.markdown(f'<style>{f.read()}</style>', unsafe_allow_html=True)

# Create a shared utility function for sidebar that can be imported by all pages
def create_sidebar():
    with st.sidebar:
        st.markdown(
            """
            <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="color: white; font-weight: bold;">Voice Enhancer Pro</h2>
                <p style="color: rgba(255,255,255,0.8);">Military-Grade Audio Processing</p>
            </div>
            """, 
            unsafe_allow_html=True
        )
        
        st.divider()
        
        st.markdown(
            """
            <div style="margin-bottom: 20px; padding: 10px; border-radius: 5px; 
                        background: linear-gradient(to right, rgba(255,50,50,0.2), rgba(255,100,100,0.1));">
                <h4 style="color: white; font-size: 1.1rem; margin-bottom: 5px;">Professional Features</h4>
                <ul style="color: rgba(255,255,255,0.8); font-size: 0.9rem; margin-left: 20px;">
                    <li>Voice Enhancement</li>
                    <li>Audio Converter</li>
                    <li>Audio Splitter</li>
                    <li>Transcription</li>
                    <li>AI Noise Separator</li>
                </ul>
            </div>
            """,
            unsafe_allow_html=True
        )
        
        return st.sidebar

# Initialize common session state variables
if 'recorded_audio' not in st.session_state:
    st.session_state.recorded_audio = None
if 'processed_audio' not in st.session_state:
    st.session_state.processed_audio = None
if 'original_sr' not in st.session_state:
    st.session_state.original_sr = 44100
if 'recording' not in st.session_state:
    st.session_state.recording = False
if 'uploaded_file' not in st.session_state:
    st.session_state.uploaded_file = None
if 'temp_wav_path' not in st.session_state:
    st.session_state.temp_wav_path = None

def main():
    # Create sidebar
    create_sidebar()
    
    # Main page header with macOS-like styling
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
                       background-clip: text;">AI Voice Enhancer Pro</h1>
            <h3 style="font-weight: 400; color: #86868b; margin-bottom: 1.5rem;">
                Military-Grade Voice Detection & Enhancement
            </h3>
            <div style="display: inline-block; 
                       padding: 0.4rem 1rem; 
                       background: linear-gradient(90deg, #FF3B30, #FF9500); 
                       color: white; 
                       border-radius: 20px; 
                       font-size: 0.8rem; 
                       font-weight: 500;">
                Logic Pro + Final Cut Pro Power
            </div>
        </div>
    """, unsafe_allow_html=True)
    
    # App description
    st.markdown("""
        <div style="background: rgba(255,255,255,0.8); 
                    border-radius: 12px; 
                    padding: 1.5rem; 
                    border-left: 4px solid #FF3B30; 
                    margin-bottom: 2rem; 
                    box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            <h4 style="color: #1D1D1F; margin-bottom: 0.8rem; font-size: 1.1rem;">
                About Voice Enhancer Pro
            </h4>
            <p style="color: #494949; line-height: 1.6; font-size: 0.95rem;">
                This professional-grade audio tool combines the advanced capabilities of Logic Pro and 
                Final Cut Pro with military-grade AI algorithms to:
            </p>
            <ul style="color: #494949; margin-left: 1.5rem; margin-top: 0.5rem;">
                <li style="margin-bottom: 0.5rem;">
                    Detect and isolate human voices even from significant distances
                </li>
                <li style="margin-bottom: 0.5rem;">
                    Precisely enhance and amplify voice frequencies while preserving natural tone
                </li>
                <li style="margin-bottom: 0.5rem;">
                    Dramatically reduce background noise to near-zero levels
                </li>
                <li style="margin-bottom: 0.5rem;">
                    Process and transcribe distant voice segments with high accuracy
                </li>
                <li>
                    Separate different sounds using AI for individual control
                </li>
            </ul>
        </div>
    """, unsafe_allow_html=True)
    
    # Feature grid
    st.markdown("<h2 style='text-align: center; margin-bottom: 1.5rem;'>Select a Feature</h2>", unsafe_allow_html=True)
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.markdown("""
            <div style="background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
                        border-radius: 12px;
                        padding: 1.5rem;
                        margin-bottom: 1rem;
                        text-align: center;
                        cursor: pointer;"
                 onclick="window.location.href='/Voice_Enhancement'">
                <h3 style="color: #FF3B30; margin-bottom: 1rem;">Voice Enhancement</h3>
                <p style="color: #494949; margin-bottom: 1rem;">
                    Detect and amplify distant voices with military-grade precision
                </p>
                <div style="display: inline-block;
                            padding: 0.4rem 1rem;
                            background: linear-gradient(90deg, #FF3B30, #FF9500);
                            color: white;
                            border-radius: 20px;
                            font-size: 0.8rem;
                            font-weight: 500;">
                    Open Feature
                </div>
            </div>
            
            <div style="background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
                        border-radius: 12px;
                        padding: 1.5rem;
                        margin-bottom: 1rem;
                        text-align: center;
                        cursor: pointer;"
                 onclick="window.location.href='/Audio_Splitter'">
                <h3 style="color: #FF3B30; margin-bottom: 1rem;">Audio Splitter</h3>
                <p style="color: #494949; margin-bottom: 1rem;">
                    Professional-grade audio splitting with multiple methods
                </p>
                <div style="display: inline-block;
                            padding: 0.4rem 1rem;
                            background: linear-gradient(90deg, #FF3B30, #FF9500);
                            color: white;
                            border-radius: 20px;
                            font-size: 0.8rem;
                            font-weight: 500;">
                    Open Feature
                </div>
            </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown("""
            <div style="background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
                        border-radius: 12px;
                        padding: 1.5rem;
                        margin-bottom: 1rem;
                        text-align: center;
                        cursor: pointer;"
                 onclick="window.location.href='/Transcription'">
                <h3 style="color: #FF3B30; margin-bottom: 1rem;">Transcription</h3>
                <p style="color: #494949; margin-bottom: 1rem;">
                    Transcribe audio with high accuracy, even for distant voices
                </p>
                <div style="display: inline-block;
                            padding: 0.4rem 1rem;
                            background: linear-gradient(90deg, #FF3B30, #FF9500);
                            color: white;
                            border-radius: 20px;
                            font-size: 0.8rem;
                            font-weight: 500;">
                    Open Feature
                </div>
            </div>
            
            <div style="background: linear-gradient(135deg, rgba(255,59,48,0.1) 0%, rgba(255,149,0,0.1) 100%);
                        border-radius: 12px;
                        padding: 1.5rem;
                        margin-bottom: 1rem;
                        text-align: center;
                        cursor: pointer;"
                 onclick="window.location.href='/AI_Noise_Separator'">
                <h3 style="color: #FF3B30; margin-bottom: 1rem;">AI Noise Separator</h3>
                <p style="color: #494949; margin-bottom: 1rem;">
                    Separate and control individual sound components with AI
                </p>
                <div style="display: inline-block;
                            padding: 0.4rem 1rem;
                            background: linear-gradient(90deg, #FF3B30, #FF9500);
                            color: white;
                            border-radius: 20px;
                            font-size: 0.8rem;
                            font-weight: 500;">
                    Open Feature
                </div>
            </div>
        """, unsafe_allow_html=True)

if __name__ == "__main__":
    main()