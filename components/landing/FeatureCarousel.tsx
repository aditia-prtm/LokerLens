"use client";

import { useState } from "react";

const WORKFLOW_STEPS = [
  {
    id: "extract",
    step: "01",
    label: "Ekstraksi Loker",
    title: "Pilah skill wajib dan nilai tambah dari teks atau poster loker",
    description:
      "Sistem membaca deskripsi lowongan atau teks poster OCR, lalu menormalisasinya ke 58 skill kanonik teknis dan soft skill beserta target level minimalnya.",
    highlight: "Mendukung 58 skill kanonik teknis dan soft skill.",
    preview: {
      heading: "Contoh Output Ekstraksi",
      items: [
        { label: "React", tag: "Wajib, Min Lv 3", tone: "required" as const },
        { label: "TypeScript", tag: "Wajib, Min Lv 2", tone: "required" as const },
        { label: "Tailwind CSS", tag: "Nilai Tambah, Min Lv 2", tone: "bonus" as const },
        { label: "Komunikasi", tag: "Soft Skill", tone: "soft" as const },
      ],
    },
  },
  {
    id: "score",
    step: "02",
    label: "Penilaian & CV",
    title: "Hitung skor kecocokan dengan rumus deterministik",
    description:
      "Tandai level penguasaanmu (1 sampai 4) atau isi otomatis dari file CV (PDF atau DOCX). Perhitungan dilakukan dengan rumus tetap di kode, bukan tebakan.",
    highlight: "Bobot skill Wajib = 1,0 dan Nilai Tambah = 0,5.",
    preview: {
      heading: "Rincian Pembobotan Skor",
      items: [
        { label: "Skill Wajib terpenuhi penuh", tag: "Bobot 1.0", tone: "required" as const },
        { label: "Skill Nilai Tambah terpenuhi", tag: "Bobot 0.5", tone: "bonus" as const },
        { label: "Ekstraksi CV di browser", tag: "Tanpa simpan file", tone: "soft" as const },
      ],
    },
  },
  {
    id: "roadmap",
    step: "03",
    label: "Roadmap Belajar",
    title: "Tutup gap skill lewat langkah belajar bertahap",
    description:
      "Setiap skill teknis yang masih di bawah target langsung terhubung ke panduan belajar terstruktur beserta referensi dokumentasi resmi.",
    highlight: "30 roadmap terkurasi siap dipakai.",
    preview: {
      heading: "Struktur Roadmap: React",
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
    label: "Riwayat & Profil",
    title: "Simpan riwayat analisis dan progres belajarmu",
    description:
      "Masuk dengan akun untuk menyimpan hasil analisis ke dashboard, mengisi otomatis skill dari profil tersimpan, dan melacak progres roadmap.",
    highlight: "Data terisolasi aman per akun dengan Row Level Security.",
    preview: {
      heading: "Tersinkron ke Akunmu",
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
    <section className="border-b border-white/[0.08] bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Dari teks lowongan ke langkah belajar yang jelas.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Pilih setiap tahap untuk melihat apa yang diproses sistem dan hasil yang kamu terima.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Interactive Editorial Index */}
          <div
            role="tablist"
            aria-label="Tahapan alur kerja LokerLens"
            className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-6"
          >
            {WORKFLOW_STEPS.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`group flex w-full items-start gap-5 py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    isSelected ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <span
                    className={`tabular-nums pt-0.5 text-sm font-semibold transition-colors ${
                      isSelected ? "text-emerald-400" : "text-zinc-500 group-hover:text-zinc-300"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xl font-semibold tracking-tight">
                      {item.label}
                    </p>
                    {isSelected && (
                      <div className="mt-2.5 space-y-2">
                        <p className="text-base leading-relaxed text-zinc-300">
                          {item.description}
                        </p>
                        <p className="text-sm font-medium text-emerald-400">
                          {item.highlight}
                        </p>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Structural Preview Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/12 bg-[#121215] p-6 sm:p-8">
              <div className="border-b border-white/10 pb-5">
                <p className="text-sm font-medium text-emerald-400">
                  Tahap {current.step} · {current.label}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug text-white">
                  {current.title}
                </h3>
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-zinc-400">
                  {current.preview.heading}
                </p>
                <div className="mt-4 divide-y divide-white/[0.08] rounded-2xl border border-white/10 bg-[#09090b]">
                  {current.preview.items.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                      <span className="text-base font-medium text-white">
                        {row.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-lg px-3 py-1 text-xs font-semibold ${
                          row.tone === "required"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : row.tone === "bonus"
                              ? "bg-amber-500/15 text-amber-300"
                              : "bg-white/10 text-zinc-300"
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
      </div>
    </section>
  );
}
