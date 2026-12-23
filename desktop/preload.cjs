const {contextBridge, ipcRenderer} = require('electron');

contextBridge.exposeInMainWorld('hourOfCodeFiles', {
  saveResults: results => ipcRenderer.sendSync('save-results', results)
});
