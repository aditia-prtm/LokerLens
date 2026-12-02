"use client";

import type { User } from "@supabase/supabase-js";
import { ChevronDown, Compass, Sparkles, UserCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { HeroMarqueeBackdrop } from "@/components/analyze/HeroMarqueeBackdrop";
import { JobInput } from "@/components/analyze/JobInput";
import { useToast } from "@/components/ui/Toast";
import {
  createRunId,
  loadAnalyzeSession,
  saveAnalyzeSession,
} from "@/lib/core/analyze-session";
import {
  JOB_TEXT_MAX_LENGTH,
  JOB_TEXT_MIN_LENGTH,
} from "@/lib/core/constants";
import type { ExtractionResult, SkillLevel } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/client";

export function JobAnalyzerSection() {
  const router = useRouter();
  const { showToast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);

  const [jobText, setJobText] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [extractLoading, setExtractLoading] = useState(false);

  useEffect(() => {
    const existing = loadAnalyzeSession();
    if (existing?.jobText) {
      setJobText(existing.jobText);
    }
  }, []);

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
      const prevSession = loadAnalyzeSession();
      const prevLevels = prevSession?.userLevels ?? {};
      const nextLevels: Record<string, SkillLevel> = {};
      for (const s of parsed.skills) {
        const existing = prevLevels[s.name] ?? 0;
        const saved = savedMap.get(s.name) ?? 0;
        if (existing > 0) {
          nextLevels[s.name] = existing;
        } else if (saved > 0) {
          nextLevels[s.name] = saved;
          prefilledCount++;
        } else {
          nextLevels[s.name] = 0;
        }
      }

      saveAnalyzeSession({
        runId: createRunId(),
        jobText: trimmed,
        extraction: parsed,
        userLevels: nextLevels,
        prefilledCount,
        result: null,
        explanation: null,
        explainedRunId: null,
        savedRunId: null,
      });

      router.push("/analyze/skills");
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

  return (
    <section
      id="analyzer"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090b] text-white"
    >
      {/* Infinite Marquee Image Collage Backdrop */}
      <HeroMarqueeBackdrop />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28 lg:px-10 lg:pt-28 lg:pb-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            LokerLens Skill Analyzer
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300 sm:text-base">
            Tempel teks atau unggah poster loker untuk ukur kecocokan dan gap skill kamu.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <UserCheck className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
              Tanpa wajib login
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
              Skor deterministik
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <Compass className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
              30 roadmap terkurasi
            </span>
          </div>
        </div>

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

        {/* Bottom Collapsible Bar */}
        <div className="mx-auto mt-5 max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#141417]/90">
          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            aria-expanded={guideOpen}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left text-xs font-medium text-zinc-300 hover:bg-white/[0.03] transition-colors"
          >
            <span>Panduan 3 langkah analisis &amp; privasi data</span>
            <ChevronDown
              className={`h-4 w-4 text-zinc-400 transition-transform duration-200 ${
                guideOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {guideOpen && (
            <div className="grid gap-3 border-t border-white/[0.08] px-5 py-4 text-xs text-zinc-400 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="font-semibold text-white">1. Input Loker</p>
                <p className="mt-1 leading-relaxed">
                  Tempel teks atau unggah gambar poster loker untuk diekstrak skill-nya.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="font-semibold text-white">2. Nilai Skill</p>
                <p className="mt-1 leading-relaxed">
                  Tandai level penguasaanmu (1–4) atau isi otomatis dari file CV.
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="font-semibold text-white">3. Hasil &amp; Roadmap</p>
                <p className="mt-1 leading-relaxed">
                  Lihat skor kecocokan objektif dan roadmap belajar untuk menutup gap.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
