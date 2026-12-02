import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090b] px-4 pt-24 pb-16 text-white">
      <div className="mx-auto max-w-xl text-center">
        <p className="tabular-nums text-sm font-semibold text-emerald-400">
          404
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
          Halaman tidak ditemukan
        </h1>

        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Tautan yang kamu buka mungkin sudah dipindahkan, salah ketik, atau tidak lagi tersedia.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/#analyzer"
            className="inline-flex h-11 items-center rounded-lg border border-white/15 bg-white/[0.05] px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Analisis Loker
          </Link>
          <Link
            href="/roadmap/react"
            className="inline-flex h-11 items-center rounded-lg border border-white/15 bg-white/[0.05] px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Roadmap
          </Link>
        </div>
      </div>
    </div>
  );
}
