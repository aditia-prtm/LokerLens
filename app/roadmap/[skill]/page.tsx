import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RoadmapSearchButton } from "@/components/roadmap/RoadmapSearchButton";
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
    <div className="space-y-12">
      {/* Editorial Header */}
      <div className="border-b border-white/10 pb-8">
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.08]">
          {roadmap ? roadmap.title : `Panduan ${canonical.name}`}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {roadmap
            ? roadmap.summary
            : "Tips praktis untuk mengasah skill ini."}
        </p>
      </div>

      {/* Asymmetric 12-Column Split: Left Skill Directory + Right Steps */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <aside aria-label="Daftar 30 roadmap skill" className="lg:col-span-4">
          <div className="rounded-2xl border border-white/12 bg-[#121215] p-5">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div>
                <h2 className="text-base font-semibold text-white">
                  30 Roadmap Skill
                </h2>
                <span className="text-xs font-medium text-emerald-400">
                  {canonical.name}
                </span>
              </div>
              <RoadmapSearchButton allSkills={allSkills} />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2">
              {allSkills.map((name) => {
                const active = name === canonical.name;
                return (
                  <Link
                    key={name}
                    href={`/roadmap/${skillSlug(name)}`}
                    className={`truncate rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-white text-zinc-950 font-semibold"
                        : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {name}
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {roadmap ? (
            <RoadmapSteps skillName={canonical.name} steps={roadmap.steps} />
          ) : (
            <div className="rounded-2xl border border-white/12 bg-[#121215] p-6 sm:p-8">
              <p className="text-base leading-relaxed text-zinc-200">
                {canonical.tip ??
                  "Skill ini belum memiliki roadmap bertahap khusus. Mulai dengan latihan langsung pada proyek kecil dan dokumentasikan hasilnya."}
              </p>
            </div>
          )}
        </div>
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
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-10">
        <Suspense
          fallback={
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Skeleton className="h-80 w-full" />
              </div>
              <div className="space-y-4 lg:col-span-8">
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-40 w-full" />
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
