import { Check } from "lucide-react";

const STEPS = [
  { id: 1, label: "Input Loker" },
  { id: 2, label: "Nilai Skill" },
  { id: 3, label: "Hasil & Roadmap" },
] as const;

export function Stepper({ currentStep }: { currentStep: 1 | 2 | 3 }) {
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
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    isDone
                      ? "bg-teal-600 text-white"
                      : isCurrent
                        ? "bg-indigo-600 text-white ring-4 ring-indigo-100"
                        : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {isDone ? <Check className="h-4 w-4" /> : step.id}
                </span>
                <span
                  className={`text-xs sm:text-sm font-medium ${
                    isCurrent
                      ? "text-slate-900"
                      : isDone
                        ? "text-teal-700"
                        : "text-slate-500"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 rounded-full ${
                    currentStep > step.id ? "bg-teal-500" : "bg-slate-200"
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
