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
    <>
      <div className="mb-6">
        <Link
          href="/analyze"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Analisis
        </Link>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BookOpen className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {roadmap ? roadmap.title : `Panduan ${canonical.name}`}
            </h1>
            <p className="text-sm text-slate-600">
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
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-700">
            {canonical.tip ??
              "Skill ini belum memiliki roadmap bertahap khusus. Mulai dengan latihan langsung pada proyek kecil dan dokumentasikan hasilnya."}
          </p>
        </div>
      )}

      <div className="mt-10 border-t border-slate-200 pt-6">
        <h2 className="text-sm font-semibold text-slate-900">
          Jelajahi Roadmap Lainnya
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {allSkills.map((name) => {
            const active = name === canonical.name;
            return (
              <Link
                key={name}
                href={`/roadmap/${skillSlug(name)}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default function RoadmapPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="space-y-4">
            <Skeleton className="h-12 w-64" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        }
      >
        <RoadmapContent params={params} />
      </Suspense>
    </div>
  );
}
