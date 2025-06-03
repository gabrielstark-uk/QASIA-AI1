// Quantum Security Desktop - Preload Script
// Secure bridge between main process and renderer for QAI integration

const { contextBridge, ipcRenderer } = require('electron');

// Expose secure API to renderer process
contextBridge.exposeInMainWorld('quantumSecurityAPI', {
  // QAI Assistant Integration
  qai: {
    sendVoiceCommand: (command) => ipcRenderer.invoke('qai-voice-command', command),
    getStatus: () => ipcRenderer.invoke('qai-status'),
    onSystemsReady: (callback) => ipcRenderer.on('qai-systems-ready', callback),
    removeSystemsReadyListener: (callback) => ipcRenderer.removeListener('qai-systems-ready', callback)
  },
  
  // Security System Status
  security: {
    getSystemStatus: () => ipcRenderer.invoke('security-system-status'),
    restartServices: () => ipcRenderer.invoke('restart-quantum-services'),
    onStatusUpdate: (callback) => ipcRenderer.on('security-status-update', callback),
    removeStatusListener: (callback) => ipcRenderer.removeListener('security-status-update', callback)
  },
  
  // System Information
  system: {
    getPlatform: () => process.platform,
    getVersion: () => process.versions.electron,
    isPackaged: () => process.mainModule.filename.indexOf('app.asar') !== -1
  },
  
  // Desktop Integration
  desktop: {
    openExternal: (url) => ipcRenderer.invoke('open-external', url),
    showSaveDialog: (options) => ipcRenderer.invoke('show-save-dialog', options),
    showOpenDialog: (options) => ipcRenderer.invoke('show-open-dialog', options)
  },
  
  // Quantum Security Events
  events: {
    onThreatDetected: (callback) => ipcRenderer.on('threat-detected', callback),
    onDefenseActivated: (callback) => ipcRenderer.on('defense-activated', callback),
    onQAIResponse: (callback) => ipcRenderer.on('qai-response', callback),
    removeAllListeners: () => ipcRenderer.removeAllListeners()
  }
});

// Enhanced security logging
console.log('Quantum Security preload script initialized');

// Prevent any unauthorized access
delete window.require;
delete window.exports;
delete window.module;