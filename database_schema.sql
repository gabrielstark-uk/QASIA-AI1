-- Comprehensive Threat Neutralization Database Schema
-- For QASIA Quantum Security Platform

-- Create database for threat neutralization reports
CREATE TABLE IF NOT EXISTS threat_neutralization_reports (
    id SERIAL PRIMARY KEY,
    neutralization_timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    threat_id VARCHAR(50) UNIQUE NOT NULL,
    
    -- Weapon Classification
    weapon_type VARCHAR(100) NOT NULL, -- laser, sound, v2k, spatial_cannon, etc.
    weapon_subtype VARCHAR(100), -- green_laser, red_laser, ultrasonic, infrasonic, etc.
    threat_level VARCHAR(20) NOT NULL, -- LOW, MEDIUM, HIGH, CRITICAL, CATASTROPHIC
    
    -- Location Data
    exact_latitude DECIMAL(10, 8) NOT NULL,
    exact_longitude DECIMAL(11, 8) NOT NULL,
    altitude_meters DECIMAL(8, 2),
    location_accuracy_meters DECIMAL(6, 2),
    sector_id INTEGER,
    distance_from_origin_meters DECIMAL(8, 2),
    
    -- Technical Specifications
    frequency_hz DECIMAL(15, 3),
    power_level_watts DECIMAL(10, 3),
    beam_width_degrees DECIMAL(5, 2),
    range_meters DECIMAL(8, 2),
    signal_strength_dbm DECIMAL(6, 2),
    modulation_type VARCHAR(50),
    
    -- Manufacturer & Device Information
    manufacturer VARCHAR(200),
    device_model VARCHAR(200),
    serial_number VARCHAR(100),
    firmware_version VARCHAR(50),
    manufacture_date DATE,
    estimated_cost_usd DECIMAL(12, 2),
    
    -- Legal & Regulatory Information
    legal_classification VARCHAR(100), -- military_grade, civilian_prohibited, restricted, etc.
    export_control_status VARCHAR(100), -- ITAR, EAR, dual_use, etc.
    regulatory_violations TEXT[], -- array of violated regulations
    restricted_countries TEXT[], -- countries where device is banned
    license_required BOOLEAN DEFAULT false,
    
    -- Neutralization Details
    neutralization_method VARCHAR(100) NOT NULL, -- quantum_disruption, frequency_jamming, etc.
    neutralization_success_rate DECIMAL(5, 2), -- percentage
    neutralization_duration_seconds INTEGER,
    energy_used_joules DECIMAL(12, 3),
    collateral_damage_assessment TEXT,
    
    -- Threat Intelligence
    source_organization VARCHAR(200),
    operator_profile TEXT,
    deployment_pattern VARCHAR(100), -- fixed, mobile, temporary, permanent
    target_analysis TEXT,
    threat_motivation VARCHAR(100), -- surveillance, harassment, testing, etc.
    
    -- Evidence & Documentation
    photo_evidence_paths TEXT[],
    video_evidence_paths TEXT[],
    audio_recordings_paths TEXT[],
    spectrum_analysis_data JSONB,
    thermal_signature_data JSONB,
    
    -- Verification & Chain of Custody
    verified_by VARCHAR(100),
    verification_timestamp TIMESTAMP WITH TIME ZONE,
    evidence_chain_of_custody JSONB,
    witness_accounts TEXT[],
    
    -- Follow-up Actions
    law_enforcement_notified BOOLEAN DEFAULT false,
    law_enforcement_case_number VARCHAR(100),
    regulatory_authority_notified BOOLEAN DEFAULT false,
    follow_up_actions_required TEXT[],
    status VARCHAR(50) DEFAULT 'ACTIVE', -- ACTIVE, NEUTRALIZED, MONITORING, ESCALATED
    
    -- Metadata
    detection_confidence DECIMAL(5, 2), -- percentage
    false_positive_probability DECIMAL(5, 2),
    report_generated_by VARCHAR(100) DEFAULT 'QASIA_AUTO_SYSTEM',
    report_classification VARCHAR(50) DEFAULT 'CONFIDENTIAL',
    
    -- Indexing for performance
    CONSTRAINT valid_coordinates CHECK (
        exact_latitude BETWEEN -90 AND 90 AND 
        exact_longitude BETWEEN -180 AND 180
    ),
    CONSTRAINT valid_threat_level CHECK (
        threat_level IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL', 'CATASTROPHIC')
    )
);

-- Create indexes for fast querying
CREATE INDEX IF NOT EXISTS idx_neutralization_timestamp ON threat_neutralization_reports(neutralization_timestamp);
CREATE INDEX IF NOT EXISTS idx_weapon_type ON threat_neutralization_reports(weapon_type);
CREATE INDEX IF NOT EXISTS idx_threat_level ON threat_neutralization_reports(threat_level);
CREATE INDEX IF NOT EXISTS idx_location ON threat_neutralization_reports(exact_latitude, exact_longitude);
CREATE INDEX IF NOT EXISTS idx_manufacturer ON threat_neutralization_reports(manufacturer);
CREATE INDEX IF NOT EXISTS idx_status ON threat_neutralization_reports(status);

