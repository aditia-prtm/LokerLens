import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import {
  SavedSkillsCard,
  type SavedSkillItem,
} from "@/components/profile/SavedSkillsCard";
import { Skeleton } from "@/components/ui/Skeleton";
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

  const [{ data: profileRow }, { data: userSkillRows }] = await Promise.all([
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

  const savedSkills = (userSkillRows ?? []) as SavedSkillItem[];

  return (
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
  );
}

export default function ProfilePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090b] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.1)_0%,_rgba(9,9,11,0.4)_58%,_#09090b_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-28 pb-14 sm:px-6 sm:pt-32 lg:px-10">
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Kembali ke Dashboard
        </Link>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Profil Saya
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Kelola nama tampilan akun dan daftar skill yang tersimpan.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-6 lg:grid-cols-12">
            <Skeleton className="h-56 w-full lg:col-span-5" />
            <Skeleton className="h-64 w-full lg:col-span-7" />
          </div>
        }
      >
        <ProfileContent />
      </Suspense>
      </div>
    </div>
  );
}
