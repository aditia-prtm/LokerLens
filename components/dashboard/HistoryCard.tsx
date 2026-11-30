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
      ? "bg-[#ecfdf5] text-[#0f5132] border-[#bbf7d0]"
      : interp.tone === "sky"
        ? "bg-sky-50 text-sky-800 border-sky-200"
        : interp.tone === "amber"
          ? "bg-amber-50 text-amber-800 border-amber-200"
          : "bg-rose-50 text-rose-700 border-rose-200";

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#e2e8e3] bg-white p-4 hover:border-[#b7c7bc] transition-colors">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/dashboard/${item.id}`}
            className="truncate text-base font-semibold text-[#111c16] hover:text-[#0f5132] transition-colors"
          >
            {item.job_title}
          </Link>
          <span
            className={`rounded-md border px-2.5 py-0.5 font-mono text-xs font-semibold ${badgeTone}`}
          >
            {item.score}% · {interp.label}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-[#4b5b52]">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <Link
          href={`/dashboard/${item.id}`}
          className="inline-flex items-center gap-1 rounded-lg border border-[#d1dbd4] bg-[#fafbf9] px-3.5 py-1.5 text-xs font-medium text-[#111c16] hover:border-[#0f5132] hover:text-[#0f5132] transition-colors"
        >
          Detail
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <DeleteAnalysisButton id={item.id} />
      </div>
    </div>
  );
}
