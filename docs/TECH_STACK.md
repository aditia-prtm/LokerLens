# StackMatch — Tech Stack & Peta Penggunaan

**Status:** Aktif · **Tanggal:** 3 Desember 2026
Dokumen ini mencatat seluruh teknologi, library, dan layanan eksternal yang dipakai di **StackMatch** beserta lokasi penggunaannya. Perbarui dokumen ini setiap kali menambah atau mengganti stack.

---

## 1. Ringkasan Stack

| Lapisan | Teknologi | Versi (`package.json`) | Peran Utama |
|---|---|---|---|
| Framework | Next.js (App Router + Turbopack) | `16.4.6` | Routing halaman, SSR/Partial Prerender, dan API Route |
| UI Library | React & React DOM | `19.3.0` | Komponen antarmuka dan state interaktif |
| Bahasa | TypeScript | `^5` | Type safety di domain logic, API, dan komponen |
| Styling | Tailwind CSS + `@tailwindcss/turbopack` | `4.3.3` | Utility-first styling dan desain responsif |
| Animasi & Scroll | `framer-motion`, `lenis` | `^14.14.0`, `^1.3.30` | Animasi transisi UI & smooth scrolling |
| Ikon | `lucide-react` | `^1.84.0` | Ikon UI yang konsisten dan ringan |
| Auth & Database | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) | `^2.119.2`, `^0.12.7` | Autentikasi email/password, sesi cookie SSR, Postgres + RLS |
| AI / LLM | Groq API (`openai/gpt-oss-20b`) | REST API | Ekstraksi skill loker, ekstraksi CV, dan ringkasan hasil |
| Parsing PDF | `pdfjs-dist` | `^6.5.438` | Ekstraksi teks CV PDF langsung di browser |
| Parsing Word | `mammoth` | `^1.13.0` | Ekstraksi teks CV `.docx` langsung di browser |
| OCR Gambar | `tesseract.js` | `^7.0.0` | Pembacaan teks poster/screenshot loker (`ind+eng`) di browser |
| Linter | ESLint + `eslint-config-next` | `^9`, `16.4.6` | Pengecekan kualitas kode dan aturan React/Next |

---

## 2. Detail Penggunaan per Teknologi

### 2.1 Next.js (`16.4.6`) & React (`19.3.0`)
- **Konfigurasi:** `next.config.ts` mengaktifkan `cacheComponents: true`, `partialPrefetching: true`, dan loader `@tailwindcss/turbopack`.
- **Halaman App Router:**
  - `app/layout.tsx`: Root layout (`DM_Sans` & `Bricolage_Grotesque` fonts, `ToastProvider`, `LoadingScreen`, `SmoothScroll`, `Navbar` dalam `<Suspense>`, `Footer`).
  - `app/page.tsx`: Landing page (`JobAnalyzerSection` + `FeatureCarousel`).
  - `app/analyze/page.tsx`, `app/analyze/skills/page.tsx`, `app/analyze/result/page.tsx`: Alur 3 langkah analisis (input loker, checklist skill & upload CV, serta hasil skor, tabel ringkasan, dan penjelasan AI).
  - `app/roadmap/[skill]/page.tsx`: Halaman roadmap per skill (Server Component dengan `<Suspense>`, pencarian cepat skill, dan embed video pengenalan YouTube).
  - `app/login/page.tsx`: Halaman Masuk & Daftar (`AuthTabs` dalam `<Suspense>`).
  - `app/profile/page.tsx`, `app/profile/riwayat/page.tsx`, `app/profile/riwayat/[id]/page.tsx`: Halaman profil akun, skill tersimpan, progres roadmap, dan riwayat analisis (Server Component dengan `await connection()` dari `next/server` di dalam `<Suspense>`).
  - `app/not-found.tsx`: Halaman 404 kustom.
- **Route Handlers (Backend):**
  - `app/api/extract-skills/route.ts` — `POST /api/extract-skills`
  - `app/api/explain/route.ts` — `POST /api/explain`
  - `app/api/extract-cv/route.ts` — `POST /api/extract-cv`
  - `app/auth/callback/route.ts` — `GET /auth/callback` (tukar `code` konfirmasi email menjadi sesi cookie)

### 2.2 TypeScript (`^5`) & Domain Core (`lib/core/`)
Folder `lib/core/` sengaja dibuat **tanpa import React maupun Next.js** agar murni TypeScript dan bisa dipakai ulang:
- `lib/core/types.ts`: Kontrak tipe (`ExtractedSkill`, `MatchResult`, `RoadmapData`, `AnalysisRecord`, `ApiErrorCode`, dll.).
- `lib/core/constants.ts`: Skala level `0–4`, bobot `required` (`1`) & `nice_to_have` (`0.5`), batas panjang teks, dan `getScoreInterpretation()`.
- `lib/core/canonical-skills.ts`: Daftar 58 skill kanonik + flag `has_roadmap` + helper slug (`skillSlug`, `findCanonicalSkillBySlug`).
- `lib/core/analyze-session.ts`: Helper penyimpanan state sementara antar rute `/analyze` → `/analyze/skills` → `/analyze/result` di `sessionStorage`.
- `lib/core/scoring.ts`: Rumus deterministik `calcMatch()`.
- `lib/core/validate.ts`: Validasi & normalisasi output JSON AI (`validateExtraction`, `validateCvExtraction`).
- `lib/core/prompts.ts`: System & user prompt untuk Groq.
- `lib/core/roadmaps.json` & `lib/core/roadmaps.ts`: Data 30 roadmap belajar statis.

