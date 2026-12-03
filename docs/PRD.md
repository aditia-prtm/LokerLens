# StackMatch — Product Requirements Document

**Status:** Aktif · **Tanggal:** 3 Desember 2026
**Konteks:** Proyek mata kuliah Pemrograman Web
**Tagline:** *Lihat skill yang dicari loker, tahu skill mana yang perlu kamu kejar.*

---

## 1. Ringkasan

StackMatch adalah aplikasi web yang membantu pencari kerja menilai seberapa cocok dirinya dengan sebuah lowongan. User menempelkan teks (atau mengunggah poster) lowongan, sistem mengekstrak skill yang dibutuhkan, user menandai skill yang dikuasai beserta tingkatnya, lalu sistem menampilkan skor kecocokan, tabel ringkasan penilaian, penjelasan AI, dan roadmap belajar untuk skill yang masih kurang.

## 2. Masalah dan Tujuan

**Masalah**
- Deskripsi lowongan panjang dan tidak terstruktur, sulit melihat skill apa yang benar-benar dibutuhkan.
- Pencari kerja (terutama fresh graduate) sulit menilai kesiapan diri dan tidak tahu harus belajar apa untuk menutup kekurangan.

**Tujuan produk**
1. Mengubah teks lowongan menjadi daftar skill yang terstruktur.
2. Memberi skor kecocokan yang konsisten dan bisa dijelaskan.
3. Memberi arah belajar yang konkret (roadmap) untuk skill yang kurang.

**Tujuan akademik**
- Menerapkan materi kuliah: Tailwind, navbar, card, carousel, dan komponen web lainnya.
- Menunjukkan arsitektur yang matang: auth, database, dan API key yang tidak bocor ke browser.

## 3. Target Pengguna

| Persona | Kebutuhan |
|---|---|
| Mahasiswa/fresh graduate | Tahu seberapa siap melamar dan apa yang harus dipelajari |
| Career switcher | Membandingkan skill saat ini dengan loker di bidang baru |
| Dosen/penilai (konteks proyek) | Melihat penerapan materi dan arsitektur yang jelas |

## 4. Ruang Lingkup

### Must have (Terimplementasi)
- Input teks lowongan → ekstraksi skill ke 58 skill kanonik (Groq)
- Penilaian skill: checkbox + 4 tingkat penguasaan (`/analyze/skills`)
- Skor kecocokan (rumus deterministik) + tabel ringkasan penilaian + deskripsi AI + salin ringkasan (`/analyze/result`)
- 30 roadmap belajar terkurasi + pencarian cepat skill (`Cari Skill`) + video pengenalan YouTube (15 skill utama)
- Auth (Supabase): daftar, masuk, keluar
- Profil, skill tersimpan (`user_skills`), riwayat analisis (`/profile`, `/profile/riwayat`), dan progres roadmap tersimpan (khusus login)
- Audio fokus belajar di Navbar (otomatis dijeda saat video YouTube diputar)

### Should have (Terimplementasi)
- Upload CV (PDF/Word `.docx`) di browser untuk mengisi skill otomatis (khusus login)
- Upload & OCR gambar poster lowongan di browser via Tesseract.js (khusus login)

### Could have (Rencana Lanjutan)
- Grafik radar/bar: profil skill vs kebutuhan loker
- Bandingkan beberapa loker
- Roadmap yang digenerate AI untuk skill di luar daftar manual
- Saran perbaikan CV

### Di luar cakupan
- Pencarian atau scraping lowongan dari situs lain
- Fitur melamar kerja
- Aplikasi mobile native
- Admin panel

## 5. Alur Pengguna

### A. Alur utama (guest dan login)
1. Landing (`/`) atau `/analyze` → **Step 1 — Input loker.** User menempel teks lalu klik "Analisis".
   - Teks kosong/terlalu pendek → pesan error, tetap di Step 1.
   - Groq gagal/rate limit → toast error + tombol "Coba lagi", teks tidak hilang.
   - Tidak ada skill terdeteksi → pesan "Skill tidak terdeteksi, coba teks yang lebih lengkap".
   - Berhasil → otomatis ke `/analyze/skills` (Step 2).
