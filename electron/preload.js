const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Example: Open external browser
  openBrowser: (url) => ipcRenderer.invoke('open-browser', url),
  
  // Example: Save file
  saveFile: (data, filename) => ipcRenderer.invoke('save-file', data, filename),
  
  // Example: Get app version
  getVersion: () => ipcRenderer.invoke('get-version')
});

