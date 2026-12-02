import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { GapList } from "@/components/analyze/GapList";
import { ResultCard } from "@/components/analyze/ResultCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { calcMatch } from "@/lib/core/scoring";
import type {
  AnalysisRecord,
  AnalysisSkillRecord,
  ExtractedSkill,
  SkillLevel,
} from "@/lib/core/types";
import { createClient } from "@/lib/supabase/server";

async function AnalysisDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login?next=/profile/riwayat");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/profile/riwayat/${id}`);
  }

  const [{ data: analysis }, { data: skillRows }] = await Promise.all([
    supabase
      .from("analyses")
      .select("id, user_id, job_title, job_text, score, explanation, created_at")
      .eq("id", id)
      .eq("user_id", user.id)
      .single(),
    supabase
      .from("analysis_skills")
      .select(
        "id, analysis_id, skill_name, category, importance, min_level, user_level",
      )
      .eq("analysis_id", id),
  ]);

  if (!analysis) {
    notFound();
  }

  const record = analysis as AnalysisRecord;
  const rows = (skillRows ?? []) as AnalysisSkillRecord[];

  const extracted: ExtractedSkill[] = rows.map((r) => ({
    name: r.skill_name,
    category: r.category,
    importance: r.importance,
    minLevel: r.min_level,
  }));

  const userLevels: Record<string, SkillLevel> = {};
  for (const r of rows) {
    userLevels[r.skill_name] = r.user_level;
  }

  const match = calcMatch(extracted, userLevels);

  return (
    <div className="space-y-6">
      <ResultCard
        dark
        jobTitle={record.job_title}
        result={{ ...match, score: record.score }}
        explanation={record.explanation}
        explainLoading={false}
      />
      <GapList dark gaps={match.gaps} matched={match.matched} />
    </div>
  );
}

export default function AnalysisDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mb-6">
          <Link
            href="/profile/riwayat"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Riwayat
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="space-y-6">
              <Skeleton className="h-44 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          }
        >
          <AnalysisDetailContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
