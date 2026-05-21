const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('dark', {
  get: (k) => ipcRenderer.invoke('store:get', k),
  set: (k, v) => ipcRenderer.invoke('store:set', k, v),
  prepare: (o) => ipcRenderer.invoke('prepare', o),
  launch:  (o) => ipcRenderer.invoke('launch', o),
  onProgress: (cb) => ipcRenderer.on('launch:progress', (_, d) => cb(d)),
  winMin:   () => ipcRenderer.send('win:min'),
  winClose: () => ipcRenderer.send('win:close'),
  openUrl:  (u) => ipcRenderer.send('open-url', u),

  // Auto-update API
  appVersion:      () => ipcRenderer.invoke('app:version'),
  checkForUpdates: () => ipcRenderer.invoke('update:check'),
  installUpdate:   () => ipcRenderer.invoke('update:install'),
  onUpdateAvailable:  (cb) => ipcRenderer.on('update:available',  (_, d) => cb(d)),
  onUpdateProgress:   (cb) => ipcRenderer.on('update:progress',   (_, d) => cb(d)),
  onUpdateDownloaded: (cb) => ipcRenderer.on('update:downloaded', (_, d) => cb(d)),
  onUpdateError:      (cb) => ipcRenderer.on('update:error',      (_, d) => cb(d)),
});