import { Compass } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-800/80 bg-[#0c0c0c] text-stone-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500 text-neutral-950">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-stone-100">LokerLens</p>
            <p className="text-xs text-neutral-400">
              Lihat skill yang dicari loker, tahu skill mana yang perlu kamu kejar.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs text-neutral-400">
          <Link href="/analyze" className="hover:text-orange-400 transition-colors">
            Mulai Analisis
          </Link>
          <Link href="/roadmap/react" className="hover:text-orange-400 transition-colors">
            Roadmap Belajar
          </Link>
          <Link href="/dashboard" className="hover:text-orange-400 transition-colors">
            Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
