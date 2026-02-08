const { contextBridge, ipcRenderer } = require('electron');

// Expose API an toàn cho renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Kiểm tra update
  checkUpdate: () => ipcRenderer.send('check-update'),
  
  // Tải update
  downloadUpdate: () => ipcRenderer.send('download-update'),
  
  // Cài đặt update
  installUpdate: () => ipcRenderer.send('install-update'),
  
  // Nhận trạng thái update
  onUpdateStatus: (callback) => {
    ipcRenderer.on('update-status', (event, data) => callback(data));
  },
  
  // Lấy version
  getVersion: () => ipcRenderer.send('get-version'),
  onAppVersion: (callback) => {
    ipcRenderer.on('app-version', (event, version) => callback(version));
  },
  
  // Window controls
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  maximizeWindow: () => ipcRenderer.send('maximize-window'),
  closeWindow: () => ipcRenderer.send('close-window')
});
