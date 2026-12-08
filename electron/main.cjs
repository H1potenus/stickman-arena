// Stickman Arena — Electron main process: a desktop window around index.html.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

const CAPTURE_ARG = process.argv.find((a) => a.startsWith('--capture'));

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 640,
    minHeight: 480,
    title: 'Stickman Arena',
    backgroundColor: '#fbfaf4',
    autoHideMenuBar: true,
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    show: !CAPTURE_ARG,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, autoplayPolicy: 'no-user-gesture-required' },
  });
  Menu.setApplicationMenu(null);
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    }
  });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
  if (CAPTURE_ARG) capture(win, CAPTURE_ARG.split('=')[1] || 'screenshots');
}

// Screenshot mode: `electron . --capture=folder` — saves a few frames of the running game as PNGs.
function capture(win, dir) {
  const outDir = path.resolve(process.cwd(), dir);
  fs.mkdirSync(outDir, { recursive: true });
  win.setContentSize(1400, 820);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const js = (code) => win.webContents.executeJavaScript(code);
  const press = async (key) => {
    win.webContents.sendInputEvent({ type: 'keyDown', keyCode: key });
    win.webContents.sendInputEvent({ type: 'keyUp', keyCode: key });
    await wait(60);
  };
  const shot = async (name) => fs.writeFileSync(path.join(outDir, `${name}.png`), (await win.webContents.capturePage()).toPNG());
  win.webContents.once('did-finish-load', async () => {
    try {
      await wait(3500); await shot('01-brawl');
      await js("document.querySelector('[data-a=rain]').click()"); await wait(2600); await shot('02-weapon-rain');
      await js("document.querySelector('[data-a=boss]').click()"); await wait(2200); await shot('03-giant-boss');
      await js("document.querySelector('[data-a=reset]').click(); document.querySelector('[data-a=team]').click()"); await wait(4200); await shot('04-team-battle');
      await js("document.querySelector('[data-a=grav]').click()"); await wait(2500); await shot('05-zero-gravity');
      console.log('CAPTURE_OK ' + outDir);
    } catch (err) {
      console.error('CAPTURE_FAIL', err);
      process.exitCode = 1;
    }
    app.quit();
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
