import { History } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { ProgressBar } from "@/components/dashboard/ProgressBar";
import {
  SavedSkillsCard,
  type SavedSkillItem,
} from "@/components/profile/SavedSkillsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { getRoadmap } from "@/lib/core/roadmaps";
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
    { count: analysesCount },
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
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
    supabase
      .from("roadmap_progress")
      .select("skill_name, step_id")
      .eq("user_id", user.id),
  ]);

  const savedSkills = (userSkillRows ?? []) as SavedSkillItem[];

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
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Profil Saya
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-zinc-400">
            Kelola akun, daftar skill tersimpan, dan progres roadmap kamu.
          </p>
        </div>

        <Link
          href="/profile/riwayat"
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
        >
          <History className="h-4 w-4" aria-hidden="true" />
          <span>Riwayat Analisis ({analysesCount ?? 0})</span>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-5">
          <ProfileCard
            userId={user.id}
            email={user.email ?? ""}
            initialDisplayName={(profileRow?.display_name as string | null) ?? ""}
          />

          <Card>
            <CardHeader>
              <CardTitle>Progres Roadmap</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {roadmapEntries.length === 0 ? (
                <p className="text-sm leading-relaxed text-zinc-400">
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

        <div className="lg:col-span-7">
          <SavedSkillsCard userId={user.id} initialSkills={savedSkills} />
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-10">
        <Suspense
          fallback={
            <div className="space-y-8">
              <Skeleton className="h-16 w-full" />
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-5">
                  <Skeleton className="h-56 w-full" />
                  <Skeleton className="h-44 w-full" />
                </div>
                <Skeleton className="h-72 w-full lg:col-span-7" />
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
