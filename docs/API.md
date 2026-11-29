# LokerLens — API Specification

**Status:** Draft v1 · **Base URL:** `/api` (same-origin, Next.js API route)

---

## 1. Konvensi

- Semua request dan response berformat JSON.
- Semua endpoint di bawah memanggil Groq dari server. Key tidak pernah dikirim ke client.
- Endpoint yang butuh login membaca sesi Supabase dari cookie. Tanpa sesi → `401`.

**Format error (seragam)**
```json
{
  "error": {
    "code": "RATE_LIMITED",
    "message": "Layanan AI sedang sibuk, coba lagi sebentar."
  }
}
```

**Kode error**

| HTTP | `code` | Arti | Perilaku UI |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Input kosong, terlalu pendek, atau terlalu panjang | Pesan di bawah input |
| 401 | `UNAUTHORIZED` | Butuh login | Arahkan ke `/login` |
| 422 | `NO_SKILLS_FOUND` | AI berhasil, tapi tidak ada skill valid | Pesan khusus, tetap di Step 1 |
| 429 | `RATE_LIMITED` | Limit Groq tercapai | Toast + tombol coba lagi |
| 502 | `LLM_ERROR` | Groq gagal atau output tidak bisa divalidasi | Toast + tombol coba lagi |
| 500 | `INTERNAL_ERROR` | Kesalahan tak terduga | Toast umum |

## 2. Endpoint

### 2.1 `POST /api/extract-skills`
Mengekstrak skill dari teks lowongan. **Akses:** publik.

**Request**
```json
{ "jobText": "Kami mencari Frontend Developer ..." }
```

| Field | Tipe | Aturan |
|---|---|---|
| `jobText` | string | Wajib. Minimal ± 50 karakter, maksimal ± 8000 karakter (angka bisa disesuaikan) |

**Response 200**
```json
{
  "jobTitle": "Frontend Developer",
  "skills": [
    {
      "name": "React",
      "category": "technical",
      "importance": "required",
      "minLevel": 3
    },
    {
      "name": "Komunikasi",
      "category": "soft",
      "importance": "nice_to_have",
      "minLevel": 2
    }
  ]
}
```

| Field | Nilai |
|---|---|
| `name` | Harus ada di daftar skill kanonik |
| `category` | `technical` \| `soft` |
| `importance` | `required` \| `nice_to_have` |
| `minLevel` | Integer 1–4. Jika loker tidak menyebut level, AI menebak dari konteks (misal "senior" → 4, "fresh graduate" → 2) |

**Catatan implementasi**
- Groq dipanggil dengan output JSON dan `temperature` rendah (0) agar stabil.
- Hasil divalidasi: skill di luar daftar kanonik dibuang, nilai tidak valid diperbaiki ke default, `minLevel` dibatasi 1–4.
- Jika setelah validasi tidak ada skill → `422 NO_SKILLS_FOUND`.

**Error:** `400`, `422`, `429`, `502`, `500`

---

### 2.2 `POST /api/explain`
Menulis deskripsi singkat dari hasil skor. **Akses:** publik.

**Request**
```json
{
  "jobTitle": "Frontend Developer",
  "score": 72,
  "matched": [{ "name": "HTML", "userLevel": 3, "minLevel": 3 }],
  "gaps": [{ "name": "React", "userLevel": 1, "minLevel": 3, "importance": "required" }]
}
```

| Field | Tipe | Aturan |
|---|---|---|
| `jobTitle` | string | Wajib |
| `score` | integer | 0–100, **dihitung client, bukan AI** |
| `matched` | array | Skill yang sudah memenuhi |
| `gaps` | array | Skill yang belum memenuhi |

**Response 200**
```json
{
  "explanation": "Skill kamu cukup cocok dengan posisi ini. Fondasi HTML sudah kuat, ..."
}
```

**Catatan implementasi**
- Prompt menginstruksikan AI untuk **tidak mengubah skor** dan hanya menjelaskan angka yang diberikan.
- Panjang deskripsi dibatasi lewat prompt (misal 3–5 kalimat).
- Jika gagal, client memakai teks cadangan; skor tetap tampil.

