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
      className="block rounded-xl border border-neutral-800 bg-[#0c0c0c] p-3.5 hover:border-orange-500/40 hover:bg-[#1a1a1a] transition-colors"
    >
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-stone-100">{skillName}</span>
        <span className="font-mono text-xs font-medium text-emerald-400">
          {completed}/{total} ({pct}%)
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-neutral-800">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Link>
  );
}
