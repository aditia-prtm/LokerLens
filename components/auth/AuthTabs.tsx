"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

export function AuthTabs() {
  const searchParams = useSearchParams();
  const nextRaw = searchParams.get("next") ?? "/dashboard";
  const nextPath =
    nextRaw.startsWith("/") && !nextRaw.startsWith("//")
      ? nextRaw
      : "/dashboard";
  const [tab, setTab] = useState<"login" | "register">("login");
  const configured = isSupabaseConfigured();

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardContent className="pt-6">
        {!configured && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <strong>Catatan Setup:</strong> Variabel{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> belum diisi di{" "}
            <code>.env.local</code>. Mode guest di{" "}
            <code>/analyze</code> dan <code>/roadmap</code> tetap bisa dipakai.
          </div>
        )}

        <div
          role="tablist"
          className="mb-6 grid grid-cols-2 rounded-lg border border-[#e2e8e3] bg-[#f3f5f2] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "login"}
            onClick={() => setTab("login")}
            className={`rounded-md py-2 text-sm font-semibold transition-colors ${
              tab === "login"
                ? "bg-white text-[#0f5132] shadow-xs"
                : "text-[#4b5b52] hover:text-[#111c16]"
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "register"}
            onClick={() => setTab("register")}
            className={`rounded-md py-2 text-sm font-semibold transition-colors ${
              tab === "register"
                ? "bg-white text-[#0f5132] shadow-xs"
                : "text-[#4b5b52] hover:text-[#111c16]"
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
