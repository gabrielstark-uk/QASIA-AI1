"""
Download Handler for Quantum Security Platform
Provides downloadable packages for the desktop application
"""

import os
import zipfile
import tarfile
from flask import Flask, send_file, jsonify, request
from flask_cors import CORS
import tempfile
import shutil

app = Flask(__name__)
CORS(app)

# Download configuration
DOWNLOAD_BASE_PATH = "./dist"
PACKAGE_VERSION = "2.0.0"

def create_portable_package():
    """Create a portable package with all necessary files"""
    temp_dir = tempfile.mkdtemp()
    package_dir = os.path.join(temp_dir, f"quantum-security-portable-v{PACKAGE_VERSION}")
    os.makedirs(package_dir, exist_ok=True)
    
    # Core Python files
    core_files = [
        'ai_assistant_backend.py',
        'real_hardware_backend.py', 
        'external_gateway.py',
        'quantum_backend.py',
        'advanced_defense_matrix.py',
        'ada_bridge.py',
        'requirements.txt'
    ]
    
    for file in core_files:
        if os.path.exists(file):
            shutil.copy2(file, package_dir)
    
    # Multi-language files
    multi_lang_files = [
        'ada_ai_assistant.adb',
        'ada_ai_assistant.ads', 
        'qai_julia_intelligence.jl',
        'qai_rust_processor.rs'
    ]
    
    for file in multi_lang_files:
        if os.path.exists(file):
            shutil.copy2(file, package_dir)
    
    # Swift integration
    if os.path.exists('swift'):
        shutil.copytree('swift', os.path.join(package_dir, 'swift'))
    
    # Frontend build
    if os.path.exists('frontend/react/dist'):
        shutil.copytree('frontend/react/dist', os.path.join(package_dir, 'frontend'))
    
    # Create run scripts
    create_run_scripts(package_dir)
    
    # Create documentation
    create_documentation(package_dir)
    
    return package_dir

def create_run_scripts(package_dir):
    """Create platform-specific run scripts"""
    
    # Linux/macOS script
    linux_script = """#!/bin/bash
echo "🚀 Starting Quantum Security Platform v2.0.0"
echo "QAI Assistant: Multi-language AI processing ready"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is required"
    exit 1
fi

# Install dependencies if needed
if [ -f "requirements.txt" ]; then
    echo "Installing Python dependencies..."
    pip3 install -r requirements.txt --user
fi

echo "Starting services..."

# Start all backends
python3 ai_assistant_backend.py &
AI_PID=$!

python3 real_hardware_backend.py &
HARDWARE_PID=$!

python3 external_gateway.py &
GATEWAY_PID=$!

# Wait for services to start
sleep 3

echo "✅ Quantum Security Platform started successfully"
echo "📱 Access the interface at: http://localhost:5000"
echo "🤖 QAI Assistant API: http://localhost:5004"
echo "🔧 Hardware Backend: http://localhost:5002"
echo ""
echo "Voice Commands:"
echo "  - 'QAI, system status'"
echo "  - 'Run security scan'"
echo "  - 'Activate defenses'"
echo ""
echo "Press Ctrl+C to stop all services"

# Cleanup function
cleanup() {
    echo "Stopping services..."
    kill $AI_PID $HARDWARE_PID $GATEWAY_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

# Keep running
wait
"""
    
    with open(os.path.join(package_dir, 'run-quantum-security.sh'), 'w') as f:
        f.write(linux_script)
    os.chmod(os.path.join(package_dir, 'run-quantum-security.sh'), 0o755)
    
    # Windows script
    windows_script = """@echo off
echo 🚀 Starting Quantum Security Platform v2.0.0
echo QAI Assistant: Multi-language AI processing ready

REM Check Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Python is required
    pause
    exit /b 1
)

REM Install dependencies if needed
if exist requirements.txt (
    echo Installing Python dependencies...
    pip install -r requirements.txt --user
)

echo Starting services...

REM Start all backends
start /b python ai_assistant_backend.py
start /b python real_hardware_backend.py
start /b python external_gateway.py

REM Wait for services
timeout /t 3 /nobreak >nul

echo ✅ Quantum Security Platform started successfully
echo 📱 Access the interface at: http://localhost:5000
echo 🤖 QAI Assistant API: http://localhost:5004
echo 🔧 Hardware Backend: http://localhost:5002
echo.
echo Voice Commands:
echo   - "QAI, system status"
echo   - "Run security scan"
echo   - "Activate defenses"
echo.
echo Press any key to stop all services...

pause >nul

REM Stop services
taskkill /f /im python.exe >nul 2>&1
"""
    
    with open(os.path.join(package_dir, 'run-quantum-security.bat'), 'w') as f:
        f.write(windows_script)

