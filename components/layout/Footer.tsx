import { Compass } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Compass className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">LokerLens</p>
            <p className="text-xs text-slate-500">
              Lihat skill yang dicari loker, tahu skill mana yang perlu kamu kejar.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
          <Link href="/analyze" className="hover:text-indigo-600">
            Mulai Analisis
          </Link>
          <Link href="/roadmap/react" className="hover:text-indigo-600">
            Roadmap Belajar
          </Link>
          <Link href="/dashboard" className="hover:text-indigo-600">
            Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
