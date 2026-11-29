import { Suspense } from "react";
import { AuthTabs } from "@/components/auth/AuthTabs";
import { Skeleton } from "@/components/ui/Skeleton";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
      <div className="mb-8 text-center">
        <p className="font-mono text-xs text-orange-400">{"// akun lokerlens"}</p>
        <h1 className="mt-1.5 text-2xl font-medium tracking-tight text-stone-100 sm:text-3xl">
          Masuk ke LokerLens
        </h1>
        <p className="mt-1.5 text-sm text-neutral-400">
          Simpan riwayat analisis, progres roadmap, profil skill, dan input loker via gambar.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-md rounded-2xl border border-neutral-800 bg-[#141414] p-6">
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
