"use client";

import { ArrowLeft, ArrowRight, BookmarkCheck, FileUp, Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type {
  CvExtractedSkill,
  ExtractedSkill,
  RequiredSkillLevel,
  SkillLevel,
} from "@/lib/core/types";
import { CvUploader } from "./CvUploader";
import { SkillCard } from "./SkillCard";

interface SkillChecklistProps {
  jobTitle: string;
  skills: ExtractedSkill[];
  userLevels: Record<string, SkillLevel>;
  isLoggedIn: boolean;
  savingProfile?: boolean;
  onChangeLevel: (skillName: string, level: SkillLevel) => void;
  onApplyCvSkills: (cvSkills: CvExtractedSkill[]) => void;
  onSaveProfile?: () => void;
  onBack: () => void;
  onSubmit: () => void;
}

export function SkillChecklist({
  jobTitle,
  skills,
  userLevels,
  isLoggedIn,
  savingProfile = false,
  onChangeLevel,
  onApplyCvSkills,
  onSaveProfile,
  onBack,
  onSubmit,
}: SkillChecklistProps) {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const checkedCount = skills.filter((s) => (userLevels[s.name] ?? 0) > 0).length;

  return (
    <>
      <div className="rounded-3xl border border-white/12 bg-[#141417]/95 p-5 sm:p-6 text-white shadow-2xl shadow-black/70">
        <div className="pb-5 border-b border-white/10">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs font-semibold text-emerald-300">
                {jobTitle}
              </span>
              <h2 className="mt-2.5 text-lg font-semibold text-white">
                Tandai Skill yang Kamu Kuasai ({skills.length} skill terdeteksi)
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                Centang skill yang sudah kamu kuasai dan pilih tingkat penguasaannya. Skill yang tidak dicentang dihitung level 0.
              </p>
            </div>

            {isLoggedIn ? (
              <div className="flex flex-wrap items-center gap-2">
                {onSaveProfile && (
                  <button
                    type="button"
                    disabled={savingProfile || checkedCount === 0}
                    onClick={onSaveProfile}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors disabled:opacity-50"
                  >
                    <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                    {savingProfile ? "Menyimpan..." : "Simpan ke Profil"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <FileUp className="h-4 w-4" aria-hidden="true" />
                  Isi dari CV
                </button>
              </div>
            ) : (
              <Link
                href="/login?next=/analyze/skills"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10 transition-colors"
              >
                <Lock className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                Masuk untuk Isi dari CV
              </Link>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {skills.map((skill) => {
            const level = userLevels[skill.name] ?? 0;
            return (
              <SkillCard
                key={skill.name}
                skill={skill}
                userLevel={level}
                onToggle={(checked) =>
                  onChangeLevel(skill.name, checked ? 2 : 0)
                }
                onLevelChange={(lvl: RequiredSkillLevel) =>
                  onChangeLevel(skill.name, lvl)
                }
              />
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200 hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali
            </button>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-zinc-400">
                {checkedCount} / {skills.length} dipilih
              </span>
              <button
                type="button"
                onClick={onSubmit}
                disabled={checkedCount === 0}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors disabled:opacity-50"
              >
                Lihat Hasil
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <CvUploader
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        onExtracted={onApplyCvSkills}
      />
    </>
  );
}
