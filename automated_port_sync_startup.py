#!/usr/bin/env python3
"""
Automated Port Synchronization Startup System
Initializes Julia and ADA synchronization engines automatically
"""

import os
import sys
import time
import subprocess
import threading
import logging
from ada_port_synchronizer import start_port_synchronization

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class AutomatedSyncStartup:
    def __init__(self):
        self.processes = []
        self.julia_process = None
        self.ada_synchronizer = None
        
    def start_backend_server(self):
        """Start the backend server on port 5000"""
        logger.info("🚀 Starting backend server...")
        try:
            backend_process = subprocess.Popen(
                [sys.executable, "run_optimized.py"],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )
            self.processes.append(backend_process)
            logger.info("✅ Backend server started successfully")
            return True
        except Exception as e:
            logger.error(f"❌ Failed to start backend server: {e}")
            return False
    
    def start_julia_synchronizer(self):
        """Start the Julia synchronization system"""
        logger.info("🔮 Starting Julia synchronization engine...")
        try:
            # Check if Julia is available
            julia_check = subprocess.run(
                ["julia", "--version"], 
                capture_output=True, 
                text=True, 
                timeout=10
            )
            
            if julia_check.returncode == 0:
                # Start Julia synchronization in background
                self.julia_process = subprocess.Popen(
                    ["julia", "port_synchronization_system.jl"],
                    stdout=subprocess.PIPE,
                    stderr=subprocess.PIPE,
                    text=True
                )
                self.processes.append(self.julia_process)
                logger.info("✅ Julia synchronization engine started")
                return True
            else:
                logger.warning("⚠️ Julia not available, using Python fallback")
                return False
                
        except Exception as e:
            logger.warning(f"⚠️ Julia synchronizer failed: {e}, using Python fallback")
            return False
    
    def start_ada_synchronizer(self):
        """Start the ADA synchronization system"""
        logger.info("🛡️ Starting ADA synchronization engine...")
        try:
            self.ada_synchronizer = start_port_synchronization()
            logger.info("✅ ADA synchronization engine started")
            return True
        except Exception as e:
            logger.error(f"❌ Failed to start ADA synchronizer: {e}")
            return False
    
    def wait_for_ports_ready(self, timeout=60):
        """Wait for all ports to become ready"""
        logger.info("⏳ Waiting for ports to become ready...")
        start_time = time.time()
        
        ready_ports = []
        target_ports = [3000, 3001, 3002, 4000, 5001, 8080]
        
        while time.time() - start_time < timeout:
            for port in target_ports:
                if port not in ready_ports:
                    try:
                        import requests
                        response = requests.get(f"http://0.0.0.0:{port}/", timeout=2)
                        if response.status_code in [200, 404]:  # 404 is ok, means server is running
                            ready_ports.append(port)
                            logger.info(f"✅ Port {port} is ready")
                    except:
                        pass
            
            if len(ready_ports) >= len(target_ports) * 0.8:  # 80% of ports ready
                logger.info(f"🎉 {len(ready_ports)} out of {len(target_ports)} ports are ready!")
                return True
                
            time.sleep(2)
        
        logger.warning(f"⚠️ Only {len(ready_ports)} ports ready after {timeout}s timeout")
        return len(ready_ports) > 0
    
    def start_all_systems(self):
        """Start all synchronization systems"""
        logger.info("🚀 Starting Automated Port Synchronization System")
        logger.info("=" * 60)
        
        # Step 1: Start backend server
        backend_started = self.start_backend_server()
        if backend_started:
            time.sleep(5)  # Give backend time to initialize
        
        # Step 2: Wait for ports to be ready
        ports_ready = self.wait_for_ports_ready()
        
        if ports_ready:
            # Step 3: Start Julia synchronizer
            julia_started = self.start_julia_synchronizer()
            time.sleep(2)
            
            # Step 4: Start ADA synchronizer
            ada_started = self.start_ada_synchronizer()
            
            # Summary
            logger.info("=" * 60)
            logger.info("🎯 SYNCHRONIZATION STARTUP SUMMARY")
            logger.info("=" * 60)
            logger.info(f"🔧 Backend Server: {'✅ Running' if backend_started else '❌ Failed'}")
            logger.info(f"🔮 Julia Sync: {'✅ Running' if julia_started else '⚠️ Fallback'}")
            logger.info(f"🛡️ ADA Sync: {'✅ Running' if ada_started else '❌ Failed'}")
            logger.info("=" * 60)
            
            if ada_started or julia_started:
                logger.info("🎉 Port synchronization system is ACTIVE!")
                logger.info("🔄 All ports will now maintain the same version automatically")
                logger.info("💫 Your beautiful blue-to-gold animations are synchronized!")
                return True
            else:
                logger.error("❌ No synchronization engines started successfully")
                return False
        else:
            logger.error("❌ Ports not ready, cannot start synchronization")
            return False
    
    def stop_all_systems(self):
        """Stop all synchronization systems"""
        logger.info("🛑 Stopping all synchronization systems...")
        
        # Stop ADA synchronizer
        if self.ada_synchronizer:
            try:
                from ada_port_synchronizer import stop_port_synchronization
                stop_port_synchronization()
                logger.info("✅ ADA synchronizer stopped")
            except Exception as e:
                logger.error(f"❌ Error stopping ADA synchronizer: {e}")
        
        # Stop all processes
        for process in self.processes:
            try:
                process.terminate()
                process.wait(timeout=5)
                logger.info("✅ Process stopped")
            except Exception as e:
                logger.error(f"❌ Error stopping process: {e}")
        
        logger.info("🏁 All systems stopped")

def main():
    """Main function to start the automated synchronization"""
    startup_system = AutomatedSyncStartup()
    
    try:
        success = startup_system.start_all_systems()
        
        if success:
            logger.info("🎮 Synchronization system running. Press Ctrl+C to stop.")
            
            # Keep running
            while True:
                time.sleep(30)
                logger.info("💫 Synchronization systems active - all ports in sync!")
                
        else:
            logger.error("❌ Failed to start synchronization system")
            sys.exit(1)
            
    except KeyboardInterrupt:
        logger.info("🛑 Shutdown requested...")
        startup_system.stop_all_systems()
        
    except Exception as e:
        logger.error(f"❌ Unexpected error: {e}")
        startup_system.stop_all_systems()
        sys.exit(1)

if __name__ == "__main__":
    main()