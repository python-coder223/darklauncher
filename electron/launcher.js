const { Client } = require('minecraft-launcher-core');
const crypto = require('crypto');
const { BrowserWindow } = require('electron');

function offlineUuid(name) {
  const hash = crypto.createHash('md5').update(`OfflinePlayer:${name}`).digest('hex');
  return (
    hash.slice(0, 8) + '-' +
    hash.slice(8, 12) + '-' +
    '3' + hash.slice(13, 16) + '-' +
    '8' + hash.slice(17, 20) + '-' +
    hash.slice(20, 32)
  );
}

async function launchMinecraft({ username, version = '1.20.4', ramMb = 4096, mcDir, useFabric = true, loaderVersion }) {
  const launcher = new Client();

  const auth = {
    access_token: crypto.randomBytes(16).toString('hex'),
    client_token: crypto.randomBytes(16).toString('hex'),
    uuid: offlineUuid(username || 'DarkPlayer'),
    name: username || 'DarkPlayer',
    user_properties: '{}',
    meta: { type: 'mojang', demo: false },
  };

  const opts = {
    authorization: auth,
    root: mcDir,
    version: {
  number: version,
  type: 'release',
  custom: version
},
    memory: { max: `${ramMb}M`, min: '1024M' },
    overrides: { detached: false, gameDirectory: mcDir },
  };

  if (useFabric && loaderVersion) {
    opts.version.custom = `fabric-loader-${loaderVersion}-${version}`;
  }

  const focused = BrowserWindow.getFocusedWindow();
  const post = (data) => focused && focused.webContents.send('launch:progress', data);

  launcher.on('debug',    (e) => post({ type: 'debug',    msg: String(e) }));
  launcher.on('data',     (e) => post({ type: 'data',     msg: String(e) }));
  launcher.on('progress', (p) => post({ type: 'progress', ...p }));
  launcher.on('close',    (c) => post({ type: 'close',    code: c }));

  await launcher.launch(opts);
  return { started: true, username, version };
}

module.exports = { launchMinecraft };