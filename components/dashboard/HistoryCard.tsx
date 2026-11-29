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
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : interp.tone === "sky"
        ? "bg-sky-50 text-sky-700 border-sky-200"
        : interp.tone === "amber"
          ? "bg-amber-50 text-amber-700 border-amber-200"
          : "bg-rose-50 text-rose-700 border-rose-200";

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-indigo-200 transition-colors">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/dashboard/${item.id}`}
            className="truncate text-base font-semibold text-slate-900 hover:text-indigo-600"
          >
            {item.job_title}
          </Link>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeTone}`}
          >
            {item.score}% · {interp.label}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <Link
          href={`/dashboard/${item.id}`}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
        >
          Detail
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <DeleteAnalysisButton id={item.id} />
      </div>
    </div>
  );
}
