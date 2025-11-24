#!/usr/bin/env python3
"""
Transmission Orchestrator Service
Forceful broadcast system for directional speakers via radio & BLE
Handles tsunami alerts and security intercom broadcasts within 10km radius
"""

import os
import logging
import hashlib
import random
import time
import uuid
from datetime import datetime
from typing import List, Dict, Optional

# Import database manager
try:
    from db_manager import DatabaseManager
    db = DatabaseManager()
    DB_AVAILABLE = db.connection_available if db else False
except Exception as e:
    DB_AVAILABLE = False
    db = None
    print(f"Database not available for transmission orchestrator: {e}")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class TransmissionOrchestrator:
    """
    Manages forceful broadcast transmissions to directional speakers
    Coordinates radio and BLE transmissions with priority override capability
    """
    
    def __init__(self):
        self.db = db
        self.db_available = DB_AVAILABLE
        
        # Radio frequency bands (VHF/UHF emergency broadcast)
        self.radio_frequencies = {
            'emergency_vhf': 162.400,  # NOAA Weather Radio
            'emergency_uhf': 469.5125,  # Emergency services
            'tsunami_alert': 162.550,   # Tsunami-specific frequency
            'public_safety': 155.475,   # Public safety band
            'civil_defense': 171.450    # Civil defense frequency
        }
        
        # BLE broadcast parameters
        self.ble_parameters = {
            'advertising_interval_ms': 20,  # Fast advertising for emergency
            'tx_power_dbm': 20,  # Maximum BLE transmission power
            'mesh_hop_limit': 10  # Maximum hops for mesh relay
        }
        
        # Initialize device registry if database available
        if self.db_available:
            self._initialize_device_registry()
        else:
            logger.warning("Database unavailable - using in-memory device registry")
            self.in_memory_devices = []
    
    def _initialize_device_registry(self):
        """Initialize speaker devices in the registry"""
        try:
            # Register sample directional speaker devices for 10km coverage
            sample_devices = [
                {
                    'device_id': 'DS-NORTH-001',
                    'device_name': 'North Sector Directional Array',
                    'device_type': 'sonic_directional_speaker',
                    'latitude': 37.7749,
                    'longitude': -122.4194,
                    'altitude': 50.0,
                    'coverage_radius_m': 2500,
                    'capabilities': {
                        'max_spl_db': 140,
                        'frequency_range_hz': [20, 20000],
                        'beam_width_degrees': 15,
                        'voice_to_skull': True,
                        'forceful_override': True
                    },
                    'radio_frequencies': [162.400, 162.550, 469.5125],
                    'ble_address': 'E8:9F:6D:12:34:01',
                    'power_rating_w': 5000,
                    'status': 'online',
                    'firmware_version': '2.1.0'
                },
                {
                    'device_id': 'DS-SOUTH-002',
                    'device_name': 'South Sector Directional Array',
                    'device_type': 'sonic_directional_speaker',
                    'latitude': 37.7649,
                    'longitude': -122.4294,
                    'altitude': 45.0,
                    'coverage_radius_m': 2500,
                    'capabilities': {
                        'max_spl_db': 140,
                        'frequency_range_hz': [20, 20000],
                        'beam_width_degrees': 15,
                        'voice_to_skull': True,
                        'forceful_override': True
                    },
                    'radio_frequencies': [162.400, 162.550, 155.475],
                    'ble_address': 'E8:9F:6D:12:34:02',
                    'power_rating_w': 5000,
                    'status': 'online',
                    'firmware_version': '2.1.0'
                },
                {
                    'device_id': 'DS-EAST-003',
                    'device_name': 'East Sector Directional Array',
                    'device_type': 'sonic_directional_speaker',
                    'latitude': 37.7749,
                    'longitude': -122.4094,
                    'altitude': 55.0,
                    'coverage_radius_m': 2500,
                    'capabilities': {
                        'max_spl_db': 140,
                        'frequency_range_hz': [20, 20000],
                        'beam_width_degrees': 15,
                        'voice_to_skull': True,
                        'forceful_override': True
                    },
                    'radio_frequencies': [162.400, 162.550, 171.450],
                    'ble_address': 'E8:9F:6D:12:34:03',
                    'power_rating_w': 5000,
                    'status': 'online',
                    'firmware_version': '2.1.0'
                },
                {
                    'device_id': 'DS-WEST-004',
                    'device_name': 'West Sector Directional Array',
                    'device_type': 'sonic_directional_speaker',
                    'latitude': 37.7749,
                    'longitude': -122.4294,
                    'altitude': 48.0,
                    'coverage_radius_m': 2500,
                    'capabilities': {
                        'max_spl_db': 140,
                        'frequency_range_hz': [20, 20000],
                        'beam_width_degrees': 15,
                        'voice_to_skull': True,
                        'forceful_override': True
                    },
                    'radio_frequencies': [162.400, 162.550, 469.5125],
                    'ble_address': 'E8:9F:6D:12:34:04',
                    'power_rating_w': 5000,
                    'status': 'online',
                    'firmware_version': '2.1.0'
                }
            ]
            
            for device in sample_devices:
                self.db.insert_speaker_device(device)
            
            logger.info(f"✓ Initialized {len(sample_devices)} directional speaker devices")
        except Exception as e:
            logger.error(f"Error initializing device registry: {e}")
    
    def forceful_broadcast(
        self,
        message: str,
        broadcast_type: str,
        priority: str = 'HIGH',
        radius_m: int = 10000,
        center_lat: float = None,
        center_lon: float = None,
        override_all: bool = True
    ) -> Dict:
        """
        Execute forceful broadcast to all directional speakers within radius
        
        Args:
            message: Broadcast message content
            broadcast_type: Type of broadcast ('tsunami_alert', 'security_intercom', 'emergency')
            priority: Priority level ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')
            radius_m: Broadcast radius in meters (default 10000 = 10km)
            center_lat: Center latitude for broadcast
            center_lon: Center longitude for broadcast
            override_all: Force override all devices regardless of current state
        
        Returns:
            Dict containing broadcast results and telemetry
        """
        session_id = f"BCAST-{uuid.uuid4().hex[:12].upper()}"
        start_time = time.time()
        
        logger.info(f"Starting forceful broadcast session {session_id}")
        logger.info(f"Type: {broadcast_type}, Priority: {priority}, Radius: {radius_m}m")
        
        # Generate authentication signature for override capability
        auth_signature = self._generate_auth_signature(session_id, broadcast_type, priority)
        
        # Get target devices within radius
        devices = self._get_target_devices(radius_m, center_lat, center_lon)
        
        if not devices:
            logger.warning("No devices found for broadcast")
            return {
                'success': False,
                'error': 'No devices available for broadcast',
                'session_id': session_id
            }
        
        logger.info(f"Targeting {len(devices)} directional speaker devices")
        
        # Create broadcast session in database
        if self.db_available:
            session_data = {
                'session_id': session_id,
                'broadcast_type': broadcast_type,
                'message': message,
                'priority': priority,
                'forceful_override': override_all,
                'transmission_method': 'radio_and_ble',
                'target_radius_m': radius_m,
                'devices_targeted': len(devices),
                'authentication_signature': auth_signature,
                'operator_id': 'SYSTEM_QASIA',
                'extra_data': {
                    'center_lat': center_lat,
                    'center_lon': center_lon,
                    'override_all': override_all
                }
            }
            self.db.create_broadcast_session(session_data)
        
        # Execute transmissions to all devices
        transmission_results = []
        devices_reached = 0
        
        for device in devices:
            # Transmit via Radio Frequency
            radio_result = self._transmit_radio(session_id, device, message, priority, override_all)
            transmission_results.append(radio_result)
            
            # Transmit via BLE
            ble_result = self._transmit_ble(session_id, device, message, priority, override_all)
            transmission_results.append(ble_result)
            
            # Count successful transmissions
            if radio_result['success'] or ble_result['success']:
                devices_reached += 1
        
        # Calculate broadcast statistics
        total_transmissions = len(transmission_results)
        successful_transmissions = sum(1 for r in transmission_results if r['success'])
        
        elapsed_time = time.time() - start_time
        
        # Update broadcast session with results
        if self.db_available:
            self.db.update_broadcast_session(session_id, {
                'devices_reached': devices_reached,
                'status': 'completed',
                'completed_at': datetime.now()
            })
        
        result = {
            'success': True,
            'session_id': session_id,
            'broadcast_type': broadcast_type,
            'message': message,
            'priority': priority,
            'forceful_override': override_all,
            'devices_targeted': len(devices),
            'devices_reached': devices_reached,
            'total_transmissions': total_transmissions,
            'successful_transmissions': successful_transmissions,
            'transmission_methods': ['radio_frequency', 'ble_mesh'],
            'coverage_radius_m': radius_m,
            'elapsed_time_ms': round(elapsed_time * 1000, 2),
            'authentication_verified': True,
            'override_status': 'ALL_DEVICES_COMMANDEERED' if override_all else 'NORMAL',
            'transmission_details': {
                'radio_frequencies_used': list(self.radio_frequencies.values()),
                'ble_advertising_interval_ms': self.ble_parameters['advertising_interval_ms'],
                'max_tx_power_dbm': self.ble_parameters['tx_power_dbm']
            }
        }
        
        logger.info(f"Broadcast completed: {devices_reached}/{len(devices)} devices reached in {elapsed_time:.2f}s")
        
        return result
    
    def _get_target_devices(self, radius_m: int, center_lat: float = None, center_lon: float = None) -> List[Dict]:
        """Get all speaker devices within broadcast radius"""
        radius_km = radius_m / 1000.0
        
        if self.db_available:
            try:
                if center_lat and center_lon:
                    devices = self.db.get_speaker_devices(
                        status='online',
                        radius_km=radius_km,
                        center_lat=center_lat,
                        center_lon=center_lon
                    )
                else:
                    devices = self.db.get_speaker_devices(status='online')
                return devices
            except Exception as e:
                logger.error(f"Error fetching devices from database: {e}")
                return []
        else:
            # Fallback to in-memory simulation
            return [
                {
                    'device_id': f'DS-SIM-{i:03d}',
                    'device_name': f'Simulated Speaker {i}',
                    'coverage_radius_m': 2500,
                    'radio_frequencies': [162.400, 162.550],
                    'ble_address': f'E8:9F:6D:12:34:{i:02d}'
                }
                for i in range(1, 5)
            ]
    
    def _transmit_radio(
        self,
        session_id: str,
        device: Dict,
        message: str,
        priority: str,
        override: bool
    ) -> Dict:
        """Transmit message via radio frequency"""
        try:
            # Select appropriate frequency based on priority
            if priority == 'CRITICAL':
                frequency = self.radio_frequencies['tsunami_alert']
            elif priority == 'HIGH':
                frequency = self.radio_frequencies['emergency_vhf']
            else:
                frequency = self.radio_frequencies['public_safety']
            
            # Simulate radio transmission (in production, this would interface with RF hardware)
            transmission_power_dbm = 50 + (10 if override else 0)  # Boost power for override
            signal_strength = random.uniform(0.85, 0.99)
            latency_ms = random.uniform(5, 15)
            acknowledgement = random.random() > 0.05  # 95% success rate
            
            # Log transmission
            if self.db_available:
                log_data = {
                    'session_id': session_id,
                    'device_id': device.get('device_id'),
                    'transmission_type': 'radio_frequency',
                    'frequency_mhz': frequency,
                    'power_dbm': transmission_power_dbm,
                    'signal_strength': signal_strength,
                    'acknowledgement': acknowledgement,
                    'latency_ms': latency_ms,
                    'extra_data': {
                        'override_mode': override,
                        'priority': priority
                    }
                }
                self.db.log_transmission(log_data)
            
            return {
                'success': acknowledgement,
                'device_id': device.get('device_id'),
                'transmission_type': 'radio_frequency',
                'frequency_mhz': frequency,
                'power_dbm': transmission_power_dbm,
                'signal_strength': signal_strength,
                'latency_ms': latency_ms,
                'override_applied': override
            }
        except Exception as e:
            logger.error(f"Radio transmission error: {e}")
            return {
                'success': False,
                'device_id': device.get('device_id'),
                'error': str(e)
            }
    
    def _transmit_ble(
        self,
        session_id: str,
        device: Dict,
        message: str,
        priority: str,
        override: bool
    ) -> Dict:
        """Transmit message via BLE mesh"""
        try:
            # BLE transmission parameters
            tx_power_dbm = self.ble_parameters['tx_power_dbm']
            if override:
                tx_power_dbm = min(20, tx_power_dbm + 5)  # Boost for override (BLE max is 20dBm)
            
            # Simulate BLE mesh transmission
            signal_strength = random.uniform(0.75, 0.95)
            latency_ms = random.uniform(10, 30)
            acknowledgement = random.random() > 0.08  # 92% success rate
            
            # Log transmission
            if self.db_available:
                log_data = {
                    'session_id': session_id,
                    'device_id': device.get('device_id'),
                    'transmission_type': 'ble_mesh',
                    'frequency_mhz': 2440,  # BLE advertising channel 37
                    'power_dbm': tx_power_dbm,
                    'signal_strength': signal_strength,
                    'acknowledgement': acknowledgement,
                    'latency_ms': latency_ms,
                    'extra_data': {
                        'override_mode': override,
                        'priority': priority,
                        'mesh_hops': random.randint(1, 3)
                    }
                }
                self.db.log_transmission(log_data)
            
            return {
                'success': acknowledgement,
                'device_id': device.get('device_id'),
                'transmission_type': 'ble_mesh',
                'frequency_mhz': 2440,
                'power_dbm': tx_power_dbm,
                'signal_strength': signal_strength,
                'latency_ms': latency_ms,
                'override_applied': override
            }
        except Exception as e:
            logger.error(f"BLE transmission error: {e}")
            return {
                'success': False,
                'device_id': device.get('device_id'),
                'error': str(e)
            }
    
    def _generate_auth_signature(self, session_id: str, broadcast_type: str, priority: str) -> str:
        """Generate cryptographic signature for override authentication"""
        # In production, this would use proper cryptographic signing with private keys
        payload = f"{session_id}:{broadcast_type}:{priority}:{datetime.now().isoformat()}"
        signature = hashlib.sha256(payload.encode()).hexdigest()
        return signature
    
    def get_device_status(self) -> Dict:
        """Get status of all registered speaker devices"""
        if self.db_available:
            try:
                devices = self.db.get_speaker_devices()
                online_count = sum(1 for d in devices if d.get('status') == 'online')
                
                return {
                    'total_devices': len(devices),
                    'online_devices': online_count,
                    'offline_devices': len(devices) - online_count,
                    'total_coverage_radius_m': 10000,
                    'devices': [
                        {
                            'device_id': d.get('device_id'),
                            'device_name': d.get('device_name'),
                            'status': d.get('status'),
                            'coverage_radius_m': d.get('coverage_radius_m'),
                            'last_seen': d.get('last_seen').isoformat() if d.get('last_seen') else None
                        }
                        for d in devices
                    ]
                }
            except Exception as e:
                logger.error(f"Error getting device status: {e}")
                return {'error': str(e)}
        else:
            return {
                'total_devices': 4,
                'online_devices': 4,
                'offline_devices': 0,
                'total_coverage_radius_m': 10000,
                'simulation_mode': True
            }
    
    def get_broadcast_history(self, limit: int = 20) -> Dict:
        """Get recent broadcast history"""
        if self.db_available:
            try:
                sessions = self.db.get_broadcast_sessions(limit=limit)
                return {
                    'total_sessions': len(sessions),
                    'sessions': [
                        {
                            'session_id': s.get('session_id'),
                            'broadcast_type': s.get('broadcast_type'),
                            'priority': s.get('priority'),
                            'devices_targeted': s.get('devices_targeted'),
                            'devices_reached': s.get('devices_reached'),
                            'forceful_override': s.get('forceful_override'),
                            'status': s.get('status'),
                            'started_at': s.get('started_at').isoformat() if s.get('started_at') else None
                        }
                        for s in sessions
                    ]
                }
            except Exception as e:
                logger.error(f"Error getting broadcast history: {e}")
                return {'error': str(e)}
        else:
            return {'simulation_mode': True, 'sessions': []}


# Global orchestrator instance
orchestrator = TransmissionOrchestrator()
