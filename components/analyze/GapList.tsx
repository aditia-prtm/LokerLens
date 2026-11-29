import { ArrowRight, CheckCircle2, Lightbulb, Map } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { findCanonicalSkill, skillSlug } from "@/lib/core/canonical-skills";
import { IMPORTANCE_LABELS, LEVEL_LABELS } from "@/lib/core/constants";
import type { SkillMatchItem } from "@/lib/core/types";

interface GapListProps {
  gaps: SkillMatchItem[];
  matched: SkillMatchItem[];
}

export function GapList({ gaps, matched }: GapListProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Gaps */}
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle>Skill yang Perlu Dikejar ({gaps.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {gaps.length === 0 ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
              Semua skill yang dibutuhkan sudah memenuhi target minimal lowongan ini!
            </div>
          ) : (
            gaps.map((item) => {
              const canonical = findCanonicalSkill(item.name);
              return (
                <div
                  key={item.name}
                  className="rounded-xl border border-neutral-800 bg-[#0c0c0c] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-stone-100">
                          {item.name}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            item.importance === "required"
                              ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                              : "bg-neutral-800 text-neutral-300 border border-neutral-700"
                          }`}
                        >
                          {IMPORTANCE_LABELS[item.importance]}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-neutral-400">
                        Level kamu: <strong className="text-stone-200">{item.userLevel}</strong> (
                        {LEVEL_LABELS[item.userLevel]}) · Target loker:{" "}
                        <strong className="text-stone-200">{item.minLevel}</strong> (
                        {LEVEL_LABELS[item.minLevel]})
                      </p>
                    </div>

                    {item.hasRoadmap && (
                      <Link
                        href={`/roadmap/${skillSlug(item.name)}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3.5 py-1.5 text-xs font-semibold text-neutral-950 hover:bg-orange-400 transition-colors"
                      >
                        <Map className="h-3.5 w-3.5" aria-hidden="true" />
                        Lihat Roadmap
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  {!item.hasRoadmap && canonical?.tip && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-neutral-800 bg-[#141414] p-2.5 text-xs text-neutral-300">
                      <Lightbulb className="h-4 w-4 shrink-0 text-orange-400 mt-0.5" aria-hidden="true" />
                      <span>{canonical.tip}</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* Matched */}
      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle>Skill yang Sudah Cocok ({matched.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {matched.length === 0 ? (
            <p className="text-sm text-neutral-400">
              Belum ada skill yang mencapai level minimal. Fokus pada skill wajib terlebih dahulu.
            </p>
          ) : (
            matched.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-stone-100">
                      {item.name}
                    </p>
                    <p className="text-xs text-neutral-400">
                      Level {item.userLevel} / target {item.minLevel}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-400">100%</span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
