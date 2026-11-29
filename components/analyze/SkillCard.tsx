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
      className={`rounded-xl border p-4 transition-colors ${
        checked
          ? "border-orange-500/40 bg-[#1a1a1a]"
          : "border-neutral-800 bg-[#0c0c0c]"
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
            className="h-4 w-4 rounded border-neutral-600 bg-neutral-900 accent-orange-500"
          />
          <span className="text-sm font-semibold text-stone-100">
            {skill.name}
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              skill.importance === "required"
                ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                : "bg-neutral-800 text-neutral-300 border border-neutral-700"
            }`}
          >
            {IMPORTANCE_LABELS[skill.importance]}
          </span>
          <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
            {CATEGORY_LABELS[skill.category]}
          </span>
          <span className="rounded-full border border-neutral-700 bg-neutral-800/80 px-2.5 py-0.5 text-[11px] text-neutral-300">
            Target: {skill.minLevel} ({LEVEL_LABELS[skill.minLevel]})
          </span>
        </div>
      </div>

      {checked && (
        <div className="mt-3 pt-3 border-t border-neutral-800">
          <p className="mb-1.5 text-xs font-medium text-neutral-400">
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
