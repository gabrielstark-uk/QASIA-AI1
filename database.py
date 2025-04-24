import os
import logging
from datetime import datetime 
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Boolean, Text, LargeBinary
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Set up logging
logger = logging.getLogger(__name__)

# Get database URL from environment
DATABASE_URL = os.environ.get("DATABASE_URL")

# Create SQLAlchemy engine
engine = create_engine(DATABASE_URL)

# Create base class
Base = declarative_base()

# Define models
class AudioFile(Base):
    """Model for storing uploaded audio files information."""
    __tablename__ = "audio_files"
    
    id = Column(Integer, primary_key=True)
    filename = Column(String(255), nullable=False)
    file_format = Column(String(50), nullable=False)
    duration = Column(Float)
    sample_rate = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "filename": self.filename,
            "file_format": self.file_format,
            "duration": self.duration,
            "sample_rate": self.sample_rate,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

class ProcessedAudio(Base):
    """Model for storing processed audio information."""
    __tablename__ = "processed_audio"
    
    id = Column(Integer, primary_key=True)
    original_file_id = Column(Integer, nullable=False)
    amplification_factor = Column(Float)
    noise_reduction = Column(Float)
    voice_threshold = Column(Float)
    distant_focus = Column(Float, default=0.7)
    model_type = Column(String(50), default='advanced')
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "original_file_id": self.original_file_id,
            "amplification_factor": self.amplification_factor,
            "noise_reduction": self.noise_reduction,
            "voice_threshold": self.voice_threshold,
            "distant_focus": self.distant_focus,
            "model_type": self.model_type,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

class VoiceSegment(Base):
    """Model for storing detected voice segments."""
    __tablename__ = "voice_segments"
    
    id = Column(Integer, primary_key=True)
    file_id = Column(Integer, nullable=False)
    segment_number = Column(Integer, nullable=False)
    start_time = Column(Float, nullable=False)
    end_time = Column(Float, nullable=False)
    is_distant = Column(Boolean, default=False)
    confidence = Column(Float)
    content = Column(Text)
    
    def to_dict(self):
        return {
            "id": self.id,
            "file_id": self.file_id,
            "segment_number": self.segment_number,
            "start_time": self.start_time,
            "end_time": self.end_time,
            "is_distant": self.is_distant,
            "confidence": self.confidence,
            "content": self.content
        }
        
class SpatialAudio(Base):
    """Model for storing spatial audio processing information."""
    __tablename__ = "spatial_audio"
    
    id = Column(Integer, primary_key=True)
    file_id = Column(Integer, nullable=False)
    format = Column(String(50), nullable=False)  # e.g., 'stereo', 'binaural', 'atmos_7_1_4'
    elevation = Column(Float, default=0.0)
    azimuth = Column(Float, default=0.0)
    distance = Column(Float, default=1.0)
    room_size = Column(Float, default=0.5)
    reverb_amount = Column(Float, default=0.2)
    file_path = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "file_id": self.file_id,
            "format": self.format,
            "elevation": self.elevation,
            "azimuth": self.azimuth,
            "distance": self.distance,
            "room_size": self.room_size,
            "reverb_amount": self.reverb_amount,
            "file_path": self.file_path,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

class NoiseComponent(Base):
    """Model for storing AI-separated noise components."""
    __tablename__ = "noise_components"
    
    id = Column(Integer, primary_key=True)
    file_id = Column(Integer, nullable=False)
    component_name = Column(String(50), nullable=False)  # e.g., 'component_1', 'component_2'
    volume = Column(Float, default=1.0)
    is_active = Column(Boolean, default=True)
    file_path = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "file_id": self.file_id,
            "component_name": self.component_name,
            "volume": self.volume,
            "is_active": self.is_active,
            "file_path": self.file_path,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

# Create all tables
Base.metadata.create_all(engine)

# Create session factory
Session = sessionmaker(bind=engine)

def get_session():
    """Return a database session."""
    return Session()

def save_audio_file(filename, file_format, duration=None, sample_rate=None):
    """Save audio file information to database."""
    session = get_session()
    try:
        audio_file = AudioFile(
            filename=filename,
            file_format=file_format,
            duration=duration,
            sample_rate=sample_rate
        )
        session.add(audio_file)
        session.commit()
        file_id = audio_file.id
        print(f"Successfully saved audio file to database with ID: {file_id}")
        return file_id
    except Exception as e:
        session.rollback()
        print(f"Error saving audio file: {str(e)}")
        raise
    finally:
        session.close()

