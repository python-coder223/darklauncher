const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

const FABRIC_META = 'https://meta.fabricmc.net/v2';
const VERSION_MANIFEST = 'https://launchermeta.mojang.com/mc/game/version_manifest.json';

async function getLatestLoaderVersion() {
  const res = await fetch(`${FABRIC_META}/versions/loader`);
  if (!res.ok) throw new Error('Fabric loader versiyalari olinmadi');
  const versions = await res.json();
  // stable eng yangi versiya
  const stable = versions.find(v => v.stable);
  return stable ? stable.version : versions[0].version;
}

async function downloadVanillaJar(mcDir, mcVersion) {
  const vanillaDir = path.join(mcDir, 'versions', mcVersion);
  const vanillaJar = path.join(vanillaDir, `${mcVersion}.jar`);

  if (fs.existsSync(vanillaJar) && fs.statSync(vanillaJar).size > 1000000) {
    return vanillaJar;
  }

  fs.mkdirSync(vanillaDir, { recursive: true });

  const manifest = await fetch(VERSION_MANIFEST).then(r => r.json());
  const versionInfo = manifest.versions.find(v => v.id === mcVersion);
  if (!versionInfo) throw new Error(`Versiya topilmadi: ${mcVersion}`);

  const versionJson = await fetch(versionInfo.url).then(r => r.json());

  fs.writeFileSync(
    path.join(vanillaDir, `${mcVersion}.json`),
    JSON.stringify(versionJson, null, 2)
  );

  const jarRes = await fetch(versionJson.downloads.client.url);
  const buffer = await jarRes.buffer();
  fs.writeFileSync(vanillaJar, buffer);

  return vanillaJar;
}

async function installFabric({ mcDir, mcVersion }) {
  const loaderVersion = await getLatestLoaderVersion();
  console.log(`Fabric loader eng yangi versiya: ${loaderVersion}`);

  const profileId = `fabric-loader-${loaderVersion}-${mcVersion}`;
  const versionDir = path.join(mcDir, 'versions', profileId);
  fs.mkdirSync(versionDir, { recursive: true });

  const vanillaJar = await downloadVanillaJar(mcDir, mcVersion);

  const url = `${FABRIC_META}/versions/loader/${mcVersion}/${loaderVersion}/profile/json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fabric meta: ${res.status}`);
  const json = await res.json();

  fs.writeFileSync(
    path.join(versionDir, `${profileId}.json`),
    JSON.stringify(json, null, 2)
  );

  const jar = path.join(versionDir, `${profileId}.jar`);
  fs.copyFileSync(vanillaJar, jar);

  return { profileId, loaderVersion };
}

module.exports = { installFabric };