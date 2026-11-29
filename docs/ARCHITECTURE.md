# LokerLens — Architecture

**Status:** Draft v1 · **Tanggal:** 29 November 2026

---

## 1. Tech Stack

| Lapisan | Teknologi | Alasan |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Routing bawaan dan API route di satu proyek |
| Styling | Tailwind CSS | Materi kuliah |
| Auth + Database | Supabase (Auth, Postgres, RLS) | Auth siap pakai, data terisolasi per user |
| AI | Groq API (via API route) | Cepat dan gratis untuk skala tugas kuliah |
| Ikon | lucide-react | Ringan, konsisten |
| Parsing file (tahap 4–5) | pdf.js, mammoth.js, Tesseract.js | Dijalankan di browser, file tidak disimpan |
| Grafik (tahap 6) | Recharts atau Chart.js | Radar/bar chart |

Pilihan yang sengaja dihindari agar mudah dijelaskan: server actions, streaming, state management library, dan middleware yang rumit.

## 2. Gambaran Arsitektur

```
┌────────────────────────── Browser ──────────────────────────┐
│  Halaman & komponen (React)                                  │
│  - state wizard /analyze (useState)                          │
│  - hitung skor (lib/core/scoring)                            │
│  - parse CV/gambar (tahap 4–5)                               │
└───────┬───────────────────────────────────────┬──────────────┘
        │ fetch /api/*                          │ supabase-js (anon key + sesi user)
        ▼                                       ▼
┌─────────────────────┐                ┌─────────────────────────┐
│  Next.js API Route  │                │  Supabase               │
│  (server)           │                │  - Auth                 │
│  - GROQ_API_KEY     │                │  - Postgres + RLS       │
│  - validasi output  │                └─────────────────────────┘
└─────────┬───────────┘
          ▼
    ┌───────────┐
    │ Groq API  │
    └───────────┘
```

**Prinsip utama**
1. **API key Groq tidak pernah ke browser.** Semua panggilan Groq lewat API route.
2. **Skor dihitung di kode**, bukan oleh AI.
3. **Output AI selalu divalidasi** sebelum dipakai atau dikirim ke client.
4. **Data user diamankan oleh RLS**, jadi client boleh membaca/menulis Supabase langsung tanpa API route tambahan.
5. **`lib/core/` bebas React**, sehingga bisa dipakai ulang di versi vanilla.

## 3. Struktur Direktori

```
lokerlens/
├─ app/
│  ├─ layout.tsx                    # Navbar, Footer, Toaster, metadata
│  ├─ page.tsx                      # Landing (hero + carousel fitur)
│  ├─ globals.css
│  ├─ analyze/
│  │  └─ page.tsx                   # Wizard 3 langkah
│  ├─ roadmap/
│  │  └─ [skill]/page.tsx           # Roadmap per skill
│  ├─ login/
│  │  └─ page.tsx                   # Tab Masuk / Daftar
│  ├─ dashboard/
│  │  ├─ page.tsx                   # Riwayat + progres roadmap
│  │  └─ [id]/page.tsx              # Detail satu analisis
│  ├─ auth/
│  │  └─ callback/route.ts          # Tukar kode konfirmasi email jadi sesi
│  └─ api/
│     ├─ extract-skills/route.ts    # Teks loker → skill
│     ├─ explain/route.ts           # Hasil skor → deskripsi
│     └─ extract-cv/route.ts        # Teks CV → skill + level (login)
│
├─ components/
│  ├─ layout/      Navbar.tsx, Footer.tsx
│  ├─ landing/     Hero.tsx, FeatureCarousel.tsx
│  ├─ analyze/     Stepper.tsx, JobInput.tsx, SkillChecklist.tsx,
│  │               SkillCard.tsx, LevelPicker.tsx, CvUploader.tsx,
│  │               ResultCard.tsx, GapList.tsx
│  ├─ roadmap/     RoadmapSteps.tsx
│  ├─ dashboard/   HistoryCard.tsx, ProgressBar.tsx
│  ├─ auth/        AuthTabs.tsx, LoginForm.tsx, RegisterForm.tsx
│  └─ ui/          Button.tsx, Card.tsx, Modal.tsx, Toast.tsx, Skeleton.tsx
│
├─ lib/
│  ├─ core/                         # TANPA import React atau Next
│  │  ├─ types.ts                   # Tipe: Skill, JobSkill, Analysis, dll.
│  │  ├─ constants.ts               # Level, importance, kategori
│  │  ├─ canonical-skills.ts        # Daftar skill + has_roadmap
│  │  ├─ scoring.ts                 # Rumus skor + gap
│  │  ├─ validate.ts                # Validasi output AI
│  │  ├─ prompts.ts                 # System prompt + skema JSON
│  │  └─ roadmaps.json              # Roadmap manual
│  ├─ server/
│  │  └─ groq.ts                    # Klien Groq (server only)
│  ├─ supabase/
│  │  ├─ client.ts                  # Untuk komponen client
│  │  └─ server.ts                  # Untuk server component / route
│  └─ file/                         # Tahap 4–5
│     ├─ parse-pdf.ts
│     ├─ parse-docx.ts
│     └─ ocr.ts
│
├─ docs/                            # PRD.md, ARCHITECTURE.md, API.md, DATABASE.md
├─ .env.local                       # Tidak di-commit
├─ .env.example                     # Contoh variabel, di-commit
└─ package.json
```

## 4. Peta Halaman