2. **Step 2 — Penilaian skill (`/analyze/skills`).** User mencentang skill dan memilih level (otomatis terisi dari profil skill tersimpan jika login). Tombol "Kembali" mempertahankan teks loker. Tombol "Lihat Hasil" aktif jika minimal satu skill dicentang. Skill yang tidak dicentang dihitung level 0.
3. **Step 3 — Hasil (`/analyze/result`).** Skor dan tabel ringkasan penilaian tampil lebih dulu, deskripsi AI menyusul (skeleton). Jika deskripsi gagal, skor tetap tampil dengan teks cadangan.
4. Dari hasil: klik skill kurang → `/roadmap/[skill]`, "Salin Ringkasan" → salin ke clipboard, "Ubah Level" → Step 2, atau "Analisis Loker Lain" → reset ke Step 1.

### B. Alur auth
1. Guest menekan fitur terkunci atau tombol Login → `/login` (tab Masuk / Daftar).
2. Daftar dengan email dan password (jika konfirmasi email aktif: layar "cek emailmu").
3. Setelah login, user dikembalikan ke halaman asal.
4. Navbar berubah: tombol Login diganti menu profil (`/profile`, Riwayat Analisis, Logout).
5. Logout kembali ke landing.
6. `/profile` dan `/profile/riwayat` tanpa login diarahkan ke `/login`.

### C. Fitur khusus login
- **Gambar loker:** tab "Teks | Gambar" di Step 1 → upload → teks dibaca OCR di browser → tampil di textarea untuk dikoreksi → lanjut alur A.
- **CV:** tombol "Isi dari CV" di Step 2 → upload → skill diekstrak → checkbox dan level terisi otomatis → user koreksi.
- **Riwayat & Profil Skill:** analisis yang selesai tersimpan otomatis dan bisa dibuka lagi dari `/profile/riwayat`, serta skill pribadi dapat disimpan di `/profile` untuk *auto-prefill*.
- **Progres roadmap:** langkah yang dicentang tersimpan, tampil sebagai persentase di halaman roadmap dan `/profile`.

### Perbedaan guest dan login

| Fitur | Guest | Login |
|---|---|---|
| Analisis teks + hasil | ✅ | ✅ |
| Lihat roadmap | ✅ | ✅ |
| Upload gambar loker | ❌ | ✅ |
| Upload CV | ❌ | ✅ |
| Riwayat analisis | ❌ | ✅ |
| Progres roadmap tersimpan | ❌ | ✅ |

## 6. Aturan Bisnis

### 6.1 Level penguasaan

| Nilai | Label |
|---|---|
| 0 | Tidak dikuasai (skill tidak dicentang) |
| 1 | Pemula |
| 2 | Dasar |
| 3 | Menengah |
| 4 | Mahir |

### 6.2 Rumus skor
Dihitung di kode (bukan oleh AI) supaya konsisten dan bisa dijelaskan.

- `ratio` per skill = `min(level_user / level_minimal, 1)`
- Bobot: `required` = 1, `nice_to_have` = 0,5
- `skor = Σ(ratio × bobot) / Σ(bobot) × 100`, dibulatkan
- Skill dengan `ratio < 1` masuk daftar **gap**

Interpretasi skor (usulan, bisa diubah):

| Skor | Label |
|---|---|
| ≥ 80 | Sangat cocok |
| 60–79 | Cukup cocok |
| 40–59 | Perlu banyak belajar |
| < 40 | Belum cocok |

### 6.3 Normalisasi skill
- Ada daftar **58 skill kanonik** (`lib/core/canonical-skills.ts`). Tiap entri punya `name`, `category` (`technical`/`soft`), dan `has_roadmap` (30 skill teknis memiliki roadmap lengkap di `roadmaps.json`).
- AI hanya boleh memilih nama dari daftar itu. Hasil yang namanya tidak ada di daftar dibuang saat validasi.
- Skill dengan `has_roadmap = false` (misalnya Komunikasi) hanya menampilkan tips singkat, tanpa roadmap.

### 6.4 Pembagian tugas AI dan kode

| Tugas | Dikerjakan oleh |
|---|---|
| Ekstraksi skill dari teks | AI (Groq), output JSON, divalidasi |
| Ekstraksi skill dari CV | AI (Groq), output JSON, divalidasi |
| Menghitung skor dan gap | Kode (`lib/core/scoring.ts`) |
| Menulis deskripsi hasil | AI (Groq) |
| Isi roadmap utama | Data manual (JSON) |

