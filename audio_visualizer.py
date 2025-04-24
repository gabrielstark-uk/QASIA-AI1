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
    # Handle mono/stereo conversion for visualization
    if len(audio.shape) > 1 and audio.shape[1] > 1:
        # If stereo, convert to mono for visualization
        audio_mono = np.mean(audio, axis=1)
    else:
        audio_mono = audio
    
    # Create figure with subplots
    fig, axes = plt.subplots(2, 1, figsize=(10, 8))
    
    # Plot waveform
    t = np.linspace(0, len(audio_mono) / sr, len(audio_mono))
    axes[0].plot(t, audio_mono, color='b', alpha=0.7)
    axes[0].set_title(f"{title}", fontsize=12)
    axes[0].set_xlabel("Time (s)")
    axes[0].set_ylabel("Amplitude")
    axes[0].grid(True, alpha=0.3)
    
    # Plot spectrogram
    D = librosa.stft(audio_mono, n_fft=2048, hop_length=512)
    S_db = librosa.amplitude_to_db(np.abs(D), ref=np.max)
    librosa.display.specshow(S_db, sr=sr, hop_length=512, x_axis='time', y_axis='log', ax=axes[1])
    axes[1].set_title("Spectrogram", fontsize=12)
    axes[1].set_xlabel("Time (s)")
    axes[1].set_ylabel("Frequency (Hz)")
    
    # Add colorbar
    plt.colorbar(axes[1].images[0], ax=axes[1], format="%+2.0f dB")
    
    # Adjust layout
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
    # Handle mono/stereo conversion for visualization
    if len(audio.shape) > 1 and audio.shape[1] > 1:
        # If stereo, convert to mono for visualization
        audio_mono = np.mean(audio, axis=1)
    else:
        audio_mono = audio
    
    # Create figure
    fig, ax = plt.subplots(figsize=(10, 4))
    
    # Plot waveform
    t = np.linspace(0, len(audio_mono) / sr, len(audio_mono))
    ax.plot(t, audio_mono, color='b', alpha=0.7)
    
    # Highlight voice segments
    voice_regions = []
    start_idx = None
    
    for i, is_voice in enumerate(voice_mask):
        if is_voice and start_idx is None:
            start_idx = i
        elif not is_voice and start_idx is not None:
            voice_regions.append((start_idx, i))
            start_idx = None
    
    # Add the last region if it ends with voice
    if start_idx is not None:
        voice_regions.append((start_idx, len(voice_mask)-1))
    
    # Highlight each voice region
    for start, end in voice_regions:
        ax.axvspan(start/sr, end/sr, color='r', alpha=0.2)
    
    ax.set_title(title, fontsize=12)
    ax.set_xlabel("Time (s)")
    ax.set_ylabel("Amplitude")
    ax.grid(True, alpha=0.3)
    
    # Add legend
    ax.legend(['Audio', 'Voice Detected'], loc='upper right')
    
    plt.tight_layout()
    
    return fig
