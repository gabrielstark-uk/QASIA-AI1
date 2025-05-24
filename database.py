import os
import logging
import json
import psycopg2
from psycopg2.extras import RealDictCursor
from datetime import datetime, timedelta
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Boolean, Text, LargeBinary, ForeignKey, Enum, UniqueConstraint
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship, backref

# Set up logging
logger = logging.getLogger(__name__)

# Function to get direct postgres connection for raw SQL queries
def get_db():
    """Get a PostgreSQL database connection with RealDictCursor.
    
    Returns:
        A database connection object with RealDictCursor or None on error
    """
    try:
        # Get database URL from environment variable
        database_url = os.environ.get("DATABASE_URL")
        
        if not database_url:
            logger.warning("DATABASE_URL not set. Using default PostgreSQL connection parameters")
            return psycopg2.connect(
                dbname="postgres",
                user="postgres",
                password="postgres",
                host="localhost",
                port="5432",
                cursor_factory=RealDictCursor
            )
        
        # Connect to database
        conn = psycopg2.connect(database_url, cursor_factory=RealDictCursor)
        conn.autocommit = False  # Explicitly set autocommit off to manage transactions
        
        return conn
    except Exception as e:
        logger.error(f"Database connection error: {str(e)}")
        raise

# Get database URL from environment
DATABASE_URL = os.environ.get("DATABASE_URL")

# Adjust connection parameters for PostgreSQL
if DATABASE_URL and ('postgresql' in DATABASE_URL or 'postgres' in DATABASE_URL):
    # Modify connection string to specify SSL mode if not already specified
    if 'sslmode=' not in DATABASE_URL:
        if '?' in DATABASE_URL:
            DATABASE_URL += '&sslmode=require'
        else:
            DATABASE_URL += '?sslmode=require'
    
    # Use connection pooler for better performance if available
    pooled_url = DATABASE_URL
    if '.us-east-2' in DATABASE_URL:
        pooled_url = DATABASE_URL.replace('.us-east-2', '-pooler.us-east-2')
    
    # Create engine with optimized connection pooling
    engine = create_engine(
        pooled_url, 
        pool_size=10, 
        max_overflow=20,
        pool_recycle=1800,  # Recycle connections after 30 minutes
        pool_pre_ping=True,  # Check connection validity before using
        pool_timeout=30,     # Timeout for getting connection from pool
        connect_args={
            'connect_timeout': 10,  # Connection timeout in seconds
            'application_name': 'AudifyAI' # Identify application in database logs
        }
    )
    
    logger.info(f"Initialized PostgreSQL database connection pool")
else:
    # Fallback for other database types
    engine = create_engine(DATABASE_URL or 'sqlite:///audio_enhancer.db')
    logger.warning("Using SQLite database - not recommended for production")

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

class EnvironmentFilter(Base):
    """Model for storing customizable environmental filters."""
    __tablename__ = "environment_filters"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    environment_type = Column(String(50), nullable=False)  # e.g., 'conference_room', 'outdoors', 'stadium'
    eq_settings = Column(Text, nullable=False)  # JSON string of EQ band settings
    noise_profile = Column(Text)  # Optional JSON string of noise profile characteristics
    reverb_settings = Column(Text)  # Optional JSON string of reverb parameters
    is_default = Column(Boolean, default=False)
    user_id = Column(Integer)  # For user-created filters, NULL for system defaults
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "environment_type": self.environment_type,
            "eq_settings": json.loads(self.eq_settings) if isinstance(self.eq_settings, str) else self.eq_settings,
            "noise_profile": json.loads(self.noise_profile) if isinstance(self.noise_profile, str) and self.noise_profile else None,
            "reverb_settings": json.loads(self.reverb_settings) if isinstance(self.reverb_settings, str) and self.reverb_settings else None,
            "is_default": self.is_default,
            "user_id": self.user_id,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class Preset(Base):
    """Model for storing user-created processing presets."""
    __tablename__ = "presets"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    preset_type = Column(String(50), nullable=False)  # e.g., 'voice_enhancement', 'spatial_audio'
    settings = Column(Text, nullable=False)  # JSON string of settings
    is_default = Column(Boolean, default=False)
    user_id = Column(Integer)  # For future user account integration
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "preset_type": self.preset_type,
            "settings": json.loads(self.settings) if isinstance(self.settings, str) else self.settings,
            "is_default": self.is_default,
            "user_id": self.user_id,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class Transmitter(Base):
    """Model for storing AuraCast transmitter data."""
    __tablename__ = "transmitters"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    frequency = Column(String(50), nullable=False)
    signal_strength = Column(Float, default=0.8)
    status = Column(String(20), default='active')
    last_active = Column(String(50), default='Active now')
    battery_level = Column(String(10), default='80%')
    distance = Column(String(20), default='~100m')
    lat = Column(Float)
    lng = Column(Float)
    accuracy = Column(Float)
    address = Column(String(255))
    connected_intercom = Column(String(50))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "frequency": self.frequency,
            "signalStrength": self.signal_strength,
            "status": self.status,
            "lastActive": self.last_active,
            "batteryLevel": self.battery_level,
            "distance": self.distance,
            "location": {
                "lat": self.lat,
                "lng": self.lng,
                "accuracy": self.accuracy,
                "address": self.address
            } if self.lat and self.lng else None,
            "connected_intercom": self.connected_intercom,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class IntercomChannel(Base):
    """Model for storing intercom channel data."""
    __tablename__ = "intercom_channels"
    
    id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    participants = Column(Integer, default=0)
    active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "participants": self.participants,
            "active": self.active,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class Speaker(Base):
    """Model for storing speaker profiles for voice recognition."""
    __tablename__ = "speakers"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    profile_data = Column(Text, nullable=False)  # JSON string of voice profile features
    reference_file_id = Column(Integer)  # Reference to original audio file used for profile
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "profile_data": json.loads(self.profile_data) if isinstance(self.profile_data, str) else self.profile_data,
            "reference_file_id": self.reference_file_id,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class SpeakerSegment(Base):
    """Model for storing speaker segments in audio files."""
    __tablename__ = "speaker_segments"
    
    id = Column(Integer, primary_key=True)
    file_id = Column(Integer, nullable=False)
    speaker_id = Column(Integer)  # Can be null if speaker is unknown
    segment_number = Column(Integer, nullable=False)
    start_time = Column(Float, nullable=False)
    end_time = Column(Float, nullable=False)
    confidence = Column(Float, default=0.0)
    emotion = Column(String(50))  # Emotion detected in this segment
    emotion_confidence = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "file_id": self.file_id,
            "speaker_id": self.speaker_id,
            "segment_number": self.segment_number,
            "start_time": self.start_time,
            "end_time": self.end_time,
            "confidence": self.confidence,
            "emotion": self.emotion,
            "emotion_confidence": self.emotion_confidence,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

