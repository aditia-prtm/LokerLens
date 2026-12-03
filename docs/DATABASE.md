# StackMatch — Database (Supabase / Postgres)

**Status:** Aktif · Skema tersimpan di `supabase/schema.sql`.

---

## 1. Diagram Relasi

```
auth.users (bawaan Supabase)
   │ 1
   ├──< profiles            (1 user : 1 profil)
   ├──< user_skills         (1 user : banyak skill tersimpan)
   ├──< roadmap_progress    (1 user : banyak langkah dicentang)
   └──< analyses            (1 user : banyak analisis)
            │ 1
            └──< analysis_skills   (1 analisis : banyak skill)
```

Autentikasi ditangani Supabase Auth. Tabel `auth.users` dikelola Supabase sehingga tidak dibuat manual.

## 2. Tabel

### 2.1 `profiles`
| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid, PK | Sama dengan `auth.users.id` |
| `display_name` | text | Nama tampilan, boleh kosong |
| `created_at` | timestamptz | Default `now()` |

### 2.2 `analyses`
Satu baris per analisis loker yang selesai.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid, PK | Default `gen_random_uuid()` |
| `user_id` | uuid, FK → `auth.users` | Pemilik |
| `job_title` | text | Judul dari hasil ekstraksi |
| `job_text` | text | Teks loker asli |
| `score` | integer | 0–100 |
| `explanation` | text | Deskripsi AI, boleh kosong jika gagal |
| `created_at` | timestamptz | Default `now()` |

### 2.3 `analysis_skills`
Snapshot skill dan level user pada saat analisis. Disimpan sebagai salinan agar riwayat tidak berubah jika daftar skill kanonik diperbarui.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid, PK | |
| `analysis_id` | uuid, FK → `analyses` | `on delete cascade` |
| `skill_name` | text | Nama kanonik |
| `category` | text | `technical` \| `soft` |
| `importance` | text | `required` \| `nice_to_have` |
| `min_level` | smallint | 1–4 |
| `user_level` | smallint | 0–4 |

### 2.4 `roadmap_progress`
| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid, PK | |
| `user_id` | uuid, FK → `auth.users` | |
| `skill_name` | text | Nama skill kanonik |
| `step_id` | text | ID langkah dari `roadmaps.json` |
| `completed_at` | timestamptz | Default `now()` |

**Unique:** (`user_id`, `skill_name`, `step_id`). Langkah dianggap selesai jika barisnya ada. Un-centang berarti baris dihapus.

### 2.5 `user_skills`
Menyimpan daftar skill pribadi user untuk *auto-prefill* saat analisis baru.
| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid, PK | |
| `user_id` | uuid, FK → `auth.users` | |
| `skill_name` | text | |
| `level` | smallint | 1–4 |
| `updated_at` | timestamptz | |

**Unique:** (`user_id`, `skill_name`).

## 3. Row Level Security (RLS)

RLS **wajib aktif di semua tabel di atas**. Tanpa RLS, siapa pun yang memegang anon key bisa membaca data semua user.

| Tabel | Aturan |
|---|---|
| `profiles` | User hanya membaca dan mengubah baris dengan `id = auth.uid()` |
| `analyses` | Select/insert/delete hanya jika `user_id = auth.uid()` |
| `analysis_skills` | Akses hanya jika `analysis_id` milik analisis yang `user_id = auth.uid()` |
| `roadmap_progress` | Select/insert/delete hanya jika `user_id = auth.uid()` |
| `user_skills` | Select/insert/update/delete hanya jika `user_id = auth.uid()` |

Saat insert, `user_id` sebaiknya divalidasi lewat policy `with check (user_id = auth.uid())` agar user tidak bisa menulis atas nama orang lain.

## 4. Pembuatan Profil Otomatis (opsional)

Profil bisa dibuat otomatis saat user mendaftar memakai trigger di `auth.users`, atau cukup dibuat saat pertama kali dibutuhkan. Jika `display_name` tidak dipakai di UI, tabel `profiles` bisa dilewati dan ditambahkan nanti.

## 5. Kueri yang Dibutuhkan UI

| Kebutuhan | Cara |
|---|---|
| Daftar riwayat di profil | Ambil `analyses` milik user di `/profile` & `/profile/riwayat`, urut `created_at` menurun |
| Detail satu analisis | Ambil `analyses` + `analysis_skills` berdasarkan `id` di `/profile/riwayat/[id]` |
| Persentase progres roadmap skill X | Hitung baris `roadmap_progress` untuk skill X dibagi jumlah langkah di `roadmaps.json` |
| Persentase progres di halaman profil | Sama, ditampilkan untuk setiap skill yang memiliki progres tersimpan |

Persentase progres dihitung di aplikasi karena jumlah langkah ada di file JSON, bukan di database.

## 6. Hal yang Perlu Diputuskan

- Simpan `job_text` lengkap atau hanya `job_title`. Lengkap memudahkan membuka ulang, tetapi menyimpan teks yang bisa berisi informasi perusahaan.
- Batas jumlah riwayat per user (misalnya 50) atau tanpa batas.
- Perlu tombol "hapus semua data saya" di dashboard (baik untuk privasi, kecil usahanya).