// Import required modules
const electron = require('electron');
const { app, BrowserWindow, ipcMain } = electron;
const path = require('path');
const { spawn } = require('child_process');
const fs = require('fs');

let mainWindow;
let backendProcess;

// Start the Python backend API server
function startBackendServer() {
  console.log('Starting backend server...');
  
  const pythonExecutable = process.platform === 'win32' ? 'python' : 'python3';
  backendProcess = spawn(pythonExecutable, ['app.py'], {
    cwd: path.join(__dirname, '../backend'),
    env: { ...process.env, FLASK_ENV: 'production' }
  });
  
  backendProcess.stdout.on('data', (data) => {
    console.log(`Backend stdout: ${data}`);
  });
  
  backendProcess.stderr.on('data', (data) => {
    console.error(`Backend stderr: ${data}`);
  });
  
  backendProcess.on('close', (code) => {
    console.log(`Backend process exited with code ${code}`);
  });
}

// Create the main application window
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    title: 'Audify AI',
    icon: path.join(__dirname, 'icons/app-icon.png')
  });
  
  // Handle window events
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
  
  mainWindow.on('ready-to-show', () => {
    mainWindow.show();
  });
  
  // Load the app
  if (app.isPackaged) {
    // In packaged mode, load from the asar or unpacked directory
    const indexPath = path.join(__dirname, '../frontend/react/dist/index.html');
    mainWindow.loadFile(indexPath);
  } else {
    // In development mode, load from the dev server
    mainWindow.loadURL('http://localhost:5000');
  }
  
  // Open devtools in development mode
  if (!app.isPackaged) {
    mainWindow.webContents.openDevTools();
  }
}

// App event handlers
app.on('ready', () => {
  startBackendServer();
  
  // Wait a moment to ensure backend is starting up
  setTimeout(() => {
    createWindow();
  }, 1000);
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// Graceful shutdown
app.on('before-quit', () => {
  if (backendProcess) {
    console.log('Shutting down backend server...');
    
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', backendProcess.pid, '/f', '/t']);
    } else {
      backendProcess.kill('SIGTERM');
    }
  }
});

// IPC for app/backend communication
ipcMain.on('restart-backend', () => {
  if (backendProcess) {
    backendProcess.kill();
    startBackendServer();
  }
});