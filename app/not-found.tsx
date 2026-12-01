import { ArrowLeft, Compass, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4 pt-24 pb-16 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.1)_0%,_#09090b_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-lg text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-mono text-xs font-semibold text-emerald-400">
          Error 404
        </span>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Halaman tidak ditemukan
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Tautan yang kamu buka mungkin sudah dipindahkan, salah ketik, atau tidak lagi tersedia.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Analisis Loker
          </Link>
          <Link
            href="/roadmap/react"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Roadmap
          </Link>
        </div>
      </div>
    </div>
  );
}
