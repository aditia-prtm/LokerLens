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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-orange-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Kembali ke Dashboard
        </Link>
        <h1 className="mt-3 text-2xl font-medium tracking-tight text-stone-100 sm:text-3xl">
          Profil Saya
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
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
  );
}
