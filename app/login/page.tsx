import Link from "next/link";
import { Suspense } from "react";
import { AuthTabs } from "@/components/auth/AuthTabs";
import { Skeleton } from "@/components/ui/Skeleton";

const ACCOUNT_BENEFITS = [
  {
    title: "Riwayat Analisis Tersimpan",
    description: "Simpan skor kecocokan dan gap skill dari setiap lowongan yang pernah kamu cek.",
  },
  {
    title: "Isi Otomatis dari CV & Profil",
    description: "Level skill tersimpan akan otomatis mengisi checklist di analisis berikutnya.",
  },
  {
    title: "Sinkronisasi 30 Roadmap",
    description: "Tandai langkah belajar yang sudah selesai dan pantau progresnya di profil.",
  },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center bg-[#09090b] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Column: Editorial Narrative */}
          <div className="hidden lg:block lg:col-span-6">
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Selamat datang.
            </h1>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
              Lanjutkan analisis lowongan kerja, kelola daftar skill pribadimu, dan pantau progres roadmap belajar di satu tempat.
            </p>

            <div className="mt-7 divide-y divide-white/10 border-t border-b border-white/10">
              {ACCOUNT_BENEFITS.map((item, idx) => (
                <div key={item.title} className="flex items-start gap-4 py-3.5">
                  <span className="tabular-nums pt-0.5 text-sm font-semibold text-emerald-400">
                    0{idx + 1}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/#analyzer"
                className="inline-flex h-11 items-center rounded-lg border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                Lanjutkan tanpa login ke Analisis Loker
              </Link>
            </div>
          </div>

          {/* Right Column: Auth Card */}
          <div className="lg:col-span-6">
            <Suspense
              fallback={
                <div className="w-full max-w-lg rounded-2xl border border-white/12 bg-[#141417] p-7 lg:ml-auto">
                  <Skeleton className="mb-4 h-10 w-full" />
                  <Skeleton className="mb-4 h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              }
            >
              <AuthTabs />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