def create_documentation(package_dir):
    """Create comprehensive documentation"""
    
    readme_content = """# Quantum Security Platform v2.0.0

## QAI Assistant - Multi-Language AI Security System

### Features
- **QAI Assistant**: Advanced AI with voice recognition and natural language processing
- **Multi-Language Processing**: ADA, Julia, Rust, Python integration for security-critical operations
- **Real-Time Threat Detection**: Hardware-based scanning with 1km+ range capabilities
- **Cross-Platform**: Native integration on macOS, Windows, and Linux
- **Voice Interface**: Jarvis-style AI interaction with advanced speech synthesis

### Quick Start

#### Windows
1. Double-click `run-quantum-security.bat`
2. Wait for services to start
3. Open browser to http://localhost:5000

#### macOS/Linux
1. Open terminal in this directory
2. Run: `./run-quantum-security.sh`
3. Open browser to http://localhost:5000

### System Requirements
- Python 3.8+ 
- 4GB RAM minimum (8GB recommended)
- Network access for threat intelligence
- Microphone for voice commands

### QAI Voice Commands
- "QAI, system status" - Get current system status
- "Run security scan" - Initiate threat detection
- "Activate defenses" - Enable protection protocols
- "Show threat analysis" - Display detection results
- "Hello QAI" - Activate voice interface

### Architecture
- **Frontend**: React-based interface (port 5000)
- **QAI Assistant**: Multi-language AI backend (port 5004)  
- **Hardware Backend**: Real wireless detection (port 5002)
- **External Gateway**: API routing (port 3002)

### Advanced Features
- **ADA Integration**: Safety-critical processing with formal verification
- **Julia Processing**: High-performance mathematical computations
- **Rust Components**: Memory-safe system operations
- **Swift Integration**: Native macOS system integration

### Troubleshooting
- Ensure all required ports are available (5000, 5002, 5004, 3002)
- Check Python installation and dependencies
- Verify microphone permissions for voice commands
- Review firewall settings for network access

### Support
For technical support or advanced configuration options, refer to the complete documentation at the project repository.

Version: 2.0.0
Release: June 2025
License: Proprietary
"""
    
    with open(os.path.join(package_dir, 'README.md'), 'w') as f:
        f.write(readme_content)

@app.route('/api/download/<platform>')
def download_package(platform):
    """Generate and serve downloadable packages with separate ports"""
    try:
        import subprocess
        import tempfile
        
        # Generate standalone packages with separate ports
        result = subprocess.run([
            'python3', 'create_standalone_packages.py'
        ], capture_output=True, text=True, cwd='.')
        
        if result.returncode != 0:
            return jsonify({'error': f'Package generation failed: {result.stderr}'}), 500
        
        # Find the appropriate archive in temp directory
        temp_dir = tempfile.gettempdir()
        
        if platform.lower() == 'windows':
            archive_name = f"quantum-security-windows-v{PACKAGE_VERSION}.zip"
            mimetype = 'application/zip'
        elif platform.lower() == 'macos':
            archive_name = f"quantum-security-macos-v{PACKAGE_VERSION}.tar.gz"
            mimetype = 'application/gzip'
        elif platform.lower() == 'linux':
            archive_name = f"quantum-security-linux-v{PACKAGE_VERSION}.tar.gz"
            mimetype = 'application/gzip'
        else:
            return jsonify({'error': 'Unsupported platform'}), 400
        
        archive_path = None
        for root, dirs, files in os.walk(temp_dir):
            if archive_name in files:
                archive_path = os.path.join(root, archive_name)
                break
        
        if not archive_path or not os.path.exists(archive_path):
            return jsonify({'error': f'Package not found: {archive_name}'}), 404
        
        return send_file(
            archive_path,
            as_attachment=True,
            download_name=archive_name,
            mimetype=mimetype
        )
        
    except Exception as e:
        return jsonify({'error': f'Download failed: {str(e)}'}), 500

def create_zip_archive(source_dir, archive_name):
    """Create ZIP archive"""
    temp_dir = tempfile.gettempdir()
    archive_path = os.path.join(temp_dir, archive_name)
    
    with zipfile.ZipFile(archive_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(source_dir):
            for file in files:
                file_path = os.path.join(root, file)
                arc_name = os.path.relpath(file_path, source_dir)
                zipf.write(file_path, arc_name)
    
    return archive_path

def create_tar_archive(source_dir, archive_name):
    """Create TAR.GZ archive"""
    temp_dir = tempfile.gettempdir()
    archive_path = os.path.join(temp_dir, archive_name)
    
    with tarfile.open(archive_path, 'w:gz') as tar:
        tar.add(source_dir, arcname=os.path.basename(source_dir))
    
    return archive_path

@app.route('/api/download/info')
def download_info():
    """Get download information"""
    return jsonify({
        'version': PACKAGE_VERSION,
        'platforms': ['windows', 'macos', 'linux'],
        'features': [
            'QAI Multi-language AI Assistant',
            'Real-time threat detection',
            'Voice recognition & synthesis', 
            'Cross-platform compatibility',
            'Offline security processing',
            'Native system integration'
        ],
        'requirements': {
            'python': '3.8+',
            'ram': '4GB minimum, 8GB recommended',
            'storage': '2GB available space',
            'network': 'Required for threat intelligence'
        }
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5005, debug=False)