import Link from "next/link";
import { JobAnalyzerSection } from "@/components/analyze/JobAnalyzerSection";
import { FeatureCarousel } from "@/components/landing/FeatureCarousel";
import { Hero } from "@/components/landing/Hero";
import { BlurFade } from "@/components/ui/BlurFade";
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
      <BlurFade>
        <Hero />
      </BlurFade>
      <BlurFade delay={0.05}>
        <FeatureCarousel />
      </BlurFade>

      {/* Architectural Principles Split */}
      <section className="border-b border-white/[0.08] bg-[#09090b]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <BlurFade className="lg:col-span-5">
              <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Dirancang untuk kejujuran skor dan kejelasan langkah belajar.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                StackMatch memisahkan ekstraksi skill dari perhitungan skor sehingga kamu tahu persis skill mana yang menahan kecocokanmu.
              </p>
            </BlurFade>

            <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7">
              {PRINCIPLES.map((item, idx) => (
                <BlurFade
                  key={item.number}
                  delay={idx * 0.08}
                  className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8"
                >
                  <span className="tabular-nums text-sm font-semibold text-emerald-400 sm:pt-1">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Structured Roadmap Directory */}
      <section className="border-b border-white/[0.08] bg-[#09090b]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <BlurFade className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                Jelajahi Roadmap Skill Populer
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400 sm:text-lg">
                Buka langsung panduan belajar bertahap tanpa perlu analisis loker dulu.
              </p>
            </div>
            <Link
              href="/roadmap/react"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Lihat semua 30 roadmap
            </Link>
          </BlurFade>

          <BlurFade delay={0.1} className="mt-10 grid border-t border-l border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {featuredRoadmaps.map((skill, idx) => (
              <Link
                key={skill}
                href={`/roadmap/${skillSlug(skill)}`}
                className="group flex items-center justify-between border-r border-b border-white/10 bg-[#09090b] px-6 py-5 transition-colors hover:bg-[#121215]"
              >
                <span className="text-base font-medium text-zinc-200 transition-colors group-hover:text-white">
                  {skill}
                </span>
                <span className="tabular-nums text-sm text-zinc-500 transition-colors group-hover:text-emerald-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </BlurFade>
        </div>
      </section>

      {/* Editorial Closing Band */}
      <section className="bg-[#09090b]">
        <BlurFade className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl lg:leading-[1.08]">
                Cek kecocokanmu dengan loker incaran sekarang.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                Tempel deskripsi lowongan di atas dan lihat gap skill beserta roadmap belajarnya.
              </p>
            </div>
            <a
              href="#analyzer"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-white px-7 text-base font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Tempel Teks Loker
            </a>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}
