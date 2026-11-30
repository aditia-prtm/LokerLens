"use client";

import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface SampleRole {
  id: string;
  label: string;
  roleTitle: string;
  score: number;
  skills: {
    name: string;
    detail: string;
    status: "Terpenuhi" | "Perlu dikejar";
  }[];
  nextStep: string;
  roadmapSlug: string;
}

const SAMPLE_ROLES: SampleRole[] = [
  {
    id: "frontend",
    label: "Frontend",
    roleTitle: "Frontend Developer (Junior)",
    score: 74,
    skills: [
      { name: "HTML & CSS", detail: "Wajib · Level kamu 3 / min 2", status: "Terpenuhi" },
      { name: "React", detail: "Wajib · Level kamu 1 / min 3", status: "Perlu dikejar" },
      { name: "TypeScript", detail: "Nilai Tambah · Level kamu 2 / min 2", status: "Terpenuhi" },
    ],
    nextStep: "Kuasai React (State & Hooks) lewat roadmap 4 langkah.",
    roadmapSlug: "react",
  },
  {
    id: "backend",
    label: "Backend",
    roleTitle: "Backend Engineer (Entry)",
    score: 68,
    skills: [
      { name: "Node.js", detail: "Wajib · Level kamu 2 / min 2", status: "Terpenuhi" },
      { name: "PostgreSQL", detail: "Wajib · Level kamu 1 / min 2", status: "Perlu dikejar" },
      { name: "Docker", detail: "Nilai Tambah · Level kamu 0 / min 1", status: "Perlu dikejar" },
    ],
    nextStep: "Pelajari PostgreSQL (Query & Relasi) lewat roadmap terstruktur.",
    roadmapSlug: "postgresql",
  },
  {
    id: "fullstack",
    label: "Fullstack",
    roleTitle: "Fullstack Web Developer",
    score: 82,
    skills: [
      { name: "Next.js", detail: "Wajib · Level kamu 2 / min 2", status: "Terpenuhi" },
      { name: "TypeScript", detail: "Wajib · Level kamu 2 / min 2", status: "Terpenuhi" },
      { name: "Tailwind CSS", detail: "Nilai Tambah · Level kamu 3 / min 2", status: "Terpenuhi" },
    ],
    nextStep: "Pertajam Next.js (App Router & Server Actions) untuk nilai tambah.",
    roadmapSlug: "nextjs",
  },
];

export function Hero() {
  const [activeRoleId, setActiveRoleId] = useState<string>("frontend");
  const current =
    SAMPLE_ROLES.find((r) => r.id === activeRoleId) ?? SAMPLE_ROLES[0];

  return (
    <section className="border-b border-[#e2e8e3] bg-[#fafbf9] text-[#111c16]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-22">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-semibold tracking-tight text-[#111c16] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Lihat skill yang dicari loker,{" "}
            <span className="text-[#0f5132]">
              tahu apa yang perlu kamu kejar.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4b5b52] sm:text-lg">
            Tempel teks atau unggah gambar lowongan kerja, nilai penguasaan skill
            kamu, dan dapatkan skor kecocokan terukur beserta roadmap belajar
            untuk menutup gap.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f5132] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0b3e26] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafbf9]"
            >
              Analisis Loker Sekarang
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/roadmap/react"
              className="inline-flex items-center gap-2 rounded-xl border border-[#d1dbd4] bg-white px-5 py-3 text-sm font-medium text-[#111c16] hover:border-[#0f5132]/50 hover:bg-[#f3f5f2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132]"
            >
              Jelajahi Roadmap
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#4b5b52]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16a34a]" aria-hidden="true" />
              Bisa langsung tanpa login
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16a34a]" aria-hidden="true" />
              Rumus skor deterministik
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16a34a]" aria-hidden="true" />
              30 roadmap belajar terkurasi
            </span>
          </div>
        </div>

        {/* Right Side: Interactive Role Match Preview */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#d9e2dc] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8e3] pb-3.5">
              <span className="text-xs font-medium text-[#4b5b52]">
                Simulasi contoh hasil
              </span>
              <div
                role="tablist"
                aria-label="Pilih contoh posisi"
                className="inline-flex rounded-lg border border-[#e2e8e3] bg-[#f3f5f2] p-0.5"
              >
                {SAMPLE_ROLES.map((role) => {
                  const selected = role.id === activeRoleId;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveRoleId(role.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        selected
                          ? "bg-white text-[#0f5132] shadow-xs font-semibold"
                          : "text-[#4b5b52] hover:text-[#111c16]"
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ecfdf5] text-[#0f5132] border border-[#bbf7d0]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-[#111c16] truncate">
                  {current.roleTitle}
                </p>
              </div>
              <span className="shrink-0 rounded-lg border border-[#bbf7d0] bg-[#ecfdf5] px-2.5 py-1 font-mono text-xs font-semibold text-[#0f5132]">
                {current.score}% cocok
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {current.skills.map((skill) => {
                const met = skill.status === "Terpenuhi";
                return (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8e3] bg-[#fafbf9] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#111c16] truncate">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[#4b5b52]">{skill.detail}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2.5 py-0.5 text-xs font-medium border ${
                        met
                          ? "bg-[#ecfdf5] text-[#0f5132] border-[#bbf7d0]"
                          : "bg-rose-50 text-rose-700 border-rose-200"
                      }`}
                    >
                      {skill.status}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#d9e2dc] bg-[#f3f5f2] px-3.5 py-2.5 text-xs text-[#111c16]">
              <p className="leading-relaxed">
                <span className="font-semibold text-[#0f5132]">Langkah berikut: </span>
                {current.nextStep}
              </p>
              <Link
                href={`/roadmap/${current.roadmapSlug}`}
                className="shrink-0 font-semibold text-[#0f5132] hover:underline"
              >
                Buka
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
