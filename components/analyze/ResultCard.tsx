"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Copy, MessageSquareText, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { getScoreInterpretation } from "@/lib/core/constants";
import type { MatchResult } from "@/lib/core/types";

interface ResultCardProps {
  jobTitle: string;
  result: MatchResult;
  explanation: string | null;
  explainLoading: boolean;
  onEditLevels?: () => void;
  onReset?: () => void;
  dark?: boolean;
}

const TONE_BADGE: Record<string, string> = {
  emerald: "bg-[#ecfdf5] text-[#0f5132] border-[#bbf7d0]",
  sky: "bg-sky-50 text-sky-800 border-sky-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
};

const TONE_BADGE_DARK: Record<string, string> = {
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  sky: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const TONE_RING: Record<string, string> = {
  emerald: "border-[#0f5132] text-[#0f5132] bg-[#ecfdf5]",
  sky: "border-sky-600 text-sky-700 bg-sky-50",
  amber: "border-amber-600 text-amber-700 bg-amber-50",
  rose: "border-rose-600 text-rose-700 bg-rose-50",
};

const TONE_RING_DARK: Record<string, string> = {
  emerald: "border-emerald-400/50 text-emerald-300 bg-emerald-500/10",
  sky: "border-sky-400/50 text-sky-300 bg-sky-500/10",
  amber: "border-amber-400/50 text-amber-300 bg-amber-500/10",
  rose: "border-rose-400/50 text-rose-300 bg-rose-500/10",
};

export function ResultCard({
  jobTitle,
  result,
  explanation,
  explainLoading,
  onEditLevels,
  onReset,
  dark = true,
}: ResultCardProps) {
  const interp = getScoreInterpretation(result.score);
  const prefersReduced = useReducedMotion();

  async function handleCopySummary() {
    const text = `StackMatch - ${jobTitle}\nSkor Kecocokan: ${result.score}% (${interp.label})\nSkill Terpenuhi: ${result.matched.length} | Gap: ${result.gaps.length}\n\n${explanation ?? interp.summary}`;
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Ignore clipboard fallback
    }
    window.alert("Ringkasan hasil analisis berhasil disalin!");
  }

  const inner = (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 ${
              dark ? TONE_RING_DARK[interp.tone] : TONE_RING[interp.tone]
            }`}
          >
            <span className="tabular-nums text-3xl font-bold leading-none">
              {result.score}%
            </span>
            <span className="mt-1 text-[11px] font-medium opacity-80">
              Kecocokan
            </span>
          </motion.div>

          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-wide ${
                dark ? "text-zinc-400" : "text-[#4b5b52]"
              }`}
            >
              {jobTitle}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <h2
                className={`text-xl font-bold ${
                  dark ? "text-white" : "text-[#111c16]"
                }`}
              >
                {interp.label}
              </h2>
              <span
                className={`rounded-md border px-2.5 py-0.5 text-xs font-medium ${
                  dark ? TONE_BADGE_DARK[interp.tone] : TONE_BADGE[interp.tone]
                }`}
              >
                {result.matched.length} cocok · {result.gaps.length} gap
              </span>
            </div>
            <p className={`mt-1 text-sm ${dark ? "text-zinc-400" : "text-[#4b5b52]"}`}>
              {interp.summary}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {dark ? (
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Salin Ringkasan
            </button>
          ) : (
            <Button variant="secondary" size="sm" onClick={handleCopySummary}>
              <Copy className="h-4 w-4" aria-hidden="true" />
              Salin Ringkasan
            </Button>
          )}
          {onEditLevels &&
            (dark ? (
              <button
                type="button"
                onClick={onEditLevels}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Ubah Level
              </button>
            ) : (
              <Button variant="secondary" size="sm" onClick={onEditLevels}>
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Ubah Level
              </Button>
            ))}
          {onReset &&
            (dark ? (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Analisis Loker Lain
              </button>
            ) : (
              <Button variant="ghost" size="sm" onClick={onReset}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Analisis Loker Lain
              </Button>
            ))}
        </div>
      </div>

      <div
        className={`mt-6 rounded-2xl border p-4 ${
          dark
            ? "border-white/10 bg-[#0c0c0e]"
            : "border-[#e2e8e3] bg-[#fafbf9]"
        }`}
      >
        <div
          className={`flex items-center gap-2 text-xs font-semibold ${
            dark ? "text-emerald-400" : "text-[#0f5132]"
          }`}
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          Ringkasan Analisis
        </div>
        {explainLoading ? (
          <div className="mt-2.5 space-y-2">
            <Skeleton className={`h-4 w-full ${dark ? "!bg-white/10" : ""}`} />
            <Skeleton className={`h-4 w-5/6 ${dark ? "!bg-white/10" : ""}`} />
          </div>
        ) : (
          <p
            className={`mt-2 text-sm leading-relaxed ${
              dark ? "text-zinc-200" : "text-[#111c16]"
            }`}
          >
            {explanation ?? interp.summary}
          </p>
        )}
      </div>
    </>
  );

  if (dark) {
    return (
      <div className="rounded-3xl border border-white/12 bg-[#141417]/95 p-5 sm:p-6 text-white shadow-2xl shadow-black/70">
        {inner}
      </div>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">{inner}</CardContent>
    </Card>
  );
}
