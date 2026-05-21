const { app, BrowserWindow, ipcMain, shell, dialog } = require('electron');
const path = require('path');
const Store = require('electron-store');
const { autoUpdater } = require('electron-updater');
const { launchMinecraft }    = require('./launcher');
const { pinDarkMineServer }  = require('./server-pin');
const { installBundledMods } = require('./mod-installer');
const { installFabric }      = require('./fabric-installer');

const store = new Store();
const MC_DIR = path.join(app.getPath('appData'), '.minecraft');

let win;
let cachedLoaderVersion = null;

// ---------- Auto-update ----------
autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;

function setupAutoUpdate() {
  autoUpdater.on('update-available', (info) => {
    win?.webContents.send('update:available', info);
  });
  autoUpdater.on('download-progress', (p) => {
    win?.webContents.send('update:progress', p);
  });
  autoUpdater.on('update-downloaded', async (info) => {
    win?.webContents.send('update:downloaded', info);
    const { response } = await dialog.showMessageBox(win, {
      type: 'info',
      buttons: ['Yangilash va qayta ishga tushirish', 'Keyinroq'],
      defaultId: 0,
      cancelId: 1,
      title: 'DarkLauncher yangilanishi',
      message: `Yangi versiya tayyor: ${info.version}`,
      detail: 'Yangilanishni hozir o\'rnatishni xohlaysizmi?',
    });
    if (response === 0) autoUpdater.quitAndInstall();
  });
  autoUpdater.on('error', (err) => {
    win?.webContents.send('update:error', err?.message || String(err));
  });

  if (app.isPackaged) {
    autoUpdater.checkForUpdatesAndNotify().catch(() => {});
  }
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 1100, minHeight: 700,
    frame: false, titleBarStyle: 'hidden', backgroundColor: '#050608',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));
  win.once('ready-to-show', setupAutoUpdate);
}

app.whenReady().then(createWindow);

ipcMain.handle('store:get', (_, k) => store.get(k));
ipcMain.handle('store:set', (_, k, v) => store.set(k, v));

ipcMain.handle('prepare', async (_, { mcVersion }) => {
  await pinDarkMineServer(MC_DIR);
  const { profileId, loaderVersion } = await installFabric({ mcDir: MC_DIR, mcVersion });
  cachedLoaderVersion = loaderVersion;
  await installBundledMods(MC_DIR, mcVersion);
  return { ok: true, profileId };
});

ipcMain.handle('launch', async (_, opts) =>
  launchMinecraft({ ...opts, mcDir: MC_DIR, loaderVersion: cachedLoaderVersion })
);

ipcMain.handle('update:check', () => autoUpdater.checkForUpdates().catch(e => ({ error: e.message })));
ipcMain.handle('update:install', () => autoUpdater.quitAndInstall());
ipcMain.handle('app:version', () => app.getVersion());

ipcMain.on('win:min',   () => win.minimize());
ipcMain.on('win:close', () => win.close());
ipcMain.on('open-url',  (_, url) => shell.openExternal(url));

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });