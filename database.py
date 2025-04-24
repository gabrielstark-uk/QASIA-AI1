import os
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Boolean, Text, LargeBinary
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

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
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "original_file_id": self.original_file_id,
            "amplification_factor": self.amplification_factor,
            "noise_reduction": self.noise_reduction,
            "voice_threshold": self.voice_threshold,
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
    audio_file = AudioFile(
        filename=filename,
        file_format=file_format,
        duration=duration,
        sample_rate=sample_rate
    )
    session.add(audio_file)
    session.commit()
    file_id = audio_file.id
    session.close()
    return file_id

def save_processed_audio(original_file_id, amplification_factor, noise_reduction, voice_threshold):
    """Save processed audio information to database."""
    session = get_session()
    processed_audio = ProcessedAudio(
        original_file_id=original_file_id,
        amplification_factor=amplification_factor,
        noise_reduction=noise_reduction,
        voice_threshold=voice_threshold
    )
    session.add(processed_audio)
    session.commit()
    processed_id = processed_audio.id
    session.close()
    return processed_id

def save_voice_segments(file_id, segments):
    """Save detected voice segments to database."""
    session = get_session()
    segment_ids = []
    
    for i, segment in enumerate(segments):
        voice_segment = VoiceSegment(
            file_id=file_id,
            segment_number=segment.get('segment', i + 1),
            start_time=float(segment.get('start_time', '0').replace('s', '')),
            end_time=float(segment.get('end_time', '0').replace('s', '')),
            is_distant=segment.get('is_distant', False),
            confidence=float(segment.get('confidence', '0').replace('%', '')),
            content=segment.get('content', '')
        )
        session.add(voice_segment)
        session.flush()
        segment_ids.append(voice_segment.id)
    
    session.commit()
    session.close()
    return segment_ids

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