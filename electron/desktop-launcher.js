#!/usr/bin/env node

/**
 * Simplified desktop launcher for Audify AI
 * 
 * This launcher provides a simplified way to start the desktop application
 * without requiring the full Electron setup, by launching the backend
 * and opening the default browser to access the frontend.
 */

const { spawn } = require('child_process');
const path = require('path');
const http = require('http');
const { exec } = require('child_process');

console.log('Starting Audify AI Desktop Mode...');

// Start the backend Flask server
const startBackend = () => {
  console.log('Starting backend server...');
  
  const pythonExecutable = process.platform === 'win32' ? 'python' : 'python3';
  const backendProcess = spawn(pythonExecutable, ['app.py', '--port', '5002'], {
    cwd: path.join(__dirname, '../backend'),
    stdio: 'inherit',
    env: { ...process.env, FLASK_ENV: 'production', PORT: '5002' }
  });
  
  backendProcess.on('close', (code) => {
    console.log(`Backend process exited with code ${code}`);
    process.exit(code);
  });
  
  return backendProcess;
};

// Open the default browser to the application URL
const openBrowser = (url) => {
  const start = (process.platform === 'darwin') ? 'open' : 
                (process.platform === 'win32') ? 'start' : 'xdg-open';
                
  exec(`${start} ${url}`);
  console.log(`Opened browser to ${url}`);
};

// Wait for server to be available
const waitForServer = (url, attempts = 30) => {
  return new Promise((resolve, reject) => {
    let attemptCount = 0;
    
    const checkServer = () => {
      attemptCount++;
      
      http.get(url, (res) => {
        if (res.statusCode === 200) {
          console.log(`Server available at ${url}`);
          resolve();
        } else {
          retry();
        }
      }).on('error', () => {
        retry();
      });
    };
    
    const retry = () => {
      if (attemptCount >= attempts) {
        reject(new Error(`Server not available after ${attempts} attempts`));
        return;
      }
      
      console.log(`Waiting for server to be available (attempt ${attemptCount}/${attempts})...`);
      setTimeout(checkServer, 500);
    };
    
    checkServer();
  });
};

// Main function
const main = async () => {
  try {
    // Start the backend server
    const backend = startBackend();
    
    // Setup clean exit
    process.on('SIGINT', () => {
      console.log('Shutting down...');
      backend.kill();
      process.exit(0);
    });
    
    // Wait for server to be ready - use port 5000 for frontend
    const serverUrl = 'http://localhost:5000';
    await waitForServer(serverUrl);
    
    // Open the browser
    openBrowser(serverUrl);
    
    console.log('Audify AI Desktop Mode running. Press Ctrl+C to exit.');
  } catch (error) {
    console.error('Failed to start desktop mode:', error);
    process.exit(1);
  }
};

// Run the application
main();