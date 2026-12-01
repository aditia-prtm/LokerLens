"use client";

import { BarChart3, FileSearch, History, Map } from "lucide-react";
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
    <section className="border-b border-white/[0.08] bg-[#09090b] text-white">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1 font-mono text-[11px] font-semibold text-emerald-400">
            Alur Kerja 4 Tahap
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Dari teks loker sampai rencana belajar terarah
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Pilih setiap tahap untuk melihat apa yang diproses dan dihasilkan sistem.
          </p>
        </div>

        {/* Centered Pill Tabs */}
        <div
          role="tablist"
          aria-label="Tahapan alur kerja LokerLens"
          className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-2"
        >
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
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  isSelected
                    ? "border-white bg-white text-zinc-950 font-semibold"
                    : "border-white/12 bg-[#141417] text-zinc-300 hover:border-white/30 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.step}. {item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Centered Showcase Card */}
        <div className="mx-auto mt-6 max-w-4xl rounded-3xl border border-white/12 bg-[#141417]/95 p-6 sm:p-8 shadow-2xl shadow-black/60">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold text-emerald-400">
                Tahap {current.step} · {current.label}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                {current.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {current.description}
              </p>
              <p className="mt-3 text-xs font-semibold text-emerald-400">
                {current.highlight}
              </p>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0c0c0e] p-4">
              <p className="text-xs font-semibold text-zinc-400">
                {current.preview.heading}
              </p>
              <div className="mt-3 space-y-2">
                {current.preview.items.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-white">{row.label}</span>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${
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
    </section>
  );
}
