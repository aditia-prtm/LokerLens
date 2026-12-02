"use client";

import type { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SkillChecklist } from "@/components/analyze/SkillChecklist";
import { Stepper } from "@/components/analyze/Stepper";
import { useToast } from "@/components/ui/Toast";
import {
  type AnalyzeSession,
  loadAnalyzeSession,
  saveAnalyzeSession,
} from "@/lib/core/analyze-session";
import { calcMatch } from "@/lib/core/scoring";
import type { CvExtractedSkill, SkillLevel } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/client";

export default function AnalyzeSkillsPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AnalyzeSession | null>(null);
  const [ready, setReady] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    const loaded = loadAnalyzeSession();
    if (!loaded || !loaded.extraction) {
      router.replace("/#analyzer");
      return;
    }

    setSession(loaded);
    setReady(true);

    if (loaded.prefilledCount && loaded.prefilledCount > 0) {
      showToast({
        tone: "info",
        message: `${loaded.prefilledCount} skill otomatis diisi dari profil skill tersimpan.`,
      });
      saveAnalyzeSession({ ...loaded, prefilledCount: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, authSession) => {
      setUser(authSession?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  function updateUserLevels(updater: (prev: Record<string, SkillLevel>) => Record<string, SkillLevel>) {
    setSession((prev) => {
      if (!prev) return prev;
      const nextLevels = updater(prev.userLevels);
      const updated: AnalyzeSession = {
        ...prev,
        userLevels: nextLevels,
      };
      saveAnalyzeSession(updated);
      return updated;
    });
  }

  function handleChangeLevel(skillName: string, level: SkillLevel) {
    updateUserLevels((prev) => ({ ...prev, [skillName]: level }));
  }

  function handleApplyCvSkills(cvSkills: CvExtractedSkill[]) {
    if (!session) return;
    const cvMap = new Map(cvSkills.map((s) => [s.name, s.level]));
    let matchedCount = 0;

    updateUserLevels((prev) => {
      const next = { ...prev };
      for (const skill of session.extraction.skills) {
        const foundLevel = cvMap.get(skill.name);
        if (foundLevel) {
          next[skill.name] = foundLevel;
          matchedCount++;
        }
      }
      return next;
    });

    if (matchedCount > 0) {
      showToast({
        tone: "success",
        message: `${matchedCount} skill di checklist terisi otomatis dari CV.`,
      });
    } else {
      showToast({
        tone: "info",
        message: `CV terbaca (${cvSkills.length} skill), namun belum ada yang cocok dengan daftar skill lowongan ini.`,
      });
    }
  }

  async function handleSaveProfile() {
    if (!user || !session) return;
    const supabase = createClient();
    if (!supabase) return;

    const rows = session.extraction.skills
      .filter((s) => (session.userLevels[s.name] ?? 0) > 0)
      .map((s) => ({
        user_id: user.id,
        skill_name: s.name,
        level: session.userLevels[s.name],
        updated_at: new Date().toISOString(),
      }));

    if (rows.length === 0) return;

    setSavingProfile(true);
    const { error } = await supabase
      .from("user_skills")
      .upsert(rows, { onConflict: "user_id,skill_name" });
    setSavingProfile(false);

    if (error) {
      showToast({
        tone: "error",
        message: `Gagal menyimpan profil skill (${error.message}).`,
      });
      return;
    }

    showToast({
      tone: "success",
      message: `${rows.length} skill disimpan ke profil kamu.`,
    });
  }

  function handleShowResult() {
    if (!session) return;
    const match = calcMatch(session.extraction.skills, session.userLevels);
    const updated: AnalyzeSession = {
      ...session,
      result: match,
      explanation: null,
      explainedRunId: null,
      savedRunId: null,
    };
    saveAnalyzeSession(updated);
    router.push("/analyze/result");
  }

  if (!ready || !session) {
    return (
      <div className="min-h-screen bg-[#09090b] text-white">
        <div className="mx-auto max-w-5xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28 lg:px-10">
          <div className="h-48 animate-pulse rounded-3xl border border-white/10 bg-[#141417]/80" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28 lg:px-10 lg:pt-28 lg:pb-14">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Analisis Kecocokan Loker
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Ikuti 3 langkah berikut untuk mengetahui skor kecocokan dan roadmap belajar kamu.
          </p>
        </div>

        <Stepper currentStep={2} dark />

        <SkillChecklist
          jobTitle={session.extraction.jobTitle}
          skills={session.extraction.skills}
          userLevels={session.userLevels}
          isLoggedIn={Boolean(user)}
          savingProfile={savingProfile}
          onChangeLevel={handleChangeLevel}
          onApplyCvSkills={handleApplyCvSkills}
          onSaveProfile={handleSaveProfile}
          onBack={() => router.push("/#analyzer")}
          onSubmit={handleShowResult}
        />
      </div>
    </div>
  );
}
