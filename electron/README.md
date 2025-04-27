# Audify AI Desktop Application

This directory contains the configuration and code for packaging the Audify AI web application as a desktop application using Electron.

## Features

- Cross-platform desktop application (Windows, macOS, Linux)
- Integrated backend and frontend
- Offline access to Audify AI features
- Native system integration

## Directory Structure

- `main.js` - Main Electron process file
- `preload.js` - Secure preload script for IPC communication
- `package.json` - Electron app configuration
- `installer.js` - Build and installation script
- `icons/` - Application icons for various platforms

## Building the Desktop Application

### Prerequisites

- Node.js 18+ installed
- Python 3.10+ installed
- Git installed

### Development

To run the application in development mode:

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

This will start both the backend server and the Electron application.

### Packaging

To create distribution packages:

1. For all platforms:
   ```
   npm run build
   ```

2. For specific platforms:
   ```
   npm run build:win    # Windows
   npm run build:mac    # macOS
   npm run build:linux  # Linux
   ```

The packaged applications will be available in the `dist/` directory.

## Using the Installer Script

The `installer.js` script automates the build and packaging process:

```
node installer.js
```

This script will:
1. Set up the environment (install dependencies)
2. Prepare the package for building
3. Build the application for your current platform

## Technical Details

- The Electron application serves the built React app from the `frontend/react/dist` directory
- The backend Python server is started as a child process
- Communication between the frontend and backend is handled via HTTP
- Communication between the renderer and main process is handled via IPC

## Customization

You can customize the build configuration in the `package.json` file. For more information, refer to the [Electron Builder documentation](https://www.electron.build/).