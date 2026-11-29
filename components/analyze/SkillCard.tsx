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
          ? "border-indigo-200 bg-white shadow-xs"
          : "border-slate-200 bg-slate-50/60"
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
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          />
          <span className="text-sm font-semibold text-slate-900">
            {skill.name}
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              skill.importance === "required"
                ? "bg-rose-50 text-rose-700 border border-rose-200"
                : "bg-slate-100 text-slate-600 border border-slate-200"
            }`}
          >
            {IMPORTANCE_LABELS[skill.importance]}
          </span>
          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700">
            {CATEGORY_LABELS[skill.category]}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-600">
            Target: {skill.minLevel} ({LEVEL_LABELS[skill.minLevel]})
          </span>
        </div>
      </div>

      {checked && (
        <div className="mt-3 pt-3 border-t border-slate-100">
          <p className="mb-1.5 text-xs font-medium text-slate-600">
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
