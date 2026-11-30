import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AuthTabs } from "@/components/auth/AuthTabs";
import { Skeleton } from "@/components/ui/Skeleton";

const ACCOUNT_BENEFITS = [
  "Simpan setiap hasil analisis loker dan skor kecocokan ke Dashboard.",
  "Simpan profil skill agar otomatis terisi saat menganalisis loker baru.",
  "Unggah gambar atau screenshot poster loker (OCR langsung di browser).",
  "Tandai langkah yang sudah selesai di 30 roadmap belajar teknis.",
];

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left: Editorial context */}
        <div className="lg:col-span-6">
          <h1 className="text-3xl font-semibold tracking-tight text-[#111c16] sm:text-4xl">
            Masuk ke akun <span className="text-[#0f5132]">LokerLens</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#4b5b52] sm:text-base">
            Kelola riwayat kecocokan lowongan, simpan level skill kamu, dan pantau progres belajar di satu tempat.
          </p>

          <ul className="mt-6 space-y-3 border-t border-[#e2e8e3] pt-6">
            {ACCOUNT_BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2.5 text-sm text-[#111c16]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f5132] hover:underline"
            >
              Lanjutkan tanpa login ke Analisis Loker
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Auth card */}
        <div className="lg:col-span-6">
          <Suspense
            fallback={
              <div className="mx-auto w-full max-w-md rounded-2xl border border-[#e2e8e3] bg-white p-6">
                <Skeleton className="h-10 w-full mb-4" />
                <Skeleton className="h-10 w-full mb-4" />
                <Skeleton className="h-10 w-full" />
              </div>
            }
          >
            <AuthTabs />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
