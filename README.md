# 🍱 Kalkulator MBG
### by amranskibidi

Simulasi investasi program **Makan Bergizi Gratis (MBG)** — hitung return, durasi bertahan, dan balik modal layaknya investor saham!

---

## 📊 Data yang Digunakan

| Parameter | Nilai |
|---|---|
| Total SPPG Indonesia | 26.362 SPPG |
| Ompreng per SPPG per hari | 3.000 ompreng |
| Revenue per ompreng | Rp 1.000 |
| Modal per SPPG per hari | Rp 6.000.000 |
| Total anggaran MBG per hari | Rp 1,2 Triliun |
| Hari sekolah aktif/tahun | 220 hari |

---

## 🚀 Cara Setup & Jalankan

### Langkah 1 — Clone atau buat project baru

Kalau mau bikin dari awal:
```bash
npx create-next-app@14 kalkulator-mbg
```

Pilih opsi:
- TypeScript → **No**
- ESLint → **Yes**
- Tailwind CSS → **Yes**
- `src/` directory → **Yes**
- App Router → **Yes**
- Import alias → **No**

### Langkah 2 — Masuk ke folder project

```bash
cd kalkulator-mbg
```

### Langkah 3 — Install dependencies tambahan

```bash
npm install framer-motion recharts lucide-react
```

### Langkah 4 — Copy file-file berikut ke project kamu

Struktur file yang perlu dicopy:

```
src/
├── app/
│   ├── globals.css      ← Copy dari repo ini
│   ├── layout.jsx       ← Copy dari repo ini
│   └── page.jsx         ← Copy dari repo ini
├── components/
│   ├── BubbleBackground.jsx
│   ├── InputSection.jsx
│   ├── OmprengCharacter.jsx
│   ├── ResultsSection.jsx
│   └── StatCard.jsx
└── lib/
    └── mbgCalculator.js
```

### Langkah 5 — Jalankan development server

```bash
npm run dev
```

Buka browser dan buka: **http://localhost:3000**

---

## 🌐 Deploy ke Vercel

### Cara 1 — Via Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Login ke Vercel
vercel login

# Deploy!
vercel
```

Ikuti promptnya, dan app kamu bakal live di URL Vercel!

### Cara 2 — Via GitHub + Vercel Dashboard

1. Push project ke GitHub:
```bash
git init
git add .
git commit -m "initial commit - kalkulator mbg"
git remote add origin https://github.com/USERNAME/kalkulator-mbg.git
git push -u origin main
```

2. Buka **https://vercel.com/dashboard**
3. Klik **"New Project"**
4. Import repo dari GitHub
5. Klik **Deploy** — selesai! 🎉

### Cara 3 — Satu perintah (kalau udah ada repo GitHub)

```bash
npm run build   # pastiin build berhasil dulu
vercel --prod   # deploy ke production
```

---

## 🛠️ Scripts

```bash
npm run dev      # Development mode (http://localhost:3000)
npm run build    # Build untuk production
npm run start    # Jalankan production build
npm run lint     # Cek kode
```

---

## 📁 Struktur Project

```
kalkulator-mbg/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles + animasi
│   │   ├── layout.jsx           # Root layout + metadata
│   │   └── page.jsx             # Halaman utama
│   ├── components/
│   │   ├── BubbleBackground.jsx # Animasi bubble background
│   │   ├── InputSection.jsx     # Form input dana
│   │   ├── OmprengCharacter.jsx # Karakter anime SVG
│   │   ├── ResultsSection.jsx   # Tampilan hasil kalkulasi
│   │   └── StatCard.jsx         # Card statistik
│   └── lib/
│       └── mbgCalculator.js     # Logic kalkulasi + constants
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## 🧮 Formula Kalkulasi

### Revenue per SPPG per hari
```
3.000 ompreng × Rp 1.000 = Rp 3.000.000/hari
```

### SPPG yang Bisa Dibiayai
```
investasi / (modal_per_SPPG × 220 hari) = jumlah SPPG
```

### ROI Tahunan
```
ROI = (total_revenue_setahun / investasi) × 100%
```

### MBG Bertahan
```
hari = investasi / (Rp 1.200.000.000.000/hari)
```

### Balik Modal
```
tahun = 100% / ROI%
```

---

## ✨ Fitur

- 💰 Input dana bebas + slider logaritmik
- ⚡ Preset cepat (10Jt – 1T)
- 🍱 Karakter anime ompreng animasi
- 📊 ROI saham-like (dividend yield)
- ⏱️ Durasi MBG nasional bertahan
- 🏫 Jumlah SPPG yang bisa dibiayai
- 🏛️ Analogi "jadi presiden"
- 📱 Responsive mobile-first
- 🫧 Bubble background animation
- 🎨 UI putih-biru clean modern

---

Made with ❤️ by **amranskibidi** 🍱