| Rute | Akses | Fungsi | Jenis komponen |
|---|---|---|---|
| `/` | Publik | Landing | Server |
| `/analyze` | Publik (fitur tertentu butuh login) | Wizard analisis | Client (banyak state) |
| `/roadmap/[skill]` | Publik (progres butuh login) | Roadmap skill | Server + bagian client untuk centang |
| `/login` | Publik | Masuk / Daftar | Client (form) |
| `/dashboard` | Login | Riwayat dan progres | Server (cek sesi) + client |
| `/dashboard/[id]` | Login | Detail analisis | Server |
| `/auth/callback` | Sistem | Konfirmasi email | Route handler |

**Client vs server component**
- Server component: halaman yang tidak butuh interaksi, atau yang perlu cek sesi di server.
- Client component (`"use client"`): apa pun yang memakai `useState`, event klik, atau form. Wizard `/analyze` sepenuhnya client.
- Aturan sederhana: mulai dari server component, jadikan client hanya jika butuh interaksi.

## 5. Alur Data

### 5.1 Analisis (guest dan login)
```
JobInput ──(teks)──▶ POST /api/extract-skills ──▶ Groq
                              │
                         validateExtraction()
                              ▼
                   skills[] ──▶ state halaman /analyze
SkillChecklist ──(userLevels)──▶ calcMatch() di client ──▶ score + gaps
ResultCard ──(score, gaps)──▶ POST /api/explain ──▶ Groq ──▶ deskripsi
(login) ──▶ simpan ke Supabase: analyses + analysis_skills
```

### 5.2 Auth
```
LoginForm ──▶ supabase.auth.signInWithPassword / signUp
          ──▶ sesi disimpan Supabase (cookie)
Navbar    ──▶ membaca sesi, tampilkan Login atau menu profil
/dashboard ─▶ server cek sesi, tidak ada sesi → redirect /login
```

### 5.3 Upload CV (login)
```
CvUploader ──▶ parse-pdf / parse-docx di browser ──▶ teks CV
           ──▶ POST /api/extract-cv (server cek sesi) ──▶ Groq
           ──▶ [{name, level}] ──▶ isi otomatis SkillChecklist
```

### 5.4 Upload gambar (login)
```
JobInput (tab Gambar) ──▶ ocr.ts (Tesseract.js, browser) ──▶ teks
                      ──▶ tampil di textarea untuk dikoreksi ──▶ alur 5.1
```
*(Jika memilih model vision Groq, ganti dengan satu API route tambahan; lihat API.md.)*

## 6. State Wizard `/analyze`

State hidup di `useState` halaman `/analyze`:

| State | Isi |
|---|---|
| `step` | 1, 2, atau 3 |
| `jobText` | Teks loker (dipertahankan saat user kembali) |
| `extraction` | `{ jobTitle, skills[] }` hasil ekstraksi |
| `userLevels` | `Record<namaSkill, level 0–4>` |
| `result` | `{ score, gaps }` |
| `explanation` | Deskripsi AI (nullable, menyusul) |
| `status` | `idle`, `loading`, `error` |

Data baru masuk database saat hasil jadi, dan hanya untuk user login.

## 7. Keamanan

| Aspek | Penanganan |
|---|---|
| API key Groq | Hanya di `.env.local` sebagai `GROQ_API_KEY`, dibaca di API route |
| Supabase anon key | Boleh publik (`NEXT_PUBLIC_*`) karena keamanan ada di RLS |
| Service role key Supabase | Tidak dipakai di proyek ini |
| Isolasi data | RLS: user hanya akses baris miliknya (lihat DATABASE.md) |
| Rute terkunci | Dicek di server (`/dashboard`, `/api/extract-cv`) |
| Input user | Batasi panjang teks, validasi output AI sebelum dipakai |
| Repo | `.env.local` di `.gitignore`, sediakan `.env.example` |

## 8. Variabel Lingkungan

| Variabel | Dipakai di | Publik? |
|---|---|---|
| `GROQ_API_KEY` | API route | Tidak |
| `NEXT_PUBLIC_SUPABASE_URL` | Client dan server | Ya |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client dan server | Ya |

## 9. Penanganan Error

| Situasi | Perilaku |
|---|---|
| Groq rate limit / gagal | API route mengembalikan kode error terstandar, UI menampilkan toast + tombol coba lagi |
| Output AI tidak valid | Server mencoba sekali lagi, jika tetap gagal kembalikan error |
| Tidak ada skill terdeteksi | UI tampilkan pesan khusus, kembali ke Step 1 |
| Deskripsi AI gagal | Skor tetap tampil, deskripsi diganti teks cadangan |
| Sesi habis | Redirect ke `/login`, kembali ke halaman asal setelah login |

## 10. Rencana Versi Vanilla (untuk presentasi)

Folder `lib/core/` sengaja bebas React dan Next sehingga bisa dipakai ulang:

| Dari Next.js | Menjadi |
|---|---|
| Komponen JSX | Fungsi/render DOM manual atau file HTML + JS |
| `app/api/*` | Supabase Edge Function atau server Express kecil |
| Routing `app/` | Beberapa file HTML atau hash routing |
| `lib/core/*` | Dipakai apa adanya (ubah ke JS) |

Fitur yang dipangkas di versi presentasi sebaiknya diputuskan nanti (kandidat: upload gambar, grafik, perbandingan loker).

## 11. Keputusan Terbuka

- Proteksi `/dashboard`: cek sesi di halaman saja, atau memakai middleware (disarankan Supabase untuk refresh sesi, tapi menambah kompleksitas).
- OCR gambar: Tesseract.js di browser atau model vision Groq.
- Library grafik: Recharts atau Chart.js.
- Roadmap AI untuk skill di luar daftar manual: dikerjakan atau tidak.