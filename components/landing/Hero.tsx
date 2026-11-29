import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-neutral-800/80 bg-[#0c0c0c] text-stone-100">
      {/* Subtle ambient matrix on the right half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-25 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse at 65% 50%, black 20%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-24">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <span>analisis kecocokan skill &amp; roadmap belajar</span>
          </div>

          <h1 className="mt-5 text-4xl font-medium tracking-tight text-stone-100 sm:text-6xl sm:leading-[1.06]">
            Lihat skill yang dicari loker,{" "}
            <span className="italic font-normal text-stone-200">
              tahu apa yang perlu kamu kejar.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            Tempel teks atau gambar lowongan kerja, nilai penguasaan skill kamu,
            dan dapatkan skor kecocokan yang terukur beserta langkah belajar
            untuk menutup gap.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-neutral-950 hover:bg-orange-400 transition-colors"
            >
              Mulai Analisis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/roadmap/react"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-5 py-3 text-sm font-medium text-stone-200 hover:border-neutral-500 hover:bg-neutral-900 transition-colors"
            >
              Lihat Contoh Roadmap
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
              bisa tanpa login
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
              skor deterministik
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
              30 roadmap belajar
            </span>
          </div>
        </div>

        {/* Right Side: Adapted LokerLens Match Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/30">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-neutral-500">
                    {"// contoh hasil"}
                  </p>
                  <p className="text-sm font-semibold text-stone-100">
                    Frontend Developer (Junior)
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 font-mono text-xs font-semibold text-orange-400">
                74% cocok
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-neutral-800/90 bg-[#1a1a1a] px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-stone-100">
                    HTML &amp; CSS
                  </p>
                  <p className="text-xs text-neutral-400">
                    Wajib · Level kamu 3 / min 2
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400 border border-emerald-500/20">
                  Terpenuhi
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-neutral-800/90 bg-[#1a1a1a] px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-stone-100">React</p>
                  <p className="text-xs text-neutral-400">
                    Wajib · Level kamu 1 / min 3
                  </p>
                </div>
                <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-medium text-rose-400 border border-rose-500/20">
                  Perlu dikejar
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-neutral-800/90 bg-[#1a1a1a] px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-stone-100">
                    TypeScript
                  </p>
                  <p className="text-xs text-neutral-400">
                    Nilai Tambah · Level kamu 2 / min 2
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400 border border-emerald-500/20">
                  Terpenuhi
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-neutral-800 bg-[#101010] p-3 text-xs text-neutral-300">
              <span className="font-mono text-orange-400">next_step:</span>{" "}
              Kuasai React (State &amp; Hooks) lewat roadmap 4 langkah.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
