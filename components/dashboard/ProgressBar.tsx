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
      className="block rounded-xl border border-[#e2e8e3] bg-[#fafbf9] p-3.5 hover:border-[#0f5132]/50 hover:bg-[#ecfdf5]/50 transition-colors"
    >
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-[#111c16]">{skillName}</span>
        <span className="font-mono text-xs font-medium text-[#0f5132]">
          {completed}/{total} ({pct}%)
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#e2e8e3]">
        <div
          className="h-full rounded-full bg-[#16a34a] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Link>
  );
}
