

const $  = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// ---- Window controls ----
$('#min').onclick   = () => window.dark.winMin();
$('#close').onclick = () => window.dark.winClose();
$('#max').onclick   = () => {};

// ---- Clock ----
function updateClock() {
  const d = new Date();
  $('#clock').textContent = `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}
updateClock();
setInterval(updateClock, 30000);

// ---- Tab switching ----
$$('.nav-item').forEach((it) => {
  it.onclick = () => {
    const tab = it.dataset.tab;
    if (!tab) return;
    $$('.nav-item').forEach(n => n.classList.remove('active'));
    it.classList.add('active');
    $$('.tab-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === tab));
  };
});
$$('[data-go-tab]').forEach((el) => {
  el.onclick = () => {
    const tab = el.dataset.goTab;
    const navItem = document.querySelector(`.nav-item[data-tab="${tab}"]`);
    if (navItem) navItem.click();
  };
});

// ---- Username persist ----
(async () => {
  const saved = (await window.dark.get('username')) || 'DarkPlayer';
  $('#user-input').value = saved;
  $('#hero-username').textContent = saved;
  $('#sidebar-username').textContent = saved;
  $('#profile-name').textContent = saved;
  $('#skin-head').src = `https://mc-heads.net/avatar/${saved}/64`;
  $('#skin-full').src = `https://mc-heads.net/body/${saved}/256`;
})();

$('#user-input').oninput = (e) => {
  const v = (e.target.value || 'DarkPlayer').trim() || 'DarkPlayer';
  $('#hero-username').textContent = v;
  $('#sidebar-username').textContent = v;
  $('#profile-name').textContent = v;
  $('#skin-head').src = `https://mc-heads.net/avatar/${v}/64`;
  $('#skin-full').src = `https://mc-heads.net/body/${v}/256`;
  window.dark.set('username', e.target.value);
};

// ---- RAM slider ----
const ramSlider = $('#ram');
const ramDisplay = $('#ram-display');
const ramMiniVal = $('#ram-mini-val');
const ramMiniBar = $('#ram-mini-bar');

function updateRam(v) {
  const gb = (v / 1024).toFixed(0);
  ramDisplay.textContent = `${gb} GB`;
  ramMiniVal.textContent = `${gb} GB`;
  ramMiniBar.style.width = `${(v - 2048) / (16384 - 2048) * 100}%`;
}
ramSlider.oninput = (e) => updateRam(Number(e.target.value));
updateRam(Number(ramSlider.value));

// ---- Discord ----
$('#discord-link').onclick = () => window.dark.openUrl('https://discord.gg/darkmine');

// ---- Mod mini toggles ----
$$('.mod-mini').forEach((el) => {
  el.onclick = () => {
    el.classList.toggle('active');
    const status = el.querySelector('.mod-status');
    const isOn = el.classList.contains('active');
    status.textContent = isOn ? 'YOQILGAN' : "O'CHIQ";
    status.classList.toggle('on', isOn);
    status.classList.toggle('off', !isOn);
  };
});

// ---- Logger ----
function log(msg) {
  const el = $('#log');
  const time = new Date().toLocaleTimeString('uz-UZ', { hour12: false });
  el.textContent += `[${time}] ${msg}\n`;
  el.scrollTop = el.scrollHeight;
}

// ---- PLAY button ----
$('#play').onclick = async () => {
  const username = $('#user-input').value.trim() || 'DarkPlayer';
  const version  = $('#version').value;
  const ramMb    = Number(ramSlider.value);
  const playBtn  = $('#play');

  playBtn.disabled = true;
  const titleEl = playBtn.querySelector('.btn-title');
  const subEl   = playBtn.querySelector('.btn-sub');
  const origTitle = titleEl.textContent;
  const origSub   = subEl.textContent;

  try {
    titleEl.textContent = 'Tayyorlanmoqda';
    subEl.textContent = 'iltimos kuting...';

    log(`Boshlanmoqda: ${username} | MC ${version} | ${(ramMb/1024).toFixed(0)} GB RAM`);
    log("DarkMine.uz multiplayer ro'yxatga muhrlanmoqda...");
    log('Fabric loader yuklab olinmoqda...');
    log("Modlar Modrinth'dan yuklanmoqda...");
    await window.dark.prepare({ mcVersion: version });
    log("✓ Hammasi tayyor.");

    titleEl.textContent = 'Ishga tushirilmoqda';
    subEl.textContent = 'Minecraft ochilmoqda';
    log('Minecraft ishga tushirilmoqda...');
    await window.dark.launch({ username, version, ramMb, useFabric: true });
    log("✓ Minecraft ishga tushdi.");
  } catch (e) {
    log(`✗ XATO: ${e.message}`);
  } finally {
    playBtn.disabled = false;
    titleEl.textContent = origTitle;
    subEl.textContent = origSub;
  }
};

window.dark.onProgress((p) => {
  if (p.type === 'progress' && p.total) {
    log(`${p.task || 'yuklash'}: ${Math.round((p.current/p.total)*100)}%`);
  } else if (p.msg) {
    const m = String(p.msg).slice(0, 160);
    if (m.trim()) log(`${p.type === 'data' ? '›' : '·'} ${m}`);
  }
});

log("DarkLauncher v1.4.0 tayyor — DarkMine sizni kutmoqda.");