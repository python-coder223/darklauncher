const fs = require('fs');
const path = require('path');
const nbt = require('prismarine-nbt');

const DARKMINE = {
  name: { type: 'string', value: '§b§lDarkMine §7| §fdarkmine.uz' },
  ip: { type: 'string', value: 'darkmine.uz' },
  icon: { type: 'string', value: '' },
  acceptTextures: { type: 'byte', value: 1 },
};

async function pinDarkMineServer(mcDir) {

  const serversPath = path.join(mcDir, 'servers.dat');

  let root;

  try {

    if (fs.existsSync(serversPath)) {

      const data = fs.readFileSync(serversPath);
      const parsed = await nbt.parse(data);

      root = parsed.parsed || parsed;

    } else {

      root = {
        type: 'compound',
        name: '',
        value: {
          servers: {
            type: 'list',
            value: {
              type: 'compound',
              value: []
            }
          }
        }
      };

    }

  } catch (err) {

    root = {
      type: 'compound',
      name: '',
      value: {
        servers: {
          type: 'list',
          value: {
            type: 'compound',
            value: []
          }
        }
      }
    };

  }

  if (!root.value) root.value = {};

  if (!root.value.servers) {
    root.value.servers = {
      type: 'list',
      value: {
        type: 'compound',
        value: []
      }
    };
  }

  if (!root.value.servers.value) {
    root.value.servers.value = {
      type: 'compound',
      value: []
    };
  }

  if (!Array.isArray(root.value.servers.value.value)) {
    root.value.servers.value.value = [];
  }

  const list = root.value.servers.value.value;

  const filtered = list.filter((s) => {

    const ip =
      s &&
      s.ip &&
      s.ip.value
        ? s.ip.value
        : '';

    return !/darkmine\.uz/i.test(ip);

  });

  filtered.unshift(DARKMINE);

  root.value.servers.value.value = filtered;

  const buf = nbt.writeUncompressed(root);

  fs.mkdirSync(path.dirname(serversPath), {
    recursive: true
  });

  fs.writeFileSync(serversPath, buf);

}

module.exports = { pinDarkMineServer };