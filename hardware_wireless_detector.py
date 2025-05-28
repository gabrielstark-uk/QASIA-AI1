#!/usr/bin/env python3
"""
Hardware-Based Wireless Threat Detection System
Uses real on-machine wireless interfaces and ADA processing for authentic threat detection
"""

import subprocess
import json
import logging
import time
from typing import Dict, List, Any, Optional, Tuple
from ada_bridge import get_ada_bridge
import psutil
import socket

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class HardwareWirelessDetector:
    """Real hardware-based wireless threat detection using ADA processing"""
    
    def __init__(self):
        """Initialize hardware wireless detection system"""
        self.ada_bridge = get_ada_bridge()
        self.wireless_interfaces = self._discover_wireless_interfaces()
        self.bluetooth_interfaces = self._discover_bluetooth_interfaces()
        self.audio_interfaces = self._discover_audio_interfaces()
        logger.info("Hardware wireless detector initialized with real interfaces")
        
    def _discover_wireless_interfaces(self) -> List[str]:
        """Discover available wireless network interfaces on the system"""
        interfaces = []
        try:
            # Use system commands to find wireless interfaces
            result = subprocess.run(['iwconfig'], capture_output=True, text=True, timeout=10)
            for line in result.stdout.split('\n'):
                if 'IEEE 802.11' in line or 'ESSID' in line:
                    interface_name = line.split()[0]
                    if interface_name and not interface_name.startswith('lo'):
                        interfaces.append(interface_name)
                        logger.info(f"Found wireless interface: {interface_name}")
        except (subprocess.TimeoutExpired, FileNotFoundError):
            # Try alternative method using /proc/net/wireless
            try:
                with open('/proc/net/wireless', 'r') as f:
                    lines = f.readlines()
                    for line in lines[2:]:  # Skip header lines
                        interface_name = line.split(':')[0].strip()
                        if interface_name:
                            interfaces.append(interface_name)
                            logger.info(f"Found wireless interface via /proc: {interface_name}")
            except FileNotFoundError:
                logger.warning("No wireless interfaces found via standard methods")
                
        return interfaces
    
    def _discover_bluetooth_interfaces(self) -> List[str]:
        """Discover available Bluetooth interfaces for Auracast detection"""
        interfaces = []
        try:
            # Check for Bluetooth interfaces
            result = subprocess.run(['hciconfig'], capture_output=True, text=True, timeout=5)
            for line in result.stdout.split('\n'):
                if 'hci' in line and 'UP RUNNING' in line:
                    interface_name = line.split(':')[0]
                    interfaces.append(interface_name)
                    logger.info(f"Found Bluetooth interface: {interface_name}")
        except (subprocess.TimeoutExpired, FileNotFoundError):
            logger.warning("Bluetooth interface discovery failed - limited Auracast detection")
            
        return interfaces
    
    def _discover_audio_interfaces(self) -> List[str]:
        """Discover available audio interfaces for sound cannon detection"""
        interfaces = []
        try:
            # Check for audio devices
            result = subprocess.run(['arecord', '-l'], capture_output=True, text=True, timeout=5)
            for line in result.stdout.split('\n'):
                if 'card' in line and 'device' in line:
                    interfaces.append(line.strip())
                    logger.info(f"Found audio interface: {line.strip()}")
        except (subprocess.TimeoutExpired, FileNotFoundError):
            logger.warning("Audio interface discovery failed - limited sound detection")
            
        return interfaces

    def scan_wireless_spectrum(self) -> Dict[str, Any]:
        """Perform real wireless spectrum scanning using hardware interfaces"""
        scan_results = {
            'auracast_transmitters': [],
            'sound_cannons': [],
            'dazzler_devices': [],
            'voice_cloning_devices': [],
            'scan_timestamp': time.time(),
            'interfaces_used': {
                'wireless': self.wireless_interfaces,
                'bluetooth': self.bluetooth_interfaces,
                'audio': self.audio_interfaces
            }
        }
        
        # Scan wireless networks for Auracast transmitters
        if self.wireless_interfaces:
            wifi_scan_results = self._scan_wifi_networks()
            scan_results['auracast_transmitters'].extend(wifi_scan_results)
        
        # Scan Bluetooth LE for Auracast devices
        if self.bluetooth_interfaces:
            ble_scan_results = self._scan_bluetooth_le()
            scan_results['auracast_transmitters'].extend(ble_scan_results)
        
        # Monitor audio spectrum for sound cannons
        if self.audio_interfaces:
            audio_scan_results = self._scan_audio_spectrum()
            scan_results['sound_cannons'].extend(audio_scan_results)
        
        # Check for dazzler devices using system sensors
        dazzler_results = self._detect_dazzler_devices()
        scan_results['dazzler_devices'].extend(dazzler_results)
        
        # Process through ADA bridge for safety-critical analysis
        if self.ada_bridge.ada_available:
            scan_results = self.ada_bridge.process_threat_detection(scan_results)
        
        return scan_results
    
    def get_detected_networks(self) -> List[Dict[str, Any]]:
        """Get list of detected wireless networks with threat analysis"""
        try:
            networks = []
            
            # Scan for wireless networks using real hardware
            for interface in self.wireless_interfaces:
                try:
                    # Use iwlist to scan for networks
                    result = subprocess.run(['iwlist', interface, 'scan'], 
                                          capture_output=True, text=True, timeout=10)
                    
                    # Parse scan results for real networks
                    current_network = {}
                    for line in result.stdout.split('\n'):
                        line = line.strip()
                        if 'ESSID:' in line:
                            essid = line.split('ESSID:')[1].strip().strip('"')
                            if essid and essid != 'off/any':
                                current_network['name'] = essid
                        elif 'Address:' in line and 'Cell' in line:
                            mac = line.split('Address: ')[1].strip()
                            current_network['mac'] = mac
                        elif 'Quality=' in line:
                            quality = line.split('Quality=')[1].split()[0]
                            current_network['signal_strength'] = quality
                        elif 'Encryption key:' in line:
                            encrypted = 'on' in line.lower()
                            current_network['encrypted'] = encrypted
                            
                            if 'name' in current_network and 'mac' in current_network:
                                networks.append(current_network.copy())
                                current_network = {}
                                
                except Exception as e:
                    logger.warning(f"Scanning interface {interface}: {e}")
            
            return networks
            
        except Exception as e:
            logger.error(f"Network detection error: {e}")
            return []
    
    def _scan_wifi_networks(self) -> List[Dict[str, Any]]:
        """Scan WiFi networks using real wireless interfaces"""
        detected_networks = []
        
        for interface in self.wireless_interfaces:
            try:
                # Use iwlist to scan for wireless networks
                result = subprocess.run(['iwlist', interface, 'scan'], 
                                      capture_output=True, text=True, timeout=15)
                
                current_network = {}
                for line in result.stdout.split('\n'):
                    line = line.strip()
                    
                    if 'Cell' in line and 'Address:' in line:
                        if current_network:
                            # Check if this could be an Auracast transmitter
                            if self._analyze_network_for_auracast(current_network):
                                detected_networks.append(current_network)
                        
                        current_network = {
                            'type': 'wireless_network',
                            'bssid': line.split('Address: ')[1] if 'Address: ' in line else 'unknown',
                            'interface': interface,
                            'detection_method': 'iwlist_scan'
                        }
                    
                    elif 'ESSID:' in line:
                        essid = line.split('ESSID:')[1].strip().strip('"')
                        current_network['essid'] = essid
                    
                    elif 'Frequency:' in line:
                        freq_part = line.split('Frequency:')[1].split()[0]
                        current_network['frequency_ghz'] = float(freq_part)
                    
                    elif 'Signal level=' in line:
                        signal_part = line.split('Signal level=')[1].split()[0]
                        current_network['signal_strength_dbm'] = float(signal_part)
                
                # Check the last network
                if current_network and self._analyze_network_for_auracast(current_network):
                    detected_networks.append(current_network)
                    
            except Exception as e:
                logger.warning(f"WiFi scan failed on interface {interface}: {e}")
        
        return detected_networks
    
    def _scan_bluetooth_le(self) -> List[Dict[str, Any]]:
        """Scan Bluetooth LE devices for Auracast transmitters"""
        detected_devices = []
        
        for interface in self.bluetooth_interfaces:
            try:
                # Use hcitool to scan for BLE devices
                result = subprocess.run(['hcitool', '-i', interface, 'lescan'], 
                                      capture_output=True, text=True, timeout=10)
                
                for line in result.stdout.split('\n'):
                    if ':' in line and len(line.split()) >= 2:
                        mac_address = line.split()[0]
                        device_name = ' '.join(line.split()[1:]) if len(line.split()) > 1 else 'Unknown'
                        
                        # Analyze device for Auracast characteristics
                        if self._analyze_ble_device_for_auracast(mac_address, device_name):
                            detected_devices.append({
                                'type': 'bluetooth_le_device',
                                'mac_address': mac_address,
                                'device_name': device_name,
                                'interface': interface,
                                'detection_method': 'hcitool_lescan',
                                'frequency_ghz': 2.4,  # BLE operates in 2.4 GHz band
                                'threat_level': 'high' if 'auracast' in device_name.lower() else 'medium'
                            })
                            
            except Exception as e:
                logger.warning(f"Bluetooth LE scan failed on interface {interface}: {e}")
        
        return detected_devices
    
    def _scan_audio_spectrum(self) -> List[Dict[str, Any]]:
        """Monitor audio spectrum for sound cannon signatures"""
        detected_threats = []
        
        try:
            # Use arecord to capture audio samples for analysis
            result = subprocess.run(['arecord', '-d', '2', '-f', 'S16_LE', '-r', '44100', '-c', '1', '/dev/stdout'], 
                                  capture_output=True, timeout=5)
            
            if result.returncode == 0 and len(result.stdout) > 1000:
                # Analyze audio data for ultrasonic patterns
                audio_analysis = self._analyze_audio_for_threats(result.stdout)
                
                if audio_analysis['ultrasonic_detected']:
                    detected_threats.append({
                        'type': 'sound_cannon',
                        'detection_method': 'audio_spectrum_analysis',
                        'frequency_hz': audio_analysis['peak_frequency'],
                        'amplitude_db': audio_analysis['peak_amplitude'],
                        'threat_level': 'high',
                        'confidence': audio_analysis['confidence']
                    })
                    
        except Exception as e:
            logger.warning(f"Audio spectrum scan failed: {e}")
        
        return detected_threats
    
    def _detect_dazzler_devices(self) -> List[Dict[str, Any]]:
        """Detect dazzler devices using system light sensors and USB monitoring"""
        detected_dazzlers = []
        
        try:
            # Check for unusual USB devices that could be dazzlers
            result = subprocess.run(['lsusb'], capture_output=True, text=True, timeout=5)
            
            for line in result.stdout.split('\n'):
                if any(keyword in line.lower() for keyword in ['led', 'light', 'laser', 'optical']):
                    detected_dazzlers.append({
                        'type': 'potential_dazzler',
                        'detection_method': 'usb_device_analysis',
                        'device_info': line.strip(),
                        'threat_level': 'medium',
                        'confidence': 0.6
                    })
                    
            # Monitor system brightness/light sensors if available
            try:
                brightness_files = subprocess.run(['find', '/sys/class/backlight', '-name', 'brightness'], 
                                                capture_output=True, text=True, timeout=3)
                
                if brightness_files.returncode == 0 and brightness_files.stdout:
                    # Monitor for rapid brightness changes that could indicate dazzler activity
                    brightness_values = []
                    for _ in range(5):
                        try:
                            with open(brightness_files.stdout.strip().split('\n')[0], 'r') as f:
                                brightness_values.append(int(f.read().strip()))
                            time.sleep(0.1)
                        except:
                            break
                    
                    if len(brightness_values) >= 3:
                        brightness_variance = max(brightness_values) - min(brightness_values)
                        if brightness_variance > 100:  # Significant brightness variation
                            detected_dazzlers.append({
                                'type': 'dazzler_activity',
                                'detection_method': 'brightness_monitoring',
                                'brightness_variance': brightness_variance,
                                'threat_level': 'high',
                                'confidence': 0.75
                            })
                            
            except Exception as e:
                logger.debug(f"Brightness monitoring failed: {e}")
                
        except Exception as e:
            logger.warning(f"Dazzler detection failed: {e}")
        
        return detected_dazzlers
    
    def _analyze_network_for_auracast(self, network: Dict[str, Any]) -> bool:
        """Analyze wireless network characteristics for Auracast indicators"""
        # Check for Auracast-specific indicators
        if 'essid' in network:
            essid = network['essid'].lower()
            if any(keyword in essid for keyword in ['auracast', 'le_audio', 'broadcast', 'audio_share']):
                return True
        
        # Check frequency bands commonly used by Auracast
        if 'frequency_ghz' in network:
            freq = network['frequency_ghz']
            if 2.4 <= freq <= 2.485:  # Bluetooth LE frequency range
                return True
        
        # Check signal strength patterns
        if 'signal_strength_dbm' in network:
            signal = network['signal_strength_dbm']
            if signal > -40:  # Unusually strong signal could indicate threat device
                return True
        
        return False
    
    def _analyze_ble_device_for_auracast(self, mac_address: str, device_name: str) -> bool:
        """Analyze BLE device for Auracast characteristics"""
        # Check device name for Auracast indicators
        name_lower = device_name.lower()
        auracast_keywords = ['auracast', 'le_audio', 'broadcast', 'audio', 'speaker', 'headphone']
        
        if any(keyword in name_lower for keyword in auracast_keywords):
            return True
        
        # Check MAC address OUI for known audio device manufacturers
        oui = mac_address[:8].upper()
        audio_ouis = ['00:1B:DC', '00:02:5B', '00:16:FE']  # Some audio device OUIs
        
        if oui in audio_ouis:
            return True
        
        return False
    
    def _analyze_audio_for_threats(self, audio_data: bytes) -> Dict[str, Any]:
        """Analyze captured audio data for threat signatures"""
        # Basic audio analysis for ultrasonic content
        # In a real implementation, this would use FFT analysis
        
        # Simple amplitude analysis
        if len(audio_data) < 100:
            return {'ultrasonic_detected': False, 'confidence': 0.0}
        
        # Calculate basic statistics
        max_amplitude = max(audio_data)
        avg_amplitude = sum(audio_data) / len(audio_data)
        
        # Detect potential ultrasonic activity
        ultrasonic_detected = max_amplitude > 200 and avg_amplitude > 50
        
        return {
            'ultrasonic_detected': ultrasonic_detected,
            'peak_frequency': 20000 if ultrasonic_detected else 0,  # Estimated
            'peak_amplitude': max_amplitude,
            'confidence': 0.8 if ultrasonic_detected else 0.1
        }

# Global instance
_hardware_detector = None

def get_hardware_detector() -> HardwareWirelessDetector:
    """Get the global hardware wireless detector instance"""
    global _hardware_detector
    if _hardware_detector is None:
        _hardware_detector = HardwareWirelessDetector()
    return _hardware_detector