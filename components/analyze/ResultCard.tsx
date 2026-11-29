import { MessageSquareText, RotateCcw, SlidersHorizontal } from "lucide-react";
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
}

const TONE_BADGE: Record<string, string> = {
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  sky: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const TONE_RING: Record<string, string> = {
  emerald: "border-emerald-500 text-emerald-400 bg-emerald-500/10",
  sky: "border-sky-500 text-sky-400 bg-sky-500/10",
  amber: "border-amber-500 text-amber-400 bg-amber-500/10",
  rose: "border-rose-500 text-rose-400 bg-rose-500/10",
};

export function ResultCard({
  jobTitle,
  result,
  explanation,
  explainLoading,
  onEditLevels,
  onReset,
}: ResultCardProps) {
  const interp = getScoreInterpretation(result.score);

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <div
              className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 ${TONE_RING[interp.tone]}`}
            >
              <span className="text-3xl font-bold leading-none font-mono">
                {result.score}%
              </span>
              <span className="mt-1 text-[11px] font-medium opacity-80">
                Kecocokan
              </span>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                {jobTitle}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-stone-100">
                  {interp.label}
                </h2>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_BADGE[interp.tone]}`}
                >
                  {result.matched.length} cocok · {result.gaps.length} gap
                </span>
              </div>
              <p className="mt-1 text-sm text-neutral-400">{interp.summary}</p>
            </div>
          </div>

          {(onEditLevels || onReset) && (
            <div className="flex flex-wrap gap-2">
              {onEditLevels && (
                <Button variant="secondary" size="sm" onClick={onEditLevels}>
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Ubah Level
                </Button>
              )}
              {onReset && (
                <Button variant="ghost" size="sm" onClick={onReset}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Analisis Loker Lain
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 rounded-xl border border-neutral-800 bg-[#0c0c0c] p-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-orange-400">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            {"// ringkasan analisis"}
          </div>
          {explainLoading ? (
            <div className="mt-2.5 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
              {explanation ?? interp.summary}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
