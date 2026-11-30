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
            className={`rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132] ${
              active
                ? "border-[#0f5132] bg-[#ecfdf5] text-[#0f5132]"
                : "border-[#e2e8e3] bg-white text-[#4b5b52] hover:border-[#b7c7bc] hover:text-[#111c16]"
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
