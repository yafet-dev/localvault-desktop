const {app, BrowserWindow} = require('electron');
const path = require('path');

const isDev = !app.isPackaged;
let devPort = 3000;
if (isDev) {
  require('dotenv').config({path: path.join(__dirname, '..', '.env')});
  const n = parseInt(process.env.PORT || '3000', 10);
  devPort = Number.isFinite(n) && n > 0 && n < 65536 ? n : 3000;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 720,
    minWidth: 640,
    minHeight: 480,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.once('ready-to-show', () => win.show());

  if (isDev) {
    win.loadURL(`http://127.0.0.1:${devPort}`);
    win.webContents.openDevTools({mode: 'detach'});
  } else {
    win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
