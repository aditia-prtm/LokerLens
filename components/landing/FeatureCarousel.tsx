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
    badge: "Langkah 1",
    title: "Ekstraksi Skill Otomatis dari Teks Loker",
    description:
      "Tempel deskripsi lowongan yang panjang dan tidak terstruktur. AI memilah skill teknis & soft skill, menandai mana yang wajib dan nilai tambah, lalu menormalisasinya ke daftar skill kanonik.",
    highlight: "Mendukung 55+ skill kanonik teknis dan soft skill.",
  },
  {
    icon: BarChart3,
    badge: "Langkah 2",
    title: "Skor Kecocokan Transparan & Konsisten",
    description:
      "Kamu sendiri yang menandai tingkat penguasaan skill (Pemula sampai Mahir). Skor dihitung oleh rumus deterministik di kode, bukan tebakan acak AI, sehingga hasilnya selalu konsisten.",
    highlight: "Bobot Wajib = 1, Nilai Tambah = 0,5.",
  },
  {
    icon: Map,
    badge: "Langkah 3",
    title: "Roadmap Belajar Terarah untuk Setiap Gap",
    description:
      "Setiap skill teknis yang masih kurang langsung terhubung ke roadmap belajar bertahap lengkap dengan deskripsi langkah dan tautan dokumentasi resmi.",
    highlight: "30+ roadmap siap pakai untuk skill populer.",
  },
  {
    icon: History,
    badge: "Akun Gratis",
    title: "Simpan Riwayat Analisis & Progres Belajar",
    description:
      "Masuk dengan akunmu untuk menyimpan setiap hasil analisis ke dashboard, menandai langkah roadmap yang sudah diselesaikan, dan mengisi skill otomatis dari teks CV.",
    highlight: "Data aman dengan Row Level Security di Supabase.",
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
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Bagaimana LokerLens Membantumu
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Alur ringkas dari membaca lowongan sampai tahu langkah belajar berikutnya.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Fitur sebelumnya"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Fitur berikutnya"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Carousel Active Card */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {current.badge}
            </span>
            <h3 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
              {current.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {current.description}
            </p>
            <p className="mt-4 text-xs font-medium text-teal-700">
              {current.highlight}
            </p>
          </div>
          <div className="flex items-center justify-center md:col-span-4">
            <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600 border border-indigo-100">
              <Icon className="h-14 w-14" />
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Pilih slide ${i + 1}: ${slide.title}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === index
                    ? "w-7 bg-indigo-600"
                    : "w-2.5 bg-slate-200 hover:bg-slate-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500">
            {index + 1} / {SLIDES.length}
          </span>
        </div>
      </div>
    </section>
  );
}
