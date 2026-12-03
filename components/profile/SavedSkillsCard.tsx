"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import { LEVEL_LABELS } from "@/lib/core/constants";
import type { RequiredSkillLevel } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/client";

export interface SavedSkillItem {
  skill_name: string;
  level: RequiredSkillLevel;
}

const LEVELS: RequiredSkillLevel[] = [1, 2, 3, 4];

export function SavedSkillsCard({
  userId,
  initialSkills,
}: {
  userId: string;
  initialSkills: SavedSkillItem[];
}) {
  const { showToast } = useToast();
  const [skills, setSkills] = useState<SavedSkillItem[]>(initialSkills);
  const [busySkill, setBusySkill] = useState<string | null>(null);

  async function handleLevelChange(skillName: string, newLevel: RequiredSkillLevel) {
    const supabase = createClient();
    if (!supabase) return;

    setBusySkill(skillName);
    const { error } = await supabase.from("user_skills").upsert(
      {
        user_id: userId,
        skill_name: skillName,
        level: newLevel,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,skill_name" },
    );
    setBusySkill(null);

    if (error) {
      showToast({ tone: "error", message: `Gagal memperbarui ${skillName}.` });
      return;
    }

    setSkills((prev) =>
      prev.map((s) =>
        s.skill_name === skillName ? { ...s, level: newLevel } : s,
      ),
    );
    showToast({
      tone: "success",
      message: `${skillName} diperbarui ke level ${LEVEL_LABELS[newLevel]}.`,
    });
  }

  async function handleDelete(skillName: string) {
    if (!window.confirm(`Hapus skill "${skillName}" dari profil?`)) return;
    const supabase = createClient();
    if (!supabase) return;

    setBusySkill(skillName);
    const { error } = await supabase
      .from("user_skills")
      .delete()
      .eq("user_id", userId)
      .eq("skill_name", skillName);
    setBusySkill(null);

    if (error) {
      showToast({ tone: "error", message: `Gagal menghapus ${skillName}.` });
      return;
    }

    setSkills((prev) => prev.filter((s) => s.skill_name !== skillName));
    showToast({ tone: "success", message: `${skillName} dihapus dari profil.` });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profil Skill Tersimpan ({skills.length})</CardTitle>
        <CardDescription>
          Skill di bawah ini otomatis terisi saat kamu melakukan analisis lowongan baru.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {skills.length === 0 ? (
          <p className="text-sm text-zinc-400">
            Belum ada skill tersimpan. Saat menilai skill di halaman Analisis, klik &quot;Simpan ke Profil&quot; untuk menyimpannya ke sini.
          </p>
        ) : (
          <div className="divide-y divide-white/10">
            {skills.map((item) => {
              const isBusy = busySkill === item.skill_name;
              return (
                <div
                  key={item.skill_name}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-white">
                    {item.skill_name}
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Level ${item.skill_name}`}
                      value={item.level}
                      disabled={isBusy}
                      onChange={(e) =>
                        handleLevelChange(
                          item.skill_name,
                          Number(e.target.value) as RequiredSkillLevel,
                        )
                      }
                      className="rounded-lg border border-white/12 bg-[#0c0c0e] px-2.5 py-1.5 text-xs font-medium text-white focus:border-white/30 focus:outline-none"
                    >
                      {LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl} className="bg-[#141417] text-white">
                          {lvl}. {LEVEL_LABELS[lvl]}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(item.skill_name)}
                      aria-label={`Hapus ${item.skill_name}`}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-500/15 hover:text-rose-400 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
