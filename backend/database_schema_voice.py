"""
Database schema for Voice Journal and Voice Command features
"""
import logging
from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, Float, LargeBinary
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.sql import func
from database import get_db_connection

logger = logging.getLogger(__name__)
Base = declarative_base()

class VoiceJournalEntry(Base):
    """Voice journal entries with audio and transcription"""
    __tablename__ = 'voice_journal_entries'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(255), nullable=True)  # For future user authentication
    title = Column(String(500), nullable=True)
    content = Column(Text, nullable=False)
    gender = Column(String(20), nullable=False, default='unknown')  # male, female, other
    audio_data = Column(LargeBinary, nullable=True)  # Store WAV file data
    audio_filename = Column(String(255), nullable=True)
    audio_duration = Column(Float, nullable=True)  # Duration in seconds
    transcription_confidence = Column(Float, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'content': self.content,
            'gender': self.gender,
            'audio_filename': self.audio_filename,
            'audio_duration': self.audio_duration,
            'transcription_confidence': self.transcription_confidence,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

class VoiceCommandLog(Base):
    """Log of voice commands executed"""
    __tablename__ = 'voice_command_logs'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(255), nullable=True)
    command_text = Column(String(1000), nullable=False)
    command_type = Column(String(100), nullable=False)  # security, auracast, general
    action_taken = Column(String(255), nullable=False)
    success = Column(Boolean, nullable=False, default=True)
    confidence = Column(Float, nullable=True)
    response_message = Column(Text, nullable=True)
    executed_at = Column(DateTime(timezone=True), server_default=func.now())
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'command_text': self.command_text,
            'command_type': self.command_type,
            'action_taken': self.action_taken,
            'success': self.success,
            'confidence': self.confidence,
            'response_message': self.response_message,
            'executed_at': self.executed_at.isoformat() if self.executed_at else None
        }

class SecurityLog(Base):
    """Enhanced security logs for new quantum features"""
    __tablename__ = 'security_logs'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(255), nullable=True)
    security_function = Column(String(100), nullable=False)  # quantum_jamming, biometric_protection, etc.
    action = Column(String(50), nullable=False)  # activated, deactivated, scan_completed
    threat_detected = Column(Boolean, nullable=False, default=False)
    threat_details = Column(Text, nullable=True)
    threat_location = Column(String(500), nullable=True)
    threat_strength = Column(String(50), nullable=True)  # low, medium, high, extreme
    response_action = Column(String(255), nullable=True)
    status = Column(String(50), nullable=False, default='active')
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'security_function': self.security_function,
            'action': self.action,
            'threat_detected': self.threat_detected,
            'threat_details': self.threat_details,
            'threat_location': self.threat_location,
            'threat_strength': self.threat_strength,
            'response_action': self.response_action,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class AuracastDefenseLog(Base):
    """Enhanced Auracast defense system logs"""
    __tablename__ = 'auracast_defense_logs'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(255), nullable=True)
    defense_type = Column(String(100), nullable=False)  # quantum_jamming, stealth_mode, etc.
    action = Column(String(50), nullable=False)  # activated, deactivated, threat_blocked
    target_frequency = Column(String(100), nullable=True)
    signal_strength = Column(Float, nullable=True)
    device_fingerprint = Column(String(500), nullable=True)
    location_data = Column(String(500), nullable=True)
    effectiveness = Column(Float, nullable=True)  # 0.0 to 1.0
    status = Column(String(50), nullable=False, default='active')
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'defense_type': self.defense_type,
            'action': self.action,
            'target_frequency': self.target_frequency,
            'signal_strength': self.signal_strength,
            'device_fingerprint': self.device_fingerprint,
            'location_data': self.location_data,
            'effectiveness': self.effectiveness,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

def create_voice_tables():
    """Create voice journal and command tables in the database"""
    try:
        conn = get_db_connection()
        
        # Create voice journal entries table
        conn.execute("""
            CREATE TABLE IF NOT EXISTS voice_journal_entries (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255),
                title VARCHAR(500),
                content TEXT NOT NULL,
                gender VARCHAR(20) NOT NULL DEFAULT 'unknown',
                audio_data BYTEA,
                audio_filename VARCHAR(255),
                audio_duration FLOAT,
                transcription_confidence FLOAT,
                created_at TIMESTAMPTZ DEFAULT NOW(),
                updated_at TIMESTAMPTZ
            )
        """)
        
        # Create voice command logs table
        conn.execute("""
            CREATE TABLE IF NOT EXISTS voice_command_logs (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255),
                command_text VARCHAR(1000) NOT NULL,
                command_type VARCHAR(100) NOT NULL,
                action_taken VARCHAR(255) NOT NULL,
                success BOOLEAN NOT NULL DEFAULT TRUE,
                confidence FLOAT,
                response_message TEXT,
                executed_at TIMESTAMPTZ DEFAULT NOW()
            )
        """)
        
        # Create enhanced security logs table
        conn.execute("""
            CREATE TABLE IF NOT EXISTS security_logs (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255),
                security_function VARCHAR(100) NOT NULL,
                action VARCHAR(50) NOT NULL,
                threat_detected BOOLEAN NOT NULL DEFAULT FALSE,
                threat_details TEXT,
                threat_location VARCHAR(500),
                threat_strength VARCHAR(50),
                response_action VARCHAR(255),
                status VARCHAR(50) NOT NULL DEFAULT 'active',
                created_at TIMESTAMPTZ DEFAULT NOW()
            )
        """)
        
        # Create enhanced Auracast defense logs table
        conn.execute("""
            CREATE TABLE IF NOT EXISTS auracast_defense_logs (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255),
                defense_type VARCHAR(100) NOT NULL,
                action VARCHAR(50) NOT NULL,
                target_frequency VARCHAR(100),
                signal_strength FLOAT,
                device_fingerprint VARCHAR(500),
                location_data VARCHAR(500),
                effectiveness FLOAT,
                status VARCHAR(50) NOT NULL DEFAULT 'active',
                created_at TIMESTAMPTZ DEFAULT NOW()
            )
        """)
        
        # Create indexes for better performance
        conn.execute("CREATE INDEX IF NOT EXISTS idx_voice_journal_user_id ON voice_journal_entries(user_id)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_voice_journal_created_at ON voice_journal_entries(created_at)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_voice_commands_user_id ON voice_command_logs(user_id)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_voice_commands_executed_at ON voice_command_logs(executed_at)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_security_logs_user_id ON security_logs(user_id)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_security_logs_created_at ON security_logs(created_at)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_auracast_defense_user_id ON auracast_defense_logs(user_id)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_auracast_defense_created_at ON auracast_defense_logs(created_at)")
        
        conn.commit()
        conn.close()
        
        logger.info("Voice journal and command database tables created successfully")
        return True
        
    except Exception as e:
        logger.error(f"Failed to create voice database tables: {e}")
        return False

def initialize_voice_database():
    """Initialize the voice features database"""
    try:
        create_voice_tables()
        logger.info("Voice features database initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize voice features database: {e}")