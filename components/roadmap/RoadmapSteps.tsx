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
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/12 bg-[#121215] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-zinc-400">
              Progres Belajar {skillName}
            </p>
            <p className="mt-1 text-xl font-bold text-white">
              {completedCount} dari {steps.length} langkah selesai (
              <span className="tabular-nums text-emerald-400">{pct}%</span>)
            </p>
          </div>
          {!user && (
            <Link
              href={`/login?next=/roadmap/${encodeURIComponent(skillName.toLowerCase().replace(/\s+/g, "-"))}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              Masuk untuk simpan progres
            </Link>
          )}
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#121215]">
        {steps.map((step, idx) => {
          const isDone = completedIds.has(step.id);
          const isBusy = loadingIds.has(step.id);

          return (
            <div
              key={step.id}
              className={`p-6 transition-colors ${
                isDone ? "bg-emerald-500/[0.05]" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => toggleStep(step.id)}
                  aria-label={
                    isDone
                      ? `Batalkan selesai: ${step.title}`
                      : `Tandai selesai: ${step.title}`
                  }
                  className="mt-0.5 shrink-0 text-zinc-500 transition-colors hover:text-emerald-400 disabled:opacity-50"
                >
                  {isDone ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Circle className="h-6 w-6" aria-hidden="true" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="tabular-nums text-sm font-semibold text-emerald-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className={`text-lg font-semibold ${
                        isDone
                          ? "text-emerald-300 line-through decoration-emerald-400/50"
                          : "text-white"
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-base leading-relaxed text-zinc-400">
                    {step.description}
                  </p>

                  {step.resources.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {step.resources.map((res) => (
                        <a
                          key={res.url}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-[#09090b] px-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                        >
                          {res.label}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
