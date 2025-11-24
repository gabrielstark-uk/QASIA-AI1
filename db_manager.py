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
            
            # Create indexes for better query performance
            cur.execute("CREATE INDEX IF NOT EXISTS idx_quantum_timestamp ON quantum_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_wireless_timestamp ON wireless_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_satellite_timestamp ON satellite_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_facial_timestamp ON facial_recognition_events(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_abuse_timestamp ON abuse_events(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_neutralization_timestamp ON neutralization_actions(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_metrics_timestamp ON system_metrics(timestamp)")
            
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
