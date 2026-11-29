import type { SkillCategory, SkillImportance, SkillLevel } from "./types";

export const JOB_TEXT_MIN_LENGTH = 50;
export const JOB_TEXT_MAX_LENGTH = 8000;
export const CV_TEXT_MIN_LENGTH = 50;
export const CV_TEXT_MAX_LENGTH = 15000;

export const LEVEL_LABELS: Record<SkillLevel, string> = {
  0: "Tidak dikuasai",
  1: "Pemula",
  2: "Dasar",
  3: "Menengah",
  4: "Mahir",
};

export const LEVEL_DESCRIPTIONS: Record<1 | 2 | 3 | 4, string> = {
  1: "Baru mengenal konsep dasar atau pernah mencoba sekilas",
  2: "Paham dasar dan bisa mengikuti tutorial/contoh",
  3: "Bisa memakai mandiri di proyek nyata",
  4: "Sangat menguasai, paham best practice dan optimasi",
};

export const IMPORTANCE_WEIGHTS: Record<SkillImportance, number> = {
  required: 1,
  nice_to_have: 0.5,
};

export const IMPORTANCE_LABELS: Record<SkillImportance, string> = {
  required: "Wajib",
  nice_to_have: "Nilai Tambah",
};

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  technical: "Teknis",
  soft: "Soft Skill",
};

export interface ScoreInterpretation {
  label: string;
  summary: string;
  tone: "emerald" | "sky" | "amber" | "rose";
}

export function getScoreInterpretation(score: number): ScoreInterpretation {
  if (score >= 80) {
    return {
      label: "Sangat Cocok",
      summary: "Profil skill kamu sudah sangat selaras dengan kebutuhan lowongan ini.",
      tone: "emerald",
    };
  }
  if (score >= 60) {
    return {
      label: "Cukup Cocok",
      summary: "Fondasi kamu sudah bagus, tinggal menutup beberapa skill yang masih kurang.",
      tone: "sky",
    };
  }
  if (score >= 40) {
    return {
      label: "Perlu Banyak Belajar",
      summary: "Ada beberapa skill kunci yang masih perlu dikejar sebelum melamar.",
      tone: "amber",
    };
  }
  return {
    label: "Belum Cocok",
    summary: "Masih banyak gap skill utama. Gunakan roadmap di bawah untuk mulai belajar bertahap.",
    tone: "rose",
  };
}
