import { Compass } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#e2e8e3] bg-white text-[#111c16]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f5132] text-white">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#111c16]">LokerLens</p>
            <p className="text-xs text-[#4b5b52]">
              Lihat skill yang dicari loker, tahu skill mana yang perlu kamu kejar.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#4b5b52]">
          <Link href="/analyze" className="hover:text-[#0f5132] transition-colors">
            Mulai Analisis
          </Link>
          <Link href="/roadmap/react" className="hover:text-[#0f5132] transition-colors">
            Roadmap Belajar
          </Link>
          <Link href="/dashboard" className="hover:text-[#0f5132] transition-colors">
            Dashboard
          </Link>
          <Link href="/login" className="hover:text-[#0f5132] transition-colors">
            Masuk
          </Link>
        </div>
      </div>
    </footer>
  );
}
