"use client";

import { RotateCcw } from "lucide-react";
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

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <section className="border-b border-white/[0.08] bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Editorial Narrative + Live Score Focal Point */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Lihat bagaimana skor kecocokanmu dihitung.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Setiap skill wajib memiliki bobot penuh, sedangkan nilai tambah berbobot setengah. Ubah level di sebelah kanan untuk melihat pengaruhnya secara langsung.
            </p>

            {/* Role Selector */}
            <div className="mt-8">
              <div
                role="tablist"
                aria-label="Pilih contoh posisi"
                className="inline-flex rounded-xl border border-white/12 bg-[#121215] p-1"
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
                      className={`h-10 rounded-lg px-4 text-sm font-medium transition-colors ${
                        selected
                          ? "bg-white text-zinc-950 font-semibold"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Score Readout */}
            <div className="mt-8 border-t border-white/10 pt-8">
              <div className="flex items-center gap-6">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
                    <circle
                      cx="42"
                      cy="42"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="42"
                      cy="42"
                      r={radius}
                      fill="none"
                      stroke={score >= 75 ? "#34d399" : score >= 50 ? "#10b981" : "#f59e0b"}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-300 ease-out"
                    />
                  </svg>
                  <span className="tabular-nums absolute text-xl font-bold text-white">
                    {score}%
                  </span>
                </div>

                <div>
                  <p className="text-sm font-medium text-zinc-400">
                    {currentRole.roleTitle}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {metCount} dari {currentRole.skills.length} skill memenuhi target
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#121215] p-4 sm:p-5">
                {priorityGap ? (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-relaxed text-zinc-300">
                      <span className="font-semibold text-emerald-400">
                        Prioritas ({priorityGap.name}):{" "}
                      </span>
                      {priorityGap.roadmapHint}
                    </p>
                    <Link
                      href={`/roadmap/${skillSlug(priorityGap.name)}`}
                      className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                    >
                      Buka Roadmap
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-medium leading-relaxed text-emerald-400">
                      Semua skill target terpenuhi. Uji dengan lowongan aslimu di atas.
                    </p>
                    <a
                      href="#analyzer"
                      className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                    >
                      Analisis Loker
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Skill Controls */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/12 bg-[#121215] p-5 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Simulasi Level Penguasaan
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Pilih level 0 (Belum) sampai 3 (Mahir) untuk tiap skill.
                  </p>
                </div>
                {isModified && (
                  <button
                    type="button"
                    onClick={handleResetRole}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>

              <div className="divide-y divide-white/10">
                {currentRole.skills.map((skill) => {
                  const userLv = currentLevels[skill.name] ?? 0;
                  const met = userLv >= skill.minLevel;
                  const gap = Math.max(skill.minLevel - userLv, 0);

                  return (
                    <div
                      key={skill.name}
                      className="flex flex-col gap-4 py-5 first:pt-6 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <p className="text-lg font-semibold text-white">
                            {skill.name}
                          </p>
                          <span
                            className={`rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                              skill.required
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-white/[0.08] text-zinc-300"
                            }`}
                          >
                            {skill.required ? "Wajib" : "Nilai Tambah"}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-zinc-400">
                          Target minimal level {skill.minLevel} ({LEVEL_LABELS[skill.minLevel]}).{" "}
                          <span className={met ? "font-medium text-emerald-400" : "font-medium text-rose-400"}>
                            {met ? "Terpenuhi" : `Kurang ${gap} level`}
                          </span>
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-2 self-start sm:self-center"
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
                              className={`tabular-nums h-11 min-w-[2.75rem] rounded-xl px-3 text-sm font-semibold transition-colors ${
                                active
                                  ? met
                                    ? "bg-emerald-500 text-zinc-950"
                                    : "bg-rose-500 text-white"
                                  : "border border-white/12 bg-[#09090b] text-zinc-400 hover:border-white/30 hover:text-white"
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
