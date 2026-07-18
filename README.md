# Craftfolio

Portfolio pribadi bertema voxel ala Minecraft: Hero dengan pulau blok 3D interaktif (bisa diputar & ditambang), daftar karya dari Supabase, dan dashboard admin CRUD dengan upload gambar ke Supabase Storage.

**Stack:** React 18 + Vite, Tailwind CSS, Framer Motion, Lenis (smooth scroll), Three.js + React Three Fiber/Drei (dunia voxel), Supabase (Auth + Database + Storage).

## 1. Instalasi

```bash
npm install
cp .env.example .env
```

Isi `.env` dengan kredensial kamu (lihat langkah 2 di bawah).

## 2. Setup Supabase

1. Buat project baru di [supabase.com](https://supabase.com).
2. Buka **SQL Editor** dan jalankan isi file `supabase/schema.sql` — ini akan membuat:
   - Tabel `portfolios` (title, description, image_url, image_path, timestamps)
   - Row Level Security: publik hanya bisa **membaca**, hanya user yang login (admin) yang bisa insert/update/delete
   - Bucket Storage `portfolio-images` (public) beserta policy read publik / write khusus authenticated
3. Buka **Authentication > Users > Add user** dan buat satu akun admin (email + password). Tidak ada halaman sign-up publik di aplikasi ini secara sengaja — hanya kamu yang bisa login ke `/admin`.
4. Salin **Project URL** dan **anon public key** dari **Project Settings > API** ke `.env`:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## 3. Jalankan secara lokal

```bash
npm run dev
```

Buka `http://localhost:5173`. Dashboard admin ada di `/admin/login`.

## 4. Build & Deploy ke Vercel

```bash
npm run build
```

Lewat Vercel dashboard atau CLI (`vercel`):

1. Import repo ini di Vercel.
2. Set **Environment Variables** di project settings (sama seperti isi `.env`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Framework preset: **Vite** (otomatis terdeteksi lewat `vercel.json`).
4. Deploy.

## Struktur proyek

```
src/
  components/
    hero/       # VoxelWorld (lazy R3F canvas) + islandData (generator) + hero content
    portfolio/  # grid, card, modal (public listing, gaya "inventory slot")
    about/      # about/stack section
    admin/      # protected route, form, table
    layout/     # navbar (hotbar), footer
    ui/         # button, container, section heading, loader (semua bergaya blocky)
    ErrorBoundary.jsx
  hooks/        # useLenis, useAuth, usePortfolios
  lib/          # supabase client, utils
  pages/        # Home, NotFound, admin/AdminLogin, admin/AdminDashboard
  services/     # portfolioService (CRUD + storage upload)
supabase/
  schema.sql    # table, RLS policies, storage bucket + policies
```

## Tema Minecraft/voxel

- Palet warna & font pixel (`Press Start 2P` untuk heading, `VT323` untuk body) diatur lewat variabel CSS di `src/index.css` dan `tailwind.config.js` (`grass`, `dirt`, `stone`, `sky`, `sun`).
- Kelas utility `panel` + `pixel-border` menggantikan glassmorphism — background solid dengan bevel pixel, bukan blur.
- Kelas `mc-btn` mereplikasi tombol khas Minecraft: bevel terang di kiri-atas, gelap di kanan-bawah, dan bergeser 2px saat ditekan.
- Hero menampilkan pulau voxel prosedural (`src/components/hero/islandData.js`) yang dirender dengan `@react-three/fiber` — bisa diputar/di-zoom (OrbitControls) dan setiap balok grass/dirt/stone bisa diklik untuk "ditambang" (hancur dengan animasi lalu hilang), dengan penghitung skor di pojok kanan atas.

## Optimasi performa

- Rute admin (`/admin/*`) di-*lazy-load* terpisah dari halaman publik.
- Three.js + `@react-three/fiber`/`drei` (dependency terberat di proyek ini) hanya dimuat lewat `React.lazy` di dalam Hero, dan dipisah ke chunk vendor sendiri (`vendor-three`) di `vite.config.js` — tidak membebani initial load, dan cache browser tidak perlu diunduh ulang saat kode komponen lain berubah.
- Gambar portofolio memakai `loading="lazy"` + `decoding="async"`.
- Smooth scroll (Lenis) otomatis nonaktif jika user mengaktifkan `prefers-reduced-motion`.
- `ErrorBoundary` membungkus scene 3D dan seluruh aplikasi, jadi kegagalan render (mis. env var salah) tidak menyebabkan halaman putih kosong.

> **Catatan penamaan file (Windows):** hindari dua file dalam folder yang sama yang namanya cuma beda huruf besar/kecil (mis. `VoxelIsland.jsx` vs `voxelIsland.js`) — NTFS default bersifat case-insensitive dan pernah menyebabkan Vite salah resolve import saat build. Modul generator pulau sengaja dinamai `islandData.js` untuk menghindari ini.
