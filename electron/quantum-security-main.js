// Quantum Security Desktop Application - Electron Main Process
// QAI Multi-language AI Assistant with comprehensive security platform

const { app, BrowserWindow, Menu, ipcMain, dialog, shell, protocol } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const fs = require('fs');

// Global references
let mainWindow;
let quantumSecurityProcesses = {
  qaiAssistant: null,
  hardwareBackend: null,
  externalGateway: null,
  quantumBackend: null
};

// Application configuration
const APP_CONFIG = {
  name: 'Quantum Security & AI Intelligence',
  version: '2.0.0',
  width: 1600,
  height: 1000,
  minWidth: 1400,
  minHeight: 900
};

// Create the main quantum security window
function createQuantumSecurityWindow() {
  mainWindow = new BrowserWindow({
    width: APP_CONFIG.width,
    height: APP_CONFIG.height,
    minWidth: APP_CONFIG.minWidth,
    minHeight: APP_CONFIG.minHeight,
    icon: path.join(__dirname, 'icons', 'quantum-security-icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'quantum-preload.js'),
      webSecurity: true,
      allowRunningInsecureContent: false
    },
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    show: false,
    backgroundColor: '#0a0f1c',
    vibrancy: process.platform === 'darwin' ? 'dark' : undefined,
    title: APP_CONFIG.name,
    autoHideMenuBar: true
  });

  // Enhanced window event handlers
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    console.log('Quantum Security Platform initialized');
    
    // Start QAI systems after window ready
    initializeQAISystems();
  });

  mainWindow.on('closed', () => {
    console.log('Shutting down quantum security systems...');
    stopAllQuantumServices();
    mainWindow = null;
  });

  // Security: prevent navigation to external sites
  mainWindow.webContents.on('will-navigate', (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl);
    
    if (parsedUrl.origin !== 'http://localhost:5000' && parsedUrl.origin !== 'file://') {
      event.preventDefault();
    }
  });

  // Load the quantum security interface
  loadQuantumInterface();
}

// Load the appropriate interface based on environment
function loadQuantumInterface() {
  const isDev = !app.isPackaged;
  
  if (isDev) {
    console.log('Loading development interface...');
    mainWindow.loadURL('http://localhost:5000');
    mainWindow.webContents.openDevTools();
  } else {
    console.log('Loading production interface...');
    const indexPath = path.join(__dirname, '../frontend/react/dist/index.html');
    mainWindow.loadFile(indexPath);
  }
}

// Start all quantum security backend services
function startQuantumSecurityServices() {
  console.log('Initializing quantum security services...');
  
  const pythonExecutable = process.platform === 'win32' ? 'python' : 'python3';
  const basePath = path.join(__dirname, '..');
  
  // Start QAI Assistant Backend (Multi-language AI)
  startQAIAssistant(pythonExecutable, basePath);
  
  // Start Hardware Detection Backend
  startHardwareBackend(pythonExecutable, basePath);
  
  // Start External API Gateway
  startExternalGateway(pythonExecutable, basePath);
  
  // Start Quantum Security Backend
  startQuantumBackend(pythonExecutable, basePath);
}

// QAI Assistant Backend with ADA, Julia, Rust integration
function startQAIAssistant(pythonExec, basePath) {
  console.log('Starting QAI Assistant Backend...');
  
  quantumSecurityProcesses.qaiAssistant = spawn(pythonExec, ['ai_assistant_backend.py'], {
    cwd: basePath,
    env: { ...process.env, FLASK_ENV: 'production', PORT: '5004' }
  });
  
  quantumSecurityProcesses.qaiAssistant.stdout.on('data', (data) => {
    console.log(`QAI Assistant: ${data}`);
  });
  
  quantumSecurityProcesses.qaiAssistant.stderr.on('data', (data) => {
    console.error(`QAI Assistant Error: ${data}`);
  });
}

// Hardware Detection Backend
function startHardwareBackend(pythonExec, basePath) {
  console.log('Starting Hardware Detection Backend...');
  
  quantumSecurityProcesses.hardwareBackend = spawn(pythonExec, ['real_hardware_backend.py'], {
    cwd: basePath,
    env: { ...process.env, FLASK_ENV: 'production', PORT: '5002' }
  });
  
  quantumSecurityProcesses.hardwareBackend.stdout.on('data', (data) => {
    console.log(`Hardware Backend: ${data}`);
  });
  
  quantumSecurityProcesses.hardwareBackend.stderr.on('data', (data) => {
    console.error(`Hardware Backend Error: ${data}`);
  });
}

// External API Gateway
function startExternalGateway(pythonExec, basePath) {
  console.log('Starting External Gateway...');
  
  quantumSecurityProcesses.externalGateway = spawn(pythonExec, ['external_gateway.py'], {
    cwd: basePath,
    env: { ...process.env, FLASK_ENV: 'production', PORT: '3002' }
  });
  
  quantumSecurityProcesses.externalGateway.stdout.on('data', (data) => {
    console.log(`External Gateway: ${data}`);
  });
  
  quantumSecurityProcesses.externalGateway.stderr.on('data', (data) => {
    console.error(`External Gateway Error: ${data}`);
  });
}

