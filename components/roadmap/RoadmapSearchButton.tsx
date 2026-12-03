"use client";

import { useRouter } from "next/navigation";
import { skillSlug } from "@/lib/core/canonical-skills";

export function RoadmapSearchButton({ allSkills }: { allSkills: string[] }) {
  const router = useRouter();

  function handleSearch() {
    const query = window.prompt(
      "Masukkan nama skill yang ingin dicari (contoh: React, Python, Docker):",
    );
    if (!query || !query.trim()) return;
    const found = allSkills.find((name) =>
      name.toLowerCase().includes(query.trim().toLowerCase()),
    );
    if (!found) {
      window.alert(
        `Roadmap untuk "${query.trim()}" belum tersedia di daftar 30 roadmap.`,
      );
      return;
    }
    router.push(`/roadmap/${skillSlug(found)}`);
  }

  return (
    <button
      type="button"
      onClick={handleSearch}
      className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
    >
      Cari Skill
    </button>
  );
}
