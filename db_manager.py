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
            
            # Create indexes for better query performance
            cur.execute("CREATE INDEX IF NOT EXISTS idx_quantum_timestamp ON quantum_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_wireless_timestamp ON wireless_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_satellite_timestamp ON satellite_threats(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_facial_timestamp ON facial_recognition_events(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_abuse_timestamp ON abuse_events(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_neutralization_timestamp ON neutralization_actions(timestamp)")
            cur.execute("CREATE INDEX IF NOT EXISTS idx_metrics_timestamp ON system_metrics(timestamp)")
            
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
