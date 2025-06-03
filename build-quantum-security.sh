#!/bin/bash

# Quantum Security Platform - Comprehensive Build Script
# Builds downloadable versions for macOS, Windows, and Linux

set -e

echo "🚀 Building Quantum Security Platform v2.0.0"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Build configuration
BUILD_DIR="dist"
FRONTEND_DIR="frontend/react"
ELECTRON_DIR="electron"
BACKEND_FILES=(
    "*.py"
    "requirements.txt"
    "ada_*.adb"
    "ada_*.ads"
    "qai_*.jl"
    "qai_*.rs"
)

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    print_status "Checking build prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is required but not installed"
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is required but not installed"
        exit 1
    fi
    
    # Check Python
    if ! command -v python3 &> /dev/null; then
        print_error "Python 3 is required but not installed"
        exit 1
    fi
    
    print_success "All prerequisites satisfied"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    # Frontend dependencies
    cd "$FRONTEND_DIR"
    if [ ! -d "node_modules" ]; then
        print_status "Installing frontend dependencies..."
        npm install
    fi
    cd - > /dev/null
    
    # Electron dependencies
    cd "$ELECTRON_DIR"
    if [ ! -d "node_modules" ]; then
        print_status "Installing Electron dependencies..."
        npm install
    fi
    cd - > /dev/null
    
    # Python dependencies
    if [ -f "requirements.txt" ]; then
        print_status "Installing Python dependencies..."
        pip3 install -r requirements.txt
    fi
    
    print_success "Dependencies installed"
}

# Build frontend
build_frontend() {
    print_status "Building React frontend..."
    
    cd "$FRONTEND_DIR"
    npm run build
    cd - > /dev/null
    
    if [ -d "$FRONTEND_DIR/dist" ]; then
        print_success "Frontend build completed"
    else
        print_error "Frontend build failed"
        exit 1
    fi
}

# Prepare backend files
prepare_backend() {
    print_status "Preparing backend files..."
    
    # Create backend staging directory
    mkdir -p "$BUILD_DIR/backend-staging"
    
    # Copy Python files
    for pattern in "${BACKEND_FILES[@]}"; do
        find . -maxdepth 1 -name "$pattern" -exec cp {} "$BUILD_DIR/backend-staging/" \; 2>/dev/null || true
    done
    
    # Copy multi-language files
    if [ -d "swift" ]; then
        cp -r swift "$BUILD_DIR/backend-staging/"
    fi
    
    print_success "Backend files prepared"
}

# Build Electron applications
build_electron() {
    print_status "Building Electron applications..."
    
    cd "$ELECTRON_DIR"
    
    # Build for current platform by default
    case "$(uname -s)" in
        Darwin)
            print_status "Building for macOS..."
            npm run build:mac
            print_success "macOS build completed"
            ;;
        Linux)
            print_status "Building for Linux..."
            npm run build:linux
            print_success "Linux build completed"
            ;;
        MINGW*|CYGWIN*|MSYS*)
            print_status "Building for Windows..."
            npm run build:win
            print_success "Windows build completed"
            ;;
        *)
            print_warning "Unknown platform, building for all platforms..."
            npm run build
            print_success "Multi-platform build completed"
            ;;
    esac
    
    cd - > /dev/null
}

