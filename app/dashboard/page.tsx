import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { HistoryCard } from "@/components/dashboard/HistoryCard";
import { ProgressBar } from "@/components/dashboard/ProgressBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { getRoadmap } from "@/lib/core/roadmaps";
import type { AnalysisRecord } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/server";

async function DashboardContent() {
  await connection();
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login?next=/dashboard");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const [{ data: analyses }, { data: progressRows }] = await Promise.all([
    supabase
      .from("analyses")
      .select("id, user_id, job_title, job_text, score, explanation, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("roadmap_progress")
      .select("skill_name, step_id")
      .eq("user_id", user.id),
  ]);

  const history = (analyses ?? []) as AnalysisRecord[];

  const progressMap = new Map<string, Set<string>>();
  for (const row of progressRows ?? []) {
    const skill = row.skill_name as string;
    const stepId = row.step_id as string;
    if (!progressMap.has(skill)) {
      progressMap.set(skill, new Set());
    }
    progressMap.get(skill)!.add(stepId);
  }

  const roadmapEntries = Array.from(progressMap.entries())
    .map(([skillName, stepIds]) => {
      const roadmap = getRoadmap(skillName);
      if (!roadmap) return null;
      return {
        skillName,
        completed: stepIds.size,
        total: roadmap.steps.length,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#111c16]">
            Riwayat Analisis ({history.length})
          </h2>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f5132] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0b3e26] transition-colors"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            Analisis Baru
          </Link>
        </div>

        {history.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-sm text-[#4b5b52]">
                Belum ada riwayat analisis yang tersimpan.
              </p>
              <Link
                href="/analyze"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0f5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b3e26]"
              >
                Mulai Analisis Pertama
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <HistoryCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-4">
        <Card>
          <CardHeader>
            <CardTitle>Progres Roadmap</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {roadmapEntries.length === 0 ? (
              <p className="text-xs leading-relaxed text-[#4b5b52]">
                Belum ada langkah roadmap yang dicentang. Buka halaman roadmap skill yang ingin kamu pelajari untuk mulai melacak progres.
              </p>
            ) : (
              roadmapEntries.map((entry) => (
                <ProgressBar
                  key={entry.skillName}
                  skillName={entry.skillName}
                  completed={entry.completed}
                  total={entry.total}
                />
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111c16] sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#4b5b52]">
            Pantau riwayat kecocokan lowongan dan progres roadmap belajar kamu.
          </p>
        </div>
        <Link
          href="/profile"
          className="inline-flex items-center rounded-lg border border-[#d1dbd4] bg-white px-4 py-2 text-xs font-semibold text-[#111c16] hover:border-[#0f5132] hover:text-[#0f5132] transition-colors"
        >
          Kelola Profil &amp; Skill
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
            <div className="lg:col-span-4">
              <Skeleton className="h-44 w-full" />
            </div>
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
