"use client";

import {
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  UserCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { skillSlug } from "@/lib/core/canonical-skills";

interface SampleSkill {
  name: string;
  required: boolean;
  minLevel: number;
  defaultUserLevel: number;
  roadmapHint: string;
}

interface SampleRole {
  id: string;
  label: string;
  roleTitle: string;
  companyTag: string;
  skills: SampleSkill[];
}

const LEVEL_LABELS: Record<number, string> = {
  0: "Belum",
  1: "Dasar",
  2: "Menengah",
  3: "Mahir",
};

const SAMPLE_ROLES: SampleRole[] = [
  {
    id: "frontend",
    label: "Frontend",
    roleTitle: "Frontend Developer (Junior)",
    companyTag: "Simulasi · React & TypeScript",
    skills: [
      {
        name: "CSS",
        required: true,
        minLevel: 2,
        defaultUserLevel: 3,
        roadmapHint: "Pelajari layout Flexbox, Grid, dan responsive design.",
      },
      {
        name: "React",
        required: true,
        minLevel: 3,
        defaultUserLevel: 1,
        roadmapHint: "Kuasai React (State, Hooks & Component Pattern).",
      },
      {
        name: "TypeScript",
        required: false,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Pahami tipe dasar, interface, dan generics.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    roleTitle: "Backend Engineer (Entry)",
    companyTag: "Simulasi · Node.js & Database",
    skills: [
      {
        name: "Node.js",
        required: true,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Bangun REST API modular dan async error handling.",
      },
      {
        name: "PostgreSQL",
        required: true,
        minLevel: 2,
        defaultUserLevel: 1,
        roadmapHint: "Pelajari query relasional, index, dan optimasi SQL.",
      },
      {
        name: "Docker",
        required: false,
        minLevel: 1,
        defaultUserLevel: 0,
        roadmapHint: "Kenali container, Dockerfile, dan docker-compose.",
      },
    ],
  },
  {
    id: "fullstack",
    label: "Fullstack",
    roleTitle: "Fullstack Web Developer",
    companyTag: "Simulasi · Next.js & Tailwind",
    skills: [
      {
        name: "Next.js",
        required: true,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Pertajam App Router, Server Actions, dan caching.",
      },
      {
        name: "TypeScript",
        required: true,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Terapkan type-safety end-to-end dari API ke UI.",
      },
      {
        name: "Tailwind CSS",
        required: false,
        minLevel: 2,
        defaultUserLevel: 3,
        roadmapHint: "Rapikan design token dan responsive utility classes.",
      },
    ],
  },
];

function buildInitialLevels(role: SampleRole): Record<string, number> {
  return Object.fromEntries(
    role.skills.map((s) => [s.name, s.defaultUserLevel])
  );
}

export function Hero() {
  const [activeRoleId, setActiveRoleId] = useState<string>("frontend");
  const [levelsByRole, setLevelsByRole] = useState<
    Record<string, Record<string, number>>
  >(() =>
    Object.fromEntries(SAMPLE_ROLES.map((r) => [r.id, buildInitialLevels(r)]))
  );

  const currentRole =
    SAMPLE_ROLES.find((r) => r.id === activeRoleId) ?? SAMPLE_ROLES[0];
  const currentLevels = levelsByRole[currentRole.id];

  const isModified = useMemo(() => {
    return currentRole.skills.some(
      (s) => (currentLevels[s.name] ?? 0) !== s.defaultUserLevel
    );
  }, [currentRole, currentLevels]);

  const { score, metCount, priorityGap } = useMemo(() => {
    let weightedEarned = 0;
    let totalWeight = 0;
    let met = 0;
    let topGap: (SampleSkill & { gap: number }) | null = null;

    for (const skill of currentRole.skills) {
      const userLv = currentLevels[skill.name] ?? 0;
      const weight = skill.required ? 2 : 1;
      const ratio = Math.min(userLv / skill.minLevel, 1);
      weightedEarned += ratio * weight;
      totalWeight += weight;

      const gap = Math.max(skill.minLevel - userLv, 0);
      if (gap === 0) {
        met += 1;
      } else if (
        !topGap ||
        (skill.required && !topGap.required) ||
        (skill.required === topGap.required && gap > topGap.gap)
      ) {
        topGap = { ...skill, gap };
      }
    }

    const calculatedScore =
      totalWeight > 0 ? Math.round((weightedEarned / totalWeight) * 100) : 0;

    return {
      score: calculatedScore,
      metCount: met,
      priorityGap: topGap,
    };
  }, [currentRole, currentLevels]);

  function handleLevelChange(skillName: string, level: number) {
    setLevelsByRole((prev) => ({
      ...prev,
      [currentRole.id]: {
        ...prev[currentRole.id],
        [skillName]: level,
      },
    }));
  }

  function handleResetRole() {
    setLevelsByRole((prev) => ({
      ...prev,
      [currentRole.id]: buildInitialLevels(currentRole),
    }));
  }

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090b] text-white">
      {/* Subtle Atmospheric Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14)_0%,_rgba(9,9,11,0.4)_55%,_#09090b_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-16 sm:px-6 sm:pt-20 lg:px-10 lg:pb-20">
        {/* Centered Editorial Hero Header (matching /analyze rhythm) */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Lihat skill yang dicari loker,{" "}
            <span className="text-emerald-400">
              tahu apa yang perlu kamu kejar.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Tempel teks atau unggah poster lowongan kerja, ukur level
            penguasaanmu secara jujur, dan dapatkan skor kecocokan terukur
            beserta roadmap belajar.
          </p>

          {/* 3 Glassmorphic Pill Badges */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <UserCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Bisa tanpa login
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Skor deterministik
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <Compass className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              30 roadmap terkurasi
            </span>
          </div>

          {/* Centered Pill CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#analyzer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 shadow-sm hover:bg-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Analisis Loker Sekarang
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/roadmap/react"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Jelajahi Roadmap
            </Link>
          </div>
        </div>

        {/* Centerpiece Floating Dark Sandbox Card (matching /analyze prompt box) */}
        <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-3xl border border-white/12 bg-[#141417]/95 shadow-2xl shadow-black/80 backdrop-blur-xl">
          <div className="grid lg:grid-cols-12">
            {/* Left visual accent inside card */}
            <div className="relative border-b border-white/10 bg-[#0c0c0e] lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="relative aspect-[16/10] h-full w-full overflow-hidden lg:aspect-auto">
                <Image
                  src="/images/hero-illustration.jpg"
                  alt="Ilustrasi LokerLens menganalisis kecocokan skill dari lowongan kerja dan CV"
                  width={1200}
                  height={675}
                  priority
                  className="h-full w-full object-cover object-center opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141417]/40" />
              </div>

              {/* Floating Live Score Ring */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#141417]/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                    <svg className="h-12 w-12 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                      <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="5"
                      />
                      <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        fill="none"
                        stroke={score >= 75 ? "#34d399" : score >= 50 ? "#10b981" : "#f59e0b"}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-300 ease-out"
                      />
                    </svg>
                    <span className="absolute font-mono text-xs font-bold text-white">
                      {score}%
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-zinc-400">Simulasi Kecocokan</p>
                    <p className="text-xs font-semibold text-white">
                      {metCount}/{currentRole.skills.length} skill terpenuhi
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              </div>
            </div>

            {/* Right interactive skill-level controls */}
            <div className="p-4 sm:p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-zinc-400">
                    {currentRole.companyTag}
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    {currentRole.roleTitle}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {isModified && (
                    <button
                      type="button"
                      onClick={handleResetRole}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                  <div
                    role="tablist"
                    aria-label="Pilih contoh posisi"
                    className="inline-flex rounded-full border border-white/10 bg-[#09090b] p-0.5"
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
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            selected
                              ? "bg-white/15 text-white font-semibold"
                              : "text-zinc-400 hover:text-white"
                          }`}
                        >
                          {role.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-3.5 space-y-2">
                {currentRole.skills.map((skill) => {
                  const userLv = currentLevels[skill.name] ?? 0;
                  const met = userLv >= skill.minLevel;
                  const gap = Math.max(skill.minLevel - userLv, 0);

                  return (
                    <div
                      key={skill.name}
                      className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#0c0c0e] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-white">
                            {skill.name}
                          </p>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                              skill.required
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-white/[0.08] text-zinc-300"
                            }`}
                          >
                            {skill.required ? "Wajib" : "Nilai Tambah"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          Min Lv.{skill.minLevel} ·{" "}
                          <span className={met ? "font-medium text-emerald-400" : "font-medium text-rose-400"}>
                            {met ? "Terpenuhi" : `Kurang ${gap} level`}
                          </span>
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-1 self-start sm:self-center"
                        role="group"
                        aria-label={`Pilih level penguasaan ${skill.name}`}
                      >
                        {[0, 1, 2, 3].map((lv) => {
                          const active = userLv === lv;
                          return (
                            <button
                              key={lv}
                              type="button"
                              onClick={() => handleLevelChange(skill.name, lv)}
                              title={`Level ${lv}: ${LEVEL_LABELS[lv]}`}
                              className={`h-7 min-w-[2rem] rounded-lg px-2 font-mono text-xs font-semibold transition-all ${
                                active
                                  ? met
                                    ? "bg-emerald-500 text-zinc-950"
                                    : "bg-rose-500 text-white"
                                  : "border border-white/12 bg-[#141417] text-zinc-400 hover:border-white/30 hover:text-white"
                              }`}
                            >
                              {lv}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0c0c0e] px-3.5 py-2.5 text-xs text-zinc-200">
                {priorityGap ? (
                  <>
                    <p className="leading-relaxed">
                      <span className="font-semibold text-emerald-400">
                        Prioritas ({priorityGap.name}):{" "}
                      </span>
                      {priorityGap.roadmapHint}
                    </p>
                    <Link
                      href={`/roadmap/${skillSlug(priorityGap.name)}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
                    >
                      Roadmap
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="leading-relaxed font-medium text-emerald-400">
                      Semua skill target terpenuhi! Uji loker aslimu sekarang.
                    </p>
                    <Link
                      href="/#analyzer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
                    >
                      Coba Loker
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
