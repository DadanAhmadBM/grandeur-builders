# Turner Construction — Landing Page

Landing page profesional untuk perusahaan konstruksi, dibangun dengan **Next.js 14**, **Tailwind CSS**, dan **Framer Motion**.

---

## 🚀 Tech Stack

| Tech | Versi | Kegunaan |
|------|-------|---------|
| Next.js | 14.x | Framework React (App Router) |
| React | 18.x | UI Library |
| Tailwind CSS | 3.x | Utility-first styling |
| Framer Motion | 11.x | Animasi & transisi |

---

## 📁 Struktur Folder

```
turner-construction/
├── app/
│   ├── globals.css       # Global styles + Tailwind imports
│   ├── layout.js         # Root layout (fonts, metadata)
│   └── page.js           # Halaman utama (merakit semua section)
├── components/
│   ├── Navbar.jsx         # Navigasi sticky + mobile menu
│   ├── HeroSection.jsx    # Hero dengan parallax scroll
│   ├── AboutSection.jsx   # About + stats bento grid
│   ├── ServicesSection.jsx # Grid layanan 2x2
│   ├── WhyChooseUs.jsx    # 4 value cards + header display
│   └── Footer.jsx         # Footer dengan kontak
├── public/               # Aset statis
├── next.config.js        # Konfigurasi Next.js
├── tailwind.config.js    # Design tokens & kustomisasi
├── postcss.config.js
└── package.json
```

---

## ⚙️ Cara Menjalankan

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### 3. Build untuk production

```bash
npm run build
npm run start
```

---

## 🎨 Fitur Animasi (Framer Motion)

- **Navbar** — slide-in dari atas saat pertama load; mobile menu dengan AnimatePresence
- **Hero** — staggered reveal untuk setiap elemen; parallax scroll pada background; floating crane animation
- **About** — fade-in + slide dari kiri saat masuk viewport; stat cards muncul berurutan
- **Services** — kartu muncul saat scroll dengan delay bertahap; image scale on hover
- **Why Choose Us** — display heading animate saat masuk; value cards dengan offset dan hover lift
- **Scroll indicator** — animasi bounce loop di hero

---

## 🎨 Design System

### Warna Utama

| Token | Value | Penggunaan |
|-------|-------|-----------|
| `primary-navy` | `#0a192f` | Background gelap, teks utama |
| `accent-gold` | `#c5a059` | Aksen, hover state, heading hero |
| `secondary` | `#735c00` | Label caps, icon, border aksen |
| `primary` | `#000000` | Teks body, border kartu |
| `surface` | `#f8f9fa` | Background section terang |
| `primary-container` | `#0d1c32` | Background section gelap (Why Choose Us) |

### Tipografi

| Font | Penggunaan |
|------|-----------|
| **Anton** | Display, headline (semua teks besar) |
| **Inter** | Body text, paragraf |
| **JetBrains Mono** | Label caps, tags, kode |

---

## 📸 Images

Gambar menggunakan URL dari Google's hosted images (domain `lh3.googleusercontent.com`) yang sudah dikonfigurasi di `next.config.js`.

Untuk production, ganti dengan gambar sendiri di folder `/public` atau gunakan layanan seperti Cloudinary/Vercel Blob.

---

## 🌐 Deploy ke Vercel

```bash
npx vercel
```

Atau connect repository ke [vercel.com](https://vercel.com) untuk auto-deploy.
