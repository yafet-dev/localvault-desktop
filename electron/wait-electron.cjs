/**
 * Waits for the Vite dev server (PORT from .env), then launches Electron.
 * Used by: npm run electron:dev
 */
const {spawn} = require('child_process');
const http = require('http');
const path = require('path');

require('dotenv').config({path: path.join(__dirname, '..', '.env')});

const port = (() => {
  const n = parseInt(process.env.PORT || '3000', 10);
  return Number.isFinite(n) && n > 0 && n < 65536 ? n : 3000;
})();

const electronPath = require('electron');

function launch() {
  spawn(electronPath, ['.'], {
    stdio: 'inherit',
    cwd: path.join(__dirname, '..'),
    shell: process.platform === 'win32',
  });
}

function wait() {
  const req = http.get(`http://127.0.0.1:${port}`, () => {
    launch();
  });
  req.on('error', () => setTimeout(wait, 400));
  req.setTimeout(2000, () => {
    req.destroy();
  });
}

setTimeout(wait, 600);
