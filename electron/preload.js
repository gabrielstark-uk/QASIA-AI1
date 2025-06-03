const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// specific electron APIs without exposing the entire API
contextBridge.exposeInMainWorld('electron', {
  // API communication channel between renderer and main process
  api: {
    // Allow renderer to send messages to main process
    send: (channel, data) => {
      // Whitelist channels
      const validChannels = ['restart-backend', 'app-ready'];
      if (validChannels.includes(channel)) {
        ipcRenderer.send(channel, data);
      }
    },
    
    // Allow renderer to receive messages from main process
    receive: (channel, callback) => {
      // Whitelist channels
      const validChannels = ['backend-status', 'app-status'];
      if (validChannels.includes(channel)) {
        // Deliberately strip event as it includes `sender` 
        ipcRenderer.on(channel, (event, ...args) => callback(...args));
      }
    },
    
    // Allow one-time messages from main process
    receiveOnce: (channel, callback) => {
      // Whitelist channels
      const validChannels = ['backend-ready', 'app-ready'];
      if (validChannels.includes(channel)) {
        // Deliberately strip event as it includes `sender`
        ipcRenderer.once(channel, (event, ...args) => callback(...args));
      }
    }
  },
  
  // System info
  system: {
    platform: process.platform
  }
});