**Error:** `400`, `429`, `502`, `500`

---

### 2.3 `POST /api/extract-cv` *(Tahap 4)*
Mengekstrak skill dan perkiraan level dari teks CV. **Akses:** login.

**Request**
```json
{ "cvText": "Mahasiswa Teknik Informatika ... Pengalaman: ..." }
```

> Teks diambil dari PDF/Word di browser (pdf.js / mammoth.js). File asli tidak dikirim dan tidak disimpan.

**Response 200**
```json
{
  "skills": [
    { "name": "JavaScript", "level": 3 },
    { "name": "SQL", "level": 2 }
  ]
}
```

| Field | Nilai |
|---|---|
| `name` | Harus ada di daftar skill kanonik |
| `level` | Integer 1–4, perkiraan AI dari bukti di CV. User wajib bisa mengoreksi di UI |

**Error:** `400`, `401`, `422`, `429`, `502`, `500`

---

### 2.4 `POST /api/extract-image` *(Tahap 5, opsional)*
Hanya dibuat jika memilih model vision Groq. Jika memakai OCR di browser (Tesseract.js), endpoint ini **tidak diperlukan**. **Akses:** login.

**Request**
```json
{ "imageBase64": "data:image/png;base64,...." }
```

**Response 200**
```json
{ "text": "Teks lowongan hasil bacaan gambar..." }
```

Hasil ditampilkan di textarea agar bisa dikoreksi sebelum masuk ke `/api/extract-skills`.

**Error:** `400`, `401`, `429`, `502`, `500`

---

### 2.5 `POST /api/roadmap` *(Opsional, Tahap 6)*
Membuat roadmap dengan AI untuk skill yang tidak punya roadmap manual tetapi `has_roadmap = true`. Hasil diberi label "AI-generated" di UI. **Akses:** publik.

**Request**
```json
{ "skill": "Docker" }
```

**Response 200**
```json
{
  "skill": "Docker",
  "generated": true,
  "steps": [
    { "id": "s1", "title": "Pahami konsep container", "description": "...", "resources": [] }
  ]
}
```

Link resource dari AI cenderung tidak akurat, jadi sebaiknya langkah saja tanpa URL, atau tampilkan peringatan.

## 3. Akses Langsung ke Supabase (tanpa API route)

Data berikut dibaca/ditulis client lewat `supabase-js` dan diamankan RLS (struktur di `DATABASE.md`).

| Operasi | Tabel | Kapan |
|---|---|---|
| Insert | `analyses`, `analysis_skills` | Setelah hasil analisis jadi (login) |
| Select | `analyses`, `analysis_skills` | Dashboard dan detail analisis |
| Delete | `analyses` | Hapus riwayat |
| Select / upsert | `roadmap_progress` | Centang langkah roadmap |
| Select / upsert | `user_skills` | Simpan profil skill (Tahap 6) |
| Auth | `supabase.auth.*` | Daftar, masuk, keluar, ambil sesi |

## 4. Data Roadmap (statis)

Roadmap manual disimpan di `lib/core/roadmaps.json` dan dibaca langsung oleh halaman roadmap, tanpa endpoint.

```json
{
  "React": {
    "title": "Roadmap React",
    "steps": [
      {
        "id": "react-1",
        "title": "Kuasai dasar JavaScript modern",
        "description": "...",
        "resources": [{ "label": "...", "url": "https://..." }]
      }
    ]
  }
}
```

`id` setiap langkah harus stabil karena dipakai sebagai kunci di `roadmap_progress`.

## 5. Daftar Pemeriksaan Saat Pengujian

- [ ] Tanpa `GROQ_API_KEY`, API route mengembalikan `500` tanpa membocorkan detail.
- [ ] Teks kosong dan teks sangat panjang ditolak dengan `400`.
- [ ] Nama skill di luar daftar kanonik tidak lolos ke client.
- [ ] `/api/extract-cv` tanpa sesi mengembalikan `401`.
- [ ] Respons `429` dari Groq muncul sebagai `RATE_LIMITED` di UI.
- [ ] Key Groq tidak muncul di tab Network maupun bundle client.