def save_processed_audio(original_file_id, amplification_factor, noise_reduction, voice_threshold, distant_focus=0.7, model_type='advanced'):
    """Save processed audio information to database."""
    session = get_session()
    try:
        processed_audio = ProcessedAudio(
            original_file_id=original_file_id,
            amplification_factor=amplification_factor,
            noise_reduction=noise_reduction,
            voice_threshold=voice_threshold,
            distant_focus=distant_focus,
            model_type=model_type
        )
        session.add(processed_audio)
        session.commit()
        processed_id = processed_audio.id
        return processed_id
    except Exception as e:
        session.rollback()
        print(f"Error saving processed audio: {str(e)}")
        raise
    finally:
        session.close()

def save_voice_segments(file_id, segments):
    """Save detected voice segments to database."""
    session = get_session()
    segment_ids = []
    
    try:
        for i, segment in enumerate(segments):
            try:
                # Try to properly convert values with error checking
                start_time = segment.get('start_time', '0')
                if isinstance(start_time, str):
                    start_time = float(start_time.replace('s', ''))
                
                end_time = segment.get('end_time', '0')
                if isinstance(end_time, str):
                    end_time = float(end_time.replace('s', ''))
                
                confidence = segment.get('confidence', '0')
                if isinstance(confidence, str):
                    confidence = float(confidence.replace('%', ''))
                
                voice_segment = VoiceSegment(
                    file_id=file_id,
                    segment_number=segment.get('segment', i + 1),
                    start_time=start_time,
                    end_time=end_time,
                    is_distant=segment.get('is_distant', False),
                    confidence=confidence,
                    content=segment.get('content', '')
                )
                session.add(voice_segment)
                session.flush()
                segment_ids.append(voice_segment.id)
            except Exception as segment_error:
                print(f"Error processing segment {i}: {str(segment_error)}")
                continue
        
        session.commit()
        return segment_ids
    except Exception as e:
        session.rollback()
        print(f"Error saving voice segments: {str(e)}")
        raise
    finally:
        session.close()

def get_all_audio_files():
    """Get all audio files from database."""
    session = get_session()
    audio_files = session.query(AudioFile).order_by(AudioFile.created_at.desc()).all()
    result = [file.to_dict() for file in audio_files]
    session.close()
    return result

def get_voice_segments_by_file_id(file_id):
    """Get all voice segments for a file from database."""
    session = get_session()
    segments = session.query(VoiceSegment).filter(VoiceSegment.file_id == file_id).order_by(VoiceSegment.segment_number).all()
    result = [segment.to_dict() for segment in segments]
    session.close()
    return result

def save_spatial_audio(file_id, format, elevation=0.0, azimuth=0.0, distance=1.0, room_size=0.5, reverb_amount=0.2, file_path=None):
    """Save spatial audio processing information to database."""
    session = get_session()
    try:
        spatial_audio = SpatialAudio(
            file_id=file_id,
            format=format,
            elevation=elevation,
            azimuth=azimuth,
            distance=distance,
            room_size=room_size,
            reverb_amount=reverb_amount,
            file_path=file_path
        )
        session.add(spatial_audio)
        session.commit()
        spatial_id = spatial_audio.id
        print(f"Successfully saved spatial audio to database with ID: {spatial_id}")
        return spatial_id
    except Exception as e:
        session.rollback()
        print(f"Error saving spatial audio: {str(e)}")
        raise
    finally:
        session.close()

def get_spatial_audio_by_file_id(file_id):
    """Get all spatial audio configurations for a file from database."""
    session = get_session()
    spatial_audios = session.query(SpatialAudio).filter(SpatialAudio.file_id == file_id).all()
    result = [spatial.to_dict() for spatial in spatial_audios]
    session.close()
    return result

def save_noise_component(file_id, component_name, volume=1.0, is_active=True, file_path=None):
    """Save noise component information to database."""
    session = get_session()
    try:
        noise_component = NoiseComponent(
            file_id=file_id,
            component_name=component_name,
            volume=volume,
            is_active=is_active,
            file_path=file_path
        )
        session.add(noise_component)
        session.commit()
        component_id = noise_component.id
        print(f"Successfully saved noise component '{component_name}' to database with ID: {component_id}")
        return component_id
    except Exception as e:
        session.rollback()
        print(f"Error saving noise component: {str(e)}")
        raise
    finally:
        session.close()

def update_noise_component_volume(component_id, volume, is_active=True):
    """Update the volume and active state of a noise component."""
    session = get_session()
    try:
        component = session.query(NoiseComponent).filter(NoiseComponent.id == component_id).first()
        if component:
            component.volume = volume
            component.is_active = is_active
            session.commit()
            result = True
        else:
            result = False
            
        return result
    except Exception as e:
        session.rollback()
        print(f"Failed to update noise component: {str(e)}")
        return False
    finally:
        session.close()

def get_noise_components_by_file_id(file_id):
    """Get all noise components for a file from database."""
    session = get_session()
    components = session.query(NoiseComponent).filter(NoiseComponent.file_id == file_id).all()
    result = [component.to_dict() for component in components]
    session.close()
    return result