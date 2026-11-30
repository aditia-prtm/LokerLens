import { ArrowRight } from "lucide-react";
import Link from "next/link";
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
    <div className="bg-[#fafbf9] text-[#111c16]">
      <Hero />
      <FeatureCarousel />

      {/* Editorial Principles Split (RHYTHM 3: asymmetric list instead of 3 equal cards) */}
      <section className="bg-[#fafbf9]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-[#111c16] sm:text-3xl">
                Dirancang untuk kejujuran skor dan kejelasan langkah belajar
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4b5b52] sm:text-base">
                Banyak alat hanya memberi angka acak. LokerLens memisahkan ekstraksi
                skill dari perhitungan skor sehingga kamu tahu persis skill mana
                yang menahan kecocokanmu.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#e2e8e3] rounded-2xl border border-[#e2e8e3] bg-white">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="flex items-start gap-4 p-5 sm:p-6"
                >
                  <span className="font-mono text-sm font-semibold text-[#0f5132] pt-0.5">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#111c16]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4b5b52]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick-Jump Popular Roadmaps */}
          <div className="mt-14 rounded-2xl border border-[#e2e8e3] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#111c16]">
                  Jelajahi Roadmap Skill Populer
                </h2>
                <p className="text-sm text-[#4b5b52]">
                  Buka langsung panduan belajar bertahap tanpa perlu analisis loker dulu.
                </p>
              </div>
              <Link
                href="/roadmap/react"
                className="text-sm font-semibold text-[#0f5132] hover:underline shrink-0"
              >
                Lihat semua 30 roadmap
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {featuredRoadmaps.map((skill) => (
                <Link
                  key={skill}
                  href={`/roadmap/${skillSlug(skill)}`}
                  className="rounded-lg border border-[#e2e8e3] bg-[#fafbf9] px-3.5 py-1.5 text-xs font-medium text-[#111c16] hover:border-[#0f5132] hover:bg-[#ecfdf5] hover:text-[#0f5132] transition-colors"
                >
                  {skill}
                </Link>
              ))}
            </div>
          </div>

          {/* Final Action Banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0f5132] px-6 py-9 text-white sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">
                Cek kecocokanmu dengan loker incaran sekarang.
              </h2>
              <p className="mt-1.5 text-sm text-emerald-100">
                Tempel deskripsi lowongan dan lihat gap skill beserta roadmap belajarnya.
              </p>
            </div>
            <Link
              href="/analyze"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0f5132] hover:bg-[#ecfdf5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f5132]"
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
