import { ArrowRight, Layers, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import { FeatureCarousel } from "@/components/landing/FeatureCarousel";
import { Hero } from "@/components/landing/Hero";

const PILLARS = [
  {
    icon: Target,
    title: "Terukur & Objektif",
    description:
      "Rumus skor memperhitungkan rasio level kamu terhadap level minimal lowongan serta bobot wajib vs nilai tambah.",
  },
  {
    icon: Layers,
    title: "30 Roadmap Terkurasi",
    description:
      "Tidak perlu bingung mulai dari mana. Setiap gap skill teknis punya langkah belajar terstruktur dan referensi resmi.",
  },
  {
    icon: ShieldCheck,
    title: "Privasi Terjaga",
    description:
      "API key AI hanya berjalan di server. CV dan gambar loker dibaca langsung di browser tanpa disimpan di server.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#0c0c0c] text-stone-100">
      <Hero />
      <FeatureCarousel />

      <section className="border-t border-neutral-800/80 bg-[#0c0c0c]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-800 bg-[#141414] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-stone-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-neutral-800 bg-[#141414] px-6 py-9 sm:flex-row sm:items-center sm:px-10">
            <div>
              <p className="font-mono text-xs text-orange-400">
                {"// siap mencoba"}
              </p>
              <h2 className="mt-1.5 text-xl font-medium text-stone-100 sm:text-2xl">
                Cek kecocokanmu dengan loker incaran sekarang.
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                Tempel deskripsi lowongan dan lihat gap skill beserta roadmap belajarnya.
              </p>
            </div>
            <Link
              href="/analyze"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-neutral-950 hover:bg-orange-400 transition-colors"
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
