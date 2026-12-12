# AppFinder Web

Frontend web untuk **AppFinder**, mesin pencari aplikasi mobile berbasis kebutuhan. Pengguna dapat mendeskripsikan kebutuhannya dalam bahasa Indonesia atau Inggris (misalnya *"catat pengeluaran harian"* atau *"offline map for hiking"*) untuk menemukan aplikasi yang sesuai dari Google Play Store dan Apple App Store.

> **Catatan cakupan:** Repositori ini hanya berisi **web frontend (Next.js)**. Layanan backend pencarian (Python FastAPI) berada di repositori terpisah.

---

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Cache Components, Partial Prefetching)
- **UI Library:** React `19.3.1`, TypeScript `5`
- **Styling & Komponen:** Tailwind CSS `4`, shadcn/ui, Lucide React
- **Validasi:** Zod `4` (validasi parameter URL dan respons API)
- **Animasi:** Motion (`motion/react`) untuk animasi intra-halaman & React `<ViewTransition>` untuk transisi rute
- **Tipografi:** `Geist` (bobot 400, 500, 600) dan `Instrument Serif` (italic 400) via `next/font/google`

---

## Memulai (Getting Started)

### 1. Instalasi dependensi

```bash
npm install
```

### 2. Konfigurasi environment

Buat file `.env.local` (opsional untuk pengembangan lokal):

```env
# URL base dari layanan FastAPI search backend (server-only, jangan pakai NEXT_PUBLIC_)
SEARCH_API_URL=
```

- Jika `SEARCH_API_URL` diisi, Server Component akan mengambil data dari backend (`GET /api/search` dan `GET /api/kategori`) dengan timeout **5 detik**.
- Jika `SEARCH_API_URL` kosong, aplikasi otomatis menggunakan data mock di `src/lib/mock/apps.json` (pencarian kata utuh tanpa stopword, filter harga/sumber/kategori, dan paginasi 10 item per halaman dijalankan di memori).

### 3. Menjalankan server pengembangan

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Perintah lainnya

```bash
npm run lint     # Menjalankan ESLint
npm run build    # Build produksi Next.js
npm run start    # Menjalankan hasil build produksi
npx tsc --noEmit # Pengecekan tipe TypeScript
```

---

## Struktur Proyek

```text
src/
├── app/
│   ├── globals.css              # Token warna DESIGN.md v3, gradasi, dan aturan reduced-motion
│   ├── layout.tsx               # Root layout (lang="id", Geist, Instrument Serif, MotionProvider)
│   ├── page.tsx                 # Beranda (/)
│   ├── cari/
│   │   ├── loading.tsx          # Fallback loading rute /cari
│   │   └── page.tsx             # Halaman hasil pencarian (/cari) sebagai Server Component
│   └── privasi/
│       └── page.tsx             # Halaman kebijakan privasi (/privasi)
├── components/
│   ├── Footer.tsx               # Footer satu baris dengan tautan Kebijakan privasi
│   ├── MotionProvider.tsx       # LazyMotion (domMax, strict) + MotionConfig reducedMotion="user"
│   ├── home/
│   │   └── HomeHero.tsx         # Panel hero Beranda (headline serif, search pill, pil kaca dekoratif)
│   ├── search/
│   │   ├── ActiveFilters.tsx    # Chip filter aktif yang dapat dihapus
│   │   ├── AppCard.tsx          # Kartu hasil aplikasi (ikon 64px, badge, rating, snippet, harga, CTA)
│   │   ├── AppIcon.tsx          # Gambar ikon lazy-load dengan fallback huruf pertama
│   │   ├── CariHeader.tsx       # Header sticky 3 kolom (/cari) + sembunyi saat scroll di mobile
│   │   ├── constants.ts         # Daftar 6 contoh query dan deskripsinya
│   │   ├── ExampleQueries.tsx   # Grid kartu contoh kebutuhan (Beranda & empty state)
│   │   ├── Filters.tsx          # Kartu filter desktop & deretan pil + bottom drawer (portal) di mobile
│   │   ├── Pagination.tsx       # Paginasi pil (10 hasil/halaman)
│   │   ├── ResultsBanner.tsx    # Banner biru jumlah hasil & query dengan animasi hitungan
│   │   ├── ResultsGrid.tsx      # Grid 2 kolom AppCard dengan animasi layout & pending dim
│   │   ├── ResultStates.tsx     # State loading (skeleton), empty, dan error
│   │   ├── RetryButton.tsx      # Tombol Coba lagi (router.refresh)
│   │   ├── SearchField.tsx      # Input pencarian pil + validasi query kosong + spinner pending
│   │   ├── SearchTransitionContext.tsx # Context useTransition untuk status pending saat navigasi
│   │   └── Snippet.tsx          # Parser aman cuplikan tag <b>...</b> tanpa dangerouslySetInnerHTML
│   └── ui/                      # Primitif shadcn/ui yang di-restyle menjadi pil
└── lib/
    ├── api/
    │   └── search.ts            # Klien backend server-only + fallback mock in-memory
    ├── mock/
    │   ├── apps.json            # Data mock aplikasi untuk pengembangan tanpa backend
    │   └── kategori-map.json    # Referensi pemetaan kategori
    ├── format.ts                # Pemformatan rating berkoma & harga (Gratis, Rupiah, Dolar)
    ├── motion.ts                # Preset spring (snappySpring, softSpring, layoutSpring)
    ├── schemas.ts               # Skema Zod & tipe turunan (z.infer)
    ├── search-url.ts            # Builder URL kanonis untuk /cari
    └── types.ts                 # Definisi tipe awal
```

