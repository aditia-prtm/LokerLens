import { ArrowLeft, PlusCircle } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { HistoryCard } from "@/components/dashboard/HistoryCard";
import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import type { AnalysisRecord } from "@/lib/core/types";
import { createClient } from "@/lib/supabase/server";

async function RiwayatContent() {
  await connection();
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login?next=/profile/riwayat");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/profile/riwayat");
  }

  const { data: analyses } = await supabase
    .from("analyses")
    .select("id, user_id, job_title, job_text, score, explanation, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const history = (analyses ?? []) as AnalysisRecord[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Riwayat Analisis ({history.length})
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-zinc-400">
            Semua hasil pencocokan lowongan kerja yang pernah kamu simpan.
          </p>
        </div>

        <Link
          href="/#analyzer"
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          Analisis Baru
        </Link>
      </div>

      {history.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-base text-zinc-400">
              Belum ada riwayat analisis yang tersimpan.
            </p>
            <Link
              href="/#analyzer"
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Mulai Analisis Pertama
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <HistoryCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function RiwayatPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mb-6">
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Profil
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          }
        >
          <RiwayatContent />
        </Suspense>
      </div>
    </div>
  );
}
