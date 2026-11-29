import { Suspense } from "react";
import { AuthTabs } from "@/components/auth/AuthTabs";
import { Skeleton } from "@/components/ui/Skeleton";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Masuk ke LokerLens
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Simpan riwayat analisis, progres roadmap, dan gunakan fitur isi skill dari CV.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6">
            <Skeleton className="h-10 w-full mb-4" />
            <Skeleton className="h-10 w-full mb-4" />
            <Skeleton className="h-10 w-full" />
          </div>
        }
      >
        <AuthTabs />
      </Suspense>
    </div>
  );
}
