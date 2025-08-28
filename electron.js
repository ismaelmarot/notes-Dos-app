const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let backendProcess;

function startBackend() {
  const backendPath = path.join(__dirname, 'backend', 'dist', 'index.js');
  backendProcess = spawn('node', [backendPath], { stdio: 'inherit', shell: true });

  backendProcess.on('close', (code) => {
    console.log(`Backend cerrado con código ${code}`);
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // Cargar React build para producción
  win.loadFile(path.join(__dirname, 'frontend', 'build', 'index.html'));

  // DevTools opcional (puedes comentar en producción)
  win.webContents.openDevTools();

  win.on('closed', () => {
    if (backendProcess) backendProcess.kill();
  });
}

app.whenReady().then(() => {
  startBackend();
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (backendProcess) backendProcess.kill();
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
