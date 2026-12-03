# StackMatch

> **Lihat skill yang dicari loker, tahu skill mana yang perlu kamu kejar.**

StackMatch adalah aplikasi web analisis kecocokan skill berbasis AI dan penilaian deterministik untuk membantu pencari kerja, mahasiswa, dan *career switcher* memetakan kesiapan mereka terhadap sebuah lowongan kerja—lengkap dengan daftar *skill gap*, tabel ringkasan penilaian, serta **30 roadmap belajar terkurasi**.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-149eca?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_Postgres-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)
[![Groq](https://img.shields.io/badge/Groq-openai%2Fgpt--oss--20b-f55036?style=flat-square)](https://groq.com/)

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Hak Akses: Guest vs Login](#hak-akses-guest-vs-login)
- [Arsitektur & Rumus Penilaian](#arsitektur--rumus-penilaian)
- [Tech Stack](#tech-stack)
- [Struktur Proyek](#struktur-proyek)
- [Memulai Secara Lokal](#memulai-secara-lokal)
- [Spesifikasi API](#spesifikasi-api)
- [Dokumentasi Teknis](#dokumentasi-teknis)

---

## Fitur Utama

- **Ekstraksi Skill Lowongan Berbasis AI** — Tempel teks lowongan kerja dan sistem akan mengekstrak posisi serta daftar skill terstruktur ke dalam **58 skill kanonik** (teknis & *soft skill*) lengkap dengan kategori (`Wajib` / `Nilai Tambah`) dan target level minimal (`1–4`).
- **Skor Kecocokan Deterministik & Objektif** — Perhitungan skor dilakukan murni di kode (`lib/core/scoring.ts`), bukan tebakan AI, sehingga hasilnya konsisten, terukur, dan dapat dijelaskan.
- **Ringkasan Mentor AI & Salin Hasil** — Setelah skor dihitung, AI menyusun ringkasan objektif berisi kekuatan kandidat dan prioritas *gap* yang perlu segera ditutup, dilengkapi tabel ringkasan penilaian skill serta tombol **Salin Ringkasan** untuk berbagi hasil secara instan.
- **30 Roadmap Belajar Terkurasi & Video Pengenalan** — Setiap *gap* skill teknis langsung terhubung ke panduan belajar bertahap, referensi dokumentasi resmi (`lib/core/roadmaps.json`), pencarian cepat skill (`Cari Skill`), serta video pengenalan YouTube tersemat untuk 15 skill utama.
- **Audio Fokus Belajar** — Pemutar audio latar (*focus loop*) terintegrasi di bilah navigasi untuk menemani sesi belajar, yang otomatis dijeda saat pengguna memutar video YouTube di halaman roadmap.
- **OCR Poster Loker & Ekstraksi CV di Browser** — Pembacaan gambar poster loker (`Tesseract.js`) serta parsing CV PDF (`pdfjs-dist`) dan Word `.docx` (`mammoth`) berjalan sepenuhnya di browser sehingga file asli pengguna tidak pernah disimpan di server.
- **Profil, Skill Tersimpan, & Riwayat Analisis** — Pengguna terdaftar dapat menyimpan riwayat analisis, mengelola daftar skill pribadi untuk *auto-prefill* checklist, dan melacak progres checklist roadmap dengan isolasi data berbasis **Row Level Security (RLS)**.

---

## Hak Akses: Guest vs Login

| Fitur | Guest | Pengguna Login |
| :--- | :---: | :---: |
| Analisis teks lowongan, penilaian skill & hasil skor | ✅ | ✅ |
| Akses 30 roadmap belajar | ✅ | ✅ |
| Upload & OCR gambar poster lowongan | ❌ | ✅ |
| Upload CV (PDF / DOCX) untuk isi skill otomatis | ❌ | ✅ |
| Simpan & kelola riwayat analisis | ❌ | ✅ |
| Sinkronisasi progres langkah roadmap & profil skill | ❌ | ✅ |

---

## Arsitektur & Rumus Penilaian

### Alur Data

```text
Browser (Next.js Client)
  ├─ Input Teks / OCR Gambar ──▶ POST /api/extract-skills ──▶ Groq API (Server)
  │                                     │ validateExtraction()
  │                                     ▼
  ├─ Checklist Skill & CV    ──▶ calcMatch() (Deterministik di Client)
  │                                     │
  ├─ Hasil Skor & Gap        ──▶ POST /api/explain        ──▶ Groq API (Server)
  └─ Auth, Profil, Riwayat   ◀──▶ Supabase (Auth + Postgres RLS)
```

### Rumus Skor (`calcMatch`)

Setiap skill yang diekstrak memiliki target level minimal ($L_{\text{min}} \in \{1, 2, 3, 4\}$) dan level pengguna ($L_{\text{user}} \in \{0, 1, 2, 3, 4\}$):

- **Rasio per skill:** $\text{ratio} = \min\left(\frac{L_{\text{user}}}{L_{\text{min}}}, 1\right)$
- **Bobot:** `required` (Wajib) = `1.0`, `nice_to_have` (Nilai Tambah) = `0.5`
- **Skor akhir:**

$$\text{Skor} = \text{round}\left(\frac{\sum (\text{ratio} \times \text{bobot})}{\sum \text{bobot}} \times 100\right)$$

Skill dengan $\text{ratio} < 1$ otomatis masuk ke daftar **Gap**, diurutkan berdasarkan skill wajib terlebih dahulu lalu defisit terbesar.

### Prinsip Keamanan
1. **API Key AI Server-Only** — `GROQ_API_KEY` tidak pernah dikirim ke browser; seluruh panggilan ke Groq melewati Route Handler Next.js (`app/api/*`).
2. **Validasi Output AI** — Seluruh JSON dari LLM divalidasi dan dinormalisasi terhadap daftar 58 skill kanonik (`lib/core/validate.ts`).
3. **Privasi Dokumen** — Parsing PDF, DOCX, dan OCR dilakukan lokal di browser.
4. **Row Level Security (RLS)** — Seluruh tabel Supabase (`profiles`, `analyses`, `analysis_skills`, `roadmap_progress`, `user_skills`) dilindungi oleh kebijakan `auth.uid()`.

---

## Tech Stack

| Lapisan | Teknologi | Versi |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router + Turbopack) | `16.4.6` |
| **UI & Bahasa** | React, React DOM, TypeScript | `19.3.0`, `^5` |
| **Styling & Ikon** | Tailwind CSS, `lucide-react` | `4.3.3`, `^1.84.0` |
| **Animasi & Scroll** | `framer-motion`, `lenis` | `^14.14.0`, `^1.3.30` |
| **Auth & Database** | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) | `^2.119.2`, `^0.12.7` |
| **AI / LLM** | Groq REST API (`openai/gpt-oss-20b`) | — |
| **Browser File Parsing** | `pdfjs-dist`, `mammoth`, `tesseract.js` | `^6.5.438`, `^1.13.0`, `^7.0.0` |

---

## Struktur Proyek

```text
loker-lens/
├─ app/
│  ├─ page.tsx                      # Landing page & Skill Analyzer
│  ├─ analyze/
│  │  ├─ page.tsx
│  │  ├─ skills/page.tsx            # Checklist & penilaian level skill
│  │  └─ result/page.tsx            # Skor kecocokan, penjelasan AI & gap
│  ├─ roadmap/[skill]/page.tsx      # 30 roadmap belajar per skill
│  ├─ login/page.tsx                # Halaman Masuk & Daftar
│  ├─ profile/
│  │  ├─ page.tsx                   # Profil akun, skill tersimpan & progres
│  │  └─ riwayat/
│  │     ├─ page.tsx                # Daftar riwayat analisis
│  │     └─ [id]/page.tsx           # Detail riwayat analisis
│  ├─ auth/callback/route.ts        # Handler konfirmasi email Supabase
│  └─ api/
│     ├─ extract-skills/route.ts    # POST: Teks loker → skill kanonik
│     ├─ extract-cv/route.ts        # POST: Teks CV → skill & level (login)
│     └─ explain/route.ts           # POST: Skor & gap → ringkasan AI
├─ components/                      # Komponen UI modular (analyze, auth, dashboard, landing, layout, roadmap, ui)
├─ lib/
│  ├─ core/                         # Domain logic murni bebas React/Next
│  ├─ file/                         # Parser PDF, DOCX, & OCR di browser
│  ├─ server/                       # Klien Groq & helper response API
│  └─ supabase/                     # Browser & Server Supabase client
├─ public/
│  ├─ hero/                         # Aset gambar marquee halaman utama
│  └─ media/focus-loop.wav          # Audio latar mode fokus belajar
├─ supabase/schema.sql              # Skema tabel Postgres & kebijakan RLS
└─ docs/                            # PRD, Architecture, API, Database, Tech Stack
```

---

## Memulai Secara Lokal

### Prasyarat
- **Node.js** v20+ dan **npm**
- Akun & proyek [Supabase](https://supabase.com/)
- API Key [Groq](https://console.groq.com/)

### 1. Instalasi Dependensi

```bash
git clone <repository-url>
cd loker-lens
npm install
```

### 2. Setup Database Supabase

1. Buka **SQL Editor** di dashboard Supabase Anda.
2. Salin dan jalankan seluruh isi file [`supabase/schema.sql`](./supabase/schema.sql) untuk membuat 5 tabel beserta indeks dan kebijakan RLS.
3. Pada **Authentication → URL Configuration**, tambahkan `http://localhost:3000/auth/callback` ke daftar **Redirect URLs**.

### 3. Konfigurasi Environment Variables

Salin `.env.local.example` menjadi `.env.local`:

```bash
cp .env.local.example .env.local
```

Isi variabel berikut di `.env.local`:

```env
# Groq API Key (khusus server, jangan gunakan prefix NEXT_PUBLIC_)
GROQ_API_KEY=your_groq_api_key_here

# Supabase (kunci publik, diamankan oleh Row Level Security)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key_here
```

*(Opsional: aplikasi juga mendukung `NEXT_PUBLIC_SUPABASE_ANON_KEY` sebagai alternatif `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, serta `GROQ_MODEL` untuk mengganti model default `openai/gpt-oss-20b`.)*

### 4. Jalankan Server Development

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Perintah Lainnya

```bash
npm run build   # Build aplikasi untuk produksi
npm run start   # Jalankan hasil build produksi
npm run lint    # Jalankan pemeriksaan ESLint
```

---

## Spesifikasi API

| Endpoint | Metode | Akses | Deskripsi |
| :--- | :---: | :---: | :--- |
| `/api/extract-skills` | `POST` | Publik | Mengekstrak `jobTitle` dan daftar skill kanonik dari `jobText` (50–8000 karakter). |
| `/api/explain` | `POST` | Publik | Menghasilkan ringkasan penjelasan berdasarkan `jobTitle`, `score`, `matched`, dan `gaps`. |
| `/api/extract-cv` | `POST` | Login | Mengekstrak skill dan estimasi level kandidat dari `cvText` (50–15000 karakter). |
| `/auth/callback` | `GET` | Sistem | Menukar `code` konfirmasi email Supabase menjadi sesi login. |

---

## Dokumentasi Teknis

Rincian spesifikasi dan keputusan desain tersedia di folder [`docs/`](./docs):

- [`docs/PRD.md`](./docs/PRD.md) — Product Requirements Document & alur pengguna
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Arsitektur sistem & alur data
- [`docs/API.md`](./docs/API.md) — Kontrak request/response & kode error API
- [`docs/DATABASE.md`](./docs/DATABASE.md) — Relasi tabel Supabase & kebijakan RLS
- [`docs/TECH_STACK.md`](./docs/TECH_STACK.md) — Daftar lengkap teknologi & versi
