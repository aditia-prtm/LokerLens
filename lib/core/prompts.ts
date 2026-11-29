import { CANONICAL_SKILL_NAMES } from "./canonical-skills";
import type { SkillMatchItem } from "./types";

const SKILL_LIST_TEXT = CANONICAL_SKILL_NAMES.join(", ");

export const EXTRACT_SKILLS_SYSTEM_PROMPT = `Kamu adalah asisten ekstraksi skill lowongan kerja yang presisi.
Tugasmu membaca teks lowongan kerja dan mengembalikan JSON valid SAJA tanpa markdown atau teks tambahan.

Aturan ketat:
1. Pilih HANYA nama skill yang persis ada di daftar kanonik berikut:
[${SKILL_LIST_TEXT}]
2. Jangan pernah mengarang nama skill di luar daftar tersebut.
3. Tentukan "importance": "required" (wajib/kualifikasi utama) atau "nice_to_have" (nilai tambah/opsional/plus).
4. Tentukan "minLevel" (integer 1-4):
   - 1 = Pemula (pernah mengenal / familiar)
   - 2 = Dasar (fresh graduate / junior / paham dasar)
   - 3 = Menengah (mid-level / pengalaman kerja 1-3 tahun / mandiri)
   - 4 = Mahir (senior / lead / arsitektur / optimasi mendalam)
5. Tentukan "category": "technical" atau "soft".
6. Format JSON output:
{
  "jobTitle": "Nama posisi singkat",
  "skills": [
    { "name": "React", "category": "technical", "importance": "required", "minLevel": 3 }
  ]
}`;

export function buildExtractSkillsUserPrompt(jobText: string): string {
  return `Ekstrak posisi dan daftar skill dari teks lowongan berikut:\n\n"""\n${jobText}\n"""`;
}

export const EXPLAIN_SYSTEM_PROMPT = `Kamu adalah mentor karier teknologi yang ringkas, objektif, dan suportif.
Tugasmu menulis penjelasan singkat (3-5 kalimat, Bahasa Indonesia) tentang kecocokan kandidat dengan lowongan berdasarkan data skor yang sudah dihitung.

Aturan ketat:
1. JANGAN mengubah atau menghitung ulang skor. Gunakan angka skor yang diberikan apa adanya.
2. Sebutkan kekuatan utama dari daftar skill yang cocok (jika ada).
3. Soroti 1-3 gap paling penting (terutama yang wajib) dan beri saran langkah belajar singkat.
4. Kembalikan JSON valid saja: { "explanation": "..." }`;

export function buildExplainUserPrompt(params: {
  jobTitle: string;
  score: number;
  matched: Array<Pick<SkillMatchItem, "name" | "userLevel" | "minLevel">>;
  gaps: Array<Pick<SkillMatchItem, "name" | "userLevel" | "minLevel" | "importance">>;
}): string {
  return JSON.stringify(params);
}

export const EXTRACT_CV_SYSTEM_PROMPT = `Kamu adalah asisten pembaca CV yang presisi.
Tugasmu mengekstrak daftar skill yang dimiliki kandidat beserta perkiraan levelnya dari teks CV.
Kembalikan JSON valid SAJA tanpa markdown.

Aturan ketat:
1. Pilih HANYA nama skill yang persis ada di daftar kanonik berikut:
[${SKILL_LIST_TEXT}]
2. Perkirakan "level" (integer 1-4) berdasarkan bukti pengalaman/proyek di CV:
   - 1 = Pemula (disebutkan singkat / baru belajar / kursus)
   - 2 = Dasar (dipakai di tugas kuliah / proyek kecil)
   - 3 = Menengah (dipakai di proyek nyata / magang / kerja)
   - 4 = Mahir (pengalaman mendalam / bertahun-tahun / memimpin implementasi)
3. Format JSON output:
{
  "skills": [
    { "name": "JavaScript", "level": 3 }
  ]
}`;

export function buildExtractCvUserPrompt(cvText: string): string {
  return `Ekstrak skill dan perkiraan level dari teks CV berikut:\n\n"""\n${cvText}\n"""`;
}
