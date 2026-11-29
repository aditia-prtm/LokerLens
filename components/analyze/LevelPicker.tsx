"use client";

import { LEVEL_DESCRIPTIONS, LEVEL_LABELS } from "@/lib/core/constants";
import type { RequiredSkillLevel } from "@/lib/core/types";

const LEVELS: RequiredSkillLevel[] = [1, 2, 3, 4];

interface LevelPickerProps {
  value: RequiredSkillLevel;
  onChange: (level: RequiredSkillLevel) => void;
  skillName: string;
}

export function LevelPicker({ value, onChange, skillName }: LevelPickerProps) {
  return (
    <div
      role="radiogroup"
      aria-label={`Tingkat penguasaan ${skillName}`}
      className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
    >
      {LEVELS.map((lvl) => {
        const active = value === lvl;
        return (
          <button
            key={lvl}
            type="button"
            role="radio"
            aria-checked={active}
            title={LEVEL_DESCRIPTIONS[lvl]}
            onClick={() => onChange(lvl)}
            className={`rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
              active
                ? "border-orange-500 bg-orange-500/15 text-orange-300"
                : "border-neutral-700 bg-[#0c0c0c] text-neutral-400 hover:border-neutral-600 hover:text-stone-200"
            }`}
          >
            <div className="text-xs font-semibold">
              {lvl}. {LEVEL_LABELS[lvl]}
            </div>
          </button>
        );
      })}
    </div>
  );
}