// Quantum Security Backend
function startQuantumBackend(pythonExec, basePath) {
  console.log('Starting Quantum Security Backend...');
  
  quantumSecurityProcesses.quantumBackend = spawn(pythonExec, ['quantum_backend.py'], {
    cwd: basePath,
    env: { ...process.env, FLASK_ENV: 'production', PORT: '5003' }
  });
  
  quantumSecurityProcesses.quantumBackend.stdout.on('data', (data) => {
    console.log(`Quantum Backend: ${data}`);
  });
  
  quantumSecurityProcesses.quantumBackend.stderr.on('data', (data) => {
    console.error(`Quantum Backend Error: ${data}`);
  });
}

// Initialize QAI systems after services start
function initializeQAISystems() {
  setTimeout(() => {
    console.log('QAI systems fully operational');
    
    // Send notification to renderer process
    if (mainWindow) {
      mainWindow.webContents.send('qai-systems-ready', {
        status: 'operational',
        services: {
          qai_assistant: !!quantumSecurityProcesses.qaiAssistant,
          hardware_backend: !!quantumSecurityProcesses.hardwareBackend,
          external_gateway: !!quantumSecurityProcesses.externalGateway,
          quantum_backend: !!quantumSecurityProcesses.quantumBackend
        }
      });
    }
  }, 3000);
}

// Stop all quantum security services
function stopAllQuantumServices() {
  console.log('Stopping all quantum security services...');
  
  Object.keys(quantumSecurityProcesses).forEach(serviceName => {
    const process = quantumSecurityProcesses[serviceName];
    if (process && !process.killed) {
      console.log(`Stopping ${serviceName}...`);
      
      if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', process.pid, '/f', '/t']);
      } else {
        process.kill('SIGTERM');
      }
    }
  });
}

// Create application menu
function createApplicationMenu() {
  const template = [
    {
      label: 'Quantum Security',
      submenu: [
        {
          label: 'About Quantum Security Platform',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About',
              message: APP_CONFIG.name,
              detail: `Version ${APP_CONFIG.version}\nQuantum AI Security Platform with multi-language processing`
            });
          }
        },
        { type: 'separator' },
        { role: 'quit', label: 'Quit Quantum Security' }
      ]
    },
    {
      label: 'QAI Assistant',
      submenu: [
        {
          label: 'Voice Interface Status',
          click: () => {
            mainWindow.webContents.send('check-qai-status');
          }
        },
        {
          label: 'Security System Status',
          click: () => {
            mainWindow.webContents.send('request-security-status');
          }
        }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    }
  ];

  // macOS specific menu adjustments
  if (process.platform === 'darwin') {
    template[0].label = app.getName();
    template[0].submenu.unshift(
      { role: 'about' },
      { type: 'separator' }
    );
  }

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// IPC handlers for quantum security operations
function setupIPCHandlers() {
  // Handle QAI voice commands
  ipcMain.handle('qai-voice-command', async (event, command) => {
    console.log(`QAI Voice Command: ${command}`);
    return { status: 'processed', command: command };
  });
  
  // Handle security system requests
  ipcMain.handle('security-system-status', async (event) => {
    return {
      qai_assistant: !!quantumSecurityProcesses.qaiAssistant,
      hardware_backend: !!quantumSecurityProcesses.hardwareBackend,
      external_gateway: !!quantumSecurityProcesses.externalGateway,
      quantum_backend: !!quantumSecurityProcesses.quantumBackend
    };
  });
  
  // Handle restart requests
  ipcMain.handle('restart-quantum-services', async (event) => {
    stopAllQuantumServices();
    setTimeout(() => {
      startQuantumSecurityServices();
    }, 2000);
    return { status: 'restarting' };
  });
}

// App lifecycle events
app.whenReady().then(() => {
  console.log('Quantum Security Platform starting...');
  
  // Register custom protocol for security
  protocol.registerFileProtocol('quantum-security', (request, callback) => {
    const url = request.url.substr(17);
    callback({ path: path.normalize(`${__dirname}/${url}`) });
  });
  
  createApplicationMenu();
  setupIPCHandlers();
  startQuantumSecurityServices();
  
  // Wait for services to initialize
  setTimeout(() => {
    createQuantumSecurityWindow();
  }, 2000);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createQuantumSecurityWindow();
  }
});

app.on('before-quit', (event) => {
  console.log('Quantum Security Platform shutting down...');
  stopAllQuantumServices();
});

// Handle certificate errors for local development
app.on('certificate-error', (event, webContents, url, error, certificate, callback) => {
  if (url.startsWith('http://localhost:')) {
    // Ignore certificate errors for localhost
    event.preventDefault();
    callback(true);
  } else {
    // Use default behavior for other URLs
    callback(false);
  }
});

console.log('Quantum Security Platform main process initialized');