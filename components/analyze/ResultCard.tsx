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
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  sky: "bg-sky-50 text-sky-700 border-sky-200",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
};

const TONE_RING: Record<string, string> = {
  emerald: "border-emerald-500 text-emerald-700 bg-emerald-50/50",
  sky: "border-sky-500 text-sky-700 bg-sky-50/50",
  amber: "border-amber-500 text-amber-700 bg-amber-50/50",
  rose: "border-rose-500 text-rose-700 bg-rose-50/50",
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
              <span className="text-3xl font-bold leading-none">
                {result.score}%
              </span>
              <span className="mt-1 text-[11px] font-medium opacity-80">
                Kecocokan
              </span>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {jobTitle}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {interp.label}
                </h2>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_BADGE[interp.tone]}`}
                >
                  {result.matched.length} cocok · {result.gaps.length} gap
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{interp.summary}</p>
            </div>
          </div>

          {(onEditLevels || onReset) && (
            <div className="flex flex-wrap gap-2">
              {onEditLevels && (
                <Button variant="secondary" size="sm" onClick={onEditLevels}>
                  <SlidersHorizontal className="h-4 w-4" />
                  Ubah Level
                </Button>
              )}
              {onReset && (
                <Button variant="ghost" size="sm" onClick={onReset}>
                  <RotateCcw className="h-4 w-4" />
                  Analisis Loker Lain
                </Button>
              )}
            </div>
          )}
        </div>

        {/* AI Explanation */}
        <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-800">
            <MessageSquareText className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            Ringkasan Analisis
          </div>
          {explainLoading ? (
            <div className="mt-2.5 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {explanation ?? interp.summary}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
