# 🌑 DarkLauncher

DarkLauncher — bu **modern, customizable va cross-platform Minecraft launcher** bo‘lib, Electron + Node.js asosida yaratilgan. Loyihaning asosiy maqsadi — foydalanuvchilarga tezkor, xavfsiz va kengaytiriladigan launcher taqdim etish.

---

## ✨ Xususiyatlar

- ⚡ **Tezkor ishlash** — optimallashtirilgan Electron interfeysi va Node.js backend.
- 🎨 **Custom UI** — TailwindCSS yordamida to‘liq o‘zgartiriladigan dizayn.
- 🔒 **Xavfsizlik** — foydalanuvchi ma’lumotlarini himoya qilish uchun token-based autentifikatsiya.
- 🌍 **Cross-platform** — Windows, Linux va macOS uchun qo‘llab-quvvatlash.
- 🔌 **Plugin tizimi** — qo‘shimcha modullar orqali kengaytirish imkoniyati.
- 🛠 **Developer-friendly** — toza kod struktura, `yarn` va `npm` bilan mos keladigan build jarayoni.

---

## 📂 Loyihaning Tuzilishi

darklauncher/
├── src/              # Frontend (React + Tailwind)
├── main/             # Electron main process
├── backend/          # Node.js API (auth, updates)
├── assets/           # Ikonlar, rasmlar, statik fayllar
├── package.json      # Asosiy konfiguratsiya
└── README.md         # Hujjat

Code

---

## 🚀 O‘rnatish

DarkLauncher’ni ishlatish uchun kodni build qilish shart emas. Siz tayyor **release fayllarini** yuklab olishingiz mumkin.

### 1. Releases bo‘limiga o‘tish
👉 [Releases](https://github.com/python-coder223/darklauncher/releases) sahifasiga kiring.

### 2. Platformangizni tanlang
- **Windows**: `.exe` faylini yuklab oling.
- **Linux**: `.AppImage` yoki `.deb` faylini yuklab oling.
- **macOS**: `.dmg` faylini yuklab oling.

### 3. O‘rnatish
- Windows: `.exe` faylini ishga tushiring.
- Linux: `chmod +x DarkLauncher.AppImage && ./DarkLauncher.AppImage`
- macOS: `.dmg` faylini ochib, `Applications` papkasiga sudrab qo‘ying.

---

## ⚙️ Konfiguratsiya

Launcher sozlamalari `.env` fayli orqali boshqariladi:

```env
API_URL=https://api.darklauncher.com
AUTH_SECRET=your_secret_key
UPDATE_CHANNEL=stable
🧑‍💻 Developer Mode (ixtiyoriy)
Agar siz kodni o‘zingiz build qilmoqchi bo‘lsangiz:

bash
git clone https://github.com/python-coder223/darklauncher.git
cd darklauncher
yarn install
yarn start
Build qilish:

bash
yarn build
📜 Litsenziya
DarkLauncher — MIT License ostida tarqatiladi. Siz kodni o‘zgartirishingiz, tarqatishingiz va o‘rganishingiz mumkin.

🤝 Hissa qo‘shish
Pull Request’lar va Issue’lar xush kelibsiz!
Agar xatolik topsangiz yoki yangi feature taklif qilmoqchi bo‘lsangiz, Issues (github.com in Bing) bo‘limiga yozing.

🌟 Screenshots
Soon...

🛡️ Ogohlantirish
DarkLauncher — community project. Mojaro yoki muammolar yuzaga kelsa, rasmiy Minecraft launcher’dan foydalanishingiz tavsiya etiladi.

Code

👉 Endi README’da foydalanuvchi **kodni build qilmasdan releases fayllarini yuklab ishlatishi** haqida to‘liq yo‘riqnoma bor.  

Xohlaysizmi, men README’ga **screensho