### 2.3 Tailwind CSS (`4.3.3`) & `lucide-react` (`^1.84.0`)
- **Konfigurasi styling:** `app/globals.css` (`@import "tailwindcss";`, `@theme inline`).
- **Komponen UI reusable (`components/ui/`):**
  - `Button.tsx`, `Card.tsx`, `LoadingScreen.tsx`, `Logo.tsx`, `Modal.tsx`, `Skeleton.tsx`, `SmoothScroll.tsx`, `Toast.tsx`.
- **Komponen fitur (`components/`):**
  - `components/layout/`: `Navbar.tsx` (dilengkapi pemutar audio fokus `public/media/focus-loop.wav` dengan auto-pause saat video YouTube diputar), `Footer.tsx`
  - `components/landing/`: `Hero.tsx`, `FeatureCarousel.tsx`
  - `components/analyze/`: `HeroMarqueeBackdrop.tsx` (`public/hero/*`), `JobAnalyzerSection.tsx`, `Stepper.tsx`, `JobInput.tsx`, `SkillChecklist.tsx`, `SkillCard.tsx`, `LevelPicker.tsx`, `CvUploader.tsx`, `ResultCard.tsx` (termasuk tombol Salin Ringkasan), `GapList.tsx` (termasuk tabel ringkasan penilaian skill)
  - `components/roadmap/`: `RoadmapSteps.tsx` (termasuk embed video pengenalan YouTube untuk 15 skill utama), `RoadmapSearchButton.tsx`
  - `components/dashboard/`: `ProfileCard.tsx`, `HistoryCard.tsx`, `ProgressBar.tsx`, `DeleteAnalysisButton.tsx`
  - `components/profile/`: `SavedSkillsCard.tsx`
  - `components/auth/`: `AuthTabs.tsx`, `LoginForm.tsx`, `RegisterForm.tsx`

### 2.4 Supabase (`@supabase/supabase-js` + `@supabase/ssr`)
- **Environment variables (`.env.local`):**
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (dengan fallback `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- **Inisialisasi:**
  - `lib/supabase/client.ts`: `createBrowserClient` untuk komponen client (`Navbar`, `LoginForm`, `RegisterForm`, `AnalyzePage`, `RoadmapSteps`, `DeleteAnalysisButton`).
  - `lib/supabase/server.ts`: `createServerClient` dengan `await cookies()` untuk Server Component & Route Handler (`/profile`, `/profile/riwayat`, `/profile/riwayat/[id]`, `/api/extract-cv`, `/auth/callback`).
- **Database & RLS (`supabase/schema.sql`):**
  - Tabel `profiles`, `analyses`, `analysis_skills`, `roadmap_progress`, `user_skills` — seluruhnya diamankan dengan Row Level Security (`auth.uid()`).

### 2.5 Groq API (`openai/gpt-oss-20b`)
- **Environment variable (`.env.local`, server-only):**
  - `GROQ_API_KEY` (tidak pernah memakai prefix `NEXT_PUBLIC_`).
  - Opsional: `GROQ_MODEL` (default `openai/gpt-oss-20b`).
- **Klien server:** `lib/server/groq.ts` (`callGroqJson`) dan `lib/server/api-response.ts`.
  - Memakai `reasoning_effort: "low"` untuk model `openai/gpt-oss-*` dan `max_completion_tokens: 4096` (1500 untuk `explain`).
  - Auto-retry tanpa `response_format` jika Groq mengembalikan `400`, serta ekstraksi JSON defensif (`extractJsonText`).
- **Dipanggil oleh:**
  - `app/api/extract-skills/route.ts`
  - `app/api/explain/route.ts`
  - `app/api/extract-cv/route.ts`

### 2.6 Pemrosesan File & OCR di Browser (`lib/file/`)
Seluruh pembacaan file berjalan di browser (client-side) sehingga file asli user tidak pernah dikirim atau disimpan di server:
- **PDF (`pdfjs-dist`):** `lib/file/parse-pdf.ts` → dipakai oleh `components/analyze/CvUploader.tsx`.
- **Word `.docx` (`mammoth`):** `lib/file/parse-docx.ts` → dipakai oleh `components/analyze/CvUploader.tsx`.
- **Gambar Loker (`tesseract.js`, `ind+eng`):** `lib/file/ocr.ts` → dipakai oleh `components/analyze/JobInput.tsx` (tab **Gambar**, khusus akun terdaftar).

---

## 3. Variabel Lingkungan (`.env.local`)

| Variabel | Sifat | Dipakai di |
|---|---|---|
| `GROQ_API_KEY` | Rahasia (Server-only) | `lib/server/groq.ts` |
| `GROQ_MODEL` *(opsional)* | Rahasia (Server-only) | `lib/server/groq.ts` |
| `NEXT_PUBLIC_SUPABASE_URL` | Publik | `lib/supabase/client.ts`, `lib/supabase/server.ts` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publik | `lib/supabase/client.ts`, `lib/supabase/server.ts` |
