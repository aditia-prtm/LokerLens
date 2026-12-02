"use client";

import type { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GapList } from "@/components/analyze/GapList";
import { ResultCard } from "@/components/analyze/ResultCard";
import { Stepper } from "@/components/analyze/Stepper";
import { useToast } from "@/components/ui/Toast";
import {
  type AnalyzeSession,
  clearAnalyzeSession,
  loadAnalyzeSession,
  saveAnalyzeSession,
} from "@/lib/core/analyze-session";
import type { ExtractionResult, MatchResult } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/client";

export default function AnalyzeResultPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [session, setSession] = useState<AnalyzeSession | null>(null);
  const [ready, setReady] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explainLoading, setExplainLoading] = useState(false);
  const startedRef = useRef(false);

  async function saveAnalysisToSupabase(
    currentUser: User | null,
    currentSession: AnalyzeSession,
    currentExtraction: ExtractionResult,
    match: MatchResult,
    aiExplanation: string | null,
  ) {
    if (!currentUser) return;
    if (currentSession.savedRunId === currentSession.runId) return;

    const supabase = createClient();
    if (!supabase) return;

    const { data: inserted, error: insertError } = await supabase
      .from("analyses")
      .insert({
        user_id: currentUser.id,
        job_title: currentExtraction.jobTitle,
        job_text: currentSession.jobText.trim(),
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
      user_level: currentSession.userLevels[s.name] ?? 0,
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

    const latest = loadAnalyzeSession();
    if (latest) {
      saveAnalyzeSession({ ...latest, savedRunId: latest.runId });
    }

    showToast({
      tone: "success",
      message: "Hasil analisis tersimpan ke Dashboard.",
    });
  }

  useEffect(() => {
    const loaded = loadAnalyzeSession();
    if (!loaded || !loaded.extraction) {
      router.replace("/#analyzer");
      return;
    }
    if (!loaded.result) {
      router.replace("/analyze/skills");
      return;
    }

    setSession(loaded);
    setExplanation(loaded.explanation ?? null);
    setReady(true);

    if (startedRef.current) return;
    startedRef.current = true;

    const alreadyExplained = loaded.explainedRunId === loaded.runId;
    if (alreadyExplained) return;

    const runExplainAndSave = async () => {
      setExplainLoading(true);
      let aiExplanation: string | null = null;
      const match = loaded.result!;
      const extraction = loaded.extraction;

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

      const latest = loadAnalyzeSession() ?? loaded;
      const updatedSession: AnalyzeSession = {
        ...latest,
        explanation: aiExplanation,
        explainedRunId: latest.runId,
      };
      saveAnalyzeSession(updatedSession);
      setSession(updatedSession);

      const supabase = createClient();
      if (supabase) {
        const { data } = await supabase.auth.getUser();
        await saveAnalysisToSupabase(
          data.user ?? null,
          updatedSession,
          extraction,
          match,
          aiExplanation,
        );
      }
    };

    void runExplainAndSave();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  function handleReset() {
    clearAnalyzeSession();
    router.push("/#analyzer");
  }

  if (!ready || !session || !session.result) {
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
      <div className="mx-auto max-w-5xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28 lg:px-10 lg:pt-28 lg:pb-14">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Analisis Kecocokan Loker
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Ikuti 3 langkah berikut untuk mengetahui skor kecocokan dan roadmap belajar kamu.
          </p>
        </div>

        <Stepper currentStep={3} dark />

        <div className="space-y-6">
          <ResultCard
            dark
            jobTitle={session.extraction.jobTitle}
            result={session.result}
            explanation={explanation}
            explainLoading={explainLoading}
            onEditLevels={() => router.push("/analyze/skills")}
            onReset={handleReset}
          />
          <GapList dark gaps={session.result.gaps} matched={session.result.matched} />
        </div>
      </div>
    </div>
  );
}
