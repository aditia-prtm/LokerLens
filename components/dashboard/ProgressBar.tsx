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
      className="block rounded-2xl border border-white/10 bg-[#0c0c0e] p-3.5 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-colors"
    >
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-white">{skillName}</span>
        <span className="tabular-nums text-xs font-medium text-emerald-400">
          {completed}/{total} ({pct}%)
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-emerald-400 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Link>
  );
}
