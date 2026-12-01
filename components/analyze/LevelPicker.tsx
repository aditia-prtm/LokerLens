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
            className={`rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              active
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                : "border-white/10 bg-[#0c0c0e] text-zinc-400 hover:border-white/25 hover:text-white"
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
