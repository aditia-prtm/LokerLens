import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { HistoryCard } from "@/components/dashboard/HistoryCard";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { ProgressBar } from "@/components/dashboard/ProgressBar";
import {
  SavedSkillsCard,
  type SavedSkillItem,
} from "@/components/profile/SavedSkillsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { getRoadmap } from "@/lib/core/roadmaps";
import type { AnalysisRecord } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/server";

async function ProfileContent() {
  await connection();
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login?next=/profile");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/profile");
  }

  const [
    { data: profileRow },
    { data: userSkillRows },
    { data: analyses },
    { data: progressRows },
  ] = await Promise.all([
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

  const savedSkills = (userSkillRows ?? []) as SavedSkillItem[];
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
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ProfileCard
            userId={user.id}
            email={user.email ?? ""}
            initialDisplayName={(profileRow?.display_name as string | null) ?? ""}
          />
        </div>
        <div className="lg:col-span-7">
          <SavedSkillsCard userId={user.id} initialSkills={savedSkills} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">
              Riwayat Analisis ({history.length})
            </h2>
            <Link
              href="/#analyzer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              Analisis Baru
            </Link>
          </div>

          {history.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center">
                <p className="text-sm text-zinc-400">
                  Belum ada riwayat analisis yang tersimpan.
                </p>
                <Link
                  href="/#analyzer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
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
                <p className="text-xs leading-relaxed text-zinc-400">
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
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090b] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.1)_0%,_rgba(9,9,11,0.4)_58%,_#09090b_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-14 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Profil Saya
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-zinc-400">
            Kelola akun, daftar skill tersimpan, riwayat analisis loker, dan progres roadmap kamu.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-12">
                <Skeleton className="h-56 w-full lg:col-span-5" />
                <Skeleton className="h-64 w-full lg:col-span-7" />
              </div>
              <div className="grid gap-6 lg:grid-cols-12">
                <Skeleton className="h-56 w-full lg:col-span-8" />
                <Skeleton className="h-56 w-full lg:col-span-4" />
              </div>
            </div>
          }
        >
          <ProfileContent />
        </Suspense>
      </div>
    </div>
  );
}
