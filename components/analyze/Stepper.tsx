import { Check } from "lucide-react";

const STEPS = [
  { id: 1, label: "Input Loker" },
  { id: 2, label: "Nilai Skill" },
  { id: 3, label: "Hasil & Roadmap" },
] as const;

export function Stepper({
  currentStep,
  dark = false,
}: {
  currentStep: 1 | 2 | 3;
  dark?: boolean;
}) {
  return (
    <nav aria-label="Tahapan analisis" className="mb-8">
      <ol className="flex items-center justify-between gap-2 sm:gap-4">
        {STEPS.map((step, idx) => {
          const isDone = currentStep > step.id;
          const isCurrent = currentStep === step.id;

          return (
            <li key={step.id} className="flex flex-1 items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                    dark
                      ? isDone
                        ? "bg-emerald-500 text-zinc-950"
                        : isCurrent
                          ? "bg-white text-zinc-950 ring-4 ring-white/15"
                          : "border border-white/15 bg-[#141417] text-zinc-400"
                      : isDone
                        ? "bg-[#16a34a] text-white"
                        : isCurrent
                          ? "bg-[#0f5132] text-white ring-4 ring-[#0f5132]/15"
                          : "border border-[#d1dbd4] bg-white text-[#4b5b52]"
                  }`}
                >
                  {isDone ? <Check className="h-4 w-4" aria-hidden="true" /> : step.id}
                </span>
                <span
                  className={`text-xs sm:text-sm font-medium ${
                    dark
                      ? isCurrent
                        ? "text-white font-semibold"
                        : isDone
                          ? "text-emerald-400"
                          : "text-zinc-500"
                      : isCurrent
                        ? "text-[#111c16] font-semibold"
                        : isDone
                          ? "text-[#0f5132]"
                          : "text-[#4b5b52]"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 rounded-full ${
                    dark
                      ? currentStep > step.id
                        ? "bg-emerald-500"
                        : "bg-white/10"
                      : currentStep > step.id
                        ? "bg-[#16a34a]"
                        : "bg-[#e2e8e3]"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
