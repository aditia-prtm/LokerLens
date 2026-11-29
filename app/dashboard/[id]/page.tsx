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
    redirect("/login?next=/dashboard");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/dashboard/${id}`);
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
        jobTitle={record.job_title}
        result={{ ...match, score: record.score }}
        explanation={record.explanation}
        explainLoading={false}
      />
      <GapList gaps={match.gaps} matched={match.matched} />
    </div>
  );
}

export default function AnalysisDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-orange-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Kembali ke Dashboard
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
  );
}