## 7. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-01 | User dapat menempel teks lowongan dan memulai analisis | Must |
| FR-02 | Sistem mengekstrak skill (nama, kategori, wajib/nice-to-have, level minimal) | Must |
| FR-03 | User dapat memilih skill yang dikuasai dan levelnya | Must |
| FR-04 | Sistem menghitung skor kecocokan dan daftar gap | Must |
| FR-05 | Sistem menampilkan deskripsi hasil | Must |
| FR-06 | Sistem menampilkan roadmap untuk skill gap yang punya roadmap | Must |
| FR-07 | User dapat daftar, masuk, dan keluar | Must |
| FR-08 | Analisis tersimpan otomatis untuk user login | Must |
| FR-09 | User login dapat melihat dan membuka riwayat analisis | Must |
| FR-10 | User login dapat mencentang langkah roadmap dan progres tersimpan | Must |
| FR-11 | User login dapat upload CV untuk mengisi skill otomatis | Should |
| FR-12 | User login dapat upload gambar lowongan | Should |
| FR-13 | Grafik profil skill vs kebutuhan loker | Could |
| FR-14 | Perbandingan beberapa loker | Could |
| FR-15 | Simpan profil skill | Could |

## 8. Kebutuhan Non-Fungsional

- **Keamanan:** API key Groq hanya ada di server (`process.env`, tanpa awalan `NEXT_PUBLIC_`). Data user dilindungi Row Level Security di Supabase.
- **Privasi:** file CV dan gambar tidak disimpan di server. Hanya teks hasil pembacaan yang dikirim untuk diproses. Beri catatan privasi di UI saat upload.
- **Keandalan:** semua panggilan AI punya penanganan error, tombol coba lagi, dan tidak menghilangkan input user.
- **Performa:** ada skeleton/loading untuk setiap proses yang menunggu AI.
- **Responsif:** tampilan nyaman di mobile dan desktop (Tailwind).
- **Aksesibilitas dasar:** label pada form, kontras warna cukup, navigasi keyboard untuk komponen utama.

## 9. Pemetaan ke Materi Kuliah

| Komponen | Dipakai untuk |
|---|---|
| Navbar | Navigasi + status login |
| Card | Skill card, hasil analisis, riwayat |
| Carousel | Fitur di landing page, langkah roadmap |
| Stepper/wizard | Alur 3 langkah di `/analyze` |
| Tabs / accordion | Teks vs gambar, tab Masuk/Daftar, detail roadmap |
| Modal, toast, skeleton | Konfirmasi, notifikasi error, loading |
| Form | Login, daftar, input teks loker |

## 10. Tahapan Pengerjaan

| Tahap | Isi | Hasil |
|---|---|---|
| 1 | MVP tanpa login: input teks → ekstraksi → level → skor + deskripsi | Alur inti berjalan |
| 2 | Auth + simpan riwayat + dashboard | Fitur login |
| 3 | Roadmap + progres tersimpan | Nilai tambah utama |
| 4 | Upload CV | Fitur khusus login |
| 5 | Upload gambar loker | Fitur khusus login |
| 6 | Grafik dan polish tampilan | Bonus |

Jika waktu mepet, tahap 1–3 sudah cukup kompleks untuk tugas ini.

## 11. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Rate limit free tier Groq | Analisis gagal saat demo | Penanganan error, tombol coba lagi, siapkan data contoh untuk demo |
| Output AI tidak sesuai format | Aplikasi error | Validasi di server, buang data tidak valid |
| Hasil ekstraksi tidak akurat | Skor menyesatkan | User bisa mengoreksi di Step 2; daftar skill kanonik |
| Kompleksitas Next.js saat presentasi | Sulit menjelaskan | Pakai fitur dasar saja; siapkan versi vanilla yang dipangkas |
| Kebocoran API key | Key disalahgunakan | Hanya di server, `.env.local` masuk `.gitignore` |

## 12. Keputusan Terbuka

- Cara membaca gambar: OCR di browser (Tesseract.js, hemat limit API) atau model vision Groq.
- Daftar skill kanonik: hanya bidang IT atau lebih luas.
- Konfirmasi email Supabase: aktif atau dimatikan selama pengembangan.
- Skala level 4 tingkat: sudah final atau mau diubah.
- Skill mana saja yang mendapat roadmap manual di tahap 3.