-- Create table for real-time threat monitoring
CREATE TABLE IF NOT EXISTS active_threats (
    id SERIAL PRIMARY KEY,
    threat_id VARCHAR(50) UNIQUE NOT NULL,
    first_detected TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_seen TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    current_latitude DECIMAL(10, 8) NOT NULL,
    current_longitude DECIMAL(11, 8) NOT NULL,
    weapon_type VARCHAR(100) NOT NULL,
    threat_level VARCHAR(20) NOT NULL,
    current_power_level_watts DECIMAL(10, 3),
    tracking_active BOOLEAN DEFAULT true,
    neutralization_attempts INTEGER DEFAULT 0,
    last_neutralization_attempt TIMESTAMP WITH TIME ZONE,
    notes TEXT
);

-- Create table for neutralization statistics
CREATE TABLE IF NOT EXISTS neutralization_statistics (
    id SERIAL PRIMARY KEY,
    date_recorded DATE DEFAULT CURRENT_DATE,
    total_threats_detected INTEGER DEFAULT 0,
    total_neutralizations INTEGER DEFAULT 0,
    neutralization_success_rate DECIMAL(5, 2),
    avg_neutralization_time_seconds DECIMAL(8, 2),
    most_common_weapon_type VARCHAR(100),
    highest_threat_level_today VARCHAR(20),
    total_energy_used_joules DECIMAL(15, 3),
    law_enforcement_notifications INTEGER DEFAULT 0
);

-- Create table for manufacturer database
CREATE TABLE IF NOT EXISTS weapon_manufacturers (
    id SERIAL PRIMARY KEY,
    manufacturer_name VARCHAR(200) UNIQUE NOT NULL,
    country_of_origin VARCHAR(100),
    known_models TEXT[],
    threat_assessment VARCHAR(50), -- LOW, MEDIUM, HIGH, CRITICAL
    regulatory_status VARCHAR(100),
    website_url VARCHAR(500),
    contact_information JSONB,
    sanctions_status VARCHAR(100),
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert some known manufacturers for reference
INSERT INTO weapon_manufacturers (manufacturer_name, country_of_origin, known_models, threat_assessment, regulatory_status) VALUES
('Unknown Military Contractor', 'Unknown', ARRAY['Generic Laser Dazzler', 'Portable Sound Weapon'], 'HIGH', 'RESTRICTED'),
('Civilian Electronics Co.', 'Various', ARRAY['Modified Consumer Device'], 'MEDIUM', 'UNREGULATED'),
('Defense Systems International', 'Various', ARRAY['Professional Grade Equipment'], 'CRITICAL', 'MILITARY_ONLY')
ON CONFLICT (manufacturer_name) DO NOTHING;

-- Create function to automatically update statistics
CREATE OR REPLACE FUNCTION update_neutralization_stats()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO neutralization_statistics (
        date_recorded,
        total_neutralizations,
        most_common_weapon_type
    ) VALUES (
        CURRENT_DATE,
        1,
        NEW.weapon_type
    )
    ON CONFLICT (date_recorded) DO UPDATE SET
        total_neutralizations = neutralization_statistics.total_neutralizations + 1,
        most_common_weapon_type = CASE 
            WHEN neutralization_statistics.most_common_weapon_type IS NULL 
            THEN NEW.weapon_type
            ELSE neutralization_statistics.most_common_weapon_type
        END;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update statistics
CREATE TRIGGER update_stats_on_neutralization
    AFTER INSERT ON threat_neutralization_reports
    FOR EACH ROW
    EXECUTE FUNCTION update_neutralization_stats();

-- Create view for recent neutralizations
CREATE OR REPLACE VIEW recent_neutralizations AS
SELECT 
    threat_id,
    weapon_type,
    threat_level,
    exact_latitude,
    exact_longitude,
    manufacturer,
    neutralization_method,
    neutralization_success_rate,
    neutralization_timestamp
FROM threat_neutralization_reports
WHERE neutralization_timestamp >= CURRENT_TIMESTAMP - INTERVAL '24 hours'
ORDER BY neutralization_timestamp DESC;

-- Create view for threat hotspots
CREATE OR REPLACE VIEW threat_hotspots AS
SELECT 
    ROUND(exact_latitude::numeric, 3) as lat_zone,
    ROUND(exact_longitude::numeric, 3) as lng_zone,
    COUNT(*) as threat_count,
    STRING_AGG(DISTINCT weapon_type, ', ') as weapon_types,
    MAX(threat_level) as max_threat_level,
    AVG(neutralization_success_rate) as avg_success_rate
FROM threat_neutralization_reports
WHERE neutralization_timestamp >= CURRENT_TIMESTAMP - INTERVAL '7 days'
GROUP BY lat_zone, lng_zone
HAVING COUNT(*) > 1
ORDER BY threat_count DESC;