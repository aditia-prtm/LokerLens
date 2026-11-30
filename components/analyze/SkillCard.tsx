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
          ? "border-[#0f5132]/40 bg-[#fafbf9]"
          : "border-[#e2e8e3] bg-white"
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
            className="h-4 w-4 rounded border-[#b7c7bc] bg-white accent-[#0f5132]"
          />
          <span className="text-sm font-semibold text-[#111c16]">
            {skill.name}
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-md px-2.5 py-0.5 text-[11px] font-medium border ${
              skill.importance === "required"
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : "bg-[#f3f5f2] text-[#4b5b52] border-[#e2e8e3]"
            }`}
          >
            {IMPORTANCE_LABELS[skill.importance]}
          </span>
          <span className="rounded-md border border-[#bbf7d0] bg-[#ecfdf5] px-2.5 py-0.5 text-[11px] font-medium text-[#0f5132]">
            {CATEGORY_LABELS[skill.category]}
          </span>
          <span className="rounded-md border border-[#e2e8e3] bg-[#fafbf9] px-2.5 py-0.5 text-[11px] text-[#4b5b52]">
            Target: {skill.minLevel} ({LEVEL_LABELS[skill.minLevel]})
          </span>
        </div>
      </div>

      {checked && (
        <div className="mt-3 pt-3 border-t border-[#e2e8e3]">
          <p className="mb-1.5 text-xs font-medium text-[#4b5b52]">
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