class User(Base):
    """Model for user accounts"""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True)
    username = Column(String(50), unique=True, nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    password_hash = Column(String(256), nullable=True)  # Nullable for OAuth users
    first_name = Column(String(50))
    last_name = Column(String(50))
    is_admin = Column(Boolean, default=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    last_login = Column(DateTime)
    has_subscription = Column(Boolean, default=False)
    
    # 2FA fields
    twofa_enabled = Column(Boolean, default=False)
    twofa_secret = Column(String(32))  # Secret key for TOTP
    
    # Email verification
    email_verified = Column(Boolean, default=False)
    verification_token = Column(String(64))
    verification_sent_at = Column(DateTime)
    
    # Password reset
    reset_token = Column(String(64))
    reset_token_expires_at = Column(DateTime)
    
    # Account lock
    failed_login_attempts = Column(Integer, default=0)
    locked_until = Column(DateTime)
    
    # OAuth providers will be defined as a backref from OAuthAccount
    
    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "email": self.email,
            "password_hash": self.password_hash,  # Include password_hash for internal functions
            "has_subscription": self.has_subscription,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "is_admin": self.is_admin,
            "is_active": self.is_active,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "last_login": self.last_login.isoformat() if self.last_login else None
        }

class SubscriptionPlan(Base):
    """Model for subscription plans"""
    __tablename__ = "subscription_plans"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    price = Column(Float, nullable=False)
    currency = Column(String(10), default="GBP")  # Default to British Pounds
    duration_days = Column(Integer, nullable=False)
    features = Column(Text)  # JSON string of included features
    trial_period_days = Column(Integer, default=3)  # 3-day trial period 
    
class Subscription(Base):
    """Model for user subscriptions"""
    __tablename__ = "subscriptions"
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    plan = Column(String(50), nullable=False)  # 'basic', 'professional', 'enterprise'
    status = Column(String(20), nullable=False, default='trial')  # 'trial', 'active', 'canceled', 'expired'
    start_date = Column(DateTime, nullable=False, default=datetime.utcnow)
    end_date = Column(DateTime, nullable=False)  # When subscription ends
    payment_id = Column(String(100))  # External payment ID
    last_payment_date = Column(DateTime)
    next_payment_date = Column(DateTime)
    trial_end_date = Column(DateTime)  # When trial period ends
    canceled_at = Column(DateTime)  # When subscription was canceled
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Association with User
    user = relationship("User", backref=backref("subscription", uselist=False))
    
    def to_dict(self):
        """Convert subscription to dictionary"""
        return {
            "id": self.id,
            "user_id": self.user_id,
            "plan": self.plan,
            "status": self.status,
            "start_date": self.start_date.isoformat() if self.start_date else None,
            "end_date": self.end_date.isoformat() if self.end_date else None,
            "payment_id": self.payment_id,
            "last_payment_date": self.last_payment_date.isoformat() if self.last_payment_date else None,
            "next_payment_date": self.next_payment_date.isoformat() if self.next_payment_date else None,
            "trial_end_date": self.trial_end_date.isoformat() if self.trial_end_date else None,
            "canceled_at": self.canceled_at.isoformat() if self.canceled_at else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class SubscriptionPlanDetails(Base):
    """Model for subscription plan details"""
    __tablename__ = "subscription_plan_details"
    
    id = Column(Integer, primary_key=True)
    plan_id = Column(Integer, ForeignKey("subscription_plans.id"), nullable=False)
    name = Column(String(100))
    description = Column(Text)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Define relationship
    plan = relationship("SubscriptionPlan")
    
    def to_dict(self):
        return {
            "id": self.id,
            "plan_id": self.plan_id,
            "name": self.name,
            "description": self.description,
            "is_active": self.is_active,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
            "plan": self.plan.to_dict() if self.plan else None
        }

class UserSubscription(Base):
    """Model for user subscriptions"""
    __tablename__ = "user_subscriptions"
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    plan_id = Column(Integer, ForeignKey("subscription_plans.id"), nullable=False)
    start_date = Column(DateTime, nullable=False, default=datetime.utcnow)
    end_date = Column(DateTime, nullable=False)
    is_active = Column(Boolean, default=True)
    is_trial = Column(Boolean, default=False)
    trial_end_date = Column(DateTime)
    auto_renew = Column(Boolean, default=True)
    cancel_requested = Column(Boolean, default=False)
    canceled_at = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Define relationships
    user = relationship("User", backref="subscriptions")
    plan = relationship("SubscriptionPlan")
    
    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "plan_id": self.plan_id,
            "start_date": self.start_date.isoformat() if self.start_date else None,
            "end_date": self.end_date.isoformat() if self.end_date else None,
            "is_active": self.is_active,
            "is_trial": self.is_trial,
            "trial_end_date": self.trial_end_date.isoformat() if self.trial_end_date else None,
            "auto_renew": self.auto_renew,
            "cancel_requested": self.cancel_requested,
            "canceled_at": self.canceled_at.isoformat() if self.canceled_at else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
            "plan": self.plan.to_dict() if self.plan else None
        }

class OAuthAccount(Base):
    """Model for OAuth provider accounts linked to users"""
    __tablename__ = "oauth_accounts"
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    provider = Column(String(50), nullable=False)  # google, apple, github, etc.
    provider_user_id = Column(String(255), nullable=False)  # ID from the provider
    access_token = Column(Text)
    refresh_token = Column(Text)
    expires_at = Column(DateTime)
    token_type = Column(String(50))
    scopes = Column(Text)  # JSON array of scopes
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Define relationship with User
    user = relationship("User", backref=backref("oauth_providers", cascade="all, delete-orphan"))
    
    # Ensure provider+provider_user_id is unique
    __table_args__ = (
        UniqueConstraint('provider', 'provider_user_id', name='uq_oauth_account_provider_id'),
    )
    
    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "provider": self.provider,
            "provider_user_id": self.provider_user_id,
            "access_token": "***" if self.access_token else None,  # Don't expose the actual token
            "token_type": self.token_type,
            "expires_at": self.expires_at.isoformat() if self.expires_at else None,
            "scopes": json.loads(self.scopes) if isinstance(self.scopes, str) else self.scopes,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

class Transaction(Base):
    """Model for payment transactions"""
    __tablename__ = "transactions"
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    subscription_id = Column(Integer, ForeignKey("user_subscriptions.id"))
    transaction_type = Column(String(20), nullable=False)  # 'payment', 'refund', 'credit', etc.
    amount = Column(Float, nullable=False)
    currency = Column(String(10), default="GBP")
    status = Column(String(20), nullable=False, default='pending')  # 'pending', 'completed', 'failed', 'refunded'
    payment_method = Column(String(50))
    payment_id = Column(String(100))  # ID from payment processor
    description = Column(Text)
    transaction_data = Column(Text)  # JSON string for additional data (renamed from metadata)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Define relationships
    user = relationship("User", backref="transactions")
    subscription = relationship("UserSubscription", backref="transactions")
    
    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "subscription_id": self.subscription_id,
            "transaction_type": self.transaction_type,
            "amount": self.amount,
            "currency": self.currency,
            "status": self.status,
            "payment_method": self.payment_method,
            "payment_id": self.payment_id,
            "description": self.description,
            "transaction_data": json.loads(self.transaction_data) if isinstance(self.transaction_data, str) and self.transaction_data else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

# Create all tables
Base.metadata.create_all(engine)

# Create session factory
Session = sessionmaker(bind=engine)

def get_session():
    """Return a database session."""
    session = None
    try:
        from sqlalchemy import text
        session = Session()
        # Test the connection with proper text construct
        session.execute(text("SELECT 1"))
        return session
    except Exception as e:
        logger.error(f"Error creating database session: {str(e)}")
        # Try to recreate the session in case of connection issues
        if session:
            try:
                session.close()
            except:
                pass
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
        logger.info(f"Successfully saved audio file to database with ID: {file_id}")
        return file_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving audio file: {str(e)}")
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
        logger.info(f"Successfully saved processed audio with ID: {processed_id}")
        return processed_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving processed audio: {str(e)}")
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
                logger.error(f"Error processing segment {i}: {str(segment_error)}")
                continue
        
        session.commit()
        logger.info(f"Successfully saved {len(segment_ids)} voice segments")
        return segment_ids
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving voice segments: {str(e)}")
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
        logger.info(f"Successfully saved spatial audio to database with ID: {spatial_id}")
        return spatial_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving spatial audio: {str(e)}")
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
        logger.info(f"Successfully saved noise component '{component_name}' to database with ID: {component_id}")
        return component_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving noise component: {str(e)}")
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
            
        if result:
            logger.info(f"Successfully updated noise component ID: {component_id}")
        return result
    except Exception as e:
        session.rollback()
        logger.error(f"Failed to update noise component: {str(e)}")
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

# Speaker Recognition Functions
def save_speaker(name, profile_data, description=None, reference_file_id=None):
    """Save a new speaker profile to the database.
    
    Args:
        name: Name of the speaker
        profile_data: Dictionary of voice profile features
        description: Optional description
        reference_file_id: ID of the original audio file used for profile
        
    Returns:
        ID of the created speaker profile
    """
    session = get_session()
    try:
        # Convert profile data dict to JSON string
        if isinstance(profile_data, dict):
            profile_data_json = json.dumps(profile_data)
        else:
            profile_data_json = profile_data
            
        speaker = Speaker(
            name=name,
            description=description,
            profile_data=profile_data_json,
            reference_file_id=reference_file_id
        )
        session.add(speaker)
        session.commit()
        speaker_id = speaker.id
        logger.info(f"Successfully saved speaker profile '{name}' to database with ID: {speaker_id}")
        return speaker_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving speaker profile: {str(e)}")
        raise
    finally:
        session.close()

def update_speaker(speaker_id, name=None, profile_data=None, description=None, reference_file_id=None):
    """Update an existing speaker profile.
    
    Args:
        speaker_id: ID of the speaker profile to update
        name: New name (optional)
        profile_data: New profile data dictionary (optional)
        description: New description (optional)
        reference_file_id: New reference file ID (optional)
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        speaker = session.query(Speaker).filter(Speaker.id == speaker_id).first()
        if not speaker:
            return False
            
        # Update fields if provided
        if name is not None:
            speaker.name = name
        if description is not None:
            speaker.description = description
        if profile_data is not None:
            if isinstance(profile_data, dict):
                speaker.profile_data = json.dumps(profile_data)
            else:
                speaker.profile_data = profile_data
        if reference_file_id is not None:
            speaker.reference_file_id = reference_file_id
        
        session.commit()
        logger.info(f"Successfully updated speaker profile ID: {speaker_id}")
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating speaker profile: {str(e)}")
        return False
    finally:
        session.close()

def delete_speaker(speaker_id):
    """Delete a speaker profile from the database.
    
    Args:
        speaker_id: ID of the speaker profile to delete
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        speaker = session.query(Speaker).filter(Speaker.id == speaker_id).first()
        if speaker:
            speaker_name = speaker.name
            session.delete(speaker)
            session.commit()
            logger.info(f"Successfully deleted speaker profile '{speaker_name}' (ID: {speaker_id})")
            return True
        return False
    except Exception as e:
        session.rollback()
        logger.error(f"Error deleting speaker profile: {str(e)}")
        return False
    finally:
        session.close()

def get_speaker_by_id(speaker_id):
    """Get a speaker profile by its ID.
    
    Args:
        speaker_id: ID of the speaker profile to retrieve
        
    Returns:
        Speaker profile dictionary or None if not found
    """
    session = get_session()
    try:
        speaker = session.query(Speaker).filter(Speaker.id == speaker_id).first()
        if speaker:
            return speaker.to_dict()
        return None
    finally:
        session.close()

def get_all_speakers():
    """Get all speaker profiles.
    
    Returns:
        List of speaker profile dictionaries
    """
    session = get_session()
    speakers = session.query(Speaker).order_by(Speaker.name).all()
    result = [speaker.to_dict() for speaker in speakers]
    session.close()
    return result

def get_all_transmitters():
    """Get all transmitters from database.
    
    Returns:
        List of transmitter dictionaries
    """
    session = get_session()
    transmitters = session.query(Transmitter).order_by(Transmitter.name).all()
    result = [transmitter.to_dict() for transmitter in transmitters]
    session.close()
    return result

def get_transmitter_by_id(transmitter_id):
    """Get a transmitter by ID.
    
    Args:
        transmitter_id: ID of the transmitter
        
    Returns:
        Transmitter dictionary or None if not found
    """
    session = get_session()
    transmitter = session.query(Transmitter).filter(Transmitter.id == transmitter_id).first()
    result = transmitter.to_dict() if transmitter else None
    session.close()
    return result

def create_transmitter(name, frequency, signal_strength=0.8, status='active', last_active='Active now', 
                       battery_level='80%', distance='~100m', lat=None, lng=None, accuracy=None, 
                       address=None, connected_intercom=None):
    """Create a new transmitter in the database.
    
    Args:
        name: Name of the transmitter
        frequency: Frequency of the transmitter
        signal_strength: Signal strength (0.0-1.0)
        status: Status of the transmitter ('active', 'inactive', etc.)
        last_active: Last active time as string
        battery_level: Battery level as string
        distance: Distance as string
        lat: Latitude coordinate
        lng: Longitude coordinate
        accuracy: Accuracy of location in meters
        address: Address string
        connected_intercom: ID of connected intercom channel
        
    Returns:
        ID of the created transmitter
    """
    session = get_session()
    try:
        transmitter = Transmitter(
            name=name,
            frequency=frequency,
            signal_strength=signal_strength,
            status=status,
            last_active=last_active,
            battery_level=battery_level,
            distance=distance,
            lat=lat,
            lng=lng,
            accuracy=accuracy,
            address=address,
            connected_intercom=connected_intercom
        )
        session.add(transmitter)
        session.commit()
        transmitter_id = transmitter.id
        logger.info(f"Successfully created transmitter with ID: {transmitter_id}")
        return transmitter_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error creating transmitter: {str(e)}")
        raise
    finally:
        session.close()

def update_transmitter(transmitter_id, **kwargs):
    """Update a transmitter in the database.
    
    Args:
        transmitter_id: ID of the transmitter to update
        **kwargs: Key-value pairs of attributes to update
        
    Returns:
        ID of the updated transmitter
    """
    session = get_session()
    try:
        transmitter = session.query(Transmitter).filter(Transmitter.id == transmitter_id).first()
        if not transmitter:
            raise ValueError(f"Transmitter with ID {transmitter_id} not found")
        
        # Update attributes
        for key, value in kwargs.items():
            if hasattr(transmitter, key) and key != 'id':
                setattr(transmitter, key, value)
        
        session.commit()
        logger.info(f"Successfully updated transmitter with ID: {transmitter_id}")
        return transmitter_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating transmitter: {str(e)}")
        raise
    finally:
        session.close()

def delete_transmitter(transmitter_id):
    """Delete a transmitter from the database.
    
    Args:
        transmitter_id: ID of the transmitter to delete
        
    Returns:
        True if successful
    """
    session = get_session()
    try:
        transmitter = session.query(Transmitter).filter(Transmitter.id == transmitter_id).first()
        if not transmitter:
            raise ValueError(f"Transmitter with ID {transmitter_id} not found")
        
        session.delete(transmitter)
        session.commit()
        logger.info(f"Successfully deleted transmitter with ID: {transmitter_id}")
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error deleting transmitter: {str(e)}")
        raise
    finally:
        session.close()

def get_all_intercom_channels():
    """Get all intercom channels from database.
    
    Returns:
        List of intercom channel dictionaries
    """
    session = get_session()
    channels = session.query(IntercomChannel).all()
    result = [channel.to_dict() for channel in channels]
    session.close()
    return result

def get_intercom_channel_by_id(channel_id):
    """Get an intercom channel by ID.
    
    Args:
        channel_id: ID of the intercom channel
        
    Returns:
        Intercom channel dictionary or None if not found
    """
    session = get_session()
    channel = session.query(IntercomChannel).filter(IntercomChannel.id == channel_id).first()
    result = channel.to_dict() if channel else None
    session.close()
    return result

def create_intercom_channel(channel_id, name, participants=0, active=True):
    """Create a new intercom channel in the database.
    
    Args:
        channel_id: ID of the channel
        name: Name of the channel
        participants: Number of participants
        active: Whether the channel is active
        
    Returns:
        ID of the created channel
    """
    session = get_session()
    try:
        channel = IntercomChannel(
            id=channel_id,
            name=name,
            participants=participants,
            active=active
        )
        session.add(channel)
        session.commit()
        logger.info(f"Successfully created intercom channel with ID: {channel_id}")
        return channel_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error creating intercom channel: {str(e)}")
        raise
    finally:
        session.close()

def update_intercom_channel(channel_id, **kwargs):
    """Update an intercom channel in the database.
    
    Args:
        channel_id: ID of the channel to update
        **kwargs: Key-value pairs of attributes to update
        
    Returns:
        ID of the updated channel
    """
    session = get_session()
    try:
        channel = session.query(IntercomChannel).filter(IntercomChannel.id == channel_id).first()
        if not channel:
            raise ValueError(f"Intercom channel with ID {channel_id} not found")
        
        # Update attributes
        for key, value in kwargs.items():
            if hasattr(channel, key) and key != 'id':
                setattr(channel, key, value)
        
        session.commit()
        logger.info(f"Successfully updated intercom channel with ID: {channel_id}")
        return channel_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating intercom channel: {str(e)}")
        raise
    finally:
        session.close()

def delete_intercom_channel(channel_id):
    """Delete an intercom channel from the database.
    
    Args:
        channel_id: ID of the channel to delete
        
    Returns:
        True if successful
    """
    session = get_session()
    try:
        channel = session.query(IntercomChannel).filter(IntercomChannel.id == channel_id).first()
        if not channel:
            raise ValueError(f"Intercom channel with ID {channel_id} not found")
        
        session.delete(channel)
        session.commit()
        logger.info(f"Successfully deleted intercom channel with ID: {channel_id}")
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error deleting intercom channel: {str(e)}")
        raise
    finally:
        session.close()
    return result
    
# Environment Filter Functions
def save_environment_filter(name, environment_type, eq_settings, description=None, 
                          noise_profile=None, reverb_settings=None, is_default=False, user_id=None):
    """Save a new environment filter to the database.
    
    Args:
        name: Name of the filter
        environment_type: Type of environment (e.g., 'conference_room', 'outdoors')
        eq_settings: Dictionary of EQ band settings
        description: Optional description
        noise_profile: Optional dictionary of noise profile characteristics
        reverb_settings: Optional dictionary of reverb parameters
        is_default: Whether this is a default filter
        user_id: ID of the user who created the filter (optional)
        
    Returns:
        ID of the created filter
    """
    session = get_session()
    try:
        # Convert dictionaries to JSON strings
        if isinstance(eq_settings, dict):
            eq_settings_json = json.dumps(eq_settings)
        else:
            eq_settings_json = eq_settings
            
        if isinstance(noise_profile, dict):
            noise_profile_json = json.dumps(noise_profile)
        else:
            noise_profile_json = noise_profile
            
        if isinstance(reverb_settings, dict):
            reverb_settings_json = json.dumps(reverb_settings)
        else:
            reverb_settings_json = reverb_settings
            
        env_filter = EnvironmentFilter(
            name=name,
            description=description,
            environment_type=environment_type,
            eq_settings=eq_settings_json,
            noise_profile=noise_profile_json,
            reverb_settings=reverb_settings_json,
            is_default=is_default,
            user_id=user_id
        )
        session.add(env_filter)
        session.commit()
        filter_id = env_filter.id
        logger.info(f"Successfully saved environment filter '{name}' to database with ID: {filter_id}")
        return filter_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving environment filter: {str(e)}")
        raise
    finally:
        session.close()

def update_environment_filter(filter_id, name=None, environment_type=None, eq_settings=None,
                            description=None, noise_profile=None, reverb_settings=None, 
                            is_default=None, user_id=None):
    """Update an existing environment filter.
    
    Args:
        filter_id: ID of the filter to update
        name: New name (optional)
        environment_type: New environment type (optional)
        eq_settings: New EQ settings dictionary (optional)
        description: New description (optional)
        noise_profile: New noise profile dictionary (optional)
        reverb_settings: New reverb settings dictionary (optional)
        is_default: New default status (optional)
        user_id: New user ID (optional)
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        env_filter = session.query(EnvironmentFilter).filter(EnvironmentFilter.id == filter_id).first()
        if not env_filter:
            return False
            
        # Update fields if provided
        if name is not None:
            env_filter.name = name
        if description is not None:
            env_filter.description = description
        if environment_type is not None:
            env_filter.environment_type = environment_type
        if eq_settings is not None:
            if isinstance(eq_settings, dict):
                env_filter.eq_settings = json.dumps(eq_settings)
            else:
                env_filter.eq_settings = eq_settings
        if noise_profile is not None:
            if isinstance(noise_profile, dict):
                env_filter.noise_profile = json.dumps(noise_profile)
            else:
                env_filter.noise_profile = noise_profile
        if reverb_settings is not None:
            if isinstance(reverb_settings, dict):
                env_filter.reverb_settings = json.dumps(reverb_settings)
            else:
                env_filter.reverb_settings = reverb_settings
        if is_default is not None:
            env_filter.is_default = is_default
        if user_id is not None:
            env_filter.user_id = user_id
        
        session.commit()
        logger.info(f"Successfully updated environment filter ID: {filter_id}")
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating environment filter: {str(e)}")
        return False
    finally:
        session.close()

def delete_environment_filter(filter_id):
    """Delete an environment filter from the database.
    
    Args:
        filter_id: ID of the filter to delete
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        env_filter = session.query(EnvironmentFilter).filter(EnvironmentFilter.id == filter_id).first()
        if env_filter:
            filter_name = env_filter.name
            filter_type = env_filter.environment_type
            session.delete(env_filter)
            session.commit()
            logger.info(f"Successfully deleted environment filter '{filter_name}' (type: {filter_type}, ID: {filter_id})")
            return True
        return False
    except Exception as e:
        session.rollback()
        logger.error(f"Error deleting environment filter: {str(e)}")
        return False
    finally:
        session.close()

def get_environment_filter_by_id(filter_id):
    """Get an environment filter by its ID.
    
    Args:
        filter_id: ID of the filter to retrieve
        
    Returns:
        Environment filter dictionary or None if not found
    """
    session = get_session()
    try:
        env_filter = session.query(EnvironmentFilter).filter(EnvironmentFilter.id == filter_id).first()
        if env_filter:
            return env_filter.to_dict()
        return None
    finally:
        session.close()

def get_all_environment_filters(user_id=None, environment_type=None):
    """Get all environment filters.
    
    Args:
        user_id: Optional user ID to filter by user-created filters
        environment_type: Optional environment type to filter by
        
    Returns:
        List of environment filter dictionaries
    """
    session = get_session()
    try:
        query = session.query(EnvironmentFilter)
        
        # Apply filters if provided
        if user_id is not None:
            query = query.filter(
                (EnvironmentFilter.user_id == user_id) | 
                (EnvironmentFilter.user_id == None)  # Include system defaults
            )
        if environment_type is not None:
            query = query.filter(EnvironmentFilter.environment_type == environment_type)
            
        # Order by default status (default first), then by name
        env_filters = query.order_by(EnvironmentFilter.is_default.desc(), EnvironmentFilter.name).all()
        return [env_filter.to_dict() for env_filter in env_filters]
    finally:
        session.close()

def get_default_environment_filters():
    """Get all default environment filters.
    
    Returns:
        List of environment filter dictionaries
    """
    session = get_session()
    try:
        env_filters = session.query(EnvironmentFilter).filter(EnvironmentFilter.is_default == True).all()
        return [env_filter.to_dict() for env_filter in env_filters]
    finally:
        session.close()

def save_speaker_segment(file_id, start_time, end_time, speaker_id=None, segment_number=None, 
                     confidence=0.0, emotion=None, emotion_confidence=0.0):
    """Save a speaker segment to the database.
    
    Args:
        file_id: ID of the audio file
        start_time: Start time of the segment in seconds
        end_time: End time of the segment in seconds
        speaker_id: ID of the speaker (optional)
        segment_number: Segment number (optional)
        confidence: Confidence score of speaker recognition
        emotion: Detected emotion in the segment (optional)
        emotion_confidence: Confidence score of emotion detection
        
    Returns:
        ID of the created speaker segment
    """
    session = get_session()
    try:
        # If segment_number is not provided, find the max segment number and increment
        if segment_number is None:
            max_segment = session.query(SpeakerSegment).filter(
                SpeakerSegment.file_id == file_id
            ).order_by(SpeakerSegment.segment_number.desc()).first()
            
            segment_number = 1 if max_segment is None else max_segment.segment_number + 1
            
        segment = SpeakerSegment(
            file_id=file_id,
            speaker_id=speaker_id,
            segment_number=segment_number,
            start_time=start_time,
            end_time=end_time,
            confidence=confidence,
            emotion=emotion,
            emotion_confidence=emotion_confidence
        )
        session.add(segment)
        session.commit()
        segment_id = segment.id
        logger.info(f"Successfully saved speaker segment ID: {segment_id} for file ID: {file_id} (Speaker ID: {speaker_id if speaker_id else 'Unknown'})")
        return segment_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving speaker segment: {str(e)}")
        raise
    finally:
        session.close()

def get_speaker_segments_by_file_id(file_id):
    """Get all speaker segments for a file from database.
    
    Args:
        file_id: ID of the audio file
        
    Returns:
        List of speaker segment dictionaries
    """
    session = get_session()
    segments = session.query(SpeakerSegment).filter(
        SpeakerSegment.file_id == file_id
    ).order_by(SpeakerSegment.segment_number).all()
    result = [segment.to_dict() for segment in segments]
    session.close()
    return result

def get_speaker_segments_by_speaker_id(speaker_id):
    """Get all segments for a specific speaker from database.
    
    Args:
        speaker_id: ID of the speaker
        
    Returns:
        List of speaker segment dictionaries
    """
    session = get_session()
    segments = session.query(SpeakerSegment).filter(
        SpeakerSegment.speaker_id == speaker_id
    ).order_by(SpeakerSegment.file_id, SpeakerSegment.segment_number).all()
    result = [segment.to_dict() for segment in segments]
    session.close()
    return result

# Preset Management Functions
def save_preset(name, preset_type, settings, description=None, is_default=False, user_id=None):
    """Save a new preset to the database.
    
    Args:
        name: Name of the preset
        preset_type: Type of preset (e.g., 'voice_enhancement', 'spatial_audio')
        settings: Dictionary of settings to save
        description: Optional description
        is_default: Whether this is a default preset
        user_id: Optional user ID for future user account integration
        
    Returns:
        ID of the created preset
    """
    session = get_session()
    try:
        # If this is a default preset, unset any existing defaults of this type
        if is_default:
            existing_defaults = session.query(Preset).filter(
                Preset.preset_type == preset_type,
                Preset.is_default == True
            ).all()
            for preset in existing_defaults:
                preset.is_default = False
        
        # Convert settings dict to JSON string
        if isinstance(settings, dict):
            settings_json = json.dumps(settings)
        else:
            settings_json = settings
            
        preset = Preset(
            name=name,
            description=description,
            preset_type=preset_type,
            settings=settings_json,
            is_default=is_default,
            user_id=user_id
        )
        session.add(preset)
        session.commit()
        preset_id = preset.id
        logger.info(f"Successfully saved preset '{name}' to database with ID: {preset_id}")
        return preset_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error saving preset: {str(e)}")
        raise
    finally:
        session.close()

def update_preset(preset_id, name=None, description=None, settings=None, is_default=None):
    """Update an existing preset.
    
    Args:
        preset_id: ID of the preset to update
        name: New name (optional)
        description: New description (optional)
        settings: New settings dictionary (optional)
        is_default: New default status (optional)
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        preset = session.query(Preset).filter(Preset.id == preset_id).first()
        if not preset:
            return False
            
        # Update fields if provided
        if name is not None:
            preset.name = name
        if description is not None:
            preset.description = description
        if settings is not None:
            if isinstance(settings, dict):
                preset.settings = json.dumps(settings)
            else:
                preset.settings = settings
        if is_default is not None:
            # If setting as default, unset any existing defaults of this type
            if is_default and not preset.is_default:
                existing_defaults = session.query(Preset).filter(
                    Preset.preset_type == preset.preset_type,
                    Preset.is_default == True,
                    Preset.id != preset_id
                ).all()
                for p in existing_defaults:
                    p.is_default = False
            preset.is_default = is_default
        
        session.commit()
        logger.info(f"Successfully updated preset ID: {preset_id}")
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating preset: {str(e)}")
        return False
    finally:
        session.close()

def delete_preset(preset_id):
    """Delete a preset from the database.
    
    Args:
        preset_id: ID of the preset to delete
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        preset = session.query(Preset).filter(Preset.id == preset_id).first()
        if preset:
            preset_name = preset.name
            preset_type = preset.preset_type
            session.delete(preset)
            session.commit()
            logger.info(f"Successfully deleted preset '{preset_name}' (type: {preset_type}, ID: {preset_id})")
            return True
        return False
    except Exception as e:
        session.rollback()
        logger.error(f"Error deleting preset: {str(e)}")
        return False
    finally:
        session.close()

def get_preset_by_id(preset_id):
    """Get a preset by its ID.
    
    Args:
        preset_id: ID of the preset to retrieve
        
    Returns:
        Preset dictionary or None if not found
    """
    session = get_session()
    try:
        preset = session.query(Preset).filter(Preset.id == preset_id).first()
        if preset:
            return preset.to_dict()
        return None
    finally:
        session.close()

def get_presets_by_type(preset_type):
    """Get all presets of a specific type.
    
    Args:
        preset_type: Type of presets to retrieve
        
    Returns:
        List of preset dictionaries
    """
    session = get_session()
    presets = session.query(Preset).filter(
        Preset.preset_type == preset_type
    ).order_by(Preset.is_default.desc(), Preset.name).all()
    result = [preset.to_dict() for preset in presets]
    session.close()
    return result

def get_default_preset(preset_type):
    """Get the default preset for a specific type.
    
    Args:
        preset_type: Type of preset to retrieve
        
    Returns:
        Default preset dictionary or None if not found
    """
    session = get_session()
    preset = session.query(Preset).filter(
        Preset.preset_type == preset_type,
        Preset.is_default == True
    ).first()
    result = preset.to_dict() if preset else None
    session.close()
    return result

# Subscription Plan Functions
def create_subscription_plan(name, price, duration_days, description=None, currency="GBP", 
                           features=None, trial_period_days=3, is_active=True):
    """Create a new subscription plan.
    
    Args:
        name: Plan name
        price: Price of the plan
        duration_days: Duration in days
        description: Plan description (optional)
        currency: Currency code (default: GBP)
        features: List of included features (optional)
        trial_period_days: Trial period in days (default: 3)
        is_active: Whether the plan is active (default: True)
        
    Returns:
        ID of the created plan
    """
    session = get_session()
    try:
        features_json = json.dumps(features) if features else None
        
        plan = SubscriptionPlan(
            name=name,
            description=description,
            price=price,
            currency=currency,
            duration_days=duration_days,
            features=features_json,
            trial_period_days=trial_period_days,
            is_active=is_active
        )
        session.add(plan)
        session.commit()
        plan_id = plan.id
        logger.info(f"Successfully created subscription plan '{name}' with ID: {plan_id}")
        return plan_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error creating subscription plan: {str(e)}")
        raise
    finally:
        session.close()

def get_subscription_plans(active_only=True):
    """Get all subscription plans.
    
    Args:
        active_only: If True, only return active plans (default: True)
        
    Returns:
        List of subscription plan dictionaries
    """
    session = get_session()
    try:
        if active_only:
            plans = session.query(SubscriptionPlan).filter(SubscriptionPlan.is_active == True).all()
        else:
            plans = session.query(SubscriptionPlan).all()
        
        return [plan.to_dict() for plan in plans]
    except Exception as e:
        logger.error(f"Error retrieving subscription plans: {str(e)}")
        return []
    finally:
        session.close()

def get_subscription_plan_by_id(plan_id):
    """Get a subscription plan by ID.
    
    Args:
        plan_id: ID of the plan to retrieve
        
    Returns:
        Subscription plan dictionary or None if not found
    """
    session = get_session()
    try:
        plan = session.query(SubscriptionPlan).filter(SubscriptionPlan.id == plan_id).first()
        if plan:
            return plan.to_dict()
        return None
    except Exception as e:
        logger.error(f"Error retrieving subscription plan: {str(e)}")
        return None
    finally:
        session.close()

# User Subscription Functions
def create_user_subscription(user_id, plan_id, is_trial=False, auto_renew=True):
    """Create a new user subscription.
    
    Args:
        user_id: ID of the user
        plan_id: ID of the subscription plan
        is_trial: Whether this is a trial subscription (default: False)
        auto_renew: Whether to auto-renew the subscription (default: True)
        
    Returns:
        ID of the created subscription or None on error
    """
    session = get_session()
    try:
        # Get the plan details
        plan = session.query(SubscriptionPlan).filter(SubscriptionPlan.id == plan_id).first()
        if not plan:
            logger.error(f"Cannot create subscription: Plan with ID {plan_id} not found")
            return None
        
        # Calculate end date
        start_date = datetime.utcnow()
        end_date = start_date + timedelta(days=plan.duration_days)
        
        # Calculate trial end date if applicable
        trial_end_date = None
        if is_trial and plan.trial_period_days > 0:
            trial_end_date = start_date + timedelta(days=plan.trial_period_days)
        
        # Update user's subscription status
        user = session.query(User).filter(User.id == user_id).first()
        if user:
            user.has_subscription = True
        
        # Create the subscription
        subscription = UserSubscription(
            user_id=user_id,
            plan_id=plan_id,
            start_date=start_date,
            end_date=end_date,
            is_active=True,
            is_trial=is_trial,
            trial_end_date=trial_end_date,
            auto_renew=auto_renew
        )
        session.add(subscription)
        session.commit()
        subscription_id = subscription.id
        logger.info(f"Successfully created subscription for user {user_id} with plan {plan_id}")
        return subscription_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error creating user subscription: {str(e)}")
        return None
    finally:
        session.close()

def get_user_subscription(user_id, active_only=True):
    """Get a user's subscription.
    
    Args:
        user_id: ID of the user
        active_only: If True, only return active subscriptions (default: True)
        
    Returns:
        Subscription dictionary or None if not found
    """
    session = get_session()
    try:
        query = session.query(UserSubscription).filter(UserSubscription.user_id == user_id)
        if active_only:
            query = query.filter(UserSubscription.is_active == True)
        
        subscription = query.order_by(UserSubscription.created_at.desc()).first()
        if subscription:
            return subscription.to_dict()
        return None
    except Exception as e:
        logger.error(f"Error retrieving user subscription: {str(e)}")
        return None
    finally:
        session.close()

def cancel_subscription(subscription_id, immediate=False):
    """Cancel a user subscription.
    
    Args:
        subscription_id: ID of the subscription to cancel
        immediate: If True, immediately deactivate the subscription (default: False)
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        subscription = session.query(UserSubscription).filter(UserSubscription.id == subscription_id).first()
        if not subscription:
            return False
        
        subscription.cancel_requested = True
        subscription.canceled_at = datetime.utcnow()
        
        if immediate:
            subscription.is_active = False
            
            # Update user's subscription status
            user = session.query(User).filter(User.id == subscription.user_id).first()
            if user:
                user.has_subscription = False
        
        session.commit()
        logger.info(f"Successfully {'canceled' if immediate else 'marked for cancellation'} subscription ID: {subscription_id}")
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error canceling subscription: {str(e)}")
        return False
    finally:
        session.close()

# Transaction Functions
def create_transaction(user_id, amount, transaction_type, subscription_id=None, currency="GBP", 
                     status="pending", payment_method=None, payment_id=None, description=None, transaction_data=None):
    """Create a new transaction record.
    
    Args:
        user_id: ID of the user
        amount: Transaction amount
        transaction_type: Type of transaction (e.g., 'payment', 'refund')
        subscription_id: ID of the related subscription (optional)
        currency: Currency code (default: GBP)
        status: Transaction status (default: 'pending')
        payment_method: Payment method used (optional)
        payment_id: ID from payment processor (optional)
        description: Transaction description (optional)
        transaction_data: Additional data as dictionary (optional)
        
    Returns:
        ID of the created transaction or None on error
    """
    session = get_session()
    try:
        transaction_data_json = json.dumps(transaction_data) if transaction_data else None
        
        transaction = Transaction(
            user_id=user_id,
            subscription_id=subscription_id,
            transaction_type=transaction_type,
            amount=amount,
            currency=currency,
            status=status,
            payment_method=payment_method,
            payment_id=payment_id,
            description=description,
            transaction_data=transaction_data_json
        )
        session.add(transaction)
        session.commit()
        transaction_id = transaction.id
        logger.info(f"Successfully created {transaction_type} transaction for user {user_id} with amount {amount} {currency}")
        return transaction_id
    except Exception as e:
        session.rollback()
        logger.error(f"Error creating transaction: {str(e)}")
        return None
    finally:
        session.close()

def update_transaction_status(transaction_id, new_status, payment_id=None, transaction_data=None):
    """Update a transaction's status.
    
    Args:
        transaction_id: ID of the transaction to update
        new_status: New status value
        payment_id: Updated payment processor ID (optional)
        transaction_data: Additional data to append (optional)
        
    Returns:
        Boolean indicating success
    """
    session = get_session()
    try:
        transaction = session.query(Transaction).filter(Transaction.id == transaction_id).first()
        if not transaction:
            return False
        
        transaction.status = new_status
        
        if payment_id:
            transaction.payment_id = payment_id
            
        if transaction_data:
            # Append to existing data if any
            existing_data = json.loads(transaction.transaction_data) if transaction.transaction_data else {}
            updated_data = {**existing_data, **transaction_data}
            transaction.transaction_data = json.dumps(updated_data)
        
        session.commit()
        logger.info(f"Successfully updated transaction ID: {transaction_id} to status: {new_status}")
        return True
    except Exception as e:
        session.rollback()
        logger.error(f"Error updating transaction: {str(e)}")
        return False
    finally:
        session.close()

def get_user_transactions(user_id, limit=10):
    """Get a user's transaction history.
    
    Args:
        user_id: ID of the user
        limit: Maximum number of transactions to return (default: 10)
        
    Returns:
        List of transaction dictionaries
    """
    session = get_session()
    try:
        transactions = session.query(Transaction).filter(
            Transaction.user_id == user_id
        ).order_by(Transaction.created_at.desc()).limit(limit).all()
        
        return [transaction.to_dict() for transaction in transactions]
    except Exception as e:
        logger.error(f"Error retrieving user transactions: {str(e)}")
        return []
    finally:
        session.close()