import os
import psycopg2
from psycopg2.extras import RealDictCursor
from datetime import datetime
import json

class DatabaseManager:
    def __init__(self):
        self.database_url = os.environ.get('DATABASE_URL', '').strip()
        if not self.database_url:
            print("⚠️  WARNING: DATABASE_URL is not set or empty")
            print("   Database features will be disabled")
            print("   To fix: Set DATABASE_URL secret in Replit Secrets tool")
            self.connection_available = False
            return
        
        self.connection_available = True
        try:
            self.init_tables()
        except Exception as e:
            print(f"⚠️  WARNING: Database initialization failed: {e}")
            print("   Database features will be disabled")
            self.connection_available = False
    
    def get_connection(self):
        """Get a database connection"""
        if not self.connection_available:
            raise RuntimeError("Database connection not available - DATABASE_URL not set")
        return psycopg2.connect(self.database_url)
    
    def init_tables(self):
        """Initialize all database tables"""
        if not self.connection_available:
            return
        
        conn = self.get_connection()
        cur = conn.cursor()
        
        try:
            # Quantum Threats Table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS quantum_threats (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    threat_type VARCHAR(100),
                    severity VARCHAR(20),
                    algorithm VARCHAR(100),
                    qubits INTEGER,
                    fidelity FLOAT,
                    attack_vector VARCHAR(200),
                    source_ip VARCHAR(50),
                    target_system VARCHAR(100),
                    data JSONB
                )
            """)
            
            # Wireless Threats Table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS wireless_threats (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    threat_type VARCHAR(100),
                    protocol VARCHAR(50),
                    frequency FLOAT,
                    signal_strength FLOAT,
                    distance FLOAT,
                    device_mac VARCHAR(50),
                    device_name VARCHAR(200),
                    risk_level VARCHAR(20),
                    location VARCHAR(200),
                    data JSONB
                )
            """)
            
            # Satellite Threats Table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS satellite_threats (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    satellite_id VARCHAR(50),
                    threat_type VARCHAR(100),
                    latitude FLOAT,
                    longitude FLOAT,
                    altitude FLOAT,
                    confidence FLOAT,
                    target_info VARCHAR(500),
                    data JSONB
                )
            """)
            
            # Facial Recognition Events Table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS facial_recognition_events (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    person_id VARCHAR(100),
                    confidence FLOAT,
                    location VARCHAR(200),
                    latitude FLOAT,
                    longitude FLOAT,
                    camera_id VARCHAR(50),
                    threat_level VARCHAR(20),
                    data JSONB
                )
            """)
            
            # Abuse Detection Events Table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS abuse_events (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    event_type VARCHAR(100),
                    severity VARCHAR(20),
                    source VARCHAR(100),
                    target VARCHAR(100),
                    description TEXT,
                    status VARCHAR(50),
                    data JSONB
                )
            """)
            
            # Neutralization Actions Table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS neutralization_actions (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    threat_id INTEGER,
                    threat_table VARCHAR(50),
                    action_type VARCHAR(100),
                    success BOOLEAN,
                    response_time FLOAT,
                    details TEXT,
                    data JSONB
                )
            """)
            
            # System Metrics Table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS system_metrics (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    metric_type VARCHAR(100),
                    value FLOAT,
                    unit VARCHAR(50),
                    component VARCHAR(100),
                    data JSONB
                )
            """)
            
            # Directional Speaker Devices Table (for forceful broadcast)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS speaker_devices (
                    id SERIAL PRIMARY KEY,
                    device_id VARCHAR(100) UNIQUE NOT NULL,
                    device_name VARCHAR(200),
                    device_type VARCHAR(50),
                    latitude FLOAT,
                    longitude FLOAT,
                    altitude FLOAT,
                    coverage_radius_m INTEGER DEFAULT 1000,
                    capabilities JSONB,
                    radio_frequencies JSONB,
                    ble_address VARCHAR(50),
                    power_rating_w FLOAT,
                    status VARCHAR(50) DEFAULT 'online',
                    firmware_version VARCHAR(50),
                    last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    data JSONB,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            # Broadcast Sessions Table (tracks all broadcast transmissions)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS broadcast_sessions (
                    id SERIAL PRIMARY KEY,
                    session_id VARCHAR(100) UNIQUE NOT NULL,
                    broadcast_type VARCHAR(50),
                    message TEXT,
                    priority VARCHAR(20),
                    forceful_override BOOLEAN DEFAULT FALSE,
                    transmission_method VARCHAR(50),
                    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    completed_at TIMESTAMP,
                    status VARCHAR(50) DEFAULT 'active',
                    target_radius_m INTEGER,
                    devices_targeted INTEGER,
                    devices_reached INTEGER,
                    authentication_signature TEXT,
                    operator_id VARCHAR(100),
                    data JSONB
                )
            """)
            
            # Transmission Logs Table (detailed transmission telemetry)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS transmission_logs (
                    id SERIAL PRIMARY KEY,
                    session_id VARCHAR(100),
                    device_id VARCHAR(100),
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    transmission_type VARCHAR(50),
                    frequency_mhz FLOAT,
                    power_dbm FLOAT,
                    signal_strength FLOAT,
                    acknowledgement BOOLEAN,
                    latency_ms FLOAT,
                    error_message TEXT,
                    data JSONB
                )
            """)
            
            # Coverage Map Table (pre-calculated coverage zones)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS coverage_zones (
                    id SERIAL PRIMARY KEY,
                    zone_name VARCHAR(200),
                    center_latitude FLOAT,
                    center_longitude FLOAT,
                    radius_m INTEGER,
                    device_ids JSONB,
                    coverage_strength FLOAT,
                    overlap_zones JSONB,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    data JSONB
                )
            """)
            
            # Security Events Table (API key usage, auth attempts, access logs)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS security_events (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    event_type VARCHAR(50) NOT NULL,
                    api_key_preview VARCHAR(20),
                    user_id VARCHAR(100),
                    ip_address VARCHAR(50),
                    endpoint VARCHAR(200),
                    method VARCHAR(10),
                    status_code INTEGER,
                    success BOOLEAN,
                    error_message TEXT,
                    request_headers JSONB,
                    response_time_ms FLOAT,
                    data JSONB
                )
            """)
            
            # Music Broadcasts Table (countermeasure song broadcasts)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS music_broadcasts (
                    id SERIAL PRIMARY KEY,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    session_id VARCHAR(100) UNIQUE NOT NULL,
                    track_name VARCHAR(200) NOT NULL,
                    artist VARCHAR(200),
                    duration_seconds INTEGER,
                    broadcast_type VARCHAR(50) DEFAULT 'countermeasure',
                    target_threat_ids JSONB,
                    target_locations JSONB,
                    transmission_power_w FLOAT,
                    frequency_range VARCHAR(100),
                    broadcast_radius_m INTEGER,
                    devices_reached INTEGER DEFAULT 0,
                    status VARCHAR(50) DEFAULT 'active',
                    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    completed_at TIMESTAMP,
                    effectiveness_score FLOAT,
                    operator_id VARCHAR(100),
                    data JSONB
                )
            """)
            
            # Music Library Table (available countermeasure tracks)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS music_library (
                    id SERIAL PRIMARY KEY,
                    track_id VARCHAR(100) UNIQUE NOT NULL,
                    title VARCHAR(200) NOT NULL,
                    artist VARCHAR(200),
                    album VARCHAR(200),
                    duration_seconds INTEGER,
                    genre VARCHAR(100),
                    bpm INTEGER,
                    frequency_profile JSONB,
                    countermeasure_type VARCHAR(100),
                    effectiveness_rating FLOAT,
                    file_path VARCHAR(500),
                    streaming_url VARCHAR(500),
                    is_active BOOLEAN DEFAULT TRUE,
                    play_count INTEGER DEFAULT 0,
                    last_played TIMESTAMP,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    data JSONB
                )
            """)
            
            # Live Transmission Sessions Table (voice broadcasts)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS live_transmission_sessions (
                    id SERIAL PRIMARY KEY,
                    session_id VARCHAR(100) UNIQUE NOT NULL,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    operator_id VARCHAR(100),
                    operator_name VARCHAR(200),
                    target_threat_id VARCHAR(100),
                    target_threat_type VARCHAR(100),
                    target_location JSONB,
                    transmission_range_m INTEGER,
                    message_content TEXT,
                    audio_duration_seconds FLOAT,
                    transmission_power_w FLOAT,
                    frequency_mhz FLOAT,
                    status VARCHAR(50) DEFAULT 'active',
                    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    ended_at TIMESTAMP,
                    acknowledgement_received BOOLEAN DEFAULT FALSE,
                    response_received TEXT,
                    effectiveness_rating FLOAT,
                    data JSONB
                )
            """)
            
            # System Configuration Table (API keys, settings, preferences)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS system_configuration (
                    id SERIAL PRIMARY KEY,
                    config_key VARCHAR(100) UNIQUE NOT NULL,
                    config_value TEXT,
                    config_type VARCHAR(50) DEFAULT 'string',
                    is_sensitive BOOLEAN DEFAULT FALSE,
                    encrypted BOOLEAN DEFAULT FALSE,
                    environment VARCHAR(50) DEFAULT 'all',
                    description TEXT,
                    last_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    modified_by VARCHAR(100),
                    version INTEGER DEFAULT 1,
                    data JSONB
                )
            """)
            
            # API Keys Table (hashed storage with audit trail)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS api_keys (
                    id SERIAL PRIMARY KEY,
                    key_id VARCHAR(100) UNIQUE NOT NULL,
                    key_hash VARCHAR(256) NOT NULL,
                    key_preview VARCHAR(20),
                    user_id VARCHAR(100),
                    key_type VARCHAR(50) DEFAULT 'standard',
                    permissions JSONB DEFAULT '["read"]',
                    is_active BOOLEAN DEFAULT TRUE,
                    rate_limit_per_minute INTEGER DEFAULT 60,
                    last_used TIMESTAMP,
                    use_count INTEGER DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    expires_at TIMESTAMP,
                    revoked_at TIMESTAMP,
                    revoked_reason TEXT,
                    data JSONB
                )
            """)
            
            # Threat Locations Table (unified location storage with coordinates)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS threat_locations (
                    id SERIAL PRIMARY KEY,
                    threat_id INTEGER NOT NULL,
                    threat_table VARCHAR(50) NOT NULL,
                    latitude FLOAT NOT NULL,
                    longitude FLOAT NOT NULL,
                    altitude FLOAT,
                    accuracy_m FLOAT,
                    address VARCHAR(500),
                    city VARCHAR(100),
                    country VARCHAR(100),
                    geohash VARCHAR(20),
                    bearing FLOAT,
                    speed_mps FLOAT,
                    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    source VARCHAR(100),
                    data JSONB
                )
            """)
            
            # Tracked Individuals Table (for facial recognition tracking)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS tracked_individuals (
                    id SERIAL PRIMARY KEY,
                    person_id VARCHAR(100) UNIQUE NOT NULL,
                    name VARCHAR(200),
                    aliases JSONB,
                    threat_level VARCHAR(20) DEFAULT 'unknown',
                    first_detected TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    last_detected TIMESTAMP,
                    detection_count INTEGER DEFAULT 1,
                    face_encoding BYTEA,
                    known_locations JSONB,
                    associated_threats JSONB,
                    notes TEXT,
                    status VARCHAR(50) DEFAULT 'active',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    data JSONB
                )
            """)
            
            # Create indexes for better query performance
            cur.execute("CREATE INDEX IF NOT EXISTS idx_quantum_timestamp ON quantum_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_wireless_timestamp ON wireless_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_satellite_timestamp ON satellite_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_facial_timestamp ON facial_recognition_events(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_abuse_timestamp ON abuse_events(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_neutralization_timestamp ON neutralization_actions(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_metrics_timestamp ON system_metrics(timestamp)")
            
            # Security and broadcast indexes
            cur.execute("CREATE INDEX IF NOT EXISTS idx_security_events_timestamp ON security_events(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_security_events_type ON security_events(event_type)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_security_events_api_key ON security_events(api_key_preview)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_music_broadcasts_timestamp ON music_broadcasts(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_music_broadcasts_status ON music_broadcasts(status)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_live_transmission_timestamp ON live_transmission_sessions(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_live_transmission_status ON live_transmission_sessions(status)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_api_keys_active ON api_keys(is_active)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_threat_locations_coords ON threat_locations(latitude, longitude)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_tracked_individuals_person ON tracked_individuals(person_id)")
            
            # Broadcast system indexes
            cur.execute("CREATE INDEX IF NOT EXISTS idx_speaker_device_id ON speaker_devices(device_id)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_speaker_status ON speaker_devices(status)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_broadcast_session_id ON broadcast_sessions(session_id)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_broadcast_status ON broadcast_sessions(status)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_transmission_session ON transmission_logs(session_id)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_transmission_device ON transmission_logs(device_id)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_coverage_updated ON coverage_zones(updated_at)")
            
            conn.commit()
            print("✓ Database tables initialized successfully")
        except Exception as e:
            print(f"Error initializing tables: {e}")
            conn.rollback()
        finally:
            cur.close()
            conn.close()
    
    # Quantum Threats Methods
    def insert_quantum_threat(self, threat_data):
        """Insert a quantum threat detection"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO quantum_threats 
                (threat_type, severity, algorithm, qubits, fidelity, attack_vector, source_ip, target_system, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                threat_data.get('threat_type'),
                threat_data.get('severity'),
                threat_data.get('algorithm'),
                threat_data.get('qubits'),
                threat_data.get('fidelity'),
                threat_data.get('attack_vector'),
                threat_data.get('source_ip'),
                threat_data.get('target_system'),
                json.dumps(threat_data.get('extra_data', {}))
            ))
            threat_id = cur.fetchone()[0]
            conn.commit()
            return threat_id
        except Exception as e:
            print(f"Error inserting quantum threat: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_quantum_threats(self, limit=100, since=None):
        """Get quantum threats"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if since:
                cur.execute("""
                    SELECT * FROM quantum_threats 
                    WHERE timestamp > %s 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (since, limit))
            else:
                cur.execute("""
                    SELECT * FROM quantum_threats 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Wireless Threats Methods
    def insert_wireless_threat(self, threat_data):
        """Insert a wireless threat detection"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO wireless_threats 
                (threat_type, protocol, frequency, signal_strength, distance, device_mac, device_name, risk_level, location, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                threat_data.get('threat_type'),
                threat_data.get('protocol'),
                threat_data.get('frequency'),
                threat_data.get('signal_strength'),
                threat_data.get('distance'),
                threat_data.get('device_mac'),
                threat_data.get('device_name'),
                threat_data.get('risk_level'),
                threat_data.get('location'),
                json.dumps(threat_data.get('extra_data', {}))
            ))
            threat_id = cur.fetchone()[0]
            conn.commit()
            return threat_id
        except Exception as e:
            print(f"Error inserting wireless threat: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_wireless_threats(self, limit=100, since=None):
        """Get wireless threats"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if since:
                cur.execute("""
                    SELECT * FROM wireless_threats 
                    WHERE timestamp > %s 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (since, limit))
            else:
                cur.execute("""
                    SELECT * FROM wireless_threats 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Satellite Threats Methods
    def insert_satellite_threat(self, threat_data):
        """Insert a satellite threat detection"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO satellite_threats 
                (satellite_id, threat_type, latitude, longitude, altitude, confidence, target_info, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                threat_data.get('satellite_id'),
                threat_data.get('threat_type'),
                threat_data.get('latitude'),
                threat_data.get('longitude'),
                threat_data.get('altitude'),
                threat_data.get('confidence'),
                threat_data.get('target_info'),
                json.dumps(threat_data.get('extra_data', {}))
            ))
            threat_id = cur.fetchone()[0]
            conn.commit()
            return threat_id
        except Exception as e:
            print(f"Error inserting satellite threat: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_satellite_threats(self, limit=100, since=None):
        """Get satellite threats"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if since:
                cur.execute("""
                    SELECT * FROM satellite_threats 
                    WHERE timestamp > %s 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (since, limit))
            else:
                cur.execute("""
                    SELECT * FROM satellite_threats 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Facial Recognition Methods
    def insert_facial_event(self, event_data):
        """Insert a facial recognition event"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO facial_recognition_events 
                (person_id, confidence, location, latitude, longitude, camera_id, threat_level, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                event_data.get('person_id'),
                event_data.get('confidence'),
                event_data.get('location'),
                event_data.get('latitude'),
                event_data.get('longitude'),
                event_data.get('camera_id'),
                event_data.get('threat_level'),
                json.dumps(event_data.get('extra_data', {}))
            ))
            event_id = cur.fetchone()[0]
            conn.commit()
            return event_id
        except Exception as e:
            print(f"Error inserting facial event: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_facial_events(self, limit=100, since=None):
        """Get facial recognition events"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if since:
                cur.execute("""
                    SELECT * FROM facial_recognition_events 
                    WHERE timestamp > %s 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (since, limit))
            else:
                cur.execute("""
                    SELECT * FROM facial_recognition_events 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Abuse Detection Methods
    def insert_abuse_event(self, event_data):
        """Insert an abuse detection event"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO abuse_events 
                (event_type, severity, source, target, description, status, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                event_data.get('event_type'),
                event_data.get('severity'),
                event_data.get('source'),
                event_data.get('target'),
                event_data.get('description'),
                event_data.get('status', 'detected'),
                json.dumps(event_data.get('extra_data', {}))
            ))
            event_id = cur.fetchone()[0]
            conn.commit()
            return event_id
        except Exception as e:
            print(f"Error inserting abuse event: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_abuse_events(self, limit=100, since=None):
        """Get abuse detection events"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if since:
                cur.execute("""
                    SELECT * FROM abuse_events 
                    WHERE timestamp > %s 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (since, limit))
            else:
                cur.execute("""
                    SELECT * FROM abuse_events 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Neutralization Actions Methods
    def insert_neutralization_action(self, action_data):
        """Insert a neutralization action"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO neutralization_actions 
                (threat_id, threat_table, action_type, success, response_time, details, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                action_data.get('threat_id'),
                action_data.get('threat_table'),
                action_data.get('action_type'),
                action_data.get('success'),
                action_data.get('response_time'),
                action_data.get('details'),
                json.dumps(action_data.get('extra_data', {}))
            ))
            action_id = cur.fetchone()[0]
            conn.commit()
            return action_id
        except Exception as e:
            print(f"Error inserting neutralization action: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_neutralization_actions(self, limit=100, since=None):
        """Get neutralization actions"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if since:
                cur.execute("""
                    SELECT * FROM neutralization_actions 
                    WHERE timestamp > %s 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (since, limit))
            else:
                cur.execute("""
                    SELECT * FROM neutralization_actions 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # System Metrics Methods
    def insert_metric(self, metric_data):
        """Insert a system metric"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO system_metrics 
                (metric_type, value, unit, component, data)
                VALUES (%s, %s, %s, %s, %s)
                RETURNING id
            """, (
                metric_data.get('metric_type'),
                metric_data.get('value'),
                metric_data.get('unit'),
                metric_data.get('component'),
                json.dumps(metric_data.get('extra_data', {}))
            ))
            metric_id = cur.fetchone()[0]
            conn.commit()
            return metric_id
        except Exception as e:
            print(f"Error inserting metric: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    # Dashboard Statistics Methods
    def get_threat_statistics(self):
        """Get aggregated threat statistics"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            stats = {}
            
            # Count threats by type
            cur.execute("SELECT COUNT(*) as count FROM quantum_threats WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['quantum_24h'] = cur.fetchone()['count']
            
            cur.execute("SELECT COUNT(*) as count FROM wireless_threats WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['wireless_24h'] = cur.fetchone()['count']
            
            cur.execute("SELECT COUNT(*) as count FROM satellite_threats WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['satellite_24h'] = cur.fetchone()['count']
            
            cur.execute("SELECT COUNT(*) as count FROM facial_recognition_events WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['facial_24h'] = cur.fetchone()['count']
            
            cur.execute("SELECT COUNT(*) as count FROM abuse_events WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['abuse_24h'] = cur.fetchone()['count']
            
            # Total counts
            cur.execute("SELECT COUNT(*) as count FROM quantum_threats")
            stats['quantum_total'] = cur.fetchone()['count']
            
            cur.execute("SELECT COUNT(*) as count FROM wireless_threats")
            stats['wireless_total'] = cur.fetchone()['count']
            
            cur.execute("SELECT COUNT(*) as count FROM satellite_threats")
            stats['satellite_total'] = cur.fetchone()['count']
            
            return stats
        finally:
            cur.close()
            conn.close()
    
    # Broadcast System Methods
    def insert_speaker_device(self, device_data):
        """Register a directional speaker device"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO speaker_devices 
                (device_id, device_name, device_type, latitude, longitude, altitude, 
                 coverage_radius_m, capabilities, radio_frequencies, ble_address, 
                 power_rating_w, status, firmware_version, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                ON CONFLICT (device_id) DO UPDATE SET
                    status = EXCLUDED.status,
                    last_seen = CURRENT_TIMESTAMP
                RETURNING id
            """, (
                device_data.get('device_id'),
                device_data.get('device_name'),
                device_data.get('device_type'),
                device_data.get('latitude'),
                device_data.get('longitude'),
                device_data.get('altitude'),
                device_data.get('coverage_radius_m', 1000),
                json.dumps(device_data.get('capabilities', {})),
                json.dumps(device_data.get('radio_frequencies', [])),
                device_data.get('ble_address'),
                device_data.get('power_rating_w'),
                device_data.get('status', 'online'),
                device_data.get('firmware_version'),
                json.dumps(device_data.get('extra_data', {}))
            ))
            device_id = cur.fetchone()[0]
            conn.commit()
            return device_id
        except Exception as e:
            print(f"Error inserting speaker device: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_speaker_devices(self, status=None, radius_km=None, center_lat=None, center_lon=None):
        """Get speaker devices, optionally filtered by status or location"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if radius_km and center_lat and center_lon:
                # Calculate devices within radius using Haversine formula approximation
                cur.execute("""
                    SELECT * FROM speaker_devices 
                    WHERE status = COALESCE(%s, status)
                    AND (
                        6371 * acos(
                            cos(radians(%s)) * cos(radians(latitude)) * 
                            cos(radians(longitude) - radians(%s)) + 
                            sin(radians(%s)) * sin(radians(latitude))
                        )
                    ) <= %s
                    ORDER BY last_seen DESC
                """, (status, center_lat, center_lon, center_lat, radius_km))
            else:
                if status:
                    cur.execute("SELECT * FROM speaker_devices WHERE status = %s ORDER BY last_seen DESC", (status,))
                else:
                    cur.execute("SELECT * FROM speaker_devices ORDER BY last_seen DESC")
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    def create_broadcast_session(self, session_data):
        """Create a new broadcast session"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO broadcast_sessions 
                (session_id, broadcast_type, message, priority, forceful_override, 
                 transmission_method, target_radius_m, devices_targeted, 
                 authentication_signature, operator_id, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                session_data.get('session_id'),
                session_data.get('broadcast_type'),
                session_data.get('message'),
                session_data.get('priority'),
                session_data.get('forceful_override', False),
                session_data.get('transmission_method'),
                session_data.get('target_radius_m'),
                session_data.get('devices_targeted'),
                session_data.get('authentication_signature'),
                session_data.get('operator_id'),
                json.dumps(session_data.get('extra_data', {}))
            ))
            broadcast_id = cur.fetchone()[0]
            conn.commit()
            return broadcast_id
        except Exception as e:
            print(f"Error creating broadcast session: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def update_broadcast_session(self, session_id, updates):
        """Update broadcast session with results"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            set_clauses = []
            values = []
            
            if 'devices_reached' in updates:
                set_clauses.append("devices_reached = %s")
                values.append(updates['devices_reached'])
            if 'status' in updates:
                set_clauses.append("status = %s")
                values.append(updates['status'])
            if 'completed_at' in updates:
                set_clauses.append("completed_at = %s")
                values.append(updates['completed_at'])
            
            if not set_clauses:
                return True
            
            values.append(session_id)
            query = f"UPDATE broadcast_sessions SET {', '.join(set_clauses)} WHERE session_id = %s"
            
            cur.execute(query, values)
            conn.commit()
            return True
        except Exception as e:
            print(f"Error updating broadcast session: {e}")
            conn.rollback()
            return False
        finally:
            cur.close()
            conn.close()
    
    def log_transmission(self, log_data):
        """Log individual transmission to a device"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO transmission_logs 
                (session_id, device_id, transmission_type, frequency_mhz, power_dbm, 
                 signal_strength, acknowledgement, latency_ms, error_message, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                log_data.get('session_id'),
                log_data.get('device_id'),
                log_data.get('transmission_type'),
                log_data.get('frequency_mhz'),
                log_data.get('power_dbm'),
                log_data.get('signal_strength'),
                log_data.get('acknowledgement'),
                log_data.get('latency_ms'),
                log_data.get('error_message'),
                json.dumps(log_data.get('extra_data', {}))
            ))
            log_id = cur.fetchone()[0]
            conn.commit()
            return log_id
        except Exception as e:
            print(f"Error logging transmission: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_broadcast_sessions(self, limit=50, status=None):
        """Get broadcast sessions"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if status:
                cur.execute("""
                    SELECT * FROM broadcast_sessions 
                    WHERE status = %s
                    ORDER BY started_at DESC 
                    LIMIT %s
                """, (status, limit))
            else:
                cur.execute("""
                    SELECT * FROM broadcast_sessions 
                    ORDER BY started_at DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    def get_transmission_logs(self, session_id=None, limit=100):
        """Get transmission logs"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if session_id:
                cur.execute("""
                    SELECT * FROM transmission_logs 
                    WHERE session_id = %s
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (session_id, limit))
            else:
                cur.execute("""
                    SELECT * FROM transmission_logs 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Security Events Methods
    def insert_security_event(self, event_data):
        """Insert a security event (API usage, auth attempt, etc.)"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO security_events 
                (event_type, api_key_preview, user_id, ip_address, endpoint, method, 
                 status_code, success, error_message, request_headers, response_time_ms, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                event_data.get('event_type'),
                event_data.get('api_key_preview'),
                event_data.get('user_id'),
                event_data.get('ip_address'),
                event_data.get('endpoint'),
                event_data.get('method'),
                event_data.get('status_code'),
                event_data.get('success'),
                event_data.get('error_message'),
                json.dumps(event_data.get('request_headers', {})),
                event_data.get('response_time_ms'),
                json.dumps(event_data.get('extra_data', {}))
            ))
            event_id = cur.fetchone()[0]
            conn.commit()
            return event_id
        except Exception as e:
            print(f"Error inserting security event: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_security_events(self, event_type=None, limit=100, since=None):
        """Get security events"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            conditions = []
            params = []
            
            if event_type:
                conditions.append("event_type = %s")
                params.append(event_type)
            if since:
                conditions.append("timestamp > %s")
                params.append(since)
            
            where_clause = " AND ".join(conditions) if conditions else "1=1"
            params.append(limit)
            
            cur.execute(f"""
                SELECT * FROM security_events 
                WHERE {where_clause}
                ORDER BY timestamp DESC 
                LIMIT %s
            """, params)
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Music Broadcast Methods
    def insert_music_broadcast(self, broadcast_data):
        """Insert a music broadcast session"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO music_broadcasts 
                (session_id, track_name, artist, duration_seconds, broadcast_type, 
                 target_threat_ids, target_locations, transmission_power_w, frequency_range,
                 broadcast_radius_m, operator_id, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                broadcast_data.get('session_id'),
                broadcast_data.get('track_name'),
                broadcast_data.get('artist'),
                broadcast_data.get('duration_seconds'),
                broadcast_data.get('broadcast_type', 'countermeasure'),
                json.dumps(broadcast_data.get('target_threat_ids', [])),
                json.dumps(broadcast_data.get('target_locations', [])),
                broadcast_data.get('transmission_power_w'),
                broadcast_data.get('frequency_range'),
                broadcast_data.get('broadcast_radius_m'),
                broadcast_data.get('operator_id'),
                json.dumps(broadcast_data.get('extra_data', {}))
            ))
            broadcast_id = cur.fetchone()[0]
            conn.commit()
            return broadcast_id
        except Exception as e:
            print(f"Error inserting music broadcast: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def update_music_broadcast(self, session_id, updates):
        """Update music broadcast with results"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            set_clauses = []
            values = []
            
            for key in ['devices_reached', 'status', 'completed_at', 'effectiveness_score']:
                if key in updates:
                    set_clauses.append(f"{key} = %s")
                    values.append(updates[key])
            
            if not set_clauses:
                return True
            
            values.append(session_id)
            query = f"UPDATE music_broadcasts SET {', '.join(set_clauses)} WHERE session_id = %s"
            
            cur.execute(query, values)
            conn.commit()
            return True
        except Exception as e:
            print(f"Error updating music broadcast: {e}")
            conn.rollback()
            return False
        finally:
            cur.close()
            conn.close()
    
    def get_music_broadcasts(self, limit=50, status=None):
        """Get music broadcast sessions"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if status:
                cur.execute("""
                    SELECT * FROM music_broadcasts 
                    WHERE status = %s
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (status, limit))
            else:
                cur.execute("""
                    SELECT * FROM music_broadcasts 
                    ORDER BY timestamp DESC 
                    LIMIT %s
                """, (limit,))
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Music Library Methods
    def insert_music_track(self, track_data):
        """Insert a track into the music library"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO music_library 
                (track_id, title, artist, album, duration_seconds, genre, bpm,
                 frequency_profile, countermeasure_type, effectiveness_rating,
                 file_path, streaming_url, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                ON CONFLICT (track_id) DO UPDATE SET
                    play_count = music_library.play_count,
                    last_played = music_library.last_played
                RETURNING id
            """, (
                track_data.get('track_id'),
                track_data.get('title'),
                track_data.get('artist'),
                track_data.get('album'),
                track_data.get('duration_seconds'),
                track_data.get('genre'),
                track_data.get('bpm'),
                json.dumps(track_data.get('frequency_profile', {})),
                track_data.get('countermeasure_type'),
                track_data.get('effectiveness_rating'),
                track_data.get('file_path'),
                track_data.get('streaming_url'),
                json.dumps(track_data.get('extra_data', {}))
            ))
            track_id = cur.fetchone()[0]
            conn.commit()
            return track_id
        except Exception as e:
            print(f"Error inserting music track: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_music_library(self, genre=None, countermeasure_type=None, limit=100):
        """Get tracks from music library"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            conditions = ["is_active = TRUE"]
            params = []
            
            if genre:
                conditions.append("genre = %s")
                params.append(genre)
            if countermeasure_type:
                conditions.append("countermeasure_type = %s")
                params.append(countermeasure_type)
            
            where_clause = " AND ".join(conditions)
            params.append(limit)
            
            cur.execute(f"""
                SELECT * FROM music_library 
                WHERE {where_clause}
                ORDER BY effectiveness_rating DESC, play_count DESC 
                LIMIT %s
            """, params)
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    def update_track_play_count(self, track_id):
        """Update track play count and last played time"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                UPDATE music_library 
                SET play_count = play_count + 1, last_played = CURRENT_TIMESTAMP
                WHERE track_id = %s
            """, (track_id,))
            conn.commit()
            return True
        except Exception as e:
            print(f"Error updating track play count: {e}")
            conn.rollback()
            return False
        finally:
            cur.close()
            conn.close()
    
    # Live Transmission Session Methods
    def insert_live_transmission(self, session_data):
        """Insert a live transmission session"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO live_transmission_sessions 
                (session_id, operator_id, operator_name, target_threat_id, target_threat_type,
                 target_location, transmission_range_m, message_content, audio_duration_seconds,
                 transmission_power_w, frequency_mhz, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                session_data.get('session_id'),
                session_data.get('operator_id'),
                session_data.get('operator_name'),
                session_data.get('target_threat_id'),
                session_data.get('target_threat_type'),
                json.dumps(session_data.get('target_location', {})),
                session_data.get('transmission_range_m'),
                session_data.get('message_content'),
                session_data.get('audio_duration_seconds'),
                session_data.get('transmission_power_w'),
                session_data.get('frequency_mhz'),
                json.dumps(session_data.get('extra_data', {}))
            ))
            session_id = cur.fetchone()[0]
            conn.commit()
            return session_id
        except Exception as e:
            print(f"Error inserting live transmission: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def update_live_transmission(self, session_id, updates):
        """Update live transmission session"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            set_clauses = []
            values = []
            
            for key in ['status', 'ended_at', 'acknowledgement_received', 'response_received', 'effectiveness_rating']:
                if key in updates:
                    set_clauses.append(f"{key} = %s")
                    values.append(updates[key])
            
            if not set_clauses:
                return True
            
            values.append(session_id)
            query = f"UPDATE live_transmission_sessions SET {', '.join(set_clauses)} WHERE session_id = %s"
            
            cur.execute(query, values)
            conn.commit()
            return True
        except Exception as e:
            print(f"Error updating live transmission: {e}")
            conn.rollback()
            return False
        finally:
            cur.close()
            conn.close()
    
    def get_live_transmissions(self, limit=50, status=None, operator_id=None):
        """Get live transmission sessions"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            conditions = []
            params = []
            
            if status:
                conditions.append("status = %s")
                params.append(status)
            if operator_id:
                conditions.append("operator_id = %s")
                params.append(operator_id)
            
            where_clause = " AND ".join(conditions) if conditions else "1=1"
            params.append(limit)
            
            cur.execute(f"""
                SELECT * FROM live_transmission_sessions 
                WHERE {where_clause}
                ORDER BY timestamp DESC 
                LIMIT %s
            """, params)
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # System Configuration Methods
    def set_config(self, key, value, config_type='string', is_sensitive=False, description=None, modified_by=None):
        """Set a system configuration value"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO system_configuration 
                (config_key, config_value, config_type, is_sensitive, description, modified_by)
                VALUES (%s, %s, %s, %s, %s, %s)
                ON CONFLICT (config_key) DO UPDATE SET
                    config_value = EXCLUDED.config_value,
                    config_type = EXCLUDED.config_type,
                    is_sensitive = EXCLUDED.is_sensitive,
                    description = COALESCE(EXCLUDED.description, system_configuration.description),
                    last_modified = CURRENT_TIMESTAMP,
                    modified_by = EXCLUDED.modified_by,
                    version = system_configuration.version + 1
                RETURNING id
            """, (key, value, config_type, is_sensitive, description, modified_by))
            config_id = cur.fetchone()[0]
            conn.commit()
            return config_id
        except Exception as e:
            print(f"Error setting config: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_config(self, key):
        """Get a system configuration value"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            cur.execute("SELECT * FROM system_configuration WHERE config_key = %s", (key,))
            result = cur.fetchone()
            return result
        finally:
            cur.close()
            conn.close()
    
    def get_all_configs(self, include_sensitive=False):
        """Get all system configuration values"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            if include_sensitive:
                cur.execute("SELECT * FROM system_configuration ORDER BY config_key")
            else:
                cur.execute("SELECT * FROM system_configuration WHERE is_sensitive = FALSE ORDER BY config_key")
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # API Keys Methods
    def insert_api_key(self, key_data):
        """Insert a new API key (stores hash, not plaintext)"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO api_keys 
                (key_id, key_hash, key_preview, user_id, key_type, permissions, 
                 rate_limit_per_minute, expires_at, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                key_data.get('key_id'),
                key_data.get('key_hash'),
                key_data.get('key_preview'),
                key_data.get('user_id'),
                key_data.get('key_type', 'standard'),
                json.dumps(key_data.get('permissions', ['read'])),
                key_data.get('rate_limit_per_minute', 60),
                key_data.get('expires_at'),
                json.dumps(key_data.get('extra_data', {}))
            ))
            api_key_id = cur.fetchone()[0]
            conn.commit()
            return api_key_id
        except Exception as e:
            print(f"Error inserting API key: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def update_api_key_usage(self, key_id):
        """Update API key last used and use count"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                UPDATE api_keys 
                SET last_used = CURRENT_TIMESTAMP, use_count = use_count + 1
                WHERE key_id = %s AND is_active = TRUE
            """, (key_id,))
            conn.commit()
            return True
        except Exception as e:
            print(f"Error updating API key usage: {e}")
            conn.rollback()
            return False
        finally:
            cur.close()
            conn.close()
    
    def revoke_api_key(self, key_id, reason=None):
        """Revoke an API key"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                UPDATE api_keys 
                SET is_active = FALSE, revoked_at = CURRENT_TIMESTAMP, revoked_reason = %s
                WHERE key_id = %s
            """, (reason, key_id))
            conn.commit()
            return True
        except Exception as e:
            print(f"Error revoking API key: {e}")
            conn.rollback()
            return False
        finally:
            cur.close()
            conn.close()
    
    def get_api_keys(self, user_id=None, active_only=True):
        """Get API keys"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            conditions = []
            params = []
            
            if user_id:
                conditions.append("user_id = %s")
                params.append(user_id)
            if active_only:
                conditions.append("is_active = TRUE")
            
            where_clause = " AND ".join(conditions) if conditions else "1=1"
            
            cur.execute(f"""
                SELECT id, key_id, key_preview, user_id, key_type, permissions,
                       is_active, rate_limit_per_minute, last_used, use_count,
                       created_at, expires_at, revoked_at, revoked_reason
                FROM api_keys 
                WHERE {where_clause}
                ORDER BY created_at DESC
            """, params)
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Threat Location Methods
    def insert_threat_location(self, location_data):
        """Insert a threat location"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO threat_locations 
                (threat_id, threat_table, latitude, longitude, altitude, accuracy_m,
                 address, city, country, geohash, bearing, speed_mps, source, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, (
                location_data.get('threat_id'),
                location_data.get('threat_table'),
                location_data.get('latitude'),
                location_data.get('longitude'),
                location_data.get('altitude'),
                location_data.get('accuracy_m'),
                location_data.get('address'),
                location_data.get('city'),
                location_data.get('country'),
                location_data.get('geohash'),
                location_data.get('bearing'),
                location_data.get('speed_mps'),
                location_data.get('source'),
                json.dumps(location_data.get('extra_data', {}))
            ))
            location_id = cur.fetchone()[0]
            conn.commit()
            return location_id
        except Exception as e:
            print(f"Error inserting threat location: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_threat_locations(self, threat_table=None, limit=100, since=None):
        """Get threat locations"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            conditions = []
            params = []
            
            if threat_table:
                conditions.append("threat_table = %s")
                params.append(threat_table)
            if since:
                conditions.append("timestamp > %s")
                params.append(since)
            
            where_clause = " AND ".join(conditions) if conditions else "1=1"
            params.append(limit)
            
            cur.execute(f"""
                SELECT * FROM threat_locations 
                WHERE {where_clause}
                ORDER BY timestamp DESC 
                LIMIT %s
            """, params)
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    # Tracked Individuals Methods
    def insert_tracked_individual(self, individual_data):
        """Insert or update a tracked individual"""
        conn = self.get_connection()
        cur = conn.cursor()
        try:
            cur.execute("""
                INSERT INTO tracked_individuals 
                (person_id, name, aliases, threat_level, face_encoding, 
                 known_locations, associated_threats, notes, data)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                ON CONFLICT (person_id) DO UPDATE SET
                    last_detected = CURRENT_TIMESTAMP,
                    detection_count = tracked_individuals.detection_count + 1,
                    known_locations = COALESCE(EXCLUDED.known_locations, tracked_individuals.known_locations),
                    updated_at = CURRENT_TIMESTAMP
                RETURNING id
            """, (
                individual_data.get('person_id'),
                individual_data.get('name'),
                json.dumps(individual_data.get('aliases', [])),
                individual_data.get('threat_level', 'unknown'),
                individual_data.get('face_encoding'),
                json.dumps(individual_data.get('known_locations', [])),
                json.dumps(individual_data.get('associated_threats', [])),
                individual_data.get('notes'),
                json.dumps(individual_data.get('extra_data', {}))
            ))
            individual_id = cur.fetchone()[0]
            conn.commit()
            return individual_id
        except Exception as e:
            print(f"Error inserting tracked individual: {e}")
            conn.rollback()
            return None
        finally:
            cur.close()
            conn.close()
    
    def get_tracked_individuals(self, threat_level=None, status=None, limit=100):
        """Get tracked individuals"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            conditions = []
            params = []
            
            if threat_level:
                conditions.append("threat_level = %s")
                params.append(threat_level)
            if status:
                conditions.append("status = %s")
                params.append(status)
            
            where_clause = " AND ".join(conditions) if conditions else "1=1"
            params.append(limit)
            
            cur.execute(f"""
                SELECT id, person_id, name, aliases, threat_level, first_detected,
                       last_detected, detection_count, known_locations, associated_threats,
                       notes, status, created_at, updated_at
                FROM tracked_individuals 
                WHERE {where_clause}
                ORDER BY last_detected DESC 
                LIMIT %s
            """, params)
            return cur.fetchall()
        finally:
            cur.close()
            conn.close()
    
    def get_comprehensive_statistics(self):
        """Get comprehensive statistics across all tables"""
        conn = self.get_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        try:
            stats = {}
            
            # Threat counts (24h)
            tables = ['quantum_threats', 'wireless_threats', 'satellite_threats', 
                      'facial_recognition_events', 'abuse_events']
            for table in tables:
                cur.execute(f"SELECT COUNT(*) as count FROM {table} WHERE timestamp > NOW() - INTERVAL '24 hours'")
                stats[f'{table}_24h'] = cur.fetchone()['count']
                cur.execute(f"SELECT COUNT(*) as count FROM {table}")
                stats[f'{table}_total'] = cur.fetchone()['count']
            
            # Security events
            cur.execute("SELECT COUNT(*) as count FROM security_events WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['security_events_24h'] = cur.fetchone()['count']
            
            # Music broadcasts
            cur.execute("SELECT COUNT(*) as count FROM music_broadcasts WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['music_broadcasts_24h'] = cur.fetchone()['count']
            
            # Live transmissions
            cur.execute("SELECT COUNT(*) as count FROM live_transmission_sessions WHERE timestamp > NOW() - INTERVAL '24 hours'")
            stats['live_transmissions_24h'] = cur.fetchone()['count']
            
            # Neutralization success rate
            cur.execute("""
                SELECT 
                    COUNT(*) as total,
                    SUM(CASE WHEN success THEN 1 ELSE 0 END) as successful
                FROM neutralization_actions 
                WHERE timestamp > NOW() - INTERVAL '24 hours'
            """)
            result = cur.fetchone()
            stats['neutralization_total_24h'] = result['total']
            stats['neutralization_success_24h'] = result['successful'] or 0
            stats['neutralization_rate_24h'] = round((result['successful'] or 0) / max(result['total'], 1) * 100, 1)
            
            # Tracked individuals
            cur.execute("SELECT COUNT(*) as count FROM tracked_individuals WHERE status = 'active'")
            stats['active_tracked_individuals'] = cur.fetchone()['count']
            
            # API key usage
            cur.execute("SELECT SUM(use_count) as total FROM api_keys WHERE is_active = TRUE")
            stats['total_api_calls'] = cur.fetchone()['total'] or 0
            
            return stats
        finally:
            cur.close()
            conn.close()
