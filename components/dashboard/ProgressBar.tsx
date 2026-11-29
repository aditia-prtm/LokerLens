import Link from "next/link";
import { skillSlug } from "@/lib/core/canonical-skills";

interface ProgressBarProps {
  skillName: string;
  completed: number;
  total: number;
}

export function ProgressBar({ skillName, completed, total }: ProgressBarProps) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Link
      href={`/roadmap/${skillSlug(skillName)}`}
      className="block rounded-xl border border-slate-200 bg-white p-3.5 hover:border-indigo-200 hover:bg-slate-50/70 transition-colors"
    >
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-slate-900">{skillName}</span>
        <span className="text-xs font-medium text-teal-700">
          {completed}/{total} ({pct}%)
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-teal-600 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Link>
  );
}