---

## Halaman & Fitur Utama

1. **Beranda (`/`)**
   - Header transparan dengan logo **AppFinder**.
   - Panel hero bergradasi biru dengan headline dua baris (*Geist* + *Instrument Serif* italic), `SearchField` pil `64px` (placeholder berganti otomatis), serta 6 pil kaca dekoratif (`aria-hidden="true"`) di layar `≥ 1024px`.
   - Grid 6 kartu contoh kebutuhan (`min-h-[148px]`) dengan ikon Lucide dan deskripsi.
   - Validasi query kosong menampilkan *"Tulis kebutuhanmu dulu"* tanpa mengirim request.

2. **Hasil Pencarian (`/cari`)**
   - **URL sebagai sumber kebenaran:** `/cari?q=...&kategori=...&harga=...&sumber=...&hal=...`
   - Validasi `searchParams` menggunakan Zod; nilai tidak valid kembali ke default, kategori diverifikasi terhadap `/api/kategori`, dan nomor halaman di luar rentang otomatis diarahkan (`redirect`) ke halaman terakhir yang valid.
   - **Header sticky:** Grid 3 kolom di desktop agar `SearchField` tepat di tengah; dua baris di mobile dengan deretan pil filter horizontal dan fitur sembunyi otomatis saat scroll turun.
   - **Filter:** Segmen radio *Harga* (`Semua`, `Gratis`, `Berbayar`), segmen radio *Sumber* (`Semua`, `Play Store`, `App Store`), dan pil multi-select *Kategori* (tanpa angka jumlah). Di layar `< 1024px`, filter dibuka sebagai bottom drawer melalui `createPortal(..., document.body)`.
   - **State hasil:** Loading (6 kartu skeleton `aria-busy="true"`), Empty (kartu putih + 3 saran tanpa mengulang query saat ini), Error (`Coba lagi` dan pesan khusus `429` dengan `Retry-After`).

3. **Kebijakan Privasi (`/privasi`)**
   - Halaman teks informasional dalam kolom `720px` (berisi placeholder `TODO` untuk diisi pemilik produk).

---

## Kontrak Backend (Sisi Frontend)

Semua panggilan backend dilakukan **hanya dari server Next.js** (`import "server-only"`):

| Endpoint | Fungsi |
|---|---|
| `GET /api/search` | Mencari aplikasi (`q`, `kategori` berulang, `harga`, `sumber`, `hal`, `ukuran=10`) |
| `GET /api/kategori` | Mengambil daftar kategori beserta jumlah dokumen untuk validasi filter |

- Seluruh respons divalidasi dengan skema Zod di `src/lib/schemas.ts` sebelum dirender.
- Urutan hasil dari backend dipertahankan apa adanya (tidak disortir ulang atau disembunyikan di klien).

---

## Keamanan, Performa & Aksesibilitas

- **Header Keamanan (`next.config.ts`):** Mengatur `Content-Security-Policy` (mengizinkan host ikon `is1-ssl.mzstatic.com` dan `play-lh.googleusercontent.com` pada `img-src`), `X-Content-Type-Options: nosniff`, dan `Referrer-Policy: strict-origin-when-cross-origin`.
- **Anti-XSS:** Teks cuplikan (`cuplikan`) dipecah secara aman pada tag `<b>...</b>` menjadi node teks biasa dan `<strong>` di `Snippet.tsx` tanpa `dangerouslySetInnerHTML`.
- **Aksesibilitas (WCAG 2.1 AA):** `lang="id"`, label tersembunyi pada input pencarian, ukuran font input minimal `16px`, `aria-live="polite"` pada ringkasan hasil, dukungan keyboard penuh (termasuk tombol `Escape` untuk menutup drawer), target sentuh minimal `44px` di mobile, serta dukungan `prefers-reduced-motion` untuk Motion dan View Transitions.
- **Responsif:** Dirancang mulai dari lebar `360px` tanpa scroll horizontal hingga `1536px` (`max-w-[1200px]`).

---

## Dokumen Referensi Internal

- `DESIGN.md` — Sumber kebenaran visual (palet, tipografi, komponen, motion, responsif, dan daftar larangan UI).
- `AGENTS.md` — Aturan perilaku aplikasi, kontrak data, keamanan, dan standar kode.