# Create portable package
create_portable_package() {
    print_status "Creating portable package..."
    
    PORTABLE_DIR="$BUILD_DIR/quantum-security-portable"
    mkdir -p "$PORTABLE_DIR"
    
    # Copy backend files
    cp -r "$BUILD_DIR/backend-staging/"* "$PORTABLE_DIR/"
    
    # Copy frontend build
    if [ -d "$FRONTEND_DIR/dist" ]; then
        cp -r "$FRONTEND_DIR/dist" "$PORTABLE_DIR/frontend/"
    fi
    
    # Create run scripts
    cat > "$PORTABLE_DIR/run-quantum-security.sh" << 'EOF'
#!/bin/bash
echo "Starting Quantum Security Platform..."
echo "QAI Assistant: Multi-language AI processing ready"

# Start all services
python3 ai_assistant_backend.py &
python3 real_hardware_backend.py &
python3 external_gateway.py &

# Wait for services to start
sleep 3

echo "Quantum Security Platform started successfully"
echo "Access the interface at: http://localhost:5000"
echo "QAI Assistant API: http://localhost:5004"

# Keep script running
wait
EOF

    cat > "$PORTABLE_DIR/run-quantum-security.bat" << 'EOF'
@echo off
echo Starting Quantum Security Platform...
echo QAI Assistant: Multi-language AI processing ready

start /b python ai_assistant_backend.py
start /b python real_hardware_backend.py
start /b python external_gateway.py

timeout /t 3 /nobreak >nul

echo Quantum Security Platform started successfully
echo Access the interface at: http://localhost:5000
echo QAI Assistant API: http://localhost:5004

pause
EOF

    chmod +x "$PORTABLE_DIR/run-quantum-security.sh"
    
    # Create README
    cat > "$PORTABLE_DIR/README.md" << 'EOF'
# Quantum Security Platform - Portable Version

## QAI Assistant Features
- Multi-language AI processing (ADA, Julia, Rust, Python)
- Voice recognition and natural language processing
- Real-time threat detection and analysis
- Quantum security system integration

## Quick Start

### macOS/Linux:
```bash
./run-quantum-security.sh
```

### Windows:
```cmd
run-quantum-security.bat
```

## System Requirements
- Python 3.8 or higher
- Node.js 16 or higher (for full features)
- 4GB RAM minimum
- Network access for threat intelligence

## Access Points
- Main Interface: http://localhost:5000
- QAI Assistant: http://localhost:5004
- Hardware Backend: http://localhost:5002
- External Gateway: http://localhost:3002

## Voice Commands
- "QAI, system status"
- "Run security scan"
- "Activate defenses"
- "Hello QAI"

For support, visit: https://quantumsecurity.platform
EOF

    # Create archive
    cd "$BUILD_DIR"
    tar -czf "quantum-security-portable-v2.0.0.tar.gz" quantum-security-portable/
    zip -r "quantum-security-portable-v2.0.0.zip" quantum-security-portable/
    cd - > /dev/null
    
    print_success "Portable package created"
}

# Generate checksums
generate_checksums() {
    print_status "Generating checksums..."
    
    cd "$BUILD_DIR"
    
    # Find all distributable files
    find . -name "*.dmg" -o -name "*.exe" -o -name "*.AppImage" -o -name "*.deb" -o -name "*.tar.gz" -o -name "*.zip" | while read file; do
        if command -v sha256sum &> /dev/null; then
            sha256sum "$file" >> checksums.sha256
        elif command -v shasum &> /dev/null; then
            shasum -a 256 "$file" >> checksums.sha256
        fi
    done
    
    cd - > /dev/null
    
    if [ -f "$BUILD_DIR/checksums.sha256" ]; then
        print_success "Checksums generated"
    fi
}

# Main build process
main() {
    echo
    print_status "Starting build process..."
    
    # Create build directory
    mkdir -p "$BUILD_DIR"
    
    # Run build steps
    check_prerequisites
    install_dependencies
    build_frontend
    prepare_backend
    build_electron
    create_portable_package
    generate_checksums
    
    echo
    print_success "Build completed successfully!"
    echo
    echo "📦 Distributable files:"
    find "$BUILD_DIR" -name "*.dmg" -o -name "*.exe" -o -name "*.AppImage" -o -name "*.deb" -o -name "*.tar.gz" -o -name "*.zip" | while read file; do
        echo "   $(basename "$file")"
    done
    echo
    echo "🚀 Quantum Security Platform v2.0.0 ready for distribution"
    echo "   Features: QAI Assistant, Multi-language AI, Real-time Security"
}

# Handle script arguments
case "${1:-}" in
    --frontend-only)
        build_frontend
        ;;
    --electron-only)
        build_electron
        ;;
    --portable-only)
        create_portable_package
        ;;
    --clean)
        print_status "Cleaning build artifacts..."
        rm -rf "$BUILD_DIR"
        rm -rf "$FRONTEND_DIR/dist"
        rm -rf "$FRONTEND_DIR/node_modules"
        rm -rf "$ELECTRON_DIR/node_modules"
        print_success "Clean completed"
        ;;
    *)
        main
        ;;
esac