# Audify AI

An advanced AI-powered audio enhancement platform that intelligently processes and improves audio quality through machine learning techniques, offering comprehensive transcription and speaker recognition capabilities.

## Features

- **Military-grade Audio Enhancement**: Detect and amplify distant human voices
- **Professional Noise Reduction**: Remove background noise with precision
- **AI-powered Component Separation**: Identify and control individual sound components
- **Intelligent Speaker Recognition**: Automatically identify different speakers in recordings
- **Real-time Audio Processing**: Process audio in real-time with high accuracy
- **Dolby Atmos Spatial Audio**: Enhanced spatial representation of audio
- **Advanced Audio Visualization**: Visualize audio with professional-grade tools
- **AuraCast Integration**: Detect and monitor AuraCast transmitters
- **Cross-Platform Support**: Available on web and desktop platforms

## Technology Stack

- **Frontend**: React with Vite
- **Backend**: Python (Flask/Django)
- **Audio Processing**: Advanced DSP algorithms with ML integration
- **Desktop Application**: Electron
- **Core Processing**: Java, C++, Python hybrid architecture
- **Mobile Support**: Swift (iOS), Kotlin (Android)

## Getting Started

### Web Application

1. Start the backend:
   ```
   cd backend
   python app.py
   ```

2. Start the frontend:
   ```
   cd frontend/react
   npm run dev
   ```

3. Access the application at http://localhost:5000

### Desktop Application

#### Running the Desktop App

Use one of the following methods:

1. **Simple Desktop Mode** (Recommended):
   ```
   cd electron
   npm run desktop
   ```
   This launches the backend server and opens your default browser to access the application.

2. **Full Electron App** (If Electron is installed with all dependencies):
   ```
   cd electron
   npm start
   ```

#### Building Desktop Packages

To build distributable packages for various platforms:

1. Build for all platforms:
   ```
   cd electron
   npm run build
   ```

2. Or build for a specific platform:
   ```
   cd electron
   npm run build:win     # Windows
   npm run build:mac     # macOS
   npm run build:linux   # Linux
   ```

The packaged applications will be available in the `dist/` directory.

## Development

### Project Structure

- **backend/**: Python backend services
  - Contains API endpoints, audio processing algorithms
- **frontend/**: User interface components
  - React application with advanced audio visualization
- **electron/**: Desktop application configuration
  - Packages the web app as a native desktop application
- **models/**: ML models for audio processing
  - Speaker recognition, noise reduction models
- **core-java/**: Performance-critical Java components
- **cpp_src/**: SIMD-optimized C++ algorithms

### Contributing

1. Install dependencies:
   ```
   npm install            # For frontend
   pip install -r backend/requirements.txt  # For backend
   ```

2. Start development servers:
   ```
   npm run dev            # Frontend with hot reload
   python backend/app.py  # Backend API server
   ```

## License

Proprietary - All rights reserved.

## Authors

Audify AI Team