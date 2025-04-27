#!/usr/bin/env node

// This is a bootstrap file for the Electron app
// It ensures all dependencies are loaded correctly

console.log('Initializing Audify AI Desktop Application...');

try {
  // Attempt to load Electron
  const electron = require('electron');
  console.log('Electron version:', process.versions.electron);
  
  // Start the main application
  require('./main');
  console.log('Application started successfully');
} catch (error) {
  console.error('Failed to start application:', error);
  process.exit(1);
}