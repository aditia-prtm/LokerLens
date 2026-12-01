import { ArrowRight, BookmarkCheck, ImageIcon, Map } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AuthTabs } from "@/components/auth/AuthTabs";
import { Skeleton } from "@/components/ui/Skeleton";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090b] text-white">
      {/* Atmospheric Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14)_0%,_rgba(9,9,11,0.4)_58%,_#09090b_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-10">
        {/* Centered Header (matching /analyze rhythm) */}
        <div className="mx-auto mb-8 max-w-xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Masuk ke <span className="text-emerald-400">LokerLens</span>
          </h1>
          <p className="mt-3 text-sm text-zinc-300 sm:text-base">
            Simpan riwayat kecocokan loker, profil skill, dan progres roadmap belajarmu.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <BookmarkCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Simpan riwayat &amp; skill
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <ImageIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              OCR poster loker
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <Map className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Sinkron 30 roadmap
            </span>
          </div>
        </div>

        {/* Centered Auth Card */}
        <Suspense
          fallback={
            <div className="mx-auto w-full max-w-md rounded-3xl border border-white/12 bg-[#141417] p-6">
              <Skeleton className="h-10 w-full mb-4" />
              <Skeleton className="h-10 w-full mb-4" />
              <Skeleton className="h-10 w-full" />
            </div>
          }
        >
          <AuthTabs />
        </Suspense>

        <div className="mt-6 text-center">
          <Link
            href="/analyze"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Lanjutkan tanpa login ke Analisis Loker
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
