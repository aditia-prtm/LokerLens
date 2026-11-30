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
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Main roadmap content */}
      <div className="lg:col-span-8">
        <div className="mb-6">
          <Link
            href="/analyze"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4b5b52] hover:text-[#0f5132]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke Analisis
          </Link>
          <div className="mt-3 flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#bbf7d0] bg-[#ecfdf5] text-[#0f5132]">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-[#111c16] sm:text-3xl">
                {roadmap ? roadmap.title : `Panduan ${canonical.name}`}
              </h1>
              <p className="text-sm text-[#4b5b52]">
                {roadmap
                  ? roadmap.summary
                  : "Tips praktis untuk mengasah skill ini."}
              </p>
            </div>
          </div>
        </div>

        {roadmap ? (
          <RoadmapSteps skillName={canonical.name} steps={roadmap.steps} />
        ) : (
          <div className="rounded-2xl border border-[#e2e8e3] bg-white p-6">
            <p className="text-sm text-[#111c16]">
              {canonical.tip ??
                "Skill ini belum memiliki roadmap bertahap khusus. Mulai dengan latihan langsung pada proyek kecil dan dokumentasikan hasilnya."}
            </p>
          </div>
        )}
      </div>

      {/* Sidebar: explore other roadmaps */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl border border-[#e2e8e3] bg-white p-5">
        <h2 className="text-sm font-semibold text-[#111c16]">
          Jelajahi 30 Roadmap Skill
        </h2>
        <p className="mt-1 text-xs text-[#4b5b52]">
          Pilih skill lain untuk melihat langkah belajarnya.
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {allSkills.map((name) => {
            const active = name === canonical.name;
            return (
              <Link
                key={name}
                href={`/roadmap/${skillSlug(name)}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#0f5132] text-white font-semibold"
                    : "border border-[#e2e8e3] bg-[#fafbf9] text-[#4b5b52] hover:border-[#0f5132]/50 hover:text-[#111c16]"
                }`}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

export default function RoadmapPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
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
  );
}
