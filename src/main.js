const { app, BrowserWindow, ipcMain } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

let mainWindow;

// Cấu hình auto-updater
autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    minWidth: 700,
    minHeight: 500,
    frame: false,
    transparent: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../assets/icon.ico')
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer/index.html'));

  // Uncomment để debug
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Khởi động app
app.whenReady().then(() => {
  createWindow();
  
  // Kiểm tra update sau 3 giây
  setTimeout(() => {
    checkForUpdates();
  }, 3000);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Hàm kiểm tra update
function checkForUpdates() {
  autoUpdater.checkForUpdates().catch(err => {
    sendStatusToWindow('error', 'Không thể kiểm tra cập nhật: ' + err.message);
  });
}

// Auto Updater Events
autoUpdater.on('checking-for-update', () => {
  sendStatusToWindow('checking', 'Đang kiểm tra cập nhật...');
});

autoUpdater.on('update-available', (info) => {
  sendStatusToWindow('update-available', {
    message: 'Có phiên bản mới!',
    version: info.version
  });
});

autoUpdater.on('update-not-available', () => {
  sendStatusToWindow('update-not-available', 'Bạn đang sử dụng phiên bản mới nhất');
});

autoUpdater.on('error', (err) => {
  sendStatusToWindow('error', 'Lỗi cập nhật: ' + err.message);
});

autoUpdater.on('download-progress', (progressObj) => {
  sendStatusToWindow('download-progress', {
    percent: Math.round(progressObj.percent),
    transferred: (progressObj.transferred / 1024 / 1024).toFixed(2),
    total: (progressObj.total / 1024 / 1024).toFixed(2),
    speed: (progressObj.bytesPerSecond / 1024 / 1024).toFixed(2)
  });
});

autoUpdater.on('update-downloaded', () => {
  sendStatusToWindow('update-downloaded', 'Cập nhật đã tải xong. Khởi động lại để cài đặt.');
});

// Gửi thông tin đến renderer
function sendStatusToWindow(event, data) {
  if (mainWindow && mainWindow.webContents) {
    mainWindow.webContents.send('update-status', { event, data });
  }
}

// IPC Handlers
ipcMain.on('check-update', () => {
  checkForUpdates();
});

ipcMain.on('download-update', () => {
  autoUpdater.downloadUpdate();
});

ipcMain.on('install-update', () => {
  autoUpdater.quitAndInstall(false, true);
});

ipcMain.on('minimize-window', () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.on('maximize-window', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
});

ipcMain.on('close-window', () => {
  if (mainWindow) mainWindow.close();
});

ipcMain.on('get-version', (event) => {
  event.reply('app-version', app.getVersion());
});
