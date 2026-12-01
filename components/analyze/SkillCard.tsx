"use client";

import {
  CATEGORY_LABELS,
  IMPORTANCE_LABELS,
  LEVEL_LABELS,
} from "@/lib/core/constants";
import type { ExtractedSkill, RequiredSkillLevel, SkillLevel } from "@/lib/core/types";
import { LevelPicker } from "./LevelPicker";

interface SkillCardProps {
  skill: ExtractedSkill;
  userLevel: SkillLevel;
  onToggle: (checked: boolean) => void;
  onLevelChange: (level: RequiredSkillLevel) => void;
}

export function SkillCard({
  skill,
  userLevel,
  onToggle,
  onLevelChange,
}: SkillCardProps) {
  const checked = userLevel > 0;
  const checkboxId = `skill-${skill.name.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div
      className={`rounded-2xl border p-4 transition-colors ${
        checked
          ? "border-emerald-500/35 bg-white/[0.04]"
          : "border-white/10 bg-[#0c0c0e]"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <label
          htmlFor={checkboxId}
          className="flex items-center gap-3 cursor-pointer"
        >
          <input
            id={checkboxId}
            type="checkbox"
            checked={checked}
            onChange={(e) => onToggle(e.target.checked)}
            className="h-4 w-4 rounded border-white/20 bg-[#141417] accent-emerald-500"
          />
          <span className="text-sm font-semibold text-white">
            {skill.name}
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-md px-2.5 py-0.5 text-[11px] font-medium border ${
              skill.importance === "required"
                ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
                : "bg-white/[0.05] text-zinc-300 border-white/10"
            }`}
          >
            {IMPORTANCE_LABELS[skill.importance]}
          </span>
          <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            {CATEGORY_LABELS[skill.category]}
          </span>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-zinc-400">
            Target: {skill.minLevel} ({LEVEL_LABELS[skill.minLevel]})
          </span>
        </div>
      </div>

      {checked && (
        <div className="mt-3 pt-3 border-t border-white/10">
          <p className="mb-1.5 text-xs font-medium text-zinc-400">
            Tingkat penguasaan kamu saat ini:
          </p>
          <LevelPicker
            skillName={skill.name}
            value={userLevel as RequiredSkillLevel}
            onChange={onLevelChange}
          />
        </div>
      )}
    </div>
  );
}
