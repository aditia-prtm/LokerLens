import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RoadmapSteps } from "@/components/roadmap/RoadmapSteps";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  findCanonicalSkillBySlug,
  skillSlug,
} from "@/lib/core/canonical-skills";
import { getAllRoadmapSkills, getRoadmap } from "@/lib/core/roadmaps";

async function RoadmapContent({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill: slug } = await params;
  const canonical = findCanonicalSkillBySlug(slug);

  if (!canonical) {
    notFound();
  }

  const roadmap = getRoadmap(canonical.name);
  const allSkills = getAllRoadmapSkills();

  return (
    <div className="space-y-8">
      {/* Centered Atmospheric Roadmap Header */}
      <div className="mx-auto max-w-3xl text-center">
        <Link
          href="/analyze"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Kembali ke Analisis
        </Link>

        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {roadmap ? roadmap.title : `Panduan ${canonical.name}`}
          </h1>
        </div>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          {roadmap
            ? roadmap.summary
            : "Tips praktis untuk mengasah skill ini."}
        </p>
      </div>

      {/* Horizontal Skill Switcher Dock */}
      <div className="rounded-3xl border border-white/12 bg-[#141417]/95 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Pilih Roadmap Skill (30)
          </h2>
          <span className="font-mono text-[11px] text-emerald-400">
            Aktif: {canonical.name}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {allSkills.map((name) => {
            const active = name === canonical.name;
            return (
              <Link
                key={name}
                href={`/roadmap/${skillSlug(name)}`}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-white text-zinc-950 font-semibold"
                    : "border border-white/10 bg-[#0c0c0e] text-zinc-300 hover:border-white/30 hover:text-white"
                }`}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Centered Roadmap Steps */}
      <div className="mx-auto max-w-4xl">
        {roadmap ? (
          <RoadmapSteps skillName={canonical.name} steps={roadmap.steps} />
        ) : (
          <div className="rounded-3xl border border-white/12 bg-[#141417]/95 p-6">
            <p className="text-sm text-zinc-200">
              {canonical.tip ??
                "Skill ini belum memiliki roadmap bertahap khusus. Mulai dengan latihan langsung pada proyek kecil dan dokumentasikan hasilnya."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RoadmapPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090b] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12)_0%,_rgba(9,9,11,0.4)_58%,_#09090b_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-10">
      <Suspense
        fallback={
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <Skeleton className="h-12 w-64" />
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
            <div className="lg:col-span-4">
              <Skeleton className="h-64 w-full" />
            </div>
          </div>
        }
      >
        <RoadmapContent params={params} />
      </Suspense>
      </div>
    </div>
  );
}
