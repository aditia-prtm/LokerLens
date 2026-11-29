import { ArrowRight, CheckCircle2, Compass, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            Analisis Skill Lowongan Kerja
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
            Lihat skill yang dicari loker, tahu skill mana yang perlu kamu kejar.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Tempel teks lowongan kerja, nilai penguasaan skill kamu secara jujur,
            dan dapatkan skor kecocokan yang transparan lengkap dengan roadmap
            belajar untuk menutup gap.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
            >
              Mulai Analisis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/roadmap/react"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              Lihat Contoh Roadmap
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Bisa dicoba langsung tanpa login
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Skor dihitung rumus deterministik
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Roadmap belajar langkah demi langkah
            </span>
          </div>
        </div>

        {/* Visual Preview Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Compass className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Contoh Hasil Analisis
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Frontend Developer (Junior)
                  </p>
                </div>
              </div>
              <span className="rounded-xl bg-teal-50 px-3 py-1 text-sm font-bold text-teal-700 border border-teal-200">
                74% Cocok
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 border border-slate-200/80">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    HTML &amp; CSS
                  </p>
                  <p className="text-xs text-slate-500">
                    Wajib · Level kamu 3 / min 2
                  </p>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700">
                  Terpenuhi
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 border border-slate-200/80">
                <div>
                  <p className="text-sm font-medium text-slate-900">React</p>
                  <p className="text-xs text-slate-500">
                    Wajib · Level kamu 1 / min 3
                  </p>
                </div>
                <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                  Perlu dikejar
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 border border-slate-200/80">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    TypeScript
                  </p>
                  <p className="text-xs text-slate-500">
                    Nilai Tambah · Level kamu 2 / min 2
                  </p>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700">
                  Terpenuhi
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-indigo-50/70 p-3 text-xs text-indigo-950 border border-indigo-100">
              <span className="font-semibold">Fokus belajar berikutnya:</span>{" "}
              Kuasai React (State &amp; Hooks) lewat roadmap 4 langkah.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
