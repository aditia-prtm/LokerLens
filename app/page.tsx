import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { JobAnalyzerSection } from "@/components/analyze/JobAnalyzerSection";
import { FeatureCarousel } from "@/components/landing/FeatureCarousel";
import { Hero } from "@/components/landing/Hero";
import { skillSlug } from "@/lib/core/canonical-skills";
import { getAllRoadmapSkills } from "@/lib/core/roadmaps";

const PRINCIPLES = [
  {
    number: "01",
    title: "Skor Terukur & Objektif",
    description:
      "Rumus skor memperhitungkan rasio level penguasaan kamu terhadap level minimal lowongan serta bobot wajib vs nilai tambah.",
  },
  {
    number: "02",
    title: "30 Roadmap Terkurasi",
    description:
      "Tidak perlu bingung mulai dari mana. Setiap gap skill teknis punya langkah belajar terstruktur dan referensi dokumentasi resmi.",
  },
  {
    number: "03",
    title: "Privasi Dokumen Terjaga",
    description:
      "API key AI hanya berjalan di server. File CV dan gambar poster loker dibaca langsung di browser tanpa disimpan di server.",
  },
];

export default function HomePage() {
  const featuredRoadmaps = getAllRoadmapSkills().slice(0, 12);

  return (
    <div className="bg-[#09090b] text-white">
      <JobAnalyzerSection />
      <Hero />
      <FeatureCarousel />

      {/* Centered Bento Principles + Quick-Jump Roadmaps */}
      <section className="bg-[#09090b]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Dirancang untuk kejujuran skor dan kejelasan langkah belajar
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              LokerLens memisahkan ekstraksi skill dari perhitungan skor sehingga kamu tahu persis skill mana yang menahan kecocokanmu.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="rounded-3xl border border-white/12 bg-[#141417]/95 p-6"
              >
                <span className="font-mono text-xs font-semibold text-emerald-400">
                  {item.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Quick-Jump Popular Roadmaps */}
          <div className="mt-10 rounded-3xl border border-white/12 bg-[#141417]/95 p-6 sm:p-8 text-center">
            <h2 className="text-lg font-semibold text-white">
              Jelajahi Roadmap Skill Populer
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Buka langsung panduan belajar bertahap tanpa perlu analisis loker dulu.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {featuredRoadmaps.map((skill) => (
                <Link
                  key={skill}
                  href={`/roadmap/${skillSlug(skill)}`}
                  className="rounded-full border border-white/12 bg-[#0c0c0e] px-4 py-1.5 text-xs font-medium text-zinc-200 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 transition-colors"
                >
                  {skill}
                </Link>
              ))}
            </div>
            <div className="mt-5">
              <Link
                href="/roadmap/react"
                className="text-xs font-semibold text-emerald-400 hover:underline"
              >
                Lihat semua 30 roadmap →
              </Link>
            </div>
          </div>

          {/* Final Centered CTA Banner */}
          <div className="mt-10 rounded-3xl border border-emerald-500/25 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.16)_0%,_#141417_70%)] px-6 py-10 text-center sm:px-10">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Cek kecocokanmu dengan loker incaran sekarang.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-300">
              Tempel deskripsi lowongan dan lihat gap skill beserta roadmap belajarnya.
            </p>
            <Link
              href="/#analyzer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Mulai Analisis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
