import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { HistoryCard } from "@/components/dashboard/HistoryCard";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { ProgressBar } from "@/components/dashboard/ProgressBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { LEVEL_LABELS } from "@/lib/core/constants";
import { getRoadmap } from "@/lib/core/roadmaps";
import type { AnalysisRecord, SkillLevel } from "@/lib/core/types";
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

  const [
    { data: analyses },
    { data: progressRows },
    { data: profileRow },
    { data: userSkillRows },
  ] = await Promise.all([
    supabase
      .from("analyses")
      .select("id, user_id, job_title, job_text, score, explanation, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("roadmap_progress")
      .select("skill_name, step_id")
      .eq("user_id", user.id),
    supabase
      .from("profiles")
      .select("display_name")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("user_skills")
      .select("skill_name, level")
      .eq("user_id", user.id)
      .order("skill_name", { ascending: true }),
  ]);

  const history = (analyses ?? []) as AnalysisRecord[];
  const savedSkills = (userSkillRows ?? []) as Array<{
    skill_name: string;
    level: SkillLevel;
  }>;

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
          <h2 className="text-lg font-semibold text-slate-900">
            Riwayat Analisis ({history.length})
          </h2>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            Analisis Baru
          </Link>
        </div>

        {history.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-sm text-slate-600">
                Belum ada riwayat analisis yang tersimpan.
              </p>
              <Link
                href="/analyze"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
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

      <div className="space-y-6 lg:col-span-4">
        <ProfileCard
          userId={user.id}
          email={user.email ?? ""}
          initialDisplayName={(profileRow?.display_name as string | null) ?? ""}
        />

        <Card>
          <CardHeader>
            <CardTitle>Profil Skill Tersimpan ({savedSkills.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {savedSkills.length === 0 ? (
              <p className="text-xs leading-relaxed text-slate-500">
                Belum ada skill tersimpan. Saat menilai skill di halaman Analisis, klik &quot;Simpan ke Profil&quot; agar otomatis terisi di analisis berikutnya.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {savedSkills.map((s) => (
                  <span
                    key={s.skill_name}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                  >
                    <span className="font-medium text-slate-900">
                      {s.skill_name}
                    </span>
                    <span className="text-slate-500">
                      · {LEVEL_LABELS[s.level]}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progres Roadmap</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {roadmapEntries.length === 0 ? (
              <p className="text-xs leading-relaxed text-slate-500">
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Pantau riwayat kecocokan lowongan, profil skill, dan progres roadmap belajar kamu.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
            <div className="space-y-4 lg:col-span-4">
              <Skeleton className="h-44 w-full" />
              <Skeleton className="h-36 w-full" />
            </div>
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
