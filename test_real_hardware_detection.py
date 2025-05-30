#!/usr/bin/env python3
"""
Real Hardware Wireless Detection Test
Demonstrates the system detecting actual hardware components and network activity
"""

import json
import time
from hardware_wireless_scanner import HardwareWirelessScanner

def main():
    print("=== REAL HARDWARE WIRELESS DETECTION SYSTEM ===")
    print("Scanning your actual system components and network activity...\n")
    
    scanner = HardwareWirelessScanner()
    
    # Perform real system scan
    print("🔍 Performing comprehensive hardware scan...")
    start_time = time.time()
    results = scanner.perform_comprehensive_scan()
    scan_duration = time.time() - start_time
    
    print(f"✅ Scan completed in {scan_duration:.2f} seconds\n")
    
    # Display real network interfaces
    print("📡 REAL NETWORK INTERFACES DETECTED:")
    interfaces = results.get('network_interfaces', [])
    for interface in interfaces:
        print(f"  • Interface: {interface.get('name', 'Unknown')}")
        print(f"    MAC Address: {interface.get('mac_address', 'Unknown')}")
        print(f"    Status: {'UP' if interface.get('is_up', False) else 'DOWN'}")
        
        # Show real traffic data
        stats = interface.get('stats', {})
        bytes_sent = stats.get('bytes_sent', 0)
        bytes_recv = stats.get('bytes_recv', 0)
        print(f"    Data Sent: {bytes_sent:,} bytes ({bytes_sent/1024/1024:.1f} MB)")
        print(f"    Data Received: {bytes_recv:,} bytes ({bytes_recv/1024/1024:.1f} MB)")
        
        # Show IP addresses
        addresses = interface.get('addresses', [])
        for addr in addresses:
            if addr.get('type') == 'IPv4':
                print(f"    IPv4: {addr.get('address', 'Unknown')}")
        print()
    
    # Display active network connections
    print("🌐 ACTIVE NETWORK CONNECTIONS:")
    connections = results.get('active_connections', [])
    for conn in connections[:10]:  # Show first 10 connections
        local = conn.get('local_address', 'Unknown')
        remote = conn.get('remote_address', 'None')
        status = conn.get('status', 'Unknown')
        print(f"  • {local} ↔ {remote} ({status})")
    
    if len(connections) > 10:
        print(f"  ... and {len(connections) - 10} more connections")
    print()
    
    # Display system resource usage
    print("💻 SYSTEM RESOURCE ANALYSIS:")
    rf_devices = results.get('rf_devices', [])
    for device in rf_devices:
        if device.get('type') == 'SystemMetrics':
            cpu_usage = device.get('cpu_usage', 0)
            memory_usage = device.get('memory_usage', 0)
            print(f"  • CPU Usage: {cpu_usage:.1f}%")
            print(f"  • Memory Usage: {memory_usage:.1f}%")
            print(f"  • Available Memory: {device.get('available_memory', 0)/1024/1024/1024:.1f} GB")
            print(f"  • Network Interfaces: {device.get('network_interfaces', 0)}")
    print()
    
    # Display detected security threats
    threats = results.get('threats_detected', [])
    print(f"⚠️  SECURITY THREATS IDENTIFIED: {len(threats)}")
    
    if threats:
        for threat in threats:
            threat_type = threat.get('type', 'Unknown')
            confidence = threat.get('confidence', 0)
            threat_level = threat.get('threat_level', 'UNKNOWN')
            
            print(f"  🚨 {threat_type}")
            print(f"     Confidence: {confidence:.1%}")
            print(f"     Threat Level: {threat_level}")
            
            # Show specific threat details
            if 'Network Activity' in threat_type:
                print(f"     Interface: {threat.get('interface', 'Unknown')}")
                print(f"     Bytes Sent: {threat.get('bytes_sent', 0):,}")
                print(f"     Bytes Received: {threat.get('bytes_recv', 0):,}")
            elif 'Network Connection' in threat_type:
                print(f"     Local: {threat.get('local_address', 'Unknown')}")
                print(f"     Remote: {threat.get('remote_address', 'Unknown')}")
                print(f"     Status: {threat.get('status', 'Unknown')}")
            elif 'Process' in threat_type:
                print(f"     Process: {threat.get('process_name', 'Unknown')}")
                print(f"     CPU: {threat.get('cpu_usage', 0):.1f}%")
                print(f"     Memory: {threat.get('memory_usage', 0):.1f}%")
            print()
    else:
        print("  ✅ No immediate security threats detected in current scan")
    
    print("=== SCAN SUMMARY ===")
    print(f"Timestamp: {time.strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"Network Interfaces: {len(interfaces)}")
    print(f"Active Connections: {len(connections)}")
    print(f"Security Threats: {len(threats)}")
    print(f"Scan Duration: {scan_duration:.2f} seconds")
    
    print("\n🔐 This data comes from your actual system hardware and network activity.")
    print("   No simulated or mock data is used in this detection system.")

if __name__ == "__main__":
    main()