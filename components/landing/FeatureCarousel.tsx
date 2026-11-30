"use client";

import {
  BarChart3,
  FileSearch,
  History,
  Map,
} from "lucide-react";
import { useState } from "react";

const WORKFLOW_STEPS = [
  {
    id: "extract",
    step: "01",
    icon: FileSearch,
    label: "Ekstraksi Loker",
    title: "Ekstraksi skill otomatis dari teks atau poster loker",
    description:
      "Tempel deskripsi lowongan atau unggah gambar poster loker. Sistem memilah skill teknis dan soft skill, menandai mana yang wajib dan nilai tambah, lalu menormalisasinya ke daftar kanonik.",
    highlight: "Mendukung 58 skill kanonik teknis dan soft skill.",
    preview: {
      heading: "Hasil Ekstraksi Skill",
      items: [
        { label: "React", tag: "Wajib · Min Lv 3", tone: "required" as const },
        { label: "TypeScript", tag: "Wajib · Min Lv 2", tone: "required" as const },
        { label: "Tailwind CSS", tag: "Nilai Tambah · Min Lv 2", tone: "bonus" as const },
        { label: "Komunikasi", tag: "Soft Skill", tone: "soft" as const },
      ],
    },
  },
  {
    id: "score",
    step: "02",
    icon: BarChart3,
    label: "Penilaian & CV",
    title: "Skor kecocokan transparan dan konsisten",
    description:
      "Tandai tingkat penguasaan skill (Pemula sampai Mahir) atau isi otomatis dari file CV (PDF/DOCX). Skor dihitung oleh rumus deterministik di kode sehingga hasilnya selalu konsisten.",
    highlight: "Bobot Wajib = 1,0 dan Nilai Tambah = 0,5.",
    preview: {
      heading: "Rumus Skor Deterministik",
      items: [
        { label: "Skill Wajib terpenuhi penuh", tag: "Bobot 1.0", tone: "required" as const },
        { label: "Skill Nilai Tambah terpenuhi", tag: "Bobot 0.5", tone: "bonus" as const },
        { label: "CV dibaca di browser", tag: "Tanpa simpan file", tone: "soft" as const },
      ],
    },
  },
  {
    id: "roadmap",
    step: "03",
    icon: Map,
    label: "Roadmap Belajar",
    title: "Roadmap belajar terarah untuk setiap gap",
    description:
      "Setiap skill teknis yang masih kurang langsung terhubung ke roadmap belajar bertahap lengkap dengan deskripsi langkah dan tautan dokumentasi resmi.",
    highlight: "30 roadmap siap pakai untuk skill populer.",
    preview: {
      heading: "Contoh Langkah Roadmap: React",
      items: [
        { label: "1. Komponen, Props & JSX", tag: "Dasar", tone: "required" as const },
        { label: "2. State & Event Handling", tag: "Inti", tone: "required" as const },
        { label: "3. Hooks (useEffect & Custom Hook)", tag: "Menengah", tone: "bonus" as const },
      ],
    },
  },
  {
    id: "history",
    step: "04",
    icon: History,
    label: "Riwayat & Profil",
    title: "Simpan riwayat analisis, profil skill, dan progres",
    description:
      "Masuk dengan akunmu untuk menyimpan setiap hasil analisis ke dashboard, menyimpan profil skill agar tidak mengisi ulang, dan melacak langkah roadmap yang sudah selesai.",
    highlight: "Data terisolasi aman per akun dengan Row Level Security.",
    preview: {
      heading: "Tersimpan di Akunmu",
      items: [
        { label: "Riwayat Analisis Loker", tag: "Dashboard", tone: "required" as const },
        { label: "Profil Skill Tersimpan", tag: "Auto-prefill", tone: "bonus" as const },
        { label: "Checklist Progres Roadmap", tag: "Sinkron", tone: "soft" as const },
      ],
    },
  },
];

export function FeatureCarousel() {
  const [activeId, setActiveId] = useState(WORKFLOW_STEPS[0].id);
  const current =
    WORKFLOW_STEPS.find((s) => s.id === activeId) ?? WORKFLOW_STEPS[0];

  return (
    <section className="border-b border-[#e2e8e3] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111c16] sm:text-3xl">
            Bagaimana LokerLens bekerja dari teks loker sampai rencana belajar
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4b5b52] sm:text-base">
            Pilih setiap tahap untuk melihat apa yang diproses dan dihasilkan sistem.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Step selector */}
          <div className="lg:col-span-5 space-y-2" role="tablist" aria-label="Tahapan alur kerja LokerLens">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132] ${
                    isSelected
                      ? "border-[#0f5132] bg-[#ecfdf5]/70 text-[#111c16]"
                      : "border-[#e2e8e3] bg-[#fafbf9] text-[#4b5b52] hover:border-[#c2d1c7] hover:text-[#111c16]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? "border-[#0f5132] bg-[#0f5132] text-white"
                        : "border-[#e2e8e3] bg-white text-[#4b5b52]"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] font-medium text-[#0f5132]">
                      Tahap {item.step}
                    </span>
                    <p className="text-sm font-semibold text-[#111c16] truncate">
                      {item.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Detail & structured preview */}
          <div className="lg:col-span-7 rounded-2xl border border-[#e2e8e3] bg-[#fafbf9] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[#0f5132]">
                Tahap {current.step} · {current.label}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-semibold text-[#111c16] sm:text-2xl">
              {current.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4b5b52] sm:text-base">
              {current.description}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#0f5132]">
              {current.highlight}
            </p>

            <div className="mt-6 rounded-xl border border-[#e2e8e3] bg-white p-4">
              <p className="text-xs font-semibold text-[#4b5b52]">
                {current.preview.heading}
              </p>
              <div className="mt-3 space-y-2">
                {current.preview.items.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#eef2ef] bg-[#fafbf9] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[#111c16]">{row.label}</span>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${
                        row.tone === "required"
                          ? "bg-[#ecfdf5] text-[#0f5132]"
                          : row.tone === "bonus"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-[#f3f5f2] text-[#4b5b52]"
                      }`}
                    >
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
