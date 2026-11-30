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
            <div className="rounded-xl border border-[#bbf7d0] bg-[#ecfdf5] p-4 text-sm text-[#0f5132]">
              Semua skill yang dibutuhkan sudah memenuhi target minimal lowongan ini!
            </div>
          ) : (
            gaps.map((item) => {
              const canonical = findCanonicalSkill(item.name);
              return (
                <div
                  key={item.name}
                  className="rounded-xl border border-[#e2e8e3] bg-[#fafbf9] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#111c16]">
                          {item.name}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-medium border ${
                            item.importance === "required"
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : "bg-white text-[#4b5b52] border-[#e2e8e3]"
                          }`}
                        >
                          {IMPORTANCE_LABELS[item.importance]}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#4b5b52]">
                        Level kamu: <strong className="text-[#111c16]">{item.userLevel}</strong> (
                        {LEVEL_LABELS[item.userLevel]}) · Target loker:{" "}
                        <strong className="text-[#111c16]">{item.minLevel}</strong> (
                        {LEVEL_LABELS[item.minLevel]})
                      </p>
                    </div>

                    {item.hasRoadmap && (
                      <Link
                        href={`/roadmap/${skillSlug(item.name)}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f5132] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0b3e26] transition-colors"
                      >
                        <Map className="h-3.5 w-3.5" aria-hidden="true" />
                        Lihat Roadmap
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  {!item.hasRoadmap && canonical?.tip && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#e2e8e3] bg-white p-2.5 text-xs text-[#4b5b52]">
                      <Lightbulb className="h-4 w-4 shrink-0 text-[#0f5132] mt-0.5" aria-hidden="true" />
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
            <p className="text-sm text-[#4b5b52]">
              Belum ada skill yang mencapai level minimal. Fokus pada skill wajib terlebih dahulu.
            </p>
          ) : (
            matched.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-[#bbf7d0] bg-[#ecfdf5]/70 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16a34a] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-[#111c16]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#4b5b52]">
                      Level {item.userLevel} / target {item.minLevel}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0f5132]">100%</span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
