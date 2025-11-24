# Audify AI - Quantum Security Platform

## Overview

Audify AI is an advanced audio enhancement and security platform that combines military-grade audio processing with comprehensive quantum security capabilities. The system integrates multiple programming languages (Python, Julia, ADA, C++, R, Rust) to deliver high-performance audio processing, real-time threat detection, and sophisticated AI-powered features.

The platform serves dual purposes:
1. **Audio Enhancement**: Professional-grade audio processing with voice enhancement, noise reduction, speaker recognition, transcription, and spatial audio capabilities
2. **Security Platform**: Quantum-enhanced security system with wireless threat detection, device neutralization, and comprehensive defense protocols

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Multi-Language Processing Architecture

The system employs a sophisticated multi-language architecture where each language is chosen for specific strengths:

- **Python/Flask**: Primary backend API layer, machine learning integration, and orchestration
- **Julia**: High-performance numerical computing and signal processing via `julia_bridge.py`
- **ADA**: Safety-critical processing with formal verification via `ada_bridge.py`
- **C++**: Ultra high-performance audio algorithms and AI processing via `cpp_bridge.py`
- **R**: Statistical analysis for threat assessment via `r_bridge.py`
- **Rust**: Systems-level performance for security operations
- **ChucK/Faust**: Domain-specific audio synthesis and DSP processing

### Core Audio Processing Pipeline

1. **Input Processing**: Multi-format audio conversion through `audio_converter.py` supporting 15+ formats
2. **Enhancement Engine**: `audio_processor.py` implements spectral filtering, voice amplification, and noise reduction
3. **Component Separation**: `audio_splitter.py` provides military-grade audio splitting with AI-powered isolation
4. **Speaker Recognition**: Voice fingerprinting and identification with emotional analysis
5. **Spatial Audio**: Dolby Atmos encoding through `dolby_atmos_encoder.py`
6. **Visualization**: Professional waveform and spectrogram rendering via `audio_visualizer.py`

### Security Architecture

**Threat Detection Layer**:
- `hardware_wireless_detector.py`: Real hardware-based wireless interface scanning
- `enhanced_wireless_1km_detector.py`: 1km range detection for sound cannons, lasers, V2K devices
- `fiveg_5km_detector.py`: 5km range 5G frequency analysis
- `auracast_detector.py` / `auracast_blocker.py`: Bluetooth LE Audio broadcast detection and blocking
- `drone_defense_system.py`: Drone detection and defensive countermeasures

**Defense Systems**:
- `advanced_defense_matrix.py`: Multi-layered quantum security with aggressive neutralization
- `enhanced_directional_weapon_neutralizer.py`: Counter-measures for laser dazzlers, sound cannons, microwave weapons
- `ada_laser_destructor.py`: ADA-verified laser weapon destruction (3km range)
- `quantum_enhanced_neutralizer.py`: Quantum-level threat neutralization
- `continuous_24_7_neutralizer.py`: 24/7 automated monitoring and response

**Tracking & Intelligence**:
- `ada_phone_tracker.py` / `ada_uk_phone_tracker.py`: Phone tracking with carrier integration
- `facial_recognition_backend.py`: Quantum facial recognition with multi-language analysis
- `live_street_view_system.py`: Real-time street-level monitoring with satellite integration
- `comprehensive_threat_database.py`: Production database for all detected threats

### Frontend Architecture

- **Framework**: React with Vite build system
- **Location**: `frontend/react/`
- **Styling**: Styled-components with custom CSS theming
- **State Management**: React hooks and session state
- **Key Features**: Real-time audio visualization, drag-and-drop uploads, multi-page interface

### AI Assistant Integration

The platform includes "Ted AI Assistant" with Jarvis-style natural language interaction:
- `ai_assistant_backend.py`: Main assistant API with voice synthesis
- `cpp_bridge.py`: High-performance C++ QAI intelligence engine
- Voice capabilities using pyttsx3 and OpenAI TTS
- Context-aware responses with security system integration

### Data Layer

**Database**: PostgreSQL with SQLAlchemy ORM
- `database.py`: Core database connection and models
- `db_manager.py`: Database management and initialization
- Tables for threats, detections, user data, speaker profiles, presets

**Session Management**: Browser-based session persistence for user preferences

### Deployment Architecture

**Development Mode**:
- Backend: Flask development server on port 5000
- Frontend: Vite dev server with hot reload
- Multiple entry points: `app.py` (Streamlit), Flask APIs

**Production Mode**:
- Optimized Flask server via `run_optimized.py`
- Frontend build via `npm run build` in `frontend/react/`
- Deployment scripts: `build-and-deploy.sh`, `deploy.py`
- Platform-specific optimization for performance

**Multi-Instance Support**:
- `create_standalone_packages.py`: Generates independent deployable packages
- Port offset system for running multiple instances
- External gateway routing via `external_gateway.py`

### Security & Compliance

- Environment abuse detection via `environment_abuse_detector.py`
- Automated security vulnerability fixes in `fix_all_security_vulnerabilities.py`
- Comprehensive threat reporting with manufacturer data and legal classifications
- Database-backed audit trails for all security events

## External Dependencies

### Core Python Packages
- **Flask/Flask-CORS**: Web API framework and cross-origin support
- **Streamlit**: Alternative web UI framework for some interfaces
- **SQLAlchemy/psycopg2**: PostgreSQL database ORM and driver
- **NumPy/SciPy**: Numerical computing and signal processing
- **Librosa/Soundfile**: Audio analysis and I/O
- **PyDub**: Audio manipulation and format conversion

### Machine Learning & AI
- **face_recognition**: Facial recognition capabilities
- **OpenCV (cv2)**: Computer vision processing
- **OpenAI**: TTS and AI model integration
- **PyTorch**: Deep learning framework for audio processing

### Audio Processing
- **sounddevice**: Real-time audio I/O (optional)
- **pyttsx3**: Text-to-speech synthesis
- **pyaudio**: Audio stream processing

### System Integration
- **psutil**: System and process monitoring
- **netifaces**: Network interface enumeration
- **requests**: HTTP client for external APIs

### Frontend (Node.js)
- **React**: UI framework
- **Vite**: Build tool and dev server
- **styled-components**: CSS-in-JS styling
- **Axios**: HTTP client

### Multi-Language Bridges
- **Julia**: Requires Julia runtime and packages
- **ADA/GNAT**: ADA compiler for safety-critical modules
- **Rust**: Rust compiler for performance modules
- **ChucK/Faust**: Audio programming language compilers (optional)
- **MATLAB**: Signal processing (optional, via matlab.engine)

### Third-Party Services
- **NASA API**: Satellite data integration (`nasa_satellite_integration.py`)
- **Google Street View API**: Live street view feeds (`live_street_view_system.py`)
- **Telecom Carrier APIs**: Phone tracking services
- **Streaming Services**: Faust app with Kafka for real-time processing

### Database
- **PostgreSQL**: Primary data store (configurable via DATABASE_URL environment variable)
- **SQLite**: Fallback and temporary storage for certain subsystems

### Hardware Interfaces
- System wireless interfaces (iwconfig, /proc/net/wireless)
- Bluetooth interfaces for Auracast detection
- Audio input devices for real-time processing
- Network interfaces for threat scanning