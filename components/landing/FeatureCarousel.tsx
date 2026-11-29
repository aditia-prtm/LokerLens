"use client";

import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  History,
  Map,
} from "lucide-react";
import { useState } from "react";

const SLIDES = [
  {
    icon: FileSearch,
    badge: "01 / ekstraksi",
    title: "Ekstraksi Skill Otomatis dari Teks atau Gambar Loker",
    description:
      "Tempel deskripsi lowongan atau unggah gambar poster loker. Sistem memilah skill teknis & soft skill, menandai mana yang wajib dan nilai tambah, lalu menormalisasinya ke daftar kanonik.",
    highlight: "Mendukung 58 skill kanonik teknis dan soft skill.",
  },
  {
    icon: BarChart3,
    badge: "02 / penilaian",
    title: "Skor Kecocokan Transparan & Konsisten",
    description:
      "Kamu sendiri yang menandai tingkat penguasaan skill (Pemula sampai Mahir) atau isi otomatis dari CV. Skor dihitung oleh rumus deterministik di kode sehingga hasilnya selalu konsisten.",
    highlight: "Bobot Wajib = 1, Nilai Tambah = 0,5.",
  },
  {
    icon: Map,
    badge: "03 / roadmap",
    title: "Roadmap Belajar Terarah untuk Setiap Gap",
    description:
      "Setiap skill teknis yang masih kurang langsung terhubung ke roadmap belajar bertahap lengkap dengan deskripsi langkah dan tautan dokumentasi resmi.",
    highlight: "30 roadmap siap pakai untuk skill populer.",
  },
  {
    icon: History,
    badge: "04 / progres",
    title: "Simpan Riwayat Analisis, Profil Skill & Progres",
    description:
      "Masuk dengan akunmu untuk menyimpan setiap hasil analisis ke dashboard, menyimpan profil skill agar tidak mengisi ulang, dan melacak langkah roadmap yang sudah selesai.",
    highlight: "Data terisolasi aman per akun dengan Row Level Security.",
  },
];

export function FeatureCarousel() {
  const [index, setIndex] = useState(0);
  const current = SLIDES[index];
  const Icon = current.icon;

  function prev() {
    setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-orange-400">{"// alur kerja"}</p>
          <h2 className="mt-1.5 text-2xl font-medium tracking-tight text-stone-100 sm:text-3xl">
            Bagaimana LokerLens Membantumu
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Fitur sebelumnya"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 bg-[#141414] text-stone-300 hover:border-neutral-600 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Fitur berikutnya"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 bg-[#141414] text-stone-300 hover:border-neutral-600 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-neutral-800 bg-[#141414] p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <span className="inline-flex items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-400">
              {current.badge}
            </span>
            <h3 className="mt-4 text-xl font-medium text-stone-100 sm:text-2xl">
              {current.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-400 sm:text-base">
              {current.description}
            </p>
            <p className="mt-4 font-mono text-xs text-emerald-400">
              {current.highlight}
            </p>
          </div>
          <div className="flex items-center justify-center md:col-span-4">
            <div className="flex h-32 w-32 items-center justify-center rounded-3xl border border-neutral-800 bg-[#1a1a1a] text-orange-400">
              <Icon className="h-12 w-12" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-neutral-800 pt-4">
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Pilih slide ${i + 1}: ${slide.title}`}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "w-7 bg-orange-500"
                    : "w-2 bg-neutral-700 hover:bg-neutral-600"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-xs text-neutral-500">
            0{index + 1} / 0{SLIDES.length}
          </span>
        </div>
      </div>
    </section>
  );
}
