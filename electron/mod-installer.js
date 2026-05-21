const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

const MODS = [
  { slug: 'minihud'                },
  { slug: 'malilib'                },
  { slug: 'keystrokes-mod'         },
  { slug: 'cps-mod'                },
  { slug: 'fullbright'             },
  { slug: 'fabric-api'             },
  { slug: 'fabric-language-kotlin' },
];

const CACHE_FILE = 'mods-version.json'; // .minecraft/ ichida saqlanadi

function readCache(mcDir) {
  try {
    const f = path.join(mcDir, CACHE_FILE);
    if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch {}
  return {};
}

function writeCache(mcDir, data) {
  fs.writeFileSync(path.join(mcDir, CACHE_FILE), JSON.stringify(data, null, 2));
}

async function pickPrimaryFile(slug, mcVersion) {
  const url = `https://api.modrinth.com/v2/project/${slug}/version` +
              `?loaders=["fabric"]&game_versions=["${mcVersion}"]`;
  const res = await fetch(url, { headers: { 'User-Agent': 'DarkLauncher/1.4' } });
  if (!res.ok) throw new Error(`Modrinth ${slug}: HTTP ${res.status}`);
  const versions = await res.json();
  if (!Array.isArray(versions) || versions.length === 0) return null;
  const v = versions[0];
  return v.files.find(f => f.primary) || v.files[0];
}

async function installBundledMods(mcDir, mcVersion = '1.20.4') {
  const modsDir = path.join(mcDir, 'mods');
  const cache = readCache(mcDir);

  // Versiya o'zgargan bo'lsa — mods papkasini tozalash
  if (cache.mcVersion && cache.mcVersion !== mcVersion) {
    console.log(`Versiya o'zgardi (${cache.mcVersion} → ${mcVersion}), modlar tozalanmoqda...`);
    if (fs.existsSync(modsDir)) {
      for (const file of fs.readdirSync(modsDir)) {
        fs.rmSync(path.join(modsDir, file), { force: true });
      }
    }
  }

  fs.mkdirSync(modsDir, { recursive: true });

  for (const m of MODS) {
    try {
      const file = await pickPrimaryFile(m.slug, mcVersion);
      if (!file) { console.warn(`mod-installer: ${m.slug} topilmadi`); continue; }
      const dst = path.join(modsDir, file.filename);
      if (fs.existsSync(dst)) continue;
      const r = await fetch(file.url);
      const buf = await r.buffer();
      fs.writeFileSync(dst, buf);
      console.log(`✓ ${m.slug} yuklab olindi`);
    } catch (e) {
      console.error(`mod-installer ${m.slug}:`, e.message);
    }
  }

  // Yangi versiyani cache ga yozish
  writeCache(mcDir, { mcVersion });
}

module.exports = { installBundledMods };