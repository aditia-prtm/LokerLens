import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import { getScoreInterpretation } from "@/lib/core/constants";
import type { AnalysisRecord } from "@/lib/core/types";
import { DeleteAnalysisButton } from "./DeleteAnalysisButton";

export function HistoryCard({ item }: { item: AnalysisRecord }) {
  const interp = getScoreInterpretation(item.score);
  const formattedDate = new Date(item.created_at).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const badgeTone =
    interp.tone === "emerald"
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
      : interp.tone === "sky"
        ? "bg-sky-500/15 text-sky-300 border-sky-500/30"
        : interp.tone === "amber"
          ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
          : "bg-rose-500/15 text-rose-300 border-rose-500/30";

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-neutral-800 bg-[#141414] p-4 hover:border-neutral-700 transition-colors">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/dashboard/${item.id}`}
            className="truncate text-base font-semibold text-stone-100 hover:text-orange-400 transition-colors"
          >
            {item.job_title}
          </Link>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold ${badgeTone}`}
          >
            {item.score}% · {interp.label}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-400">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <Link
          href={`/dashboard/${item.id}`}
          className="inline-flex items-center gap-1 rounded-full border border-neutral-700 bg-[#1a1a1a] px-3.5 py-1.5 text-xs font-medium text-stone-200 hover:border-orange-500/50 hover:text-orange-400 transition-colors"
        >
          Detail
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <DeleteAnalysisButton id={item.id} />
      </div>
    </div>
  );
}
