const { contextBridge } = require('electron');

// Minimal safe bridge — extend later if needed
contextBridge.exposeInMainWorld('electron', {});
