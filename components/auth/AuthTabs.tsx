"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Logo } from "@/components/ui/Logo";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

export function AuthTabs() {
  const searchParams = useSearchParams();
  const nextRaw = searchParams.get("next") ?? "/profile";
  const nextPath =
    nextRaw.startsWith("/") && !nextRaw.startsWith("//")
      ? nextRaw
      : "/profile";
  const [tab, setTab] = useState<"login" | "register">("login");
  const configured = isSupabaseConfigured();

  return (
    <Card className="w-full max-w-lg lg:ml-auto">
      <CardContent className="p-6 sm:p-8">
        <div className="mb-5 flex justify-center items-center gap-2.5">
          <Logo size={28} mono className="text-white" />
          <span className="text-lg font-bold tracking-tight text-white">
            StackMatch
          </span>
        </div>

        <div className="mb-6 flex flex-col justify-center items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            {tab === "login" ? "Masuk ke akunmu" : "Buat akun baru"}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            {tab === "login"
              ? "Gunakan email dan password yang sudah terdaftar."
              : "Daftar gratis untuk menyimpan riwayat dan progres roadmap."}
          </p>
        </div>

        {!configured && (
          <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            <strong>Catatan Setup:</strong> Variabel{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> belum diisi di{" "}
            <code>.env.local</code>. Mode guest di{" "}
            <code>/</code> dan <code>/roadmap</code> tetap bisa dipakai.
          </div>
        )}

        <div
          role="tablist"
          className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-[#09090b] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "login"}
            onClick={() => setTab("login")}
            className={`h-10 rounded-lg text-sm font-semibold transition-colors ${
              tab === "login"
                ? "bg-white/15 text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "register"}
            onClick={() => setTab("register")}
            className={`h-10 rounded-lg text-sm font-semibold transition-colors ${
              tab === "register"
                ? "bg-white/15 text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Daftar
          </button>
        </div>

        {tab === "login" ? (
          <LoginForm nextPath={nextPath} />
        ) : (
          <RegisterForm nextPath={nextPath} />
        )}
      </CardContent>
    </Card>
  );
}
