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
    title: "30+ Roadmap Terkurasi",
    description:
      "Tidak perlu bingung mulai dari mana. Setiap gap skill teknis punya langkah belajar terstruktur dan referensi resmi.",
  },
  {
    icon: ShieldCheck,
    title: "Privasi Terjaga",
    description:
      "API key AI hanya berjalan di server. Data riwayat dan progres belajar dilindungi Row Level Security per akun.",
  },
];

export default function HomePage() {
  return (
    <div>
      <Hero />
      <FeatureCarousel />

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl bg-indigo-600 px-6 py-8 text-white sm:flex-row sm:px-10">
            <div>
              <h2 className="text-xl font-bold">
                Siap cek kecocokanmu dengan loker incaran?
              </h2>
              <p className="mt-1 text-sm text-indigo-100">
                Tempel deskripsi lowongan sekarang dan lihat hasilnya dalam hitungan detik.
              </p>
            </div>
            <Link
              href="/analyze"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 transition-colors"
            >
              Mulai Analisis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
