import numpy as np
import matplotlib.pyplot as plt
import librosa
import librosa.display

def visualize_audio(audio, sr, title="Audio Waveform"):
    """
    Create visualization of audio waveform and spectrogram.
    
    Args:
        audio: Audio signal
        sr: Sample rate
        title: Plot title
    
    Returns:
        Matplotlib figure
    """
    # Ensure audio is mono for visualization
    if len(audio.shape) > 1 and audio.shape[1] > 1:
        audio = np.mean(audio, axis=1)
        
    # Create figure and subplots
    fig, axes = plt.subplots(2, 1, figsize=(10, 8))
    fig.suptitle(title, fontsize=16)
    
    # Plot waveform
    axes[0].set_title("Waveform")
    librosa.display.waveshow(audio, sr=sr, ax=axes[0])
    axes[0].set_xlabel("Time (s)")
    axes[0].set_ylabel("Amplitude")
    
    # Plot spectrogram
    axes[1].set_title("Spectrogram")
    D = librosa.amplitude_to_db(np.abs(librosa.stft(audio)), ref=np.max)
    img = librosa.display.specshow(D, x_axis='time', y_axis='log', sr=sr, ax=axes[1])
    axes[1].set_xlabel("Time (s)")
    axes[1].set_ylabel("Frequency (Hz)")
    fig.colorbar(img, ax=axes[1], format="%+2.0f dB")
    
    # Layout adjustment
    plt.tight_layout()
    
    return fig

def visualize_voice_detection(audio, sr, voice_mask, title="Voice Detection"):
    """
    Visualize audio with voice segments highlighted.
    
    Args:
        audio: Audio signal
        sr: Sample rate
        voice_mask: Boolean mask indicating voice segments
        title: Plot title
    
    Returns:
        Matplotlib figure
    """
    # Ensure audio is mono for visualization
    if len(audio.shape) > 1 and audio.shape[1] > 1:
        audio = np.mean(audio, axis=1)
    
    # Create figure
    fig, ax = plt.subplots(figsize=(10, 4))
    fig.suptitle(title, fontsize=16)
    
    # Plot waveform
    librosa.display.waveshow(audio, sr=sr, ax=ax)
    ax.set_xlabel("Time (s)")
    ax.set_ylabel("Amplitude")
    
    # Determine voice segments (consecutive True values in voice_mask)
    segments = []
    start_idx = None
    
    for i, is_voice in enumerate(voice_mask):
        if is_voice and start_idx is None:
            start_idx = i
        elif not is_voice and start_idx is not None:
            segments.append((start_idx, i))
            start_idx = None
    
    # Add the last segment if it ends with voice
    if start_idx is not None:
        segments.append((start_idx, len(voice_mask) - 1))
    
    # Highlight voice segments
    for start, end in segments:
        # Convert frame indices to time
        start_time = start / sr
        end_time = end / sr
        
        # Highlight segment
        ax.axvspan(start_time, end_time, alpha=0.3, color='green')
    
    # Add legend
    from matplotlib.patches import Patch
    legend_elements = [Patch(facecolor='green', alpha=0.3, label='Voice Detected')]
    ax.legend(handles=legend_elements, loc='upper right')
    
    # Layout adjustment
    plt.tight_layout()
    
    return fig