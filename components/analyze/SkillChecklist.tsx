"use client";

import { ArrowLeft, ArrowRight, BookmarkCheck, FileUp, Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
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
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex rounded-md border border-[#bbf7d0] bg-[#ecfdf5] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0f5132]">
                {jobTitle}
              </span>
              <CardTitle className="mt-2">
                Tandai Skill yang Kamu Kuasai ({skills.length} skill terdeteksi)
              </CardTitle>
              <CardDescription>
                Centang skill yang sudah kamu kuasai dan pilih tingkat penguasaannya. Skill yang tidak dicentang dihitung level 0.
              </CardDescription>
            </div>

            {isLoggedIn ? (
              <div className="flex flex-wrap items-center gap-2">
                {onSaveProfile && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    loading={savingProfile}
                    disabled={checkedCount === 0}
                    onClick={onSaveProfile}
                  >
                    <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                    Simpan ke Profil
                  </Button>
                )}
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setCvModalOpen(true)}
                >
                  <FileUp className="h-4 w-4" aria-hidden="true" />
                  Isi dari CV
                </Button>
              </div>
            ) : (
              <Link
                href="/login?next=/analyze"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1dbd4] bg-[#fafbf9] px-3.5 py-2 text-xs font-medium text-[#111c16] hover:bg-[#f3f5f2]"
              >
                <Lock className="h-3.5 w-3.5 text-[#4b5b52]" aria-hidden="true" />
                Masuk untuk Isi dari CV
              </Link>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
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

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8e3] pt-5">
            <Button type="button" variant="secondary" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali
            </Button>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#4b5b52]">
                {checkedCount} / {skills.length} dipilih
              </span>
              <Button
                type="button"
                onClick={onSubmit}
                disabled={checkedCount === 0}
              >
                Lihat Hasil
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <CvUploader
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        onExtracted={onApplyCvSkills}
      />
    </>
  );
}
