const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

// Determine the platform
const platform = os.platform();
console.log(`Detected platform: ${platform}`);

// Set up environment
function setupEnvironment() {
  console.log('Setting up environment...');
  
  try {
    // Install npm dependencies
    console.log('Installing npm dependencies...');
    execSync('npm install', { stdio: 'inherit' });
    
    // Install Python dependencies
    console.log('Installing Python dependencies...');
    const pythonCommand = platform === 'win32' ? 'python -m pip' : 'pip3';
    execSync(`cd ../backend && ${pythonCommand} install -r requirements.txt`, { stdio: 'inherit' });
    
    // Install frontend dependencies and build
    console.log('Setting up frontend...');
    execSync('cd ../frontend/react && npm install', { stdio: 'inherit' });
    execSync('cd ../frontend/react && npm run build', { stdio: 'inherit' });
    
    console.log('Environment setup completed successfully.');
  } catch (error) {
    console.error('Error setting up environment:', error.message);
    process.exit(1);
  }
}

// Prepare package for building
function preparePackage() {
  console.log('Preparing package for building...');
  
  // Make sure the icons directory exists
  if (!fs.existsSync(path.join(__dirname, 'icons'))) {
    fs.mkdirSync(path.join(__dirname, 'icons'), { recursive: true });
  }
  
  // Copy icon to the icons directory
  if (fs.existsSync(path.join(__dirname, '..', 'generated-icon.png'))) {
    fs.copyFileSync(
      path.join(__dirname, '..', 'generated-icon.png'),
      path.join(__dirname, 'icons', 'app-icon.png')
    );
  }
  
  console.log('Package preparation completed.');
}

// Build the application for the current platform
function buildApplication() {
  console.log('Building application...');
  
  try {
    let buildCommand = 'npm run build';
    
    if (platform === 'win32') {
      buildCommand = 'npm run build:win';
    } else if (platform === 'darwin') {
      buildCommand = 'npm run build:mac';
    } else if (platform === 'linux') {
      buildCommand = 'npm run build:linux';
    }
    
    console.log(`Executing build command: ${buildCommand}`);
    execSync(buildCommand, { stdio: 'inherit' });
    
    console.log('Application built successfully!');
    console.log('You can find the installation files in the dist/ directory.');
  } catch (error) {
    console.error('Error building application:', error.message);
    process.exit(1);
  }
}

// Main installer function
function runInstaller() {
  console.log('Starting Audify AI Desktop Installer');
  console.log('===================================');
  
  setupEnvironment();
  preparePackage();
  buildApplication();
  
  console.log('===================================');
  console.log('Installation completed successfully!');
}

// Run the installer
runInstaller();