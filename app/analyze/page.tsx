"use client";

import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { GapList } from "@/components/analyze/GapList";
import { JobInput } from "@/components/analyze/JobInput";
import { ResultCard } from "@/components/analyze/ResultCard";
import { SkillChecklist } from "@/components/analyze/SkillChecklist";
import { Stepper } from "@/components/analyze/Stepper";
import { useToast } from "@/components/ui/Toast";
import {
  JOB_TEXT_MAX_LENGTH,
  JOB_TEXT_MIN_LENGTH,
} from "@/lib/core/constants";
import { calcMatch } from "@/lib/core/scoring";
import type {
  CvExtractedSkill,
  ExtractionResult,
  MatchResult,
  SkillLevel,
} from "@/lib/core/types";
import { createClient } from "@/lib/supabase/client";

export default function AnalyzePage() {
  const { showToast } = useToast();
  const [user, setUser] = useState<User | null>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [jobText, setJobText] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [extractLoading, setExtractLoading] = useState(false);

  const [extraction, setExtraction] = useState<ExtractionResult | null>(null);
  const [userLevels, setUserLevels] = useState<Record<string, SkillLevel>>({});
  const [result, setResult] = useState<MatchResult | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explainLoading, setExplainLoading] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function handleExtractSkills() {
    const trimmed = jobText.trim();
    if (trimmed.length < JOB_TEXT_MIN_LENGTH) {
      setInputError(
        `Teks lowongan terlalu pendek (minimal ${JOB_TEXT_MIN_LENGTH} karakter).`,
      );
      return;
    }
    if (trimmed.length > JOB_TEXT_MAX_LENGTH) {
      setInputError(
        `Teks lowongan terlalu panjang (maksimal ${JOB_TEXT_MAX_LENGTH} karakter).`,
      );
      return;
    }

    setInputError(null);
    setExtractLoading(true);

    try {
      const res = await fetch("/api/extract-skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobText: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        const code = data?.error?.code;
        const msg =
          data?.error?.message ?? "Gagal menganalisis teks lowongan.";

        if (code === "INVALID_INPUT" || code === "NO_SKILLS_FOUND") {
          setInputError(msg);
        } else {
          showToast({
            tone: "error",
            message: msg,
            actionLabel: "Coba lagi",
            onAction: () => handleExtractSkills(),
          });
        }
        return;
      }

      const parsed = data as ExtractionResult;
      const savedMap = new Map<string, SkillLevel>();
      if (user) {
        const supabase = createClient();
        if (supabase) {
          const { data: savedRows } = await supabase
            .from("user_skills")
            .select("skill_name, level")
            .eq("user_id", user.id);
          for (const row of savedRows ?? []) {
            savedMap.set(row.skill_name as string, row.level as SkillLevel);
          }
        }
      }

      let prefilledCount = 0;
      setExtraction(parsed);
      setUserLevels((prev) => {
        const next: Record<string, SkillLevel> = {};
        for (const s of parsed.skills) {
          const existing = prev[s.name] ?? 0;
          const saved = savedMap.get(s.name) ?? 0;
          if (existing > 0) {
            next[s.name] = existing;
          } else if (saved > 0) {
            next[s.name] = saved;
            prefilledCount++;
          } else {
            next[s.name] = 0;
          }
        }
        return next;
      });
      if (prefilledCount > 0) {
        showToast({
          tone: "info",
          message: `${prefilledCount} skill otomatis diisi dari profil skill tersimpan.`,
        });
      }
      setStep(2);
    } catch {
      showToast({
        tone: "error",
        message: "Koneksi gagal. Periksa internet lalu coba lagi.",
        actionLabel: "Coba lagi",
        onAction: () => handleExtractSkills(),
      });
    } finally {
      setExtractLoading(false);
    }
  }

  function handleChangeLevel(skillName: string, level: SkillLevel) {
    setUserLevels((prev) => ({ ...prev, [skillName]: level }));
  }

  function handleApplyCvSkills(cvSkills: CvExtractedSkill[]) {
    if (!extraction) return;
    const cvMap = new Map(cvSkills.map((s) => [s.name, s.level]));
    let matchedCount = 0;

    setUserLevels((prev) => {
      const next = { ...prev };
      for (const skill of extraction.skills) {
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
    if (!user || !extraction) return;
    const supabase = createClient();
    if (!supabase) return;

    const rows = extraction.skills
      .filter((s) => (userLevels[s.name] ?? 0) > 0)
      .map((s) => ({
        user_id: user.id,
        skill_name: s.name,
        level: userLevels[s.name],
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

  async function saveAnalysisToSupabase(
    currentExtraction: ExtractionResult,
    match: MatchResult,
    aiExplanation: string | null,
  ) {
    if (!user) return;
    const supabase = createClient();
    if (!supabase) return;

    const { data: inserted, error: insertError } = await supabase
      .from("analyses")
      .insert({
        user_id: user.id,
        job_title: currentExtraction.jobTitle,
        job_text: jobText.trim(),
        score: match.score,
        explanation: aiExplanation,
      })
      .select("id")
      .single();

    if (insertError || !inserted) {
      console.error("[Supabase] Gagal menyimpan analyses:", insertError);
      showToast({
        tone: "error",
        message: `Gagal menyimpan riwayat analisis (${insertError?.message ?? "database error"}).`,
      });
      return;
    }

    const rows = currentExtraction.skills.map((s) => ({
      analysis_id: inserted.id,
      skill_name: s.name,
      category: s.category,
      importance: s.importance,
      min_level: s.minLevel,
      user_level: userLevels[s.name] ?? 0,
    }));

    if (rows.length > 0) {
      const { error: skillsError } = await supabase
        .from("analysis_skills")
        .insert(rows);
      if (skillsError) {
        console.error("[Supabase] Gagal menyimpan analysis_skills:", skillsError);
        showToast({
          tone: "error",
          message: `Riwayat tersimpan, tetapi detail skill gagal disimpan (${skillsError.message}).`,
        });
        return;
      }
    }

    showToast({
      tone: "success",
      message: "Hasil analisis tersimpan ke Dashboard.",
    });
  }

  async function handleShowResult() {
    if (!extraction) return;
    const match = calcMatch(extraction.skills, userLevels);
    setResult(match);
    setExplanation(null);
    setExplainLoading(true);
    setStep(3);

    let aiExplanation: string | null = null;
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: extraction.jobTitle,
          score: match.score,
          matched: match.matched.map((m) => ({
            name: m.name,
            userLevel: m.userLevel,
            minLevel: m.minLevel,
          })),
          gaps: match.gaps.map((g) => ({
            name: g.name,
            userLevel: g.userLevel,
            minLevel: g.minLevel,
            importance: g.importance,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.explanation === "string") {
          aiExplanation = data.explanation;
          setExplanation(aiExplanation);
        }
      }
    } catch {
      // Fallback explanation handled in ResultCard
    } finally {
      setExplainLoading(false);
    }

    await saveAnalysisToSupabase(extraction, match, aiExplanation);
  }

  function handleReset() {
    setStep(1);
    setJobText("");
    setInputError(null);
    setExtraction(null);
    setUserLevels({});
    setResult(null);
    setExplanation(null);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-6">
        <p className="font-mono text-xs text-orange-400">{"// wizard analisis"}</p>
        <h1 className="mt-1 text-2xl font-medium tracking-tight text-stone-100 sm:text-3xl">
          Analisis Kecocokan Loker
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Ikuti 3 langkah berikut untuk mengetahui skor kecocokan dan roadmap belajar kamu.
        </p>
      </div>

      <Stepper currentStep={step} />

      {step === 1 && (
        <JobInput
          jobText={jobText}
          isLoggedIn={Boolean(user)}
          onChange={(val) => {
            setJobText(val);
            if (inputError) setInputError(null);
          }}
          onSubmit={handleExtractSkills}
          loading={extractLoading}
          errorMessage={inputError}
        />
      )}

      {step === 2 && extraction && (
        <SkillChecklist
          jobTitle={extraction.jobTitle}
          skills={extraction.skills}
          userLevels={userLevels}
          isLoggedIn={Boolean(user)}
          savingProfile={savingProfile}
          onChangeLevel={handleChangeLevel}
          onApplyCvSkills={handleApplyCvSkills}
          onSaveProfile={handleSaveProfile}
          onBack={() => setStep(1)}
          onSubmit={handleShowResult}
        />
      )}

      {step === 3 && extraction && result && (
        <div className="space-y-6">
          <ResultCard
            jobTitle={extraction.jobTitle}
            result={result}
            explanation={explanation}
            explainLoading={explainLoading}
            onEditLevels={() => setStep(2)}
            onReset={handleReset}
          />
          <GapList gaps={result.gaps} matched={result.matched} />
        </div>
      )}
    </div>
  );
}
