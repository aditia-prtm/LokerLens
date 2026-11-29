"use client";

import type { User } from "@supabase/supabase-js";
import { CheckCircle2, Circle, ExternalLink, Lock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";
import type { RoadmapStep } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/client";

interface RoadmapStepsProps {
  skillName: string;
  steps: RoadmapStep[];
}

export function RoadmapSteps({ skillName, steps }: RoadmapStepsProps) {
  const { showToast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    supabase.auth.getUser().then(async ({ data }) => {
      const currentUser = data.user ?? null;
      setUser(currentUser);
      if (!currentUser) return;

      const { data: rows } = await supabase
        .from("roadmap_progress")
        .select("step_id")
        .eq("user_id", currentUser.id)
        .eq("skill_name", skillName);

      if (rows) {
        setCompletedIds(new Set(rows.map((r) => r.step_id as string)));
      }
    });
  }, [skillName]);

  async function toggleStep(stepId: string) {
    if (!user) {
      showToast({
        tone: "info",
        message: "Masuk terlebih dahulu untuk menyimpan progres roadmap kamu.",
      });
      return;
    }

    const supabase = createClient();
    if (!supabase) return;

    const isDone = completedIds.has(stepId);
    setLoadingIds((prev) => new Set(prev).add(stepId));

    try {
      if (isDone) {
        const { error } = await supabase
          .from("roadmap_progress")
          .delete()
          .eq("user_id", user.id)
          .eq("skill_name", skillName)
          .eq("step_id", stepId);

        if (error) throw error;
        setCompletedIds((prev) => {
          const next = new Set(prev);
          next.delete(stepId);
          return next;
        });
      } else {
        const { error } = await supabase.from("roadmap_progress").upsert(
          {
            user_id: user.id,
            skill_name: skillName,
            step_id: stepId,
          },
          { onConflict: "user_id,skill_name,step_id", ignoreDuplicates: true },
        );

        if (error) throw error;
        setCompletedIds((prev) => new Set(prev).add(stepId));
      }
    } catch {
      showToast({
        tone: "error",
        message: "Gagal memperbarui progres. Coba lagi sebentar.",
      });
    } finally {
      setLoadingIds((prev) => {
        const next = new Set(prev);
        next.delete(stepId);
        return next;
      });
    }
  }

  const completedCount = steps.filter((s) => completedIds.has(s.id)).length;
  const pct =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs text-neutral-400">
              Progres Belajar {skillName}
            </p>
            <p className="mt-1 text-lg font-bold text-stone-100">
              {completedCount} dari {steps.length} langkah selesai (
              <span className="font-mono text-orange-400">{pct}%</span>)
            </p>
          </div>
          {!user && (
            <Link
              href={`/login?next=/roadmap/${encodeURIComponent(skillName.toLowerCase().replace(/\s+/g, "-"))}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/40 bg-orange-500/10 px-3.5 py-1.5 text-xs font-semibold text-orange-400 hover:bg-orange-500/20"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Masuk untuk simpan progres
            </Link>
          )}
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-neutral-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {steps.map((step, idx) => {
          const isDone = completedIds.has(step.id);
          const isBusy = loadingIds.has(step.id);

          return (
            <div
              key={step.id}
              className={`rounded-2xl border p-5 transition-colors ${
                isDone
                  ? "border-emerald-500/30 bg-emerald-500/5"
                  : "border-neutral-800 bg-[#141414]"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => toggleStep(step.id)}
                  aria-label={
                    isDone
                      ? `Batalkan selesai: ${step.title}`
                      : `Tandai selesai: ${step.title}`
                  }
                  className="mt-0.5 shrink-0 text-neutral-500 hover:text-emerald-400 disabled:opacity-50"
                >
                  {isDone ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Circle className="h-6 w-6" aria-hidden="true" />
                  )}
                </button>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-neutral-800 px-2 py-0.5 font-mono text-[11px] font-semibold text-neutral-300">
                      0{idx + 1}
                    </span>
                    <h3
                      className={`text-base font-semibold ${
                        isDone
                          ? "text-emerald-300 line-through decoration-emerald-500/60"
                          : "text-stone-100"
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                    {step.description}
                  </p>

                  {step.resources.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {step.resources.map((res) => (
                        <a
                          key={res.url}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-[#0c0c0c] px-3 py-1 text-xs font-medium text-orange-400 hover:border-orange-500/50 hover:bg-neutral-900 transition-colors"
                        >
                          {res.label}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
