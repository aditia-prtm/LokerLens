import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b] text-zinc-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <Logo size={28} mono className="text-white" />
          <div>
            <p className="text-sm font-semibold text-white">LokerLens</p>
            <p className="text-xs text-zinc-400">
              Lihat skill yang dicari loker, tahu skill mana yang perlu kamu kejar.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
          <Link href="/#analyzer" className="hover:text-white transition-colors">
            Mulai Analisis
          </Link>
          <Link href="/roadmap/react" className="hover:text-white transition-colors">
            Roadmap Belajar
          </Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link href="/login" className="hover:text-white transition-colors">
            Masuk
          </Link>
        </div>
      </div>
    </footer>
  );
}
