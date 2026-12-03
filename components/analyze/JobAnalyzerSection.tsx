"use client";

import type { User } from "@supabase/supabase-js";
import { motion, useReducedMotion } from "framer-motion";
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

  const [jobText, setJobText] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [heroVisible, setHeroVisible] = useState(() =>
    typeof window !== "undefined"
      ? Boolean((window as unknown as { __stackmatchSplashDone?: boolean }).__stackmatchSplashDone)
      : false,
  );
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (heroVisible) return;
    const onDone = () => setHeroVisible(true);
    window.addEventListener("stackmatch:splash-done", onDone);
    const fallback = window.setTimeout(onDone, 900);
    return () => {
      window.removeEventListener("stackmatch:splash-done", onDone);
      window.clearTimeout(fallback);
    };
  }, [heroVisible]);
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-10 lg:pt-36 lg:pb-24">
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, y: 18, filter: "blur(10px)" }
          }
          animate={
            heroVisible
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 18, filter: "blur(10px)" }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-4xl text-center"
        >
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
            StackMatch
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Tempel teks atau unggah poster lowongan kerja. Lihat skill yang kurang, hitung skor objektif, dan buka roadmap belajarnya.
          </p>
        </motion.div>

        <motion.div
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, y: 22, filter: "blur(10px)" }
          }
          animate={
            heroVisible
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 22, filter: "blur(10px)" }
          }
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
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
        </motion.div>
      </div>
    </section>
  );
}
