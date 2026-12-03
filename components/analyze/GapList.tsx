import { ArrowRight, CheckCircle2, Lightbulb, Map } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { findCanonicalSkill, skillSlug } from "@/lib/core/canonical-skills";
import { CATEGORY_LABELS, IMPORTANCE_LABELS, LEVEL_LABELS } from "@/lib/core/constants";
import type { SkillMatchItem } from "@/lib/core/types";

interface GapListProps {
  gaps: SkillMatchItem[];
  matched: SkillMatchItem[];
  dark?: boolean;
}

export function GapList({ gaps, matched, dark = true }: GapListProps) {
  const gapsContent = (
    <div className="space-y-3">
      {gaps.length === 0 ? (
        <div
          className={`rounded-xl border p-4 text-sm ${
            dark
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-[#bbf7d0] bg-[#ecfdf5] text-[#0f5132]"
          }`}
        >
          Semua skill yang dibutuhkan sudah memenuhi target minimal lowongan ini!
        </div>
      ) : (
        gaps.map((item) => {
          const canonical = findCanonicalSkill(item.name);
          return (
            <div
              key={item.name}
              className={`rounded-xl border p-4 ${
                dark
                  ? "border-white/10 bg-[#0c0c0e]"
                  : "border-[#e2e8e3] bg-[#fafbf9]"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        dark ? "text-white" : "text-[#111c16]"
                      }`}
                    >
                      {item.name}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium border ${
                        dark
                          ? item.importance === "required"
                            ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
                            : "bg-white/[0.06] text-zinc-300 border-white/10"
                          : item.importance === "required"
                            ? "bg-rose-50 text-rose-700 border-rose-200"
                            : "bg-white text-[#4b5b52] border-[#e2e8e3]"
                      }`}
                    >
                      {IMPORTANCE_LABELS[item.importance]}
                    </span>
                  </div>
                  <p className={`mt-1 text-xs ${dark ? "text-zinc-400" : "text-[#4b5b52]"}`}>
                    Level kamu:{" "}
                    <strong className={dark ? "text-white" : "text-[#111c16]"}>
                      {item.userLevel}
                    </strong>{" "}
                    ({LEVEL_LABELS[item.userLevel]}) · Target loker:{" "}
                    <strong className={dark ? "text-white" : "text-[#111c16]"}>
                      {item.minLevel}
                    </strong>{" "}
                    ({LEVEL_LABELS[item.minLevel]})
                  </p>
                </div>

                {item.hasRoadmap && (
                  <Link
                    href={`/roadmap/${skillSlug(item.name)}`}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      dark
                        ? "rounded-full bg-white text-zinc-950 hover:bg-zinc-200"
                        : "rounded-lg bg-[#0f5132] text-white hover:bg-[#0b3e26]"
                    }`}
                  >
                    <Map className="h-3.5 w-3.5" aria-hidden="true" />
                    Lihat Roadmap
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {!item.hasRoadmap && canonical?.tip && (
                <div
                  className={`mt-3 flex items-start gap-2 rounded-lg border p-2.5 text-xs ${
                    dark
                      ? "border-white/10 bg-white/[0.04] text-zinc-300"
                      : "border-[#e2e8e3] bg-white text-[#4b5b52]"
                  }`}
                >
                  <Lightbulb
                    className={`h-4 w-4 shrink-0 mt-0.5 ${
                      dark ? "text-emerald-400" : "text-[#0f5132]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{canonical.tip}</span>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );

  const matchedContent = (
    <div className="space-y-2.5">
      {matched.length === 0 ? (
        <p className={`text-sm ${dark ? "text-zinc-400" : "text-[#4b5b52]"}`}>
          Belum ada skill yang mencapai level minimal. Fokus pada skill wajib terlebih dahulu.
        </p>
      ) : (
        matched.map((item) => (
          <div
            key={item.name}
            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
              dark
                ? "border-emerald-500/25 bg-emerald-500/10"
                : "border-[#bbf7d0] bg-[#ecfdf5]/70"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className={`h-4 w-4 shrink-0 ${
                  dark ? "text-emerald-400" : "text-[#16a34a]"
                }`}
                aria-hidden="true"
              />
              <div>
                <p
                  className={`text-sm font-medium ${
                    dark ? "text-white" : "text-[#111c16]"
                  }`}
                >
                  {item.name}
                </p>
                <p className={`text-xs ${dark ? "text-zinc-400" : "text-[#4b5b52]"}`}>
                  Level {item.userLevel} / target {item.minLevel}
                </p>
              </div>
            </div>
            <span
              className={`tabular-nums text-xs font-semibold ${
                dark ? "text-emerald-400" : "text-[#0f5132]"
              }`}
            >
              100%
            </span>
          </div>
        ))
      )}
    </div>
  );

  const allItems = [...gaps, ...matched];

  if (dark) {
    return (
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl border border-white/12 bg-[#141417]/95 p-5 sm:p-6 text-white shadow-xl">
            <h3 className="mb-4 text-base font-semibold text-white">
              Skill yang Perlu Dikejar ({gaps.length})
            </h3>
            {gapsContent}
          </div>
          <div className="lg:col-span-5 rounded-3xl border border-white/12 bg-[#141417]/95 p-5 sm:p-6 text-white shadow-xl">
            <h3 className="mb-4 text-base font-semibold text-white">
              Skill yang Sudah Cocok ({matched.length})
            </h3>
            {matchedContent}
          </div>
        </div>

        <section className="rounded-3xl border border-white/12 bg-[#141417]/95 p-5 sm:p-6">
          <h3 className="mb-4 text-base font-semibold text-white">
            Ringkasan Tabel Penilaian Skill
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="border-b border-white/10 bg-[#0c0c0e] text-zinc-400">
                <tr>
                  <th className="px-4 py-3 font-semibold">Skill</th>
                  <th className="px-4 py-3 font-semibold">Kategori</th>
                  <th className="px-4 py-3 font-semibold">Prioritas</th>
                  <th className="px-4 py-3 font-semibold">Level Kamu</th>
                  <th className="px-4 py-3 font-semibold">Target</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-zinc-200">
                {allItems.map((item) => {
                  const isMatched = item.ratio >= 1;
                  return (
                    <tr key={item.name} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 font-semibold text-white">{item.name}</td>
                      <td className="px-4 py-3 text-zinc-400">
                        {CATEGORY_LABELS[item.category]}
                      </td>
                      <td className="px-4 py-3">{IMPORTANCE_LABELS[item.importance]}</td>
                      <td className="px-4 py-3 tabular-nums">
                        {item.userLevel} ({LEVEL_LABELS[item.userLevel]})
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {item.minLevel} ({LEVEL_LABELS[item.minLevel]})
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-md border px-2 py-0.5 text-xs font-medium ${
                            isMatched
                              ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                              : "border-rose-500/30 bg-rose-500/15 text-rose-300"
                          }`}
                        >
                          {isMatched ? "Terpenuhi" : "Gap"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle>Skill yang Perlu Dikejar ({gaps.length})</CardTitle>
        </CardHeader>
        <CardContent>{gapsContent}</CardContent>
      </Card>

      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle>Skill yang Sudah Cocok ({matched.length})</CardTitle>
        </CardHeader>
        <CardContent>{matchedContent}</CardContent>
      </Card>
    </div>
  );